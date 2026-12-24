const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index.esm-nWl8XfYj.js","./index.esm-DUdEqjLR.js","./index.esm-D140HwnG.js","./index.esm-BsjAqtEm.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Tl="180",nf=0,Ql=1,sf=2,Fh=1,Oh=2,vi=3,Oi=0,xn=1,ve=2,Ni=0,Ps=1,tc=2,ec=3,nc=4,rf=5,es=100,af=101,of=102,lf=103,cf=104,hf=200,uf=201,ff=202,df=203,Eo=204,To=205,pf=206,mf=207,gf=208,vf=209,xf=210,_f=211,yf=212,Mf=213,bf=214,Ao=0,Ro=1,Co=2,Ds=3,Po=4,Io=5,Lo=6,Do=7,Al=0,Sf=1,wf=2,yi=0,Ef=1,Tf=2,Af=3,Bh=4,Rf=5,Cf=6,Pf=7,ic="attached",If="detached",Vh=300,Us=301,Ns=302,Uo=303,No=304,Ta=306,ua=1e3,is=1001,ko=1002,In=1003,Lf=1004,Sr=1005,Cn=1006,ka=1007,Li=1008,si=1009,Hh=1010,Gh=1011,ur=1012,Rl=1013,rs=1014,Kn=1015,Vs=1016,Cl=1017,Pl=1018,fr=1020,Wh=35902,Xh=35899,qh=1021,Yh=1022,Pn=1023,dr=1026,pr=1027,Aa=1028,Il=1029,Kh=1030,Ll=1031,Dl=1033,ia=33776,sa=33777,ra=33778,aa=33779,zo=35840,Fo=35841,Oo=35842,Bo=35843,Vo=36196,Ho=37492,Go=37496,Wo=37808,Xo=37809,qo=37810,Yo=37811,Ko=37812,Zo=37813,$o=37814,jo=37815,Jo=37816,Qo=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,al=36495,ol=36283,ll=36284,cl=36285,hl=36286,fa=2300,ul=2301,za=2302,sc=2400,rc=2401,ac=2402,Df=2500,ux=0,fx=1,dx=2,Uf=3200,Nf=3201,Ul=0,kf=1,Ii="",hn="srgb",ks="srgb-linear",da="linear",Ne="srgb",os=7680,oc=519,zf=512,Ff=513,Of=514,Zh=515,Bf=516,Vf=517,Hf=518,Gf=519,fl=35044,$h=35048,lc="300 es",ei=2e3,pa=2001;class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cc=1234567;const ar=Math.PI/180,zs=180/Math.PI;function Bn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[s&255]+ln[s>>8&255]+ln[s>>16&255]+ln[s>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function xe(s,t,e){return Math.max(t,Math.min(e,s))}function Nl(s,t){return(s%t+t)%t}function Wf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Xf(s,t,e){return s!==t?(e-s)/(t-s):0}function or(s,t,e){return(1-e)*s+e*t}function qf(s,t,e,n){return or(s,t,1-Math.exp(-e*n))}function Yf(s,t=1){return t-Math.abs(Nl(s,t*2)-t)}function Kf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Zf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function $f(s,t){return s+Math.floor(Math.random()*(t-s+1))}function jf(s,t){return s+Math.random()*(t-s)}function Jf(s){return s*(.5-Math.random())}function Qf(s){s!==void 0&&(cc=s);let t=cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function td(s){return s*ar}function ed(s){return s*zs}function nd(s){return(s&s-1)===0&&s!==0}function id(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rd(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*f,o*l);break;case"YZY":s.set(c*f,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*f,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*d,o*l);break;case"YXY":s.set(c*d,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Fa={DEG2RAD:ar,RAD2DEG:zs,generateUUID:Bn,clamp:xe,euclideanModulo:Nl,mapLinear:Wf,inverseLerp:Xf,lerp:or,damp:qf,pingpong:Yf,smoothstep:Kf,smootherstep:Zf,randInt:$f,randFloat:jf,randFloatSpread:Jf,seededRandom:Qf,degToRad:td,radToDeg:ed,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:sd,setQuaternionFromProperEuler:rd,normalize:Ue,denormalize:qn};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],g=r[a+2],m=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=m;return}if(u!==m||c!==f||l!==d||h!==g){let v=1-o;const p=c*f+l*d+h*g+u*m,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const T=Math.sqrt(_),b=Math.atan2(T,p*y);v=Math.sin(v*b)/T,o=Math.sin(o*b)/T}const x=o*y;if(c=c*v+f*x,l=l*v+d*x,h=h*v+g*x,u=u*v+m*x,v===1-o){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(t=0,e=0,n=0){$.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oa=new $,hc=new wn;class _e{constructor(t,e,n,i,r,a,o,c,l){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],m=i[0],v=i[3],p=i[6],y=i[1],_=i[4],x=i[7],T=i[2],b=i[5],P=i[8];return r[0]=a*m+o*y+c*T,r[3]=a*v+o*_+c*b,r[6]=a*p+o*x+c*P,r[1]=l*m+h*y+u*T,r[4]=l*v+h*_+u*b,r[7]=l*p+h*x+u*P,r[2]=f*m+d*y+g*T,r[5]=f*v+d*_+g*b,r[8]=f*p+d*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=u*m,t[1]=(i*l-h*n)*m,t[2]=(o*n-i*a)*m,t[3]=f*m,t[4]=(h*e-i*c)*m,t[5]=(i*r-o*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ba=new _e;function jh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ad(){const s=mr("canvas");return s.style.display="block",s}const uc={};function gr(s){s in uc||(uc[s]=!0,console.warn(s))}function od(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const fc=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){const s={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ii?da:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ks]:{primaries:t,whitePoint:n,transfer:da,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:t,whitePoint:n,transfer:Ne,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),s}const Ce=ld();function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ls;class cd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ls===void 0&&(ls=mr("canvas")),ls.width=t.width,ls.height=t.height;const i=ls.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hd=0;class kl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Va(i[a].image)):r.push(Va(i[a]))}else r=Va(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Va(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ud=0;const Ha=new $;class rn extends Hs{constructor(t=rn.DEFAULT_IMAGE,e=rn.DEFAULT_MAPPING,n=is,i=is,r=Cn,a=Li,o=Pn,c=si,l=rn.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Bn(),this.name="",this.source=new kl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ha).x}get height(){return this.source.getSize(Ha).y}get depth(){return this.source.getSize(Ha).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ua:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ua:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Vh;rn.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,i=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],m=c[2],v=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+v)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,x=(d+1)/2,T=(p+1)/2,b=(h+f)/4,P=(u+m)/4,I=(g+v)/4;return _>x&&_>T?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=b/n,r=P/n):x>T?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=b/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=P/r,i=I/r),this.set(n,i,r,e),this}let y=Math.sqrt((v-g)*(v-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(v-g)/y,this.y=(u-m)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fd extends Hs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const i={width:t,height:e,depth:n.depth},r=new rn(i);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new kl(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends fd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jh extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dd extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=In,this.minFilter=In,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Er.subVectors(this.max,Ys),cs.subVectors(t.a,Ys),hs.subVectors(t.b,Ys),us.subVectors(t.c,Ys),Si.subVectors(hs,cs),wi.subVectors(us,hs),Xi.subVectors(cs,us);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Xi.z,Xi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Xi.z,0,-Xi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Xi.y,Xi.x,0];return!Ga(e,cs,hs,us,Er)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,cs,hs,us,Er))?!1:(Tr.crossVectors(Si,wi),e=[Tr.x,Tr.y,Tr.z],Ga(e,cs,hs,us,Er))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const hi=[new $,new $,new $,new $,new $,new $,new $,new $],Hn=new $,wr=new Vi,cs=new $,hs=new $,us=new $,Si=new $,wi=new $,Xi=new $,Ys=new $,Er=new $,Tr=new $,qi=new $;function Ga(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qi.fromArray(s,r);const o=i.x*Math.abs(qi.x)+i.y*Math.abs(qi.y)+i.z*Math.abs(qi.z),c=t.dot(qi),l=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const pd=new Vi,Ks=new $,Wa=new $;class oi{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):pd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);const e=Ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Wa)),this.expandByPoint(Ks.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ui=new $,Xa=new $,Ar=new $,Ei=new $,qa=new $,Rr=new $,Ya=new $;class Mr{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xa.copy(t).add(e).multiplyScalar(.5),Ar.copy(e).sub(t).normalize(),Ei.copy(this.origin).sub(Xa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ar),o=Ei.dot(this.direction),c=-Ei.dot(Ar),l=Ei.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const m=1/h;u*=m,f*=m,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xa).addScaledVector(Ar,f),d}intersectSphere(t,e){ui.subVectors(t.center,this.origin);const n=ui.dot(this.direction),i=ui.dot(ui)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,i,r){qa.subVectors(e,t),Rr.subVectors(n,t),Ya.crossVectors(qa,Rr);let a=this.direction.dot(Ya),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,t);const c=o*this.direction.dot(Rr.crossVectors(Ei,Rr));if(c<0)return null;const l=o*this.direction.dot(qa.cross(Ei));if(l<0||c+l>a)return null;const h=-o*Ei.dot(Ya);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,i,r,a,o,c,l,h,u,f,d,g,m,v){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,f,d,g,m,v)}set(t,e,n,i,r,a,o,c,l,h,u,f,d,g,m,v){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=m,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,m=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-m*l,e[9]=-o*c,e[2]=m-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f+m*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=m+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f-m*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=m-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,m=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,m=o*l;e[0]=c*h,e[4]=m-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-m*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,m=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){const i=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ti.crossVectors(n,Tn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ti.crossVectors(n,Tn)),Ti.normalize(),Cr.crossVectors(Tn,Ti),i[0]=Ti.x,i[4]=Cr.x,i[8]=Tn.x,i[1]=Ti.y,i[5]=Cr.y,i[9]=Tn.y,i[2]=Ti.z,i[6]=Cr.z,i[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],m=n[6],v=n[10],p=n[14],y=n[3],_=n[7],x=n[11],T=n[15],b=i[0],P=i[4],I=i[8],w=i[12],M=i[1],k=i[5],X=i[9],st=i[13],ht=i[2],K=i[6],J=i[10],E=i[14],A=i[3],C=i[7],U=i[11],z=i[15];return r[0]=a*b+o*M+c*ht+l*A,r[4]=a*P+o*k+c*K+l*C,r[8]=a*I+o*X+c*J+l*U,r[12]=a*w+o*st+c*E+l*z,r[1]=h*b+u*M+f*ht+d*A,r[5]=h*P+u*k+f*K+d*C,r[9]=h*I+u*X+f*J+d*U,r[13]=h*w+u*st+f*E+d*z,r[2]=g*b+m*M+v*ht+p*A,r[6]=g*P+m*k+v*K+p*C,r[10]=g*I+m*X+v*J+p*U,r[14]=g*w+m*st+v*E+p*z,r[3]=y*b+_*M+x*ht+T*A,r[7]=y*P+_*k+x*K+T*C,r[11]=y*I+_*X+x*J+T*U,r[15]=y*w+_*st+x*E+T*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],m=t[7],v=t[11],p=t[15];return g*(+r*c*u-i*l*u-r*o*f+n*l*f+i*o*d-n*c*d)+m*(+e*c*d-e*l*f+r*a*f-i*a*d+i*l*h-r*c*h)+v*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*f+i*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],m=t[13],v=t[14],p=t[15],y=u*v*l-m*f*l+m*c*d-o*v*d-u*c*p+o*f*p,_=g*f*l-h*v*l-g*c*d+a*v*d+h*c*p-a*f*p,x=h*m*l-g*u*l+g*o*d-a*m*d-h*o*p+a*u*p,T=g*u*c-h*m*c-g*o*f+a*m*f+h*o*v-a*u*v,b=e*y+n*_+i*x+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/b;return t[0]=y*P,t[1]=(m*f*r-u*v*r-m*i*d+n*v*d+u*i*p-n*f*p)*P,t[2]=(o*v*r-m*c*r+m*i*l-n*v*l-o*i*p+n*c*p)*P,t[3]=(u*c*r-o*f*r-u*i*l+n*f*l+o*i*d-n*c*d)*P,t[4]=_*P,t[5]=(h*v*r-g*f*r+g*i*d-e*v*d-h*i*p+e*f*p)*P,t[6]=(g*c*r-a*v*r-g*i*l+e*v*l+a*i*p-e*c*p)*P,t[7]=(a*f*r-h*c*r+h*i*l-e*f*l-a*i*d+e*c*d)*P,t[8]=x*P,t[9]=(g*u*r-h*m*r-g*n*d+e*m*d+h*n*p-e*u*p)*P,t[10]=(a*m*r-g*o*r+g*n*l-e*m*l-a*n*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*P,t[12]=T*P,t[13]=(h*m*i-g*u*i+g*n*f-e*m*f-h*n*v+e*u*v)*P,t[14]=(g*o*i-a*m*i-g*n*c+e*m*c+a*n*v-e*o*v)*P,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*f+e*o*f)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,m=a*h,v=a*u,p=o*u,y=c*l,_=c*h,x=c*u,T=n.x,b=n.y,P=n.z;return i[0]=(1-(m+p))*T,i[1]=(d+x)*T,i[2]=(g-_)*T,i[3]=0,i[4]=(d-x)*b,i[5]=(1-(f+p))*b,i[6]=(v+y)*b,i[7]=0,i[8]=(g+_)*P,i[9]=(v-y)*P,i[10]=(1-(f+m))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=fs.set(i[0],i[1],i[2]).length();const a=fs.set(i[4],i[5],i[6]).length(),o=fs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Gn.copy(this);const l=1/r,h=1/a,u=1/o;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ei,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let g,m;if(c)g=r/(a-r),m=a*r/(a-r);else if(o===ei)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===pa)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ei,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let g,m;if(c)g=1/(a-r),m=a/(a-r);else if(o===ei)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===pa)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const fs=new $,Gn=new se,md=new $(0,0,0),gd=new $(1,1,1),Ti=new $,Cr=new $,Tn=new $,pc=new se,mc=new wn;class Dn{constructor(t=0,e=0,n=0,i=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mc.setFromEuler(this),this.setFromQuaternion(mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class zl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vd=0;const gc=new $,ds=new wn,fi=new se,Pr=new $,Zs=new $,xd=new $,_d=new wn,vc=new $(1,0,0),xc=new $(0,1,0),_c=new $(0,0,1),yc={type:"added"},yd={type:"removed"},ps={type:"childadded",child:null},Ka={type:"childremoved",child:null};class Ze extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new $,e=new Dn,n=new wn,i=new $(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new _e}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(_c,t)}translateOnAxis(t,e){return gc.copy(t).applyQuaternion(this.quaternion),this.position.add(gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(_c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Pr.copy(t):Pr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(Zs,Pr,this.up):fi.lookAt(Pr,Zs,this.up),this.quaternion.setFromRotationMatrix(fi),i&&(fi.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(fi),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yc),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yc),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ze.DEFAULT_UP=new $(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wn=new $,di=new $,Za=new $,pi=new $,ms=new $,gs=new $,Mc=new $,$a=new $,ja=new $,Ja=new $,Qa=new Re,to=new Re,eo=new Re;class Yn{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Wn.subVectors(t,e),i.cross(Wn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Wn.subVectors(i,e),di.subVectors(n,e),Za.subVectors(t,e);const a=Wn.dot(Wn),o=Wn.dot(di),c=Wn.dot(Za),l=di.dot(di),h=di.dot(Za),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pi.x),c.addScaledVector(a,pi.y),c.addScaledVector(o,pi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Qa.setScalar(0),to.setScalar(0),eo.setScalar(0),Qa.fromBufferAttribute(t,e),to.fromBufferAttribute(t,n),eo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(to,r.y),a.addScaledVector(eo,r.z),a}static isFrontFacing(t,e,n,i){return Wn.subVectors(n,e),di.subVectors(t,e),Wn.cross(di).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Wn.cross(di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Yn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ms.subVectors(i,n),gs.subVectors(r,n),$a.subVectors(t,n);const c=ms.dot($a),l=gs.dot($a);if(c<=0&&l<=0)return e.copy(n);ja.subVectors(t,i);const h=ms.dot(ja),u=gs.dot(ja);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ms,a);Ja.subVectors(t,r);const d=ms.dot(Ja),g=gs.dot(Ja);if(g>=0&&d<=g)return e.copy(r);const m=d*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(gs,o);const v=h*g-d*u;if(v<=0&&u-h>=0&&d-g>=0)return Mc.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Mc,o);const p=1/(v+m+f);return a=m*p,o=f*p,e.copy(n).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function no(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Ce.workingColorSpace){if(t=Nl(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=no(a,r,t+1/3),this.g=no(a,r,t),this.b=no(a,r,t-1/3)}return Ce.colorSpaceToWorking(this,i),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){const n=Qh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return Ce.workingToColorSpace(cn.copy(this),t),Math.round(xe(cn.r*255,0,255))*65536+Math.round(xe(cn.g*255,0,255))*256+Math.round(xe(cn.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(cn.copy(this),e);const n=cn.r,i=cn.g,r=cn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=hn){Ce.workingToColorSpace(cn.copy(this),t);const e=cn.r,n=cn.g,i=cn.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Ir);const n=or(Ai.h,Ir.h,e),i=or(Ai.s,Ir.s,e),r=or(Ai.l,Ir.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new Yt;Yt.NAMES=Qh;let Md=0;class Hi extends Hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Bn(),this.name="",this.type="Material",this.blending=Ps,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eo,this.blendDst=To,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=os,this.stencilZFail=os,this.stencilZPass=os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eo&&(n.blendSrc=this.blendSrc),this.blendDst!==To&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ri extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new $,Lr=new kt;let bd=0;class _n{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fl&&(t.usage=this.usage),t}}class tu extends _n{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class eu extends _n{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends _n{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sd=0;const kn=new se,io=new Ze,vs=new $,An=new Vi,$s=new Vi,en=new $;class Fe extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jh(t)?eu:tu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];$s.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(An.min,$s.min),An.expandByPoint(en),en.addVectors(An.max,$s.max),An.expandByPoint(en)):(An.expandByPoint($s.min),An.expandByPoint($s.max))}An.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)en.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(t,l),en.add(vs)),i=Math.max(i,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new $,c[I]=new $;const l=new $,h=new $,u=new $,f=new kt,d=new kt,g=new kt,m=new $,v=new $;function p(I,w,M){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const k=1/(d.x*g.y-g.x*d.y);isFinite(k)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(k),v.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(k),o[I].add(m),o[w].add(m),o[M].add(m),c[I].add(v),c[w].add(v),c[M].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,w=y.length;I<w;++I){const M=y[I],k=M.start,X=M.count;for(let st=k,ht=k+X;st<ht;st+=3)p(t.getX(st+0),t.getX(st+1),t.getX(st+2))}const _=new $,x=new $,T=new $,b=new $;function P(I){T.fromBufferAttribute(i,I),b.copy(T);const w=o[I];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(b,w);const k=x.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,k)}for(let I=0,w=y.length;I<w;++I){const M=y[I],k=M.start,X=M.count;for(let st=k,ht=k+X;st<ht;st+=3)P(t.getX(st+0)),P(t.getX(st+1)),P(t.getX(st+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new $,r=new $,a=new $,o=new $,c=new $,l=new $,h=new $,u=new $;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),m=t.getX(f+1),v=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,v),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let m=0,v=c.length;m<v;m++){o.isInterleavedBufferAttribute?d=c[m]*o.data.stride+o.offset:d=c[m]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new _n(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new se,Yi=new Mr,Dr=new oi,Sc=new $,Ur=new $,Nr=new $,kr=new $,so=new $,zr=new $,wc=new $,Fr=new $;class ue extends Ze{constructor(t=new Fe,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(so.fromBufferAttribute(u,t),a?zr.addScaledVector(so,h):zr.addScaledVector(so.sub(e),h))}e.add(zr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Dr.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Dr,Sc)===null||Yi.origin.distanceToSquared(Sc)>(t.far-t.near)**2))&&(bc.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){const v=f[g],p=a[v.materialIndex],y=Math.max(v.start,d.start),_=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let x=y,T=_;x<T;x+=3){const b=o.getX(x),P=o.getX(x+1),I=o.getX(x+2);i=Or(this,p,t,n,l,h,u,b,P,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let v=g,p=m;v<p;v+=3){const y=o.getX(v),_=o.getX(v+1),x=o.getX(v+2);i=Or(this,a,t,n,l,h,u,y,_,x),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){const v=f[g],p=a[v.materialIndex],y=Math.max(v.start,d.start),_=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let x=y,T=_;x<T;x+=3){const b=x,P=x+1,I=x+2;i=Or(this,p,t,n,l,h,u,b,P,I),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=v.materialIndex,e.push(i))}}else{const g=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let v=g,p=m;v<p;v+=3){const y=v,_=v+1,x=v+2;i=Or(this,a,t,n,l,h,u,y,_,x),i&&(i.faceIndex=Math.floor(v/3),e.push(i))}}}}function wd(s,t,e,n,i,r,a,o){let c;if(t.side===xn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Oi,o),c===null)return null;Fr.copy(o),Fr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Fr);return l<e.near||l>e.far?null:{distance:l,point:Fr.clone(),object:s}}function Or(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Ur),s.getVertexPosition(c,Nr),s.getVertexPosition(l,kr);const h=wd(s,t,e,n,Ur,Nr,kr,wc);if(h){const u=new $;Yn.getBarycoord(wc,Ur,Nr,kr,u),i&&(h.uv=Yn.getInterpolatedAttribute(i,o,c,l,u,new kt)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,o,c,l,u,new kt)),a&&(h.normal=Yn.getInterpolatedAttribute(a,o,c,l,u,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new $,materialIndex:0};Yn.getNormal(Ur,Nr,kr,f.normal),h.face=f,h.barycoord=u}return h}class Rn extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(m,v,p,y,_,x,T,b,P,I,w){const M=x/P,k=T/I,X=x/2,st=T/2,ht=b/2,K=P+1,J=I+1;let E=0,A=0;const C=new $;for(let U=0;U<J;U++){const z=U*k-st;for(let V=0;V<K;V++){const G=V*M-X;C[m]=G*y,C[v]=z*_,C[p]=ht,l.push(C.x,C.y,C.z),C[m]=0,C[v]=0,C[p]=b>0?1:-1,h.push(C.x,C.y,C.z),u.push(V/P),u.push(1-U/I),E+=1}}for(let U=0;U<I;U++)for(let z=0;z<P;z++){const V=f+z+K*U,G=f+z+K*(U+1),j=f+(z+1)+K*(U+1),rt=f+(z+1)+K*U;c.push(V,G,rt),c.push(G,j,rt),A+=6}o.addGroup(d,A,w),d+=A,f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function gn(s){const t={};for(let e=0;e<s.length;e++){const n=Fs(s[e]);for(const i in n)t[i]=n[i]}return t}function Ed(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function nu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const Td={clone:Fs,merge:gn};var Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class iu extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new $,Ec=new kt,Tc=new kt;class Mn extends iu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,Ec,Tc),e.subVectors(Tc,Ec)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xs=-90,_s=1;class Cd extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Mn(xs,_s,t,e);i.layers=this.layers,this.add(i);const r=new Mn(xs,_s,t,e);r.layers=this.layers,this.add(r);const a=new Mn(xs,_s,t,e);a.layers=this.layers,this.add(a);const o=new Mn(xs,_s,t,e);o.layers=this.layers,this.add(o);const c=new Mn(xs,_s,t,e);c.layers=this.layers,this.add(c);const l=new Mn(xs,_s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class su extends rn{constructor(t=[],e=Us,n,i,r,a,o,c,l,h){super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pd extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new su(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rn(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Ni});r.uniforms.tEquirect.value=e;const a=new ue(i,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=Cn),new Cd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Te extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Id={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const m of t.hand.values()){const v=e.getJointPose(m,n),p=this._getHandJoint(l,m);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Fl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new Fl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class dl extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class px{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new $;class ru{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),i=Ue(i,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ru(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ac=new $,Rc=new Re,Cc=new Re,Ld=new $,Pc=new se,Br=new $,ao=new oi,Ic=new se,oo=new Mr;class mx extends ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ic,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingBox.expandByPoint(Br)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Br),this.boundingSphere.expandByPoint(Br)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ao.copy(this.boundingSphere),ao.applyMatrix4(i),t.ray.intersectsSphere(ao)!==!1&&(Ic.copy(i).invert(),oo.copy(t.ray).applyMatrix4(Ic),!(this.boundingBox!==null&&oo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,oo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ic?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===If?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Rc.fromBufferAttribute(i.attributes.skinIndex,t),Cc.fromBufferAttribute(i.attributes.skinWeight,t),Ac.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Cc.getComponent(r);if(a!==0){const o=Rc.getComponent(r);Pc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Ld.copy(Ac).applyMatrix4(Pc),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Dd extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ra extends rn{constructor(t=null,e=1,n=1,i,r,a,o,c,l=In,h=In,u,f){super(null,a,o,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lc=new se,Ud=new se;class au{constructor(t=[],e=[]){this.uuid=Bn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new se;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:Ud;Lc.multiplyMatrices(o,e[r]),Lc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new au(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ra(e,t,t,Pn,Kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Dd),this.bones.push(a),this.boneInverses.push(new se().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class vr extends _n{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new se,Dc=new se,Vr=[],Uc=new Vi,Nd=new se,js=new ue,Js=new oi;class ni extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Uc.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Uc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Js.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ys),Dc.multiplyMatrices(n,ys),js.matrixWorld=Dc,js.raycast(t,Vr);for(let a=0,o=Vr.length;a<o;a++){const c=Vr[a];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ra(new Float32Array(i*this.count),i,this.count,Aa,Kn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lo=new $,kd=new $,zd=new _e;class Qi{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=lo.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(lo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zd.getNormalMatrix(t),i=this.coplanarPoint(lo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new oi,Fd=new kt(.5,.5),Hr=new $;class Ol{constructor(t=new Qi,e=new Qi,n=new Qi,i=new Qi,r=new Qi,a=new Qi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],m=r[9],v=r[10],p=r[11],y=r[12],_=r[13],x=r[14],T=r[15];if(i[0].setComponents(l-a,d-h,p-g,T-y).normalize(),i[1].setComponents(l+a,d+h,p+g,T+y).normalize(),i[2].setComponents(l+o,d+u,p+m,T+_).normalize(),i[3].setComponents(l-o,d-u,p-m,T-_).normalize(),n)i[4].setComponents(c,f,v,x).normalize(),i[5].setComponents(l-c,d-f,p-v,T-x).normalize();else if(i[4].setComponents(l-c,d-f,p-v,T-x).normalize(),e===ei)i[5].setComponents(l+c,d+f,p+v,T+x).normalize();else if(e===pa)i[5].setComponents(c,f,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){Ki.center.set(0,0,0);const e=Fd.distanceTo(t.center);return Ki.radius=.7071067811865476+e,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Hr.x=i.normal.x>0?t.max.x:t.min.x,Hr.y=i.normal.y>0?t.max.y:t.min.y,Hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Od extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ma=new $,ga=new $,Nc=new se,Qs=new Mr,Gr=new oi,co=new $,kc=new $;class ou extends Ze{constructor(t=new Fe,e=new Od){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)ma.fromBufferAttribute(e,i-1),ga.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=ma.distanceTo(ga);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Nc.copy(i).invert(),Qs.copy(t.ray).applyMatrix4(Nc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=d,v=g-1;m<v;m+=l){const p=h.getX(m),y=h.getX(m+1),_=Wr(this,t,Qs,c,p,y,m);_&&e.push(_)}if(this.isLineLoop){const m=h.getX(g-1),v=h.getX(d),p=Wr(this,t,Qs,c,m,v,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=d,v=g-1;m<v;m+=l){const p=Wr(this,t,Qs,c,m,m+1,m);p&&e.push(p)}if(this.isLineLoop){const m=Wr(this,t,Qs,c,g-1,d,g-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wr(s,t,e,n,i,r,a){const o=s.geometry.attributes.position;if(ma.fromBufferAttribute(o,i),ga.fromBufferAttribute(o,r),e.distanceSqToSegment(ma,ga,co,kc)>n)return;co.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(co);if(!(l<t.near||l>t.far))return{distance:l,point:kc.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const zc=new $,Fc=new $;class gx extends ou{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)zc.fromBufferAttribute(e,i),Fc.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zc.distanceTo(Fc);t.setAttribute("lineDistance",new le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vx extends ou{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Bd extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Oc=new se,pl=new Mr,Xr=new oi,qr=new $;class Vd extends Ze{constructor(t=new Fe,e=new Bd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Oc.copy(i).invert(),pl.copy(t.ray).applyMatrix4(Oc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,m=d;g<m;g++){const v=l.getX(g);qr.fromBufferAttribute(u,v),Bc(qr,v,c,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,m=d;g<m;g++)qr.fromBufferAttribute(u,g),Bc(qr,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bc(s,t,e,n,i,r,a){const o=pl.distanceSqToPoint(s);if(o<e){const c=new $;pl.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Hd extends rn{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lu extends rn{constructor(t,e,n=rs,i,r,a,o=In,c=In,l,h=dr,u=1){if(h!==dr&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cu extends rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class va extends Fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new $,h=new kt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class On extends Fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const m=[],v=n/2;let p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(d,2));function y(){const x=new $,T=new $;let b=0;const P=(e-t)/n;for(let I=0;I<=r;I++){const w=[],M=I/r,k=M*(e-t)+t;for(let X=0;X<=i;X++){const st=X/i,ht=st*c+o,K=Math.sin(ht),J=Math.cos(ht);T.x=k*K,T.y=-M*n+v,T.z=k*J,u.push(T.x,T.y,T.z),x.set(K,P,J).normalize(),f.push(x.x,x.y,x.z),d.push(st,1-M),w.push(g++)}m.push(w)}for(let I=0;I<i;I++)for(let w=0;w<r;w++){const M=m[w][I],k=m[w+1][I],X=m[w+1][I+1],st=m[w][I+1];(t>0||w!==0)&&(h.push(M,k,st),b+=3),(e>0||w!==r-1)&&(h.push(k,X,st),b+=3)}l.addGroup(p,b,0),p+=b}function _(x){const T=g,b=new kt,P=new $;let I=0;const w=x===!0?t:e,M=x===!0?1:-1;for(let X=1;X<=i;X++)u.push(0,v*M,0),f.push(0,M,0),d.push(.5,.5),g++;const k=g;for(let X=0;X<=i;X++){const ht=X/i*c+o,K=Math.cos(ht),J=Math.sin(ht);P.x=w*J,P.y=v*M,P.z=w*K,u.push(P.x,P.y,P.z),f.push(0,M,0),b.x=K*.5+.5,b.y=J*.5*M+.5,d.push(b.x,b.y),g++}for(let X=0;X<i;X++){const st=T+X,ht=k+X;x===!0?h.push(ht,ht+1,st):h.push(ht+1,ht,st),I+=3}l.addGroup(p,I,x===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Di extends On{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Di(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ca extends Fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const _=new $,x=new $,T=new $;for(let b=0;b<e.length;b+=3)d(e[b+0],_),d(e[b+1],x),d(e[b+2],T),c(_,x,T,y)}function c(y,_,x,T){const b=T+1,P=[];for(let I=0;I<=b;I++){P[I]=[];const w=y.clone().lerp(x,I/b),M=_.clone().lerp(x,I/b),k=b-I;for(let X=0;X<=k;X++)X===0&&I===b?P[I][X]=w:P[I][X]=w.clone().lerp(M,X/k)}for(let I=0;I<b;I++)for(let w=0;w<2*(b-I)-1;w++){const M=Math.floor(w/2);w%2===0?(f(P[I][M+1]),f(P[I+1][M]),f(P[I][M])):(f(P[I][M+1]),f(P[I+1][M+1]),f(P[I+1][M]))}}function l(y){const _=new $;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){const y=new $;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=v(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;a.push(x,1-T)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const _=a[y+0],x=a[y+2],T=a[y+4],b=Math.max(_,x,T),P=Math.min(_,x,T);b>.9&&P<.1&&(_<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const y=new $,_=new $,x=new $,T=new $,b=new kt,P=new kt,I=new kt;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),b.set(a[M+0],a[M+1]),P.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),T.copy(y).add(_).add(x).divideScalar(3);const k=v(T);m(b,M+0,y,k),m(P,M+2,_,k),m(I,M+4,x,k)}}function m(y,_,x,T){T<0&&y.x===1&&(a[_]=y.x-1),x.x===0&&x.z===0&&(a[_]=T/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.vertices,t.indices,t.radius,t.details)}}class li{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new kt:new $);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new $,i=[],r=[],a=[],o=new $,c=new se;for(let d=0;d<=t;d++){const g=d/t;i[d]=this.getTangentAt(g,new $)}r[0]=new $,a[0]=new $;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(xe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bl extends li{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new kt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Gd extends Bl{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Yr=new $,ho=new Vl,uo=new Vl,fo=new Vl;class hu extends li{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new $){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(Yr.subVectors(i[0],i[1]).add(i[0]),l=Yr);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Yr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),g<1e-4&&(g=m),v<1e-4&&(v=m),ho.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,m,v),uo.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,m,v),fo.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,m,v)}else this.curveType==="catmullrom"&&(ho.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),uo.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),fo.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ho.calc(c),uo.calc(c),fo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new $().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Vc(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function Wd(s,t){const e=1-s;return e*e*t}function Xd(s,t){return 2*(1-s)*s*t}function qd(s,t){return s*s*t}function lr(s,t,e,n){return Wd(s,t)+Xd(s,e)+qd(s,n)}function Yd(s,t){const e=1-s;return e*e*e*t}function Kd(s,t){const e=1-s;return 3*e*e*s*t}function Zd(s,t){return 3*(1-s)*s*s*t}function $d(s,t){return s*s*s*t}function cr(s,t,e,n,i){return Yd(s,t)+Kd(s,e)+Zd(s,n)+$d(s,i)}class uu extends li{constructor(t=new kt,e=new kt,n=new kt,i=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new kt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(t,i.x,r.x,a.x,o.x),cr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class jd extends li{constructor(t=new $,e=new $,n=new $,i=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new $){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(t,i.x,r.x,a.x,o.x),cr(t,i.y,r.y,a.y,o.y),cr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fu extends li{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jd extends li{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends li{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(lr(t,i.x,r.x,a.x),lr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qd extends li{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(lr(t,i.x,r.x,a.x),lr(t,i.y,r.y,a.y),lr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Vc(o,c.x,l.x,h.x,u.x),Vc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new kt().fromArray(i))}return this}}var ml=Object.freeze({__proto__:null,ArcCurve:Gd,CatmullRomCurve3:hu,CubicBezierCurve:uu,CubicBezierCurve3:jd,EllipseCurve:Bl,LineCurve:fu,LineCurve3:Jd,QuadraticBezierCurve:du,QuadraticBezierCurve3:Qd,SplineCurve:pu});class t0 extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ml[i.type]().fromJSON(i))}return this}}class Hc extends t0{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new fu(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new du(this.currentPoint.clone(),new kt(t,e),new kt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new uu(this.currentPoint.clone(),new kt(t,e),new kt(n,i),new kt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new pu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){const l=new Bl(t,e,n,i,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ki extends Hc{constructor(t){super(t),this.uuid=Bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Hc().fromJSON(i))}return this}}function e0(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=mu(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=a0(s,t,r,e)),s.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){const d=s[f],g=s[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return xr(r,a,e,o,c,l,0),a}function mu(s,t,e,n,i){let r;if(i===v0(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Gc(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Gc(a/n|0,s[a],s[a+1],r);return r&&Os(r,r.next)&&(yr(r),r=r.next),r}function as(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Os(e,e.next)||qe(e.prev,e,e.next)===0)){if(yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&u0(s,n,i,r);let o=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?i0(s,n,i,r):n0(s)){t.push(c.i,s.i,l.i),yr(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=s0(as(s),t),xr(s,t,e,n,i,r,2)):a===2&&r0(s,t,e,n,i,r):xr(as(s),t,e,n,i,r,1);break}}}function n0(s){const t=s.prev,e=s,n=s.next;if(qe(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(i,r,a),u=Math.min(o,c,l),f=Math.max(i,r,a),d=Math.max(o,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&sr(i,o,r,c,a,l,g.x,g.y)&&qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function i0(s,t,e,n){const i=s.prev,r=s,a=s.next;if(qe(i,r,a)>=0)return!1;const o=i.x,c=r.x,l=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),m=Math.max(o,c,l),v=Math.max(h,u,f),p=gl(d,g,t,e,n),y=gl(m,v,t,e,n);let _=s.prevZ,x=s.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=d&&_.x<=m&&_.y>=g&&_.y<=v&&_!==i&&_!==a&&sr(o,h,c,u,l,f,_.x,_.y)&&qe(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=m&&x.y>=g&&x.y<=v&&x!==i&&x!==a&&sr(o,h,c,u,l,f,x.x,x.y)&&qe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=m&&_.y>=g&&_.y<=v&&_!==i&&_!==a&&sr(o,h,c,u,l,f,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=m&&x.y>=g&&x.y<=v&&x!==i&&x!==a&&sr(o,h,c,u,l,f,x.x,x.y)&&qe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function s0(s,t){let e=s;do{const n=e.prev,i=e.next.next;!Os(n,i)&&vu(n,e,e.next,i)&&_r(n,i)&&_r(i,n)&&(t.push(n.i,e.i,i.i),yr(e),yr(e.next),e=s=i),e=e.next}while(e!==s);return as(e)}function r0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&p0(a,o)){let c=xu(a,o);a=as(a,a.next),c=as(c,c.next),xr(a,t,e,n,i,r,0),xr(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function a0(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=mu(s,o,c,n,!1);l===l.next&&(l.steiner=!0),i.push(d0(l))}i.sort(o0);for(let r=0;r<i.length;r++)e=l0(i[r],e);return e}function o0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function l0(s,t){const e=c0(s,t);if(!e)return t;const n=xu(e,s);return as(n,n.next),as(e,e.next)}function c0(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(Os(s,e))return e;do{if(Os(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&gu(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);_r(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&h0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function h0(s,t){return qe(s.prev,s,t.prev)<0&&qe(t.next,s,s.next)<0}function u0(s,t,e,n){let i=s;do i.z===0&&(i.z=gl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,f0(i)}function f0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function gl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function d0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gu(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function sr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&gu(s,t,e,n,i,r,a,o)}function p0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!m0(s,t)&&(_r(s,t)&&_r(t,s)&&g0(s,t)&&(qe(s.prev,s,t.prev)||qe(s,t.prev,t))||Os(s,t)&&qe(s.prev,s,s.next)>0&&qe(t.prev,t,t.next)>0)}function qe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Os(s,t){return s.x===t.x&&s.y===t.y}function vu(s,t,e,n){const i=Zr(qe(s,t,e)),r=Zr(qe(s,t,n)),a=Zr(qe(e,n,s)),o=Zr(qe(e,n,t));return!!(i!==r&&a!==o||i===0&&Kr(s,e,t)||r===0&&Kr(s,n,t)||a===0&&Kr(e,s,n)||o===0&&Kr(e,t,n))}function Kr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Zr(s){return s>0?1:s<0?-1:0}function m0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function _r(s,t){return qe(s.prev,s,s.next)<0?qe(s,t,s.next)>=0&&qe(s,s.prev,t)>=0:qe(s,t,s.prev)<0||qe(s,s.next,t)<0}function g0(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function xu(s,t){const e=vl(s.i,s.x,s.y),n=vl(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gc(s,t,e,n){const i=vl(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vl(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class x0{static triangulate(t,e,n=2){return e0(t,e,n)}}class ii{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ii.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Wc(t),Xc(n,t);let a=t.length;e.forEach(Wc);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Xc(n,e[c]);const o=x0.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Wc(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xc(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Pa extends Fe{constructor(t=new ki([new kt(.5,.5),new kt(-.5,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new le(i,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:_0;let _,x=!1,T,b,P,I;p&&(_=p.getSpacedPoints(h),x=!0,f=!1,T=p.computeFrenetFrames(h,!1),b=new $,P=new $,I=new $),f||(v=0,d=0,g=0,m=0);const w=o.extractPoints(l);let M=w.shape;const k=w.holes;if(!ii.isClockWise(M)){M=M.reverse();for(let lt=0,at=k.length;lt<at;lt++){const O=k[lt];ii.isClockWise(O)&&(k[lt]=O.reverse())}}function st(lt){const O=10000000000000001e-36;let Y=lt[0];for(let ft=1;ft<=lt.length;ft++){const ct=ft%lt.length,vt=lt[ct],Ot=vt.x-Y.x,Pt=vt.y-Y.y,N=Ot*Ot+Pt*Pt,R=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(Y.x),Math.abs(Y.y)),ut=O*R*R;if(N<=ut){lt.splice(ct,1),ft--;continue}Y=vt}}st(M),k.forEach(st);const ht=k.length,K=M;for(let lt=0;lt<ht;lt++){const at=k[lt];M=M.concat(at)}function J(lt,at,O){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(at,O)}const E=M.length;function A(lt,at,O){let Y,ft,ct;const vt=lt.x-at.x,Ot=lt.y-at.y,Pt=O.x-lt.x,N=O.y-lt.y,R=vt*vt+Ot*Ot,ut=vt*N-Ot*Pt;if(Math.abs(ut)>Number.EPSILON){const pt=Math.sqrt(R),Mt=Math.sqrt(Pt*Pt+N*N),gt=at.x-Ot/pt,Ht=at.y+vt/pt,At=O.x-N/Mt,Ut=O.y+Pt/Mt,Gt=((At-gt)*N-(Ut-Ht)*Pt)/(vt*N-Ot*Pt);Y=gt+vt*Gt-lt.x,ft=Ht+Ot*Gt-lt.y;const bt=Y*Y+ft*ft;if(bt<=2)return new kt(Y,ft);ct=Math.sqrt(bt/2)}else{let pt=!1;vt>Number.EPSILON?Pt>Number.EPSILON&&(pt=!0):vt<-Number.EPSILON?Pt<-Number.EPSILON&&(pt=!0):Math.sign(Ot)===Math.sign(N)&&(pt=!0),pt?(Y=-Ot,ft=vt,ct=Math.sqrt(R)):(Y=vt,ft=Ot,ct=Math.sqrt(R/2))}return new kt(Y/ct,ft/ct)}const C=[];for(let lt=0,at=K.length,O=at-1,Y=lt+1;lt<at;lt++,O++,Y++)O===at&&(O=0),Y===at&&(Y=0),C[lt]=A(K[lt],K[O],K[Y]);const U=[];let z,V=C.concat();for(let lt=0,at=ht;lt<at;lt++){const O=k[lt];z=[];for(let Y=0,ft=O.length,ct=ft-1,vt=Y+1;Y<ft;Y++,ct++,vt++)ct===ft&&(ct=0),vt===ft&&(vt=0),z[Y]=A(O[Y],O[ct],O[vt]);U.push(z),V=V.concat(z)}let G;if(v===0)G=ii.triangulateShape(K,k);else{const lt=[],at=[];for(let O=0;O<v;O++){const Y=O/v,ft=d*Math.cos(Y*Math.PI/2),ct=g*Math.sin(Y*Math.PI/2)+m;for(let vt=0,Ot=K.length;vt<Ot;vt++){const Pt=J(K[vt],C[vt],ct);D(Pt.x,Pt.y,-ft),Y===0&&lt.push(Pt)}for(let vt=0,Ot=ht;vt<Ot;vt++){const Pt=k[vt];z=U[vt];const N=[];for(let R=0,ut=Pt.length;R<ut;R++){const pt=J(Pt[R],z[R],ct);D(pt.x,pt.y,-ft),Y===0&&N.push(pt)}Y===0&&at.push(N)}}G=ii.triangulateShape(lt,at)}const j=G.length,rt=g+m;for(let lt=0;lt<E;lt++){const at=f?J(M[lt],V[lt],rt):M[lt];x?(P.copy(T.normals[0]).multiplyScalar(at.x),b.copy(T.binormals[0]).multiplyScalar(at.y),I.copy(_[0]).add(P).add(b),D(I.x,I.y,I.z)):D(at.x,at.y,0)}for(let lt=1;lt<=h;lt++)for(let at=0;at<E;at++){const O=f?J(M[at],V[at],rt):M[at];x?(P.copy(T.normals[lt]).multiplyScalar(O.x),b.copy(T.binormals[lt]).multiplyScalar(O.y),I.copy(_[lt]).add(P).add(b),D(I.x,I.y,I.z)):D(O.x,O.y,u/h*lt)}for(let lt=v-1;lt>=0;lt--){const at=lt/v,O=d*Math.cos(at*Math.PI/2),Y=g*Math.sin(at*Math.PI/2)+m;for(let ft=0,ct=K.length;ft<ct;ft++){const vt=J(K[ft],C[ft],Y);D(vt.x,vt.y,u+O)}for(let ft=0,ct=k.length;ft<ct;ft++){const vt=k[ft];z=U[ft];for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++){const N=J(vt[Ot],z[Ot],Y);x?D(N.x,N.y+_[h-1].y,_[h-1].x+O):D(N.x,N.y,u+O)}}}F(),q();function F(){const lt=i.length/3;if(f){let at=0,O=E*at;for(let Y=0;Y<j;Y++){const ft=G[Y];it(ft[2]+O,ft[1]+O,ft[0]+O)}at=h+v*2,O=E*at;for(let Y=0;Y<j;Y++){const ft=G[Y];it(ft[0]+O,ft[1]+O,ft[2]+O)}}else{for(let at=0;at<j;at++){const O=G[at];it(O[2],O[1],O[0])}for(let at=0;at<j;at++){const O=G[at];it(O[0]+E*h,O[1]+E*h,O[2]+E*h)}}n.addGroup(lt,i.length/3-lt,0)}function q(){const lt=i.length/3;let at=0;Z(K,at),at+=K.length;for(let O=0,Y=k.length;O<Y;O++){const ft=k[O];Z(ft,at),at+=ft.length}n.addGroup(lt,i.length/3-lt,1)}function Z(lt,at){let O=lt.length;for(;--O>=0;){const Y=O;let ft=O-1;ft<0&&(ft=lt.length-1);for(let ct=0,vt=h+v*2;ct<vt;ct++){const Ot=E*ct,Pt=E*(ct+1),N=at+Y+Ot,R=at+ft+Ot,ut=at+ft+Pt,pt=at+Y+Pt;dt(N,R,ut,pt)}}}function D(lt,at,O){c.push(lt),c.push(at),c.push(O)}function it(lt,at,O){mt(lt),mt(at),mt(O);const Y=i.length/3,ft=y.generateTopUV(n,i,Y-3,Y-2,Y-1);L(ft[0]),L(ft[1]),L(ft[2])}function dt(lt,at,O,Y){mt(lt),mt(at),mt(Y),mt(at),mt(O),mt(Y);const ft=i.length/3,ct=y.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);L(ct[0]),L(ct[1]),L(ct[3]),L(ct[1]),L(ct[2]),L(ct[3])}function mt(lt){i.push(c[lt*3+0]),i.push(c[lt*3+1]),i.push(c[lt*3+2])}function L(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return y0(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ml[i.type]().fromJSON(i)),new Pa(n,t.options)}}const _0={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new kt(r,a),new kt(o,c),new kt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],m=t[r*3],v=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new kt(a,1-c),new kt(l,1-u),new kt(f,1-g),new kt(m,1-p)]:[new kt(o,1-c),new kt(h,1-u),new kt(d,1-g),new kt(v,1-p)]}};function y0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class zi extends Ca{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zi(t.radius,t.detail)}}class Hl extends Fe{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=xe(i,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new $,f=new kt,d=new $,g=new $,m=new $;let v=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:v=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-v,d.z=p*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:v=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-v,d.z=p*0,g.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(g)}for(let y=0;y<=e;y++){const _=n+y*h*i,x=Math.sin(_),T=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*x,u.y=t[b].y,u.z=t[b].x*T,a.push(u.x,u.y,u.z),f.x=y/e,f.y=b/(t.length-1),o.push(f.x,f.y);const P=c[3*b+0]*x,I=c[3*b+1],w=c[3*b+0]*T;l.push(P,I,w)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,T=x,b=x+t.length,P=x+t.length+1,I=x+1;r.push(T,b,I),r.push(P,I,b)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.points,t.segments,t.phiStart,t.phiLength)}}class xa extends Ca{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xa(t.radius,t.detail)}}class bn extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],m=[],v=[];for(let p=0;p<h;p++){const y=p*f-a;for(let _=0;_<l;_++){const x=_*u-r;g.push(x,-y,0),m.push(0,0,1),v.push(_/o),v.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const _=y+l*p,x=y+l*(p+1),T=y+1+l*(p+1),b=y+1+l*p;d.push(_,x,b),d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gl extends Fe{constructor(t=new ki([new kt(0,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],a=[];let o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new le(i,3)),this.setAttribute("normal",new le(r,3)),this.setAttribute("uv",new le(a,2));function l(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const g=f.holes;ii.isClockWise(d)===!1&&(d=d.reverse());for(let v=0,p=g.length;v<p;v++){const y=g[v];ii.isClockWise(y)===!0&&(g[v]=y.reverse())}const m=ii.triangulateShape(d,g);for(let v=0,p=g.length;v<p;v++){const y=g[v];d=d.concat(y)}for(let v=0,p=d.length;v<p;v++){const y=d[v];i.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let v=0,p=m.length;v<p;v++){const y=m[v],_=y[0]+u,x=y[1]+u,T=y[2]+u;n.push(_,x,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return M0(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const a=e[t.shapes[i]];n.push(a)}return new Gl(n,t.curveSegments)}}function M0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class ai extends Fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new $,f=new $,d=[],g=[],m=[],v=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&a===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const b=T/e;u.x=-t*Math.cos(i+b*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+b*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),v.push(b+x,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const _=h[p][y+1],x=h[p][y],T=h[p+1][y],b=h[p+1][y+1];(p!==0||a>0)&&d.push(_,x,b),(p!==n-1||c<Math.PI)&&d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Be extends Fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new $,u=new $,f=new $;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){const m=g/i*r,v=d/n*Math.PI*2;u.x=(t+e*Math.cos(v))*Math.cos(m),u.y=(t+e*Math.cos(v))*Math.sin(m),u.z=e*Math.sin(v),o.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){const m=(i+1)*d+g-1,v=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,y=(i+1)*d+g;a.push(m,v,y),a.push(v,p,y)}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Pe extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xx extends Pe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class qc extends Hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class b0 extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class S0 extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function $r(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function w0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function E0(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Yc(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let c=0;c!==t;++c)i[a++]=s[o+c]}return i}function _u(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}class Ia{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class T0 extends Ia{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case rc:r=t,o=2*e-n;break;case ac:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rc:a=t,c=2*n-e;break;case ac:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),m=g*g,v=m*g,p=-f*v+2*f*m-f*g,y=(1+f)*v+(-1.5-2*f)*m+(-.5+f)*g+1,_=(-1-d)*v+(1.5+d)*m+.5*g,x=d*v-d*m;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+y*a[l+T]+_*a[c+T]+x*a[u+T];return r}}class A0 extends Ia{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}}class R0 extends Ia{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Zn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$r(e,this.TimeBufferType),this.values=$r(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$r(t.times,Array),values:$r(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new R0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new A0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new T0(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&w0(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===za,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{const u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){const m=e[u+g];if(m!==e[f+g]||m!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=ul;class Gs extends Zn{constructor(t,e,n){super(t,e,n)}}Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=fa;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class yu extends Zn{constructor(t,e,n,i){super(t,e,n,i)}}yu.prototype.ValueTypeName="color";class _a extends Zn{constructor(t,e,n,i){super(t,e,n,i)}}_a.prototype.ValueTypeName="number";class C0 extends Ia{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e);let l=t*o;for(let h=l+o;l!==h;l+=4)wn.slerpFlat(r,0,a,l-o,a,l,c);return r}}class La extends Zn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new C0(this.times,this.values,this.getValueSize(),t)}}La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;class Ws extends Zn{constructor(t,e,n){super(t,e,n)}}Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=fa;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class ya extends Zn{constructor(t,e,n,i){super(t,e,n,i)}}ya.prototype.ValueTypeName="vector";class _x{constructor(t="",e=-1,n=[],i=Df){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(I0(n[a]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,a=n.length;r!==a;++r)e.push(Zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=E0(c);c=Yc(c,1,h),l=Yc(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new _a(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,g,m){if(d.length!==0){const v=[],p=[];_u(d,v,p,g),v.length!==0&&m.push(new u(f,v,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let m=0;m<f[g].morphTargets.length;m++)d[f[g].morphTargets[m]]=-1;for(const m in d){const v=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){const _=f[g];v.push(_.time),p.push(_.morphTarget===m?1:0)}i.push(new _a(".morphTargetInfluence["+m+"]",v,p))}c=d.length*a}else{const d=".bones["+e[u].name+"]";n(ya,d+".position",f,"pos",i),n(La,d+".quaternion",f,"rot",i),n(ya,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function P0(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _a;case"vector":case"vector2":case"vector3":case"vector4":return ya;case"color":return yu;case"quaternion":return La;case"bool":case"boolean":return Gs;case"string":return Ws}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function I0(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=P0(s.type);if(s.times===void 0){const e=[],n=[];_u(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const _i={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class L0{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const D0=new L0;class br{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}br.DEFAULT_MATERIAL_NAME="__DEFAULT";const mi={};class U0 extends Error{constructor(t,e){super(t),this.response=e}}class yx extends br{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=_i.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(mi[t]!==void 0){mi[t].push({onLoad:e,onProgress:n,onError:i});return}mi[t]=[],mi[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=mi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let m=0;const v=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:x})=>{if(_)p.close();else{m+=x.byteLength;const T=new ProgressEvent("progress",{lengthComputable:g,loaded:m,total:d});for(let b=0,P=h.length;b<P;b++){const I=h[b];I.onProgress&&I.onProgress(T)}p.enqueue(x),y()}},_=>{p.error(_)})}}});return new Response(v)}else throw new U0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{_i.add(`file:${t}`,l);const h=mi[t];delete mi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=mi[t];if(h===void 0)throw this.manager.itemError(t),l;delete mi[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ms=new WeakMap;class N0 extends br{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=_i.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Ms.get(a);u===void 0&&(u=[],Ms.set(a,u)),u.push({onLoad:e,onError:i})}return a}const o=mr("img");function c(){h(),e&&e(this);const u=Ms.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Ms.delete(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),_i.remove(`image:${t}`);const f=Ms.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_i.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class Mx extends br{constructor(t){super(t)}load(t,e,n,i){const r=new rn,a=new N0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Da extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class k0 extends Da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const po=new se,Kc=new $,Zc=new $;class Wl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kc),Zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zc),e.updateMatrixWorld(),po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(po,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class z0 extends Wl{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=zs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class bx extends Da{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new z0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const $c=new se,tr=new $,mo=new $;class F0 extends Wl{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new $(1,0,0),new $(-1,0,0),new $(0,0,1),new $(0,0,-1),new $(0,1,0),new $(0,-1,0)],this._cubeUps=[new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,1,0),new $(0,0,1),new $(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),mo.copy(n.position),mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(mo),n.updateMatrixWorld(),i.makeTranslation(-tr.x,-tr.y,-tr.z),$c.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c,n.coordinateSystem,n.reversedDepth)}}class Sx extends Da{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new F0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xl extends iu{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class O0 extends Wl{constructor(){super(new Xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class B0 extends Da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new O0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wx{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Mu extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const go=new WeakMap;class Ex extends br{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=_i.get(`image-bitmap:${t}`);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{if(go.has(a)===!0)i&&i(go.get(a)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(l),r.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return _i.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),go.set(c,l),_i.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});_i.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class V0 extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ql="\\[\\]\\.:\\/",H0=new RegExp("["+ql+"]","g"),Yl="[^"+ql+"]",G0="[^"+ql.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",Yl),X0=/(WCOD+)?/.source.replace("WCOD",G0),q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),K0=new RegExp("^"+W0+X0+q0+Y0+"$"),Z0=["material","materials","bones","map"];class $0{constructor(t,e,n){const i=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ke{constructor(t,e,n){this.path=e,this.parsedPath=n||ke.parseTrackName(e),this.node=ke.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ke.Composite(t,e,n):new ke(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H0,"")}static parseTrackName(t){const e=K0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=ke.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ke.Composite=$0;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const jc=new se;class bu{constructor(t,e,n=0,i=1/0){this.ray=new Mr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new zl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(t,e=!0,n=[]){return xl(t,this,n,e),n.sort(Jc),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)xl(t[i],this,n,e);return n.sort(Jc),n}}function Jc(s,t){return s.distance-t.distance}function xl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)xl(r[a],t,e,!0)}}class Tx{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Su{constructor(t,e,n,i){Su.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}}const Qc=new kt;class Ax{constructor(t=new kt(1/0,1/0),e=new kt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}function j0(s,t){const e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function J0(s,t){const e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Q0(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function _l(s,t,e,n){const i=tp(n);switch(e){case qh:return s*t;case Aa:return s*t/i.components*i.byteLength;case Il:return s*t/i.components*i.byteLength;case Kh:return s*t*2/i.components*i.byteLength;case Ll:return s*t*2/i.components*i.byteLength;case Yh:return s*t*3/i.components*i.byteLength;case Pn:return s*t*4/i.components*i.byteLength;case Dl:return s*t*4/i.components*i.byteLength;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ra:case aa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fo:case Bo:return Math.max(s,16)*Math.max(t,8)/4;case zo:case Oo:return Math.max(s,8)*Math.max(t,8)/2;case Vo:case Ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case qo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case jo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case al:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ol:case ll:return Math.ceil(s/4)*Math.ceil(t/4)*8;case cl:case hl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function tp(s){switch(s){case si:case Hh:return{byteLength:1,components:1};case ur:case Gh:case Vs:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case rs:case Rl:case Kn:return{byteLength:4,components:1};case Wh:case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}class Rx{static contain(t,e){return j0(t,e)}static cover(t,e){return J0(t,e)}static fill(t){return Q0(t)}static getByteLength(t,e,n,i){return _l(t,e,n,i)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);function wu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ep(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],m=u[d];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const m=u[d];s.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ip=`#ifdef USE_ALPHAHASH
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
#endif`,sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lp=`#ifdef USE_AOMAP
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
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mp=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ep=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ap=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gp=`#ifdef USE_GRADIENTMAP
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
}`,Wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Kp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,tm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,em=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,um=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Bm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$m=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,vg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_g=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,bg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sg=`#define PHONG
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
}`,wg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Eg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cg=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dg=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:np,alphahash_pars_fragment:ip,alphamap_fragment:sp,alphamap_pars_fragment:rp,alphatest_fragment:ap,alphatest_pars_fragment:op,aomap_fragment:lp,aomap_pars_fragment:cp,batching_pars_vertex:hp,batching_vertex:up,begin_vertex:fp,beginnormal_vertex:dp,bsdfs:pp,iridescence_fragment:mp,bumpmap_pars_fragment:gp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:_p,clipping_planes_vertex:yp,color_fragment:Mp,color_pars_fragment:bp,color_pars_vertex:Sp,color_vertex:wp,common:Ep,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Ap,displacementmap_pars_vertex:Rp,displacementmap_vertex:Cp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Ip,colorspace_fragment:Lp,colorspace_pars_fragment:Dp,envmap_fragment:Up,envmap_common_pars_fragment:Np,envmap_pars_fragment:kp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Kp,envmap_vertex:Fp,fog_vertex:Op,fog_pars_vertex:Bp,fog_fragment:Vp,fog_pars_fragment:Hp,gradientmap_pars_fragment:Gp,lightmap_pars_fragment:Wp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:qp,lights_pars_begin:Yp,lights_toon_fragment:Zp,lights_toon_pars_fragment:$p,lights_phong_fragment:jp,lights_phong_pars_fragment:Jp,lights_physical_fragment:Qp,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,logdepthbuf_fragment:sm,logdepthbuf_pars_fragment:rm,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:om,map_fragment:lm,map_pars_fragment:cm,map_particle_fragment:hm,map_particle_pars_fragment:um,metalnessmap_fragment:fm,metalnessmap_pars_fragment:dm,morphinstance_vertex:pm,morphcolor_vertex:mm,morphnormal_vertex:gm,morphtarget_pars_vertex:vm,morphtarget_vertex:xm,normal_fragment_begin:_m,normal_fragment_maps:ym,normal_pars_fragment:Mm,normal_pars_vertex:bm,normal_vertex:Sm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Em,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Am,iridescence_pars_fragment:Rm,opaque_fragment:Cm,packing:Pm,premultiplied_alpha_fragment:Im,project_vertex:Lm,dithering_fragment:Dm,dithering_pars_fragment:Um,roughnessmap_fragment:Nm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Fm,shadowmap_vertex:Om,shadowmask_pars_fragment:Bm,skinbase_vertex:Vm,skinning_pars_vertex:Hm,skinning_vertex:Gm,skinnormal_vertex:Wm,specularmap_fragment:Xm,specularmap_pars_fragment:qm,tonemapping_fragment:Ym,tonemapping_pars_fragment:Km,transmission_fragment:Zm,transmission_pars_fragment:$m,uv_pars_fragment:jm,uv_pars_vertex:Jm,uv_vertex:Qm,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:og,depth_frag:lg,distanceRGBA_vert:cg,distanceRGBA_frag:hg,equirect_vert:ug,equirect_frag:fg,linedashed_vert:dg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:vg,meshlambert_frag:xg,meshmatcap_vert:_g,meshmatcap_frag:yg,meshnormal_vert:Mg,meshnormal_frag:bg,meshphong_vert:Sg,meshphong_frag:wg,meshphysical_vert:Eg,meshphysical_frag:Tg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Pg,shadow_vert:Ig,shadow_frag:Lg,sprite_vert:Dg,sprite_frag:Ug},Xt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Qn={basic:{uniforms:gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:gn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:gn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:gn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:gn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:gn([Xt.points,Xt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:gn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:gn([Xt.common,Xt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:gn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:gn([Xt.sprite,Xt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:gn([Xt.common,Xt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:gn([Xt.lights,Xt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Qn.physical={uniforms:gn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const jr={r:0,b:0,g:0},Zi=new Dn,Ng=new se;function kg(s,t,e,n,i,r,a){const o=new Yt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?e:t).get(x)),x}function m(_){let x=!1;const T=g(_);T===null?p(o,c):T&&T.isColor&&(p(T,1),x=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(_,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Ta)?(h===void 0&&(h=new ue(new Rn(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Fs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Zi.copy(x.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Zi)),h.material.toneMapped=Ce.getTransfer(T.colorSpace)!==Ne,(u!==T||f!==T.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ue(new bn(2,2),new Sn({name:"BackgroundMaterial",uniforms:Fs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(T.colorSpace)!==Ne,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(jr,nu(s)),n.buffers.color.setClear(jr.r,jr.g,jr.b,x,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,x=1){o.set(_),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:m,addToRenderList:v,dispose:y}}function zg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(M,k,X,st,ht){let K=!1;const J=u(st,X,k);r!==J&&(r=J,l(r.object)),K=d(M,st,X,ht),K&&g(M,st,X,ht),ht!==null&&t.update(ht,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,x(M,k,X,st),ht!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,k,X){const st=X.wireframe===!0;let ht=n[M.id];ht===void 0&&(ht={},n[M.id]=ht);let K=ht[k.id];K===void 0&&(K={},ht[k.id]=K);let J=K[st];return J===void 0&&(J=f(c()),K[st]=J),J}function f(M){const k=[],X=[],st=[];for(let ht=0;ht<e;ht++)k[ht]=0,X[ht]=0,st[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:X,attributeDivisors:st,object:M,attributes:{},index:null}}function d(M,k,X,st){const ht=r.attributes,K=k.attributes;let J=0;const E=X.getAttributes();for(const A in E)if(E[A].location>=0){const U=ht[A];let z=K[A];if(z===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(z=M.instanceColor)),U===void 0||U.attribute!==z||z&&U.data!==z.data)return!0;J++}return r.attributesNum!==J||r.index!==st}function g(M,k,X,st){const ht={},K=k.attributes;let J=0;const E=X.getAttributes();for(const A in E)if(E[A].location>=0){let U=K[A];U===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(U=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(U=M.instanceColor));const z={};z.attribute=U,U&&U.data&&(z.data=U.data),ht[A]=z,J++}r.attributes=ht,r.attributesNum=J,r.index=st}function m(){const M=r.newAttributes;for(let k=0,X=M.length;k<X;k++)M[k]=0}function v(M){p(M,0)}function p(M,k){const X=r.newAttributes,st=r.enabledAttributes,ht=r.attributeDivisors;X[M]=1,st[M]===0&&(s.enableVertexAttribArray(M),st[M]=1),ht[M]!==k&&(s.vertexAttribDivisor(M,k),ht[M]=k)}function y(){const M=r.newAttributes,k=r.enabledAttributes;for(let X=0,st=k.length;X<st;X++)k[X]!==M[X]&&(s.disableVertexAttribArray(X),k[X]=0)}function _(M,k,X,st,ht,K,J){J===!0?s.vertexAttribIPointer(M,k,X,ht,K):s.vertexAttribPointer(M,k,X,st,ht,K)}function x(M,k,X,st){m();const ht=st.attributes,K=X.getAttributes(),J=k.defaultAttributeValues;for(const E in K){const A=K[E];if(A.location>=0){let C=ht[E];if(C===void 0&&(E==="instanceMatrix"&&M.instanceMatrix&&(C=M.instanceMatrix),E==="instanceColor"&&M.instanceColor&&(C=M.instanceColor)),C!==void 0){const U=C.normalized,z=C.itemSize,V=t.get(C);if(V===void 0)continue;const G=V.buffer,j=V.type,rt=V.bytesPerElement,F=j===s.INT||j===s.UNSIGNED_INT||C.gpuType===Rl;if(C.isInterleavedBufferAttribute){const q=C.data,Z=q.stride,D=C.offset;if(q.isInstancedInterleavedBuffer){for(let it=0;it<A.locationSize;it++)p(A.location+it,q.meshPerAttribute);M.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let it=0;it<A.locationSize;it++)v(A.location+it);s.bindBuffer(s.ARRAY_BUFFER,G);for(let it=0;it<A.locationSize;it++)_(A.location+it,z/A.locationSize,j,U,Z*rt,(D+z/A.locationSize*it)*rt,F)}else{if(C.isInstancedBufferAttribute){for(let q=0;q<A.locationSize;q++)p(A.location+q,C.meshPerAttribute);M.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let q=0;q<A.locationSize;q++)v(A.location+q);s.bindBuffer(s.ARRAY_BUFFER,G);for(let q=0;q<A.locationSize;q++)_(A.location+q,z/A.locationSize,j,U,z*rt,z/A.locationSize*q*rt,F)}}else if(J!==void 0){const U=J[E];if(U!==void 0)switch(U.length){case 2:s.vertexAttrib2fv(A.location,U);break;case 3:s.vertexAttrib3fv(A.location,U);break;case 4:s.vertexAttrib4fv(A.location,U);break;default:s.vertexAttrib1fv(A.location,U)}}}}y()}function T(){I();for(const M in n){const k=n[M];for(const X in k){const st=k[X];for(const ht in st)h(st[ht].object),delete st[ht];delete k[X]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;const k=n[M.id];for(const X in k){const st=k[X];for(const ht in st)h(st[ht].object),delete st[ht];delete k[X]}delete n[M.id]}function P(M){for(const k in n){const X=n[k];if(X[M.id]===void 0)continue;const st=X[M.id];for(const ht in st)h(st[ht].object),delete st[ht];delete X[M.id]}}function I(){w(),a=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:P,initAttributes:m,enableAttribute:v,disableUnusedAttributes:y}}function Fg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m]*f[m];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Og(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==Pn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const I=P===Vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==si&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Kn&&!I)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function Bg(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Qi,o=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,m=u.clipIntersection,v=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!v)r?h(null):l();else{const y=r?0:n,_=y*4;let x=p.clippingState||null;c.value=x,x=h(g,f,_,d);for(let T=0;T!==_;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const m=u!==null?u.length:0;let v=null;if(m!==0){if(v=c.value,g!==!0||v===null){const p=d+m*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(v===null||v.length<p)&&(v=new Float32Array(p));for(let _=0,x=d;_!==m;++_,x+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(v,x),v[x+3]=a.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,v}}function Vg(s){let t=new WeakMap;function e(a,o){return o===Uo?a.mapping=Us:o===No&&(a.mapping=Ns),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Uo||o===No)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Pd(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Rs=4,th=[.125,.215,.35,.446,.526,.582],ns=20,vo=new Xl,eh=new Yt;let xo=null,_o=0,yo=0,Mo=!1;const ts=(1+Math.sqrt(5))/2,bs=1/ts,nh=[new $(-ts,bs,0),new $(ts,bs,0),new $(-bs,0,ts),new $(bs,0,ts),new $(0,ts,-bs),new $(0,ts,bs),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)],Hg=new $;class yl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=Hg}=r;xo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xo,_o,yo),this._renderer.xr.enabled=Mo,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Vs,format:Pn,colorSpace:ks,depthBuffer:!1},i=ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=Wg(r,t,e)}return i}_compileMaterial(t){const e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,vo)}_sceneToCubeUV(t,e,n,i,r){const c=new Mn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(eh),u.toneMapping=yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));const m=new ri({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),v=new ue(new Rn,m);let p=!1;const y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,p=!0):(m.color.copy(eh),p=!0);for(let _=0;_<6;_++){const x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const T=this._cubeSize;Jr(i,x*T,_>2?T:0,T,T),u.setRenderTarget(i),p&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Us||t.mapping===Ns;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sh());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Jr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,vo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nh[(i-r-1)%nh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ue(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ns-1),m=r/g,v=isFinite(r)?1+Math.floor(h*m):ns;v>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ns}`);const p=[];let y=0;for(let P=0;P<ns;++P){const I=P/m,w=Math.exp(-I*I/2);p.push(w),P===0?y+=w:P<v&&(y+=2*w)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const x=this._sizeLods[i],T=3*x*(i>_-Rs?i-_+Rs:0),b=4*(this._cubeSize-x);Jr(e,T,b,3*x,2*x),c.setRenderTarget(e),c.render(u,vo)}}function Gg(s){const t=[],e=[],n=[];let i=s;const r=s-Rs+1+th.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Rs?c=th[a-s+Rs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,m=3,v=2,p=1,y=new Float32Array(m*g*d),_=new Float32Array(v*g*d),x=new Float32Array(p*g*d);for(let b=0;b<d;b++){const P=b%3*2/3-1,I=b>2?0:-1,w=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];y.set(w,m*g*b),_.set(f,v*g*b);const M=[b,b,b,b,b,b];x.set(M,p*g*b)}const T=new Fe;T.setAttribute("position",new _n(y,m)),T.setAttribute("uv",new _n(_,v)),T.setAttribute("faceIndex",new _n(x,p)),t.push(T),i>Rs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ih(s,t,e){const n=new Bi(s,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Wg(s,t,e){const n=new Float32Array(ns),i=new $(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function sh(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function rh(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Kl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xg(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Uo||c===No,h=c===Us||c===Ns;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new yl(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new yl(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function qg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Yg(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let m=0;if(d!==null){const y=d.array;m=d.version;for(let _=0,x=y.length;_<x;_+=3){const T=y[_+0],b=y[_+1],P=y[_+2];f.push(T,b,b,P,P,T)}}else if(g!==void 0){const y=g.array;m=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const T=_+0,b=_+1,P=_+2;f.push(T,b,b,P,P,T)}}else return;const v=new(jh(f)?eu:tu)(f,1);v.version=m;const p=r.get(u);p&&t.remove(p),r.set(u,v)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Kg(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let v=0;for(let p=0;p<g;p++)v+=d[p];e.update(v,n,1)}function u(f,d,g,m){if(g===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],m[p]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,m,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*m[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Zg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function $g(s,t,e){const n=new WeakMap,i=new Re;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let w=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let x=o.attributes.position.count*_,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const b=new Float32Array(x*T*4*u),P=new Jh(b,x,T,u);P.type=Kn,P.needsUpdate=!0;const I=_*4;for(let M=0;M<u;M++){const k=v[M],X=p[M],st=y[M],ht=x*T*4*M;for(let K=0;K<k.count;K++){const J=K*I;d===!0&&(i.fromBufferAttribute(k,K),b[ht+J+0]=i.x,b[ht+J+1]=i.y,b[ht+J+2]=i.z,b[ht+J+3]=0),g===!0&&(i.fromBufferAttribute(X,K),b[ht+J+4]=i.x,b[ht+J+5]=i.y,b[ht+J+6]=i.z,b[ht+J+7]=0),m===!0&&(i.fromBufferAttribute(st,K),b[ht+J+8]=i.x,b[ht+J+9]=i.y,b[ht+J+10]=i.z,b[ht+J+11]=st.itemSize===4?i.w:1)}}f={count:u,texture:P,size:new kt(x,T)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function jg(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Eu=new rn,ah=new lu(1,1),Tu=new Jh,Au=new dd,Ru=new su,oh=[],lh=[],ch=new Float32Array(16),hh=new Float32Array(9),uh=new Float32Array(4);function Xs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=oh[i];if(r===void 0&&(r=new Float32Array(i),oh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function tn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ua(s,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Jg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Qg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),tn(e,t)}}function t1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),tn(e,t)}}function e1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),tn(e,t)}}function n1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;uh.set(n),s.uniformMatrix2fv(this.addr,!1,uh),tn(e,n)}}function i1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;hh.set(n),s.uniformMatrix3fv(this.addr,!1,hh),tn(e,n)}}function s1(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;ch.set(n),s.uniformMatrix4fv(this.addr,!1,ch),tn(e,n)}}function r1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function a1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),tn(e,t)}}function o1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),tn(e,t)}}function l1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),tn(e,t)}}function c1(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function h1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),tn(e,t)}}function u1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),tn(e,t)}}function f1(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),tn(e,t)}}function d1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ah.compareFunction=Zh,r=ah):r=Eu,e.setTexture2D(t||r,i)}function p1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Au,i)}function m1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ru,i)}function g1(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Tu,i)}function v1(s){switch(s){case 5126:return Jg;case 35664:return Qg;case 35665:return t1;case 35666:return e1;case 35674:return n1;case 35675:return i1;case 35676:return s1;case 5124:case 35670:return r1;case 35667:case 35671:return a1;case 35668:case 35672:return o1;case 35669:case 35673:return l1;case 5125:return c1;case 36294:return h1;case 36295:return u1;case 36296:return f1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return p1;case 35680:case 36300:case 36308:case 36293:return m1;case 36289:case 36303:case 36311:case 36292:return g1}}function x1(s,t){s.uniform1fv(this.addr,t)}function _1(s,t){const e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function y1(s,t){const e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function M1(s,t){const e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function b1(s,t){const e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function S1(s,t){const e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function w1(s,t){const e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function E1(s,t){s.uniform1iv(this.addr,t)}function T1(s,t){s.uniform2iv(this.addr,t)}function A1(s,t){s.uniform3iv(this.addr,t)}function R1(s,t){s.uniform4iv(this.addr,t)}function C1(s,t){s.uniform1uiv(this.addr,t)}function P1(s,t){s.uniform2uiv(this.addr,t)}function I1(s,t){s.uniform3uiv(this.addr,t)}function L1(s,t){s.uniform4uiv(this.addr,t)}function D1(s,t,e){const n=this.cache,i=t.length,r=Ua(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Eu,r[a])}function U1(s,t,e){const n=this.cache,i=t.length,r=Ua(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Au,r[a])}function N1(s,t,e){const n=this.cache,i=t.length,r=Ua(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Ru,r[a])}function k1(s,t,e){const n=this.cache,i=t.length,r=Ua(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Tu,r[a])}function z1(s){switch(s){case 5126:return x1;case 35664:return _1;case 35665:return y1;case 35666:return M1;case 35674:return b1;case 35675:return S1;case 35676:return w1;case 5124:case 35670:return E1;case 35667:case 35671:return T1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return k1}}class F1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v1(e.type)}}class O1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z1(e.type)}}class B1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function fh(s,t){s.seq.push(t),s.map[t.id]=t}function V1(s,t,e){const n=s.name,i=n.length;for(bo.lastIndex=0;;){const r=bo.exec(n),a=bo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){fh(e,l===void 0?new F1(o,s,t):new O1(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new B1(o),fh(e,u)),e=u}}}class oa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);V1(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function dh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const H1=37297;let G1=0;function W1(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ph=new _e;function X1(s){Ce._getMatrix(ph,Ce.workingColorSpace,s);const t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(s)){case da:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function mh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+W1(s.getShaderSource(t),o)}else return r}function q1(s,t){const e=X1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Y1(s,t){let e;switch(t){case Ef:e="Linear";break;case Tf:e="Reinhard";break;case Af:e="Cineon";break;case Bh:e="ACESFilmic";break;case Cf:e="AgX";break;case Pf:e="Neutral";break;case Rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qr=new $;function K1(){Ce.getLuminanceCoefficients(Qr);const s=Qr.x.toFixed(4),t=Qr.y.toFixed(4),e=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function $1(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function j1(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function rr(s){return s!==""}function gh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(s){return s.replace(J1,tv)}const Q1=new Map;function tv(s,t){let e=ye[t];if(e===void 0){const n=Q1.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ml(e)}const ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(s){return s.replace(ev,nv)}function nv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _h(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function iv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Oh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vi&&(t="SHADOWMAP_TYPE_VSM"),t}function sv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rv(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ns&&(t="ENVMAP_MODE_REFRACTION"),t}function av(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Al:t="ENVMAP_BLENDING_MULTIPLY";break;case Sf:t="ENVMAP_BLENDING_MIX";break;case wf:t="ENVMAP_BLENDING_ADD";break}return t}function ov(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function lv(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=iv(e),l=sv(e),h=rv(e),u=av(e),f=ov(e),d=Z1(e),g=$1(r),m=i.createProgram();let v,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(v=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ye.tonemapping_pars_fragment:"",e.toneMapping!==yi?Y1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,q1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=Ml(a),a=gh(a,e),a=vh(a,e),o=Ml(o),o=gh(o,e),o=vh(o,e),a=xh(a),o=xh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+v+a,x=y+p+o,T=dh(i,i.VERTEX_SHADER,_),b=dh(i,i.FRAGMENT_SHADER,x);i.attachShader(m,T),i.attachShader(m,b),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function P(k){if(s.debug.checkShaderErrors){const X=i.getProgramInfoLog(m)||"",st=i.getShaderInfoLog(T)||"",ht=i.getShaderInfoLog(b)||"",K=X.trim(),J=st.trim(),E=ht.trim();let A=!0,C=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,b);else{const U=mh(i,T,"vertex"),z=mh(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+K+`
`+U+`
`+z)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(J===""||E==="")&&(C=!1);C&&(k.diagnostics={runnable:A,programLog:K,vertexShader:{log:J,prefix:v},fragmentShader:{log:E,prefix:p}})}i.deleteShader(T),i.deleteShader(b),I=new oa(i,m),w=j1(i,m)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(m,H1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=b,this}let cv=0;class hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new uv(t),e.set(t,n)),n}}class uv{constructor(t){this.id=cv++,this.code=t,this.usedTimes=0}}function fv(s,t,e,n,i,r,a){const o=new zl,c=new hv,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return l.add(w),w===0?"uv":`uv${w}`}function v(w,M,k,X,st){const ht=X.fog,K=st.geometry,J=w.isMeshStandardMaterial?X.environment:null,E=(w.isMeshStandardMaterial?e:t).get(w.envMap||J),A=E&&E.mapping===Ta?E.image.height:null,C=g[w.type];w.precision!==null&&(d=i.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const U=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,z=U!==void 0?U.length:0;let V=0;K.morphAttributes.position!==void 0&&(V=1),K.morphAttributes.normal!==void 0&&(V=2),K.morphAttributes.color!==void 0&&(V=3);let G,j,rt,F;if(C){const ge=Qn[C];G=ge.vertexShader,j=ge.fragmentShader}else G=w.vertexShader,j=w.fragmentShader,c.update(w),rt=c.getVertexShaderID(w),F=c.getFragmentShaderID(w);const q=s.getRenderTarget(),Z=s.state.buffers.depth.getReversed(),D=st.isInstancedMesh===!0,it=st.isBatchedMesh===!0,dt=!!w.map,mt=!!w.matcap,L=!!E,lt=!!w.aoMap,at=!!w.lightMap,O=!!w.bumpMap,Y=!!w.normalMap,ft=!!w.displacementMap,ct=!!w.emissiveMap,vt=!!w.metalnessMap,Ot=!!w.roughnessMap,Pt=w.anisotropy>0,N=w.clearcoat>0,R=w.dispersion>0,ut=w.iridescence>0,pt=w.sheen>0,Mt=w.transmission>0,gt=Pt&&!!w.anisotropyMap,Ht=N&&!!w.clearcoatMap,At=N&&!!w.clearcoatNormalMap,Ut=N&&!!w.clearcoatRoughnessMap,Gt=ut&&!!w.iridescenceMap,bt=ut&&!!w.iridescenceThicknessMap,Tt=pt&&!!w.sheenColorMap,te=pt&&!!w.sheenRoughnessMap,Vt=!!w.specularMap,Rt=!!w.specularColorMap,ce=!!w.specularIntensityMap,et=Mt&&!!w.transmissionMap,Dt=Mt&&!!w.thicknessMap,zt=!!w.gradientMap,Zt=!!w.alphaMap,Ct=w.alphaTest>0,wt=!!w.alphaHash,Kt=!!w.extensions;let $t=yi;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&($t=s.toneMapping);const Ae={shaderID:C,shaderType:w.type,shaderName:w.name,vertexShader:G,fragmentShader:j,defines:w.defines,customVertexShaderID:rt,customFragmentShaderID:F,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:it,batchingColor:it&&st._colorsTexture!==null,instancing:D,instancingColor:D&&st.instanceColor!==null,instancingMorph:D&&st.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ks,alphaToCoverage:!!w.alphaToCoverage,map:dt,matcap:mt,envMap:L,envMapMode:L&&E.mapping,envMapCubeUVHeight:A,aoMap:lt,lightMap:at,bumpMap:O,normalMap:Y,displacementMap:f&&ft,emissiveMap:ct,normalMapObjectSpace:Y&&w.normalMapType===kf,normalMapTangentSpace:Y&&w.normalMapType===Ul,metalnessMap:vt,roughnessMap:Ot,anisotropy:Pt,anisotropyMap:gt,clearcoat:N,clearcoatMap:Ht,clearcoatNormalMap:At,clearcoatRoughnessMap:Ut,dispersion:R,iridescence:ut,iridescenceMap:Gt,iridescenceThicknessMap:bt,sheen:pt,sheenColorMap:Tt,sheenRoughnessMap:te,specularMap:Vt,specularColorMap:Rt,specularIntensityMap:ce,transmission:Mt,transmissionMap:et,thicknessMap:Dt,gradientMap:zt,opaque:w.transparent===!1&&w.blending===Ps&&w.alphaToCoverage===!1,alphaMap:Zt,alphaTest:Ct,alphaHash:wt,combine:w.combine,mapUv:dt&&m(w.map.channel),aoMapUv:lt&&m(w.aoMap.channel),lightMapUv:at&&m(w.lightMap.channel),bumpMapUv:O&&m(w.bumpMap.channel),normalMapUv:Y&&m(w.normalMap.channel),displacementMapUv:ft&&m(w.displacementMap.channel),emissiveMapUv:ct&&m(w.emissiveMap.channel),metalnessMapUv:vt&&m(w.metalnessMap.channel),roughnessMapUv:Ot&&m(w.roughnessMap.channel),anisotropyMapUv:gt&&m(w.anisotropyMap.channel),clearcoatMapUv:Ht&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:At&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(w.sheenRoughnessMap.channel),specularMapUv:Vt&&m(w.specularMap.channel),specularColorMapUv:Rt&&m(w.specularColorMap.channel),specularIntensityMapUv:ce&&m(w.specularIntensityMap.channel),transmissionMapUv:et&&m(w.transmissionMap.channel),thicknessMapUv:Dt&&m(w.thicknessMap.channel),alphaMapUv:Zt&&m(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Y||Pt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!K.attributes.uv&&(dt||Zt),fog:!!ht,useFog:w.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:st.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:V,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&k.length>0,shadowMapType:s.shadowMap.type,toneMapping:$t,decodeVideoTexture:dt&&w.map.isVideoTexture===!0&&Ce.getTransfer(w.map.colorSpace)===Ne,decodeVideoTextureEmissive:ct&&w.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(w.emissiveMap.colorSpace)===Ne,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ve,flipSided:w.side===xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Kt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&w.extensions.multiDraw===!0||it)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const k in w.defines)M.push(k),M.push(w.defines[k]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const M=g[w.type];let k;if(M){const X=Qn[M];k=Td.clone(X.uniforms)}else k=w.uniforms;return k}function T(w,M){let k;for(let X=0,st=h.length;X<st;X++){const ht=h[X];if(ht.cacheKey===M){k=ht,++k.usedTimes;break}}return k===void 0&&(k=new lv(s,M,w,r),h.push(k)),k}function b(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function P(w){c.remove(w)}function I(){c.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:P,programs:h,dispose:I}}function dv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function pv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function yh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Mh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,m,v){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:v},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=m,p.group=v),t++,p}function o(u,f,d,g,m,v){const p=a(u,f,d,g,m,v);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,g,m,v){const p=a(u,f,d,g,m,v);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||pv),n.length>1&&n.sort(f||yh),i.length>1&&i.sort(f||yh)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function mv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Mh,s.set(n,[a])):i>=r.length?(a=new Mh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function gv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new $,color:new Yt};break;case"SpotLight":e={position:new $,direction:new $,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new $,halfWidth:new $,halfHeight:new $};break}return s[t.id]=e,e}}}function vv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let xv=0;function _v(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function yv(s){const t=new gv,e=vv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);const i=new $,r=new se,a=new se;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,g=0,m=0,v=0,p=0,y=0,_=0,x=0,T=0,b=0,P=0;l.sort(_v);for(let w=0,M=l.length;w<M;w++){const k=l[w],X=k.color,st=k.intensity,ht=k.distance,K=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)h+=X.r*st,u+=X.g*st,f+=X.b*st;else if(k.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(k.sh.coefficients[J],st);P++}else if(k.isDirectionalLight){const J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const E=k.shadow,A=e.get(k);A.shadowIntensity=E.intensity,A.shadowBias=E.bias,A.shadowNormalBias=E.normalBias,A.shadowRadius=E.radius,A.shadowMapSize=E.mapSize,n.directionalShadow[d]=A,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=k.shadow.matrix,y++}n.directional[d]=J,d++}else if(k.isSpotLight){const J=t.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(X).multiplyScalar(st),J.distance=ht,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,n.spot[m]=J;const E=k.shadow;if(k.map&&(n.spotLightMap[T]=k.map,T++,E.updateMatrices(k),k.castShadow&&b++),n.spotLightMatrix[m]=E.matrix,k.castShadow){const A=e.get(k);A.shadowIntensity=E.intensity,A.shadowBias=E.bias,A.shadowNormalBias=E.normalBias,A.shadowRadius=E.radius,A.shadowMapSize=E.mapSize,n.spotShadow[m]=A,n.spotShadowMap[m]=K,x++}m++}else if(k.isRectAreaLight){const J=t.get(k);J.color.copy(X).multiplyScalar(st),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),n.rectArea[v]=J,v++}else if(k.isPointLight){const J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),J.distance=k.distance,J.decay=k.decay,k.castShadow){const E=k.shadow,A=e.get(k);A.shadowIntensity=E.intensity,A.shadowBias=E.bias,A.shadowNormalBias=E.normalBias,A.shadowRadius=E.radius,A.shadowMapSize=E.mapSize,A.shadowCameraNear=E.camera.near,A.shadowCameraFar=E.camera.far,n.pointShadow[g]=A,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=k.shadow.matrix,_++}n.point[g]=J,g++}else if(k.isHemisphereLight){const J=t.get(k);J.skyColor.copy(k.color).multiplyScalar(st),J.groundColor.copy(k.groundColor).multiplyScalar(st),n.hemi[p]=J,p++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==m||I.rectAreaLength!==v||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==x||I.numSpotMaps!==T||I.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=m,n.rectArea.length=v,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=P,I.directionalLength=d,I.pointLength=g,I.spotLength=m,I.rectAreaLength=v,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=x,I.numSpotMaps=T,I.numLightProbes=P,n.version=xv++)}function c(l,h){let u=0,f=0,d=0,g=0,m=0;const v=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(v),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(v),d++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(v),f++}else if(_.isHemisphereLight){const x=n.hemi[m];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(v),m++}}}return{setup:o,setupView:c,state:n}}function bh(s){const t=new yv(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Mv(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new bh(s),t.set(i,[o])):r>=a.length?(o=new bh(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function wv(s,t,e){let n=new Ol;const i=new kt,r=new kt,a=new Re,o=new b0({depthPacking:Nf}),c=new S0,l={},h=e.maxTextureSize,u={[Oi]:xn,[xn]:Oi,[ve]:ve},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:bv,fragmentShader:Sv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new ue(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let p=this.type;this.render=function(b,P,I){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),X=s.state;X.setBlending(Ni),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const st=p!==vi&&this.type===vi,ht=p===vi&&this.type!==vi;for(let K=0,J=b.length;K<J;K++){const E=b[K],A=E.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",E,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);const C=A.getFrameExtents();if(i.multiply(C),r.copy(A.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/C.x),i.x=r.x*C.x,A.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/C.y),i.y=r.y*C.y,A.mapSize.y=r.y)),A.map===null||st===!0||ht===!0){const z=this.type!==vi?{minFilter:In,magFilter:In}:{};A.map!==null&&A.map.dispose(),A.map=new Bi(i.x,i.y,z),A.map.texture.name=E.name+".shadowMap",A.camera.updateProjectionMatrix()}s.setRenderTarget(A.map),s.clear();const U=A.getViewportCount();for(let z=0;z<U;z++){const V=A.getViewport(z);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),X.viewport(a),A.updateMatrices(E,z),n=A.getFrustum(),x(P,I,A.camera,E,this.type)}A.isPointLightShadow!==!0&&this.type===vi&&y(A,I),A.needsUpdate=!1}p=this.type,v.needsUpdate=!1,s.setRenderTarget(w,M,k)};function y(b,P){const I=t.update(m);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Bi(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(P,null,I,f,m,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(P,null,I,d,m,null)}function _(b,P,I,w){let M=null;const k=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)M=k;else if(M=I.isPointLight===!0?c:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const X=M.uuid,st=P.uuid;let ht=l[X];ht===void 0&&(ht={},l[X]=ht);let K=ht[st];K===void 0&&(K=M.clone(),ht[st]=K,P.addEventListener("dispose",T)),M=K}if(M.visible=P.visible,M.wireframe=P.wireframe,w===vi?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const X=s.properties.get(M);X.light=I}return M}function x(b,P,I,w,M){if(b.visible===!1)return;if(b.layers.test(P.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===vi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);const st=t.update(b),ht=b.material;if(Array.isArray(ht)){const K=st.groups;for(let J=0,E=K.length;J<E;J++){const A=K[J],C=ht[A.materialIndex];if(C&&C.visible){const U=_(b,C,w,M);b.onBeforeShadow(s,b,P,I,st,U,A),s.renderBufferDirect(I,null,st,U,b,A),b.onAfterShadow(s,b,P,I,st,U,A)}}}else if(ht.visible){const K=_(b,ht,w,M);b.onBeforeShadow(s,b,P,I,st,K,null),s.renderBufferDirect(I,null,st,K,b,null),b.onAfterShadow(s,b,P,I,st,K,null)}}const X=b.children;for(let st=0,ht=X.length;st<ht;st++)x(X[st],P,I,w,M)}function T(b){b.target.removeEventListener("dispose",T);for(const I in l){const w=l[I],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Ev={[Ao]:Ro,[Co]:Lo,[Po]:Do,[Ds]:Io,[Ro]:Ao,[Lo]:Co,[Do]:Po,[Io]:Ds};function Tv(s,t){function e(){let et=!1;const Dt=new Re;let zt=null;const Zt=new Re(0,0,0,0);return{setMask:function(Ct){zt!==Ct&&!et&&(s.colorMask(Ct,Ct,Ct,Ct),zt=Ct)},setLocked:function(Ct){et=Ct},setClear:function(Ct,wt,Kt,$t,Ae){Ae===!0&&(Ct*=$t,wt*=$t,Kt*=$t),Dt.set(Ct,wt,Kt,$t),Zt.equals(Dt)===!1&&(s.clearColor(Ct,wt,Kt,$t),Zt.copy(Dt))},reset:function(){et=!1,zt=null,Zt.set(-1,0,0,0)}}}function n(){let et=!1,Dt=!1,zt=null,Zt=null,Ct=null;return{setReversed:function(wt){if(Dt!==wt){const Kt=t.get("EXT_clip_control");wt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Dt=wt;const $t=Ct;Ct=null,this.setClear($t)}},getReversed:function(){return Dt},setTest:function(wt){wt?q(s.DEPTH_TEST):Z(s.DEPTH_TEST)},setMask:function(wt){zt!==wt&&!et&&(s.depthMask(wt),zt=wt)},setFunc:function(wt){if(Dt&&(wt=Ev[wt]),Zt!==wt){switch(wt){case Ao:s.depthFunc(s.NEVER);break;case Ro:s.depthFunc(s.ALWAYS);break;case Co:s.depthFunc(s.LESS);break;case Ds:s.depthFunc(s.LEQUAL);break;case Po:s.depthFunc(s.EQUAL);break;case Io:s.depthFunc(s.GEQUAL);break;case Lo:s.depthFunc(s.GREATER);break;case Do:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Zt=wt}},setLocked:function(wt){et=wt},setClear:function(wt){Ct!==wt&&(Dt&&(wt=1-wt),s.clearDepth(wt),Ct=wt)},reset:function(){et=!1,zt=null,Zt=null,Ct=null,Dt=!1}}}function i(){let et=!1,Dt=null,zt=null,Zt=null,Ct=null,wt=null,Kt=null,$t=null,Ae=null;return{setTest:function(ge){et||(ge?q(s.STENCIL_TEST):Z(s.STENCIL_TEST))},setMask:function(ge){Dt!==ge&&!et&&(s.stencilMask(ge),Dt=ge)},setFunc:function(ge,un,fn){(zt!==ge||Zt!==un||Ct!==fn)&&(s.stencilFunc(ge,un,fn),zt=ge,Zt=un,Ct=fn)},setOp:function(ge,un,fn){(wt!==ge||Kt!==un||$t!==fn)&&(s.stencilOp(ge,un,fn),wt=ge,Kt=un,$t=fn)},setLocked:function(ge){et=ge},setClear:function(ge){Ae!==ge&&(s.clearStencil(ge),Ae=ge)},reset:function(){et=!1,Dt=null,zt=null,Zt=null,Ct=null,wt=null,Kt=null,$t=null,Ae=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,m=!1,v=null,p=null,y=null,_=null,x=null,T=null,b=null,P=new Yt(0,0,0),I=0,w=!1,M=null,k=null,X=null,st=null,ht=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,E=0;const A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(E=parseFloat(/^WebGL (\d)/.exec(A)[1]),J=E>=1):A.indexOf("OpenGL ES")!==-1&&(E=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),J=E>=2);let C=null,U={};const z=s.getParameter(s.SCISSOR_BOX),V=s.getParameter(s.VIEWPORT),G=new Re().fromArray(z),j=new Re().fromArray(V);function rt(et,Dt,zt,Zt){const Ct=new Uint8Array(4),wt=s.createTexture();s.bindTexture(et,wt),s.texParameteri(et,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(et,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<zt;Kt++)et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?s.texImage3D(Dt,0,s.RGBA,1,1,Zt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(Dt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return wt}const F={};F[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),F[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),F[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(s.DEPTH_TEST),a.setFunc(Ds),O(!1),Y(Ql),q(s.CULL_FACE),lt(Ni);function q(et){h[et]!==!0&&(s.enable(et),h[et]=!0)}function Z(et){h[et]!==!1&&(s.disable(et),h[et]=!1)}function D(et,Dt){return u[et]!==Dt?(s.bindFramebuffer(et,Dt),u[et]=Dt,et===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Dt),et===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Dt),!0):!1}function it(et,Dt){let zt=d,Zt=!1;if(et){zt=f.get(Dt),zt===void 0&&(zt=[],f.set(Dt,zt));const Ct=et.textures;if(zt.length!==Ct.length||zt[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,Kt=Ct.length;wt<Kt;wt++)zt[wt]=s.COLOR_ATTACHMENT0+wt;zt.length=Ct.length,Zt=!0}}else zt[0]!==s.BACK&&(zt[0]=s.BACK,Zt=!0);Zt&&s.drawBuffers(zt)}function dt(et){return g!==et?(s.useProgram(et),g=et,!0):!1}const mt={[es]:s.FUNC_ADD,[af]:s.FUNC_SUBTRACT,[of]:s.FUNC_REVERSE_SUBTRACT};mt[lf]=s.MIN,mt[cf]=s.MAX;const L={[hf]:s.ZERO,[uf]:s.ONE,[ff]:s.SRC_COLOR,[Eo]:s.SRC_ALPHA,[xf]:s.SRC_ALPHA_SATURATE,[gf]:s.DST_COLOR,[pf]:s.DST_ALPHA,[df]:s.ONE_MINUS_SRC_COLOR,[To]:s.ONE_MINUS_SRC_ALPHA,[vf]:s.ONE_MINUS_DST_COLOR,[mf]:s.ONE_MINUS_DST_ALPHA,[_f]:s.CONSTANT_COLOR,[yf]:s.ONE_MINUS_CONSTANT_COLOR,[Mf]:s.CONSTANT_ALPHA,[bf]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(et,Dt,zt,Zt,Ct,wt,Kt,$t,Ae,ge){if(et===Ni){m===!0&&(Z(s.BLEND),m=!1);return}if(m===!1&&(q(s.BLEND),m=!0),et!==rf){if(et!==v||ge!==w){if((p!==es||x!==es)&&(s.blendEquation(s.FUNC_ADD),p=es,x=es),ge)switch(et){case Ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tc:s.blendFunc(s.ONE,s.ONE);break;case ec:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}else switch(et){case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case tc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ec:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",et);break}y=null,_=null,T=null,b=null,P.set(0,0,0),I=0,v=et,w=ge}return}Ct=Ct||Dt,wt=wt||zt,Kt=Kt||Zt,(Dt!==p||Ct!==x)&&(s.blendEquationSeparate(mt[Dt],mt[Ct]),p=Dt,x=Ct),(zt!==y||Zt!==_||wt!==T||Kt!==b)&&(s.blendFuncSeparate(L[zt],L[Zt],L[wt],L[Kt]),y=zt,_=Zt,T=wt,b=Kt),($t.equals(P)===!1||Ae!==I)&&(s.blendColor($t.r,$t.g,$t.b,Ae),P.copy($t),I=Ae),v=et,w=!1}function at(et,Dt){et.side===ve?Z(s.CULL_FACE):q(s.CULL_FACE);let zt=et.side===xn;Dt&&(zt=!zt),O(zt),et.blending===Ps&&et.transparent===!1?lt(Ni):lt(et.blending,et.blendEquation,et.blendSrc,et.blendDst,et.blendEquationAlpha,et.blendSrcAlpha,et.blendDstAlpha,et.blendColor,et.blendAlpha,et.premultipliedAlpha),a.setFunc(et.depthFunc),a.setTest(et.depthTest),a.setMask(et.depthWrite),r.setMask(et.colorWrite);const Zt=et.stencilWrite;o.setTest(Zt),Zt&&(o.setMask(et.stencilWriteMask),o.setFunc(et.stencilFunc,et.stencilRef,et.stencilFuncMask),o.setOp(et.stencilFail,et.stencilZFail,et.stencilZPass)),ct(et.polygonOffset,et.polygonOffsetFactor,et.polygonOffsetUnits),et.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):Z(s.SAMPLE_ALPHA_TO_COVERAGE)}function O(et){M!==et&&(et?s.frontFace(s.CW):s.frontFace(s.CCW),M=et)}function Y(et){et!==nf?(q(s.CULL_FACE),et!==k&&(et===Ql?s.cullFace(s.BACK):et===sf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Z(s.CULL_FACE),k=et}function ft(et){et!==X&&(J&&s.lineWidth(et),X=et)}function ct(et,Dt,zt){et?(q(s.POLYGON_OFFSET_FILL),(st!==Dt||ht!==zt)&&(s.polygonOffset(Dt,zt),st=Dt,ht=zt)):Z(s.POLYGON_OFFSET_FILL)}function vt(et){et?q(s.SCISSOR_TEST):Z(s.SCISSOR_TEST)}function Ot(et){et===void 0&&(et=s.TEXTURE0+K-1),C!==et&&(s.activeTexture(et),C=et)}function Pt(et,Dt,zt){zt===void 0&&(C===null?zt=s.TEXTURE0+K-1:zt=C);let Zt=U[zt];Zt===void 0&&(Zt={type:void 0,texture:void 0},U[zt]=Zt),(Zt.type!==et||Zt.texture!==Dt)&&(C!==zt&&(s.activeTexture(zt),C=zt),s.bindTexture(et,Dt||F[et]),Zt.type=et,Zt.texture=Dt)}function N(){const et=U[C];et!==void 0&&et.type!==void 0&&(s.bindTexture(et.type,null),et.type=void 0,et.texture=void 0)}function R(){try{s.compressedTexImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function ut(){try{s.compressedTexImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function pt(){try{s.texSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Mt(){try{s.texSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function gt(){try{s.compressedTexSubImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function At(){try{s.texStorage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Ut(){try{s.texStorage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Gt(){try{s.texImage2D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function bt(){try{s.texImage3D(...arguments)}catch(et){console.error("THREE.WebGLState:",et)}}function Tt(et){G.equals(et)===!1&&(s.scissor(et.x,et.y,et.z,et.w),G.copy(et))}function te(et){j.equals(et)===!1&&(s.viewport(et.x,et.y,et.z,et.w),j.copy(et))}function Vt(et,Dt){let zt=l.get(Dt);zt===void 0&&(zt=new WeakMap,l.set(Dt,zt));let Zt=zt.get(et);Zt===void 0&&(Zt=s.getUniformBlockIndex(Dt,et.name),zt.set(et,Zt))}function Rt(et,Dt){const Zt=l.get(Dt).get(et);c.get(Dt)!==Zt&&(s.uniformBlockBinding(Dt,Zt,et.__bindingPointIndex),c.set(Dt,Zt))}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},C=null,U={},u={},f=new WeakMap,d=[],g=null,m=!1,v=null,p=null,y=null,_=null,x=null,T=null,b=null,P=new Yt(0,0,0),I=0,w=!1,M=null,k=null,X=null,st=null,ht=null,G.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:Z,bindFramebuffer:D,drawBuffers:it,useProgram:dt,setBlending:lt,setMaterial:at,setFlipSided:O,setCullFace:Y,setLineWidth:ft,setPolygonOffset:ct,setScissorTest:vt,activeTexture:Ot,bindTexture:Pt,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:ut,texImage2D:Gt,texImage3D:bt,updateUBOMapping:Vt,uniformBlockBinding:Rt,texStorage2D:At,texStorage3D:Ut,texSubImage2D:pt,texSubImage3D:Mt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Ht,scissor:Tt,viewport:te,reset:ce}}function Av(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return d?new OffscreenCanvas(N,R):mr("canvas")}function m(N,R,ut){let pt=1;const Mt=Pt(N);if((Mt.width>ut||Mt.height>ut)&&(pt=ut/Math.max(Mt.width,Mt.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const gt=Math.floor(pt*Mt.width),Ht=Math.floor(pt*Mt.height);u===void 0&&(u=g(gt,Ht));const At=R?g(gt,Ht):u;return At.width=gt,At.height=Ht,At.getContext("2d").drawImage(N,0,0,gt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+gt+"x"+Ht+")."),At}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),N;return N}function v(N){return N.generateMipmaps}function p(N){s.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(N,R,ut,pt,Mt=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let gt=R;if(R===s.RED&&(ut===s.FLOAT&&(gt=s.R32F),ut===s.HALF_FLOAT&&(gt=s.R16F),ut===s.UNSIGNED_BYTE&&(gt=s.R8)),R===s.RED_INTEGER&&(ut===s.UNSIGNED_BYTE&&(gt=s.R8UI),ut===s.UNSIGNED_SHORT&&(gt=s.R16UI),ut===s.UNSIGNED_INT&&(gt=s.R32UI),ut===s.BYTE&&(gt=s.R8I),ut===s.SHORT&&(gt=s.R16I),ut===s.INT&&(gt=s.R32I)),R===s.RG&&(ut===s.FLOAT&&(gt=s.RG32F),ut===s.HALF_FLOAT&&(gt=s.RG16F),ut===s.UNSIGNED_BYTE&&(gt=s.RG8)),R===s.RG_INTEGER&&(ut===s.UNSIGNED_BYTE&&(gt=s.RG8UI),ut===s.UNSIGNED_SHORT&&(gt=s.RG16UI),ut===s.UNSIGNED_INT&&(gt=s.RG32UI),ut===s.BYTE&&(gt=s.RG8I),ut===s.SHORT&&(gt=s.RG16I),ut===s.INT&&(gt=s.RG32I)),R===s.RGB_INTEGER&&(ut===s.UNSIGNED_BYTE&&(gt=s.RGB8UI),ut===s.UNSIGNED_SHORT&&(gt=s.RGB16UI),ut===s.UNSIGNED_INT&&(gt=s.RGB32UI),ut===s.BYTE&&(gt=s.RGB8I),ut===s.SHORT&&(gt=s.RGB16I),ut===s.INT&&(gt=s.RGB32I)),R===s.RGBA_INTEGER&&(ut===s.UNSIGNED_BYTE&&(gt=s.RGBA8UI),ut===s.UNSIGNED_SHORT&&(gt=s.RGBA16UI),ut===s.UNSIGNED_INT&&(gt=s.RGBA32UI),ut===s.BYTE&&(gt=s.RGBA8I),ut===s.SHORT&&(gt=s.RGBA16I),ut===s.INT&&(gt=s.RGBA32I)),R===s.RGB&&(ut===s.UNSIGNED_INT_5_9_9_9_REV&&(gt=s.RGB9_E5),ut===s.UNSIGNED_INT_10F_11F_11F_REV&&(gt=s.R11F_G11F_B10F)),R===s.RGBA){const Ht=Mt?da:Ce.getTransfer(pt);ut===s.FLOAT&&(gt=s.RGBA32F),ut===s.HALF_FLOAT&&(gt=s.RGBA16F),ut===s.UNSIGNED_BYTE&&(gt=Ht===Ne?s.SRGB8_ALPHA8:s.RGBA8),ut===s.UNSIGNED_SHORT_4_4_4_4&&(gt=s.RGBA4),ut===s.UNSIGNED_SHORT_5_5_5_1&&(gt=s.RGB5_A1)}return(gt===s.R16F||gt===s.R32F||gt===s.RG16F||gt===s.RG32F||gt===s.RGBA16F||gt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function x(N,R){let ut;return N?R===null||R===rs||R===fr?ut=s.DEPTH24_STENCIL8:R===Kn?ut=s.DEPTH32F_STENCIL8:R===ur&&(ut=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===rs||R===fr?ut=s.DEPTH_COMPONENT24:R===Kn?ut=s.DEPTH_COMPONENT32F:R===ur&&(ut=s.DEPTH_COMPONENT16),ut}function T(N,R){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==In&&N.minFilter!==Cn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function b(N){const R=N.target;R.removeEventListener("dispose",b),I(R),R.isVideoTexture&&h.delete(R)}function P(N){const R=N.target;R.removeEventListener("dispose",P),M(R)}function I(N){const R=n.get(N);if(R.__webglInit===void 0)return;const ut=N.source,pt=f.get(ut);if(pt){const Mt=pt[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&w(N),Object.keys(pt).length===0&&f.delete(ut)}n.remove(N)}function w(N){const R=n.get(N);s.deleteTexture(R.__webglTexture);const ut=N.source,pt=f.get(ut);delete pt[R.__cacheKey],a.memory.textures--}function M(N){const R=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(R.__webglFramebuffer[pt]))for(let Mt=0;Mt<R.__webglFramebuffer[pt].length;Mt++)s.deleteFramebuffer(R.__webglFramebuffer[pt][Mt]);else s.deleteFramebuffer(R.__webglFramebuffer[pt]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[pt])}else{if(Array.isArray(R.__webglFramebuffer))for(let pt=0;pt<R.__webglFramebuffer.length;pt++)s.deleteFramebuffer(R.__webglFramebuffer[pt]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pt=0;pt<R.__webglColorRenderbuffer.length;pt++)R.__webglColorRenderbuffer[pt]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[pt]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ut=N.textures;for(let pt=0,Mt=ut.length;pt<Mt;pt++){const gt=n.get(ut[pt]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(ut[pt])}n.remove(N)}let k=0;function X(){k=0}function st(){const N=k;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),k+=1,N}function ht(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function K(N,R){const ut=n.get(N);if(N.isVideoTexture&&vt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ut.__version!==N.version){const pt=N.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(ut,N,R);return}}else N.isExternalTexture&&(ut.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,ut.__webglTexture,s.TEXTURE0+R)}function J(N,R){const ut=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ut.__version!==N.version){F(ut,N,R);return}e.bindTexture(s.TEXTURE_2D_ARRAY,ut.__webglTexture,s.TEXTURE0+R)}function E(N,R){const ut=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ut.__version!==N.version){F(ut,N,R);return}e.bindTexture(s.TEXTURE_3D,ut.__webglTexture,s.TEXTURE0+R)}function A(N,R){const ut=n.get(N);if(N.version>0&&ut.__version!==N.version){q(ut,N,R);return}e.bindTexture(s.TEXTURE_CUBE_MAP,ut.__webglTexture,s.TEXTURE0+R)}const C={[ua]:s.REPEAT,[is]:s.CLAMP_TO_EDGE,[ko]:s.MIRRORED_REPEAT},U={[In]:s.NEAREST,[Lf]:s.NEAREST_MIPMAP_NEAREST,[Sr]:s.NEAREST_MIPMAP_LINEAR,[Cn]:s.LINEAR,[ka]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},z={[zf]:s.NEVER,[Gf]:s.ALWAYS,[Ff]:s.LESS,[Zh]:s.LEQUAL,[Of]:s.EQUAL,[Hf]:s.GEQUAL,[Bf]:s.GREATER,[Vf]:s.NOTEQUAL};function V(N,R){if(R.type===Kn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Cn||R.magFilter===ka||R.magFilter===Sr||R.magFilter===Li||R.minFilter===Cn||R.minFilter===ka||R.minFilter===Sr||R.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,C[R.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,C[R.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,C[R.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,U[R.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,U[R.minFilter]),R.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,z[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===In||R.minFilter!==Sr&&R.minFilter!==Li||R.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){const ut=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function G(N,R){let ut=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",b));const pt=R.source;let Mt=f.get(pt);Mt===void 0&&(Mt={},f.set(pt,Mt));const gt=ht(R);if(gt!==N.__cacheKey){Mt[gt]===void 0&&(Mt[gt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,ut=!0),Mt[gt].usedTimes++;const Ht=Mt[N.__cacheKey];Ht!==void 0&&(Mt[N.__cacheKey].usedTimes--,Ht.usedTimes===0&&w(R)),N.__cacheKey=gt,N.__webglTexture=Mt[gt].texture}return ut}function j(N,R,ut){return Math.floor(Math.floor(N/ut)/R)}function rt(N,R,ut,pt){const gt=N.updateRanges;if(gt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,ut,pt,R.data);else{gt.sort((bt,Tt)=>bt.start-Tt.start);let Ht=0;for(let bt=1;bt<gt.length;bt++){const Tt=gt[Ht],te=gt[bt],Vt=Tt.start+Tt.count,Rt=j(te.start,R.width,4),ce=j(Tt.start,R.width,4);te.start<=Vt+1&&Rt===ce&&j(te.start+te.count-1,R.width,4)===Rt?Tt.count=Math.max(Tt.count,te.start+te.count-Tt.start):(++Ht,gt[Ht]=te)}gt.length=Ht+1;const At=s.getParameter(s.UNPACK_ROW_LENGTH),Ut=s.getParameter(s.UNPACK_SKIP_PIXELS),Gt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let bt=0,Tt=gt.length;bt<Tt;bt++){const te=gt[bt],Vt=Math.floor(te.start/4),Rt=Math.ceil(te.count/4),ce=Vt%R.width,et=Math.floor(Vt/R.width),Dt=Rt,zt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ce),s.pixelStorei(s.UNPACK_SKIP_ROWS,et),e.texSubImage2D(s.TEXTURE_2D,0,ce,et,Dt,zt,ut,pt,R.data)}N.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,At),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ut),s.pixelStorei(s.UNPACK_SKIP_ROWS,Gt)}}function F(N,R,ut){let pt=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(pt=s.TEXTURE_3D);const Mt=G(N,R),gt=R.source;e.bindTexture(pt,N.__webglTexture,s.TEXTURE0+ut);const Ht=n.get(gt);if(gt.version!==Ht.__version||Mt===!0){e.activeTexture(s.TEXTURE0+ut);const At=Ce.getPrimaries(Ce.workingColorSpace),Ut=R.colorSpace===Ii?null:Ce.getPrimaries(R.colorSpace),Gt=R.colorSpace===Ii||At===Ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let bt=m(R.image,!1,i.maxTextureSize);bt=Ot(R,bt);const Tt=r.convert(R.format,R.colorSpace),te=r.convert(R.type);let Vt=_(R.internalFormat,Tt,te,R.colorSpace,R.isVideoTexture);V(pt,R);let Rt;const ce=R.mipmaps,et=R.isVideoTexture!==!0,Dt=Ht.__version===void 0||Mt===!0,zt=gt.dataReady,Zt=T(R,bt);if(R.isDepthTexture)Vt=x(R.format===pr,R.type),Dt&&(et?e.texStorage2D(s.TEXTURE_2D,1,Vt,bt.width,bt.height):e.texImage2D(s.TEXTURE_2D,0,Vt,bt.width,bt.height,0,Tt,te,null));else if(R.isDataTexture)if(ce.length>0){et&&Dt&&e.texStorage2D(s.TEXTURE_2D,Zt,Vt,ce[0].width,ce[0].height);for(let Ct=0,wt=ce.length;Ct<wt;Ct++)Rt=ce[Ct],et?zt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,Rt.width,Rt.height,Tt,te,Rt.data):e.texImage2D(s.TEXTURE_2D,Ct,Vt,Rt.width,Rt.height,0,Tt,te,Rt.data);R.generateMipmaps=!1}else et?(Dt&&e.texStorage2D(s.TEXTURE_2D,Zt,Vt,bt.width,bt.height),zt&&rt(R,bt,Tt,te)):e.texImage2D(s.TEXTURE_2D,0,Vt,bt.width,bt.height,0,Tt,te,bt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){et&&Dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,Vt,ce[0].width,ce[0].height,bt.depth);for(let Ct=0,wt=ce.length;Ct<wt;Ct++)if(Rt=ce[Ct],R.format!==Pn)if(Tt!==null)if(et){if(zt)if(R.layerUpdates.size>0){const Kt=_l(Rt.width,Rt.height,R.format,R.type);for(const $t of R.layerUpdates){const Ae=Rt.data.subarray($t*Kt/Rt.data.BYTES_PER_ELEMENT,($t+1)*Kt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,$t,Rt.width,Rt.height,1,Tt,Ae)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,0,Rt.width,Rt.height,bt.depth,Tt,Rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ct,Vt,Rt.width,Rt.height,bt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?zt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Ct,0,0,0,Rt.width,Rt.height,bt.depth,Tt,te,Rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Ct,Vt,Rt.width,Rt.height,bt.depth,0,Tt,te,Rt.data)}else{et&&Dt&&e.texStorage2D(s.TEXTURE_2D,Zt,Vt,ce[0].width,ce[0].height);for(let Ct=0,wt=ce.length;Ct<wt;Ct++)Rt=ce[Ct],R.format!==Pn?Tt!==null?et?zt&&e.compressedTexSubImage2D(s.TEXTURE_2D,Ct,0,0,Rt.width,Rt.height,Tt,Rt.data):e.compressedTexImage2D(s.TEXTURE_2D,Ct,Vt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?zt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,Rt.width,Rt.height,Tt,te,Rt.data):e.texImage2D(s.TEXTURE_2D,Ct,Vt,Rt.width,Rt.height,0,Tt,te,Rt.data)}else if(R.isDataArrayTexture)if(et){if(Dt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,Vt,bt.width,bt.height,bt.depth),zt)if(R.layerUpdates.size>0){const Ct=_l(bt.width,bt.height,R.format,R.type);for(const wt of R.layerUpdates){const Kt=bt.data.subarray(wt*Ct/bt.data.BYTES_PER_ELEMENT,(wt+1)*Ct/bt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,wt,bt.width,bt.height,1,Tt,te,Kt)}R.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Tt,te,bt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Vt,bt.width,bt.height,bt.depth,0,Tt,te,bt.data);else if(R.isData3DTexture)et?(Dt&&e.texStorage3D(s.TEXTURE_3D,Zt,Vt,bt.width,bt.height,bt.depth),zt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Tt,te,bt.data)):e.texImage3D(s.TEXTURE_3D,0,Vt,bt.width,bt.height,bt.depth,0,Tt,te,bt.data);else if(R.isFramebufferTexture){if(Dt)if(et)e.texStorage2D(s.TEXTURE_2D,Zt,Vt,bt.width,bt.height);else{let Ct=bt.width,wt=bt.height;for(let Kt=0;Kt<Zt;Kt++)e.texImage2D(s.TEXTURE_2D,Kt,Vt,Ct,wt,0,Tt,te,null),Ct>>=1,wt>>=1}}else if(ce.length>0){if(et&&Dt){const Ct=Pt(ce[0]);e.texStorage2D(s.TEXTURE_2D,Zt,Vt,Ct.width,Ct.height)}for(let Ct=0,wt=ce.length;Ct<wt;Ct++)Rt=ce[Ct],et?zt&&e.texSubImage2D(s.TEXTURE_2D,Ct,0,0,Tt,te,Rt):e.texImage2D(s.TEXTURE_2D,Ct,Vt,Tt,te,Rt);R.generateMipmaps=!1}else if(et){if(Dt){const Ct=Pt(bt);e.texStorage2D(s.TEXTURE_2D,Zt,Vt,Ct.width,Ct.height)}zt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,te,bt)}else e.texImage2D(s.TEXTURE_2D,0,Vt,Tt,te,bt);v(R)&&p(pt),Ht.__version=gt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function q(N,R,ut){if(R.image.length!==6)return;const pt=G(N,R),Mt=R.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+ut);const gt=n.get(Mt);if(Mt.version!==gt.__version||pt===!0){e.activeTexture(s.TEXTURE0+ut);const Ht=Ce.getPrimaries(Ce.workingColorSpace),At=R.colorSpace===Ii?null:Ce.getPrimaries(R.colorSpace),Ut=R.colorSpace===Ii||Ht===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);const Gt=R.isCompressedTexture||R.image[0].isCompressedTexture,bt=R.image[0]&&R.image[0].isDataTexture,Tt=[];for(let wt=0;wt<6;wt++)!Gt&&!bt?Tt[wt]=m(R.image[wt],!0,i.maxCubemapSize):Tt[wt]=bt?R.image[wt].image:R.image[wt],Tt[wt]=Ot(R,Tt[wt]);const te=Tt[0],Vt=r.convert(R.format,R.colorSpace),Rt=r.convert(R.type),ce=_(R.internalFormat,Vt,Rt,R.colorSpace),et=R.isVideoTexture!==!0,Dt=gt.__version===void 0||pt===!0,zt=Mt.dataReady;let Zt=T(R,te);V(s.TEXTURE_CUBE_MAP,R);let Ct;if(Gt){et&&Dt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,ce,te.width,te.height);for(let wt=0;wt<6;wt++){Ct=Tt[wt].mipmaps;for(let Kt=0;Kt<Ct.length;Kt++){const $t=Ct[Kt];R.format!==Pn?Vt!==null?et?zt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt,0,0,$t.width,$t.height,Vt,$t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt,ce,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt,0,0,$t.width,$t.height,Vt,Rt,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt,ce,$t.width,$t.height,0,Vt,Rt,$t.data)}}}else{if(Ct=R.mipmaps,et&&Dt){Ct.length>0&&Zt++;const wt=Pt(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Zt,ce,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(bt){et?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Tt[wt].width,Tt[wt].height,Vt,Rt,Tt[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ce,Tt[wt].width,Tt[wt].height,0,Vt,Rt,Tt[wt].data);for(let Kt=0;Kt<Ct.length;Kt++){const Ae=Ct[Kt].image[wt].image;et?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt+1,0,0,Ae.width,Ae.height,Vt,Rt,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt+1,ce,Ae.width,Ae.height,0,Vt,Rt,Ae.data)}}else{et?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Vt,Rt,Tt[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,ce,Vt,Rt,Tt[wt]);for(let Kt=0;Kt<Ct.length;Kt++){const $t=Ct[Kt];et?zt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt+1,0,0,Vt,Rt,$t.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Kt+1,ce,Vt,Rt,$t.image[wt])}}}v(R)&&p(s.TEXTURE_CUBE_MAP),gt.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Z(N,R,ut,pt,Mt,gt){const Ht=r.convert(ut.format,ut.colorSpace),At=r.convert(ut.type),Ut=_(ut.internalFormat,Ht,At,ut.colorSpace),Gt=n.get(R),bt=n.get(ut);if(bt.__renderTarget=R,!Gt.__hasExternalTextures){const Tt=Math.max(1,R.width>>gt),te=Math.max(1,R.height>>gt);Mt===s.TEXTURE_3D||Mt===s.TEXTURE_2D_ARRAY?e.texImage3D(Mt,gt,Ut,Tt,te,R.depth,0,Ht,At,null):e.texImage2D(Mt,gt,Ut,Tt,te,0,Ht,At,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),ct(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,Mt,bt.__webglTexture,0,ft(R)):(Mt===s.TEXTURE_2D||Mt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,Mt,bt.__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function D(N,R,ut){if(s.bindRenderbuffer(s.RENDERBUFFER,N),R.depthBuffer){const pt=R.depthTexture,Mt=pt&&pt.isDepthTexture?pt.type:null,gt=x(R.stencilBuffer,Mt),Ht=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=ft(R);ct(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,At,gt,R.width,R.height):ut?s.renderbufferStorageMultisample(s.RENDERBUFFER,At,gt,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,gt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ht,s.RENDERBUFFER,N)}else{const pt=R.textures;for(let Mt=0;Mt<pt.length;Mt++){const gt=pt[Mt],Ht=r.convert(gt.format,gt.colorSpace),At=r.convert(gt.type),Ut=_(gt.internalFormat,Ht,At,gt.colorSpace),Gt=ft(R);ut&&ct(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,Ut,R.width,R.height):ct(R)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt,Ut,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ut,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function it(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=n.get(R.depthTexture);pt.__renderTarget=R,(!pt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),K(R.depthTexture,0);const Mt=pt.__webglTexture,gt=ft(R);if(R.depthTexture.format===dr)ct(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Mt,0,gt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Mt,0);else if(R.depthTexture.format===pr)ct(R)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Mt,0,gt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function dt(N){const R=n.get(N),ut=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const pt=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),pt){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,pt.removeEventListener("dispose",Mt)};pt.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=pt}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(ut)throw new Error("target.depthTexture not supported in Cube render targets");const pt=N.texture.mipmaps;pt&&pt.length>0?it(R.__webglFramebuffer[0],N):it(R.__webglFramebuffer,N)}else if(ut){R.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[pt]),R.__webglDepthbuffer[pt]===void 0)R.__webglDepthbuffer[pt]=s.createRenderbuffer(),D(R.__webglDepthbuffer[pt],N,!1);else{const Mt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,gt)}}else{const pt=N.texture.mipmaps;if(pt&&pt.length>0?e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),D(R.__webglDepthbuffer,N,!1);else{const Mt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,gt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(N,R,ut){const pt=n.get(N);R!==void 0&&Z(pt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ut!==void 0&&dt(N)}function L(N){const R=N.texture,ut=n.get(N),pt=n.get(R);N.addEventListener("dispose",P);const Mt=N.textures,gt=N.isWebGLCubeRenderTarget===!0,Ht=Mt.length>1;if(Ht||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=R.version,a.memory.textures++),gt){ut.__webglFramebuffer=[];for(let At=0;At<6;At++)if(R.mipmaps&&R.mipmaps.length>0){ut.__webglFramebuffer[At]=[];for(let Ut=0;Ut<R.mipmaps.length;Ut++)ut.__webglFramebuffer[At][Ut]=s.createFramebuffer()}else ut.__webglFramebuffer[At]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ut.__webglFramebuffer=[];for(let At=0;At<R.mipmaps.length;At++)ut.__webglFramebuffer[At]=s.createFramebuffer()}else ut.__webglFramebuffer=s.createFramebuffer();if(Ht)for(let At=0,Ut=Mt.length;At<Ut;At++){const Gt=n.get(Mt[At]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(N.samples>0&&ct(N)===!1){ut.__webglMultisampledFramebuffer=s.createFramebuffer(),ut.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer);for(let At=0;At<Mt.length;At++){const Ut=Mt[At];ut.__webglColorRenderbuffer[At]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ut.__webglColorRenderbuffer[At]);const Gt=r.convert(Ut.format,Ut.colorSpace),bt=r.convert(Ut.type),Tt=_(Ut.internalFormat,Gt,bt,Ut.colorSpace,N.isXRRenderTarget===!0),te=ft(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,Tt,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+At,s.RENDERBUFFER,ut.__webglColorRenderbuffer[At])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(ut.__webglDepthRenderbuffer=s.createRenderbuffer(),D(ut.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),V(s.TEXTURE_CUBE_MAP,R);for(let At=0;At<6;At++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ut=0;Ut<R.mipmaps.length;Ut++)Z(ut.__webglFramebuffer[At][Ut],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ut);else Z(ut.__webglFramebuffer[At],N,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);v(R)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let At=0,Ut=Mt.length;At<Ut;At++){const Gt=Mt[At],bt=n.get(Gt);let Tt=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Tt=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Tt,bt.__webglTexture),V(Tt,Gt),Z(ut.__webglFramebuffer,N,Gt,s.COLOR_ATTACHMENT0+At,Tt,0),v(Gt)&&p(Tt)}e.unbindTexture()}else{let At=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(At=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(At,pt.__webglTexture),V(At,R),R.mipmaps&&R.mipmaps.length>0)for(let Ut=0;Ut<R.mipmaps.length;Ut++)Z(ut.__webglFramebuffer[Ut],N,R,s.COLOR_ATTACHMENT0,At,Ut);else Z(ut.__webglFramebuffer,N,R,s.COLOR_ATTACHMENT0,At,0);v(R)&&p(At),e.unbindTexture()}N.depthBuffer&&dt(N)}function lt(N){const R=N.textures;for(let ut=0,pt=R.length;ut<pt;ut++){const Mt=R[ut];if(v(Mt)){const gt=y(N),Ht=n.get(Mt).__webglTexture;e.bindTexture(gt,Ht),p(gt),e.unbindTexture()}}}const at=[],O=[];function Y(N){if(N.samples>0){if(ct(N)===!1){const R=N.textures,ut=N.width,pt=N.height;let Mt=s.COLOR_BUFFER_BIT;const gt=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ht=n.get(N),At=R.length>1;if(At)for(let Gt=0;Gt<R.length;Gt++)e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer);const Ut=N.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Gt=0;Gt<R.length;Gt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Mt|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Mt|=s.STENCIL_BUFFER_BIT)),At){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ht.__webglColorRenderbuffer[Gt]);const bt=n.get(R[Gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,ut,pt,0,0,ut,pt,Mt,s.NEAREST),c===!0&&(at.length=0,O.length=0,at.push(s.COLOR_ATTACHMENT0+Gt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(at.push(gt),O.push(gt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,O)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),At)for(let Gt=0;Gt<R.length;Gt++){e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Gt,s.RENDERBUFFER,Ht.__webglColorRenderbuffer[Gt]);const bt=n.get(R[Gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Gt,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const R=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function ft(N){return Math.min(i.maxSamples,N.samples)}function ct(N){const R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function vt(N){const R=a.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function Ot(N,R){const ut=N.colorSpace,pt=N.format,Mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ut!==ks&&ut!==Ii&&(Ce.getTransfer(ut)===Ne?(pt!==Pn||Mt!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ut)),R}function Pt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=st,this.resetTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=J,this.setTexture3D=E,this.setTextureCube=A,this.rebindTextures=mt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=ct}function Rv(s,t){function e(n,i=Ii){let r;const a=Ce.getTransfer(i);if(n===si)return s.UNSIGNED_BYTE;if(n===Cl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return s.BYTE;if(n===Gh)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===Rl)return s.INT;if(n===rs)return s.UNSIGNED_INT;if(n===Kn)return s.FLOAT;if(n===Vs)return s.HALF_FLOAT;if(n===qh)return s.ALPHA;if(n===Yh)return s.RGB;if(n===Pn)return s.RGBA;if(n===dr)return s.DEPTH_COMPONENT;if(n===pr)return s.DEPTH_STENCIL;if(n===Aa)return s.RED;if(n===Il)return s.RED_INTEGER;if(n===Kh)return s.RG;if(n===Ll)return s.RG_INTEGER;if(n===Dl)return s.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===aa)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zo||n===Fo||n===Oo||n===Bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Ho||n===Go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Ho)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Go)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===Zo||n===$o||n===jo||n===Jo||n===Qo||n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ko)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$o)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Jo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`;class Iv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new cu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Sn({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lv extends Hs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const m=typeof XRWebGLBinding<"u",v=new Iv,p={},y=e.getContextAttributes();let _=null,x=null;const T=[],b=[],P=new kt;let I=null;const w=new Mn;w.viewport=new Re;const M=new Mn;M.viewport=new Re;const k=[w,M],X=new V0;let st=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let q=T[F];return q===void 0&&(q=new ro,T[F]=q),q.getTargetRaySpace()},this.getControllerGrip=function(F){let q=T[F];return q===void 0&&(q=new ro,T[F]=q),q.getGripSpace()},this.getHand=function(F){let q=T[F];return q===void 0&&(q=new ro,T[F]=q),q.getHandSpace()};function K(F){const q=b.indexOf(F.inputSource);if(q===-1)return;const Z=T[q];Z!==void 0&&(Z.update(F.inputSource,F.frame,l||a),Z.dispatchEvent({type:F.type,data:F.inputSource}))}function J(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",E);for(let F=0;F<T.length;F++){const q=b[F];q!==null&&(b[F]=null,T[F].disconnect(q))}st=null,ht=null,v.reset();for(const F in p)delete p[F];t.setRenderTarget(_),d=null,f=null,u=null,i=null,x=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",J),i.addEventListener("inputsourceschange",E),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(P),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,D=null,it=null;y.depth&&(it=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=y.stencil?pr:dr,D=y.stencil?fr:rs);const dt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(dt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Bi(f.textureWidth,f.textureHeight,{format:Pn,type:si,depthTexture:new lu(f.textureWidth,f.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Z),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Bi(d.framebufferWidth,d.framebufferHeight,{format:Pn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function E(F){for(let q=0;q<F.removed.length;q++){const Z=F.removed[q],D=b.indexOf(Z);D>=0&&(b[D]=null,T[D].disconnect(Z))}for(let q=0;q<F.added.length;q++){const Z=F.added[q];let D=b.indexOf(Z);if(D===-1){for(let dt=0;dt<T.length;dt++)if(dt>=b.length){b.push(Z),D=dt;break}else if(b[dt]===null){b[dt]=Z,D=dt;break}if(D===-1)break}const it=T[D];it&&it.connect(Z)}}const A=new $,C=new $;function U(F,q,Z){A.setFromMatrixPosition(q.matrixWorld),C.setFromMatrixPosition(Z.matrixWorld);const D=A.distanceTo(C),it=q.projectionMatrix.elements,dt=Z.projectionMatrix.elements,mt=it[14]/(it[10]-1),L=it[14]/(it[10]+1),lt=(it[9]+1)/it[5],at=(it[9]-1)/it[5],O=(it[8]-1)/it[0],Y=(dt[8]+1)/dt[0],ft=mt*O,ct=mt*Y,vt=D/(-O+Y),Ot=vt*-O;if(q.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Ot),F.translateZ(vt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),it[10]===-1)F.projectionMatrix.copy(q.projectionMatrix),F.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Pt=mt+vt,N=L+vt,R=ft-Ot,ut=ct+(D-Ot),pt=lt*L/N*Pt,Mt=at*L/N*Pt;F.projectionMatrix.makePerspective(R,ut,pt,Mt,Pt,N),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function z(F,q){q===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(q.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let q=F.near,Z=F.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(Z=v.depthFar)),X.near=M.near=w.near=q,X.far=M.far=w.far=Z,(st!==X.near||ht!==X.far)&&(i.updateRenderState({depthNear:X.near,depthFar:X.far}),st=X.near,ht=X.far),X.layers.mask=F.layers.mask|6,w.layers.mask=X.layers.mask&3,M.layers.mask=X.layers.mask&5;const D=F.parent,it=X.cameras;z(X,D);for(let dt=0;dt<it.length;dt++)z(it[dt],D);it.length===2?U(X,w,M):X.projectionMatrix.copy(w.projectionMatrix),V(F,X,D)};function V(F,q,Z){Z===null?F.matrix.copy(q.matrixWorld):(F.matrix.copy(Z.matrixWorld),F.matrix.invert(),F.matrix.multiply(q.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(q.projectionMatrix),F.projectionMatrixInverse.copy(q.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=zs*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(F){c=F,f!==null&&(f.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(X)},this.getCameraTexture=function(F){return p[F]};let G=null;function j(F,q){if(h=q.getViewerPose(l||a),g=q,h!==null){const Z=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let D=!1;Z.length!==X.cameras.length&&(X.cameras.length=0,D=!0);for(let L=0;L<Z.length;L++){const lt=Z[L];let at=null;if(d!==null)at=d.getViewport(lt);else{const Y=u.getViewSubImage(f,lt);at=Y.viewport,L===0&&(t.setRenderTargetTextures(x,Y.colorTexture,Y.depthStencilTexture),t.setRenderTarget(x))}let O=k[L];O===void 0&&(O=new Mn,O.layers.enable(L),O.viewport=new Re,k[L]=O),O.matrix.fromArray(lt.transform.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale),O.projectionMatrix.fromArray(lt.projectionMatrix),O.projectionMatrixInverse.copy(O.projectionMatrix).invert(),O.viewport.set(at.x,at.y,at.width,at.height),L===0&&(X.matrix.copy(O.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),D===!0&&X.cameras.push(O)}const it=i.enabledFeatures;if(it&&it.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){u=n.getBinding();const L=u.getDepthInformation(Z[0]);L&&L.isValid&&L.texture&&v.init(L,i.renderState)}if(it&&it.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let L=0;L<Z.length;L++){const lt=Z[L].camera;if(lt){let at=p[lt];at||(at=new cu,p[lt]=at);const O=u.getCameraImage(lt);at.sourceTexture=O}}}}for(let Z=0;Z<T.length;Z++){const D=b[Z],it=T[Z];D!==null&&it!==void 0&&it.update(D,q,l||a)}G&&G(F,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}const rt=new wu;rt.setAnimationLoop(j),this.setAnimationLoop=function(F){G=F},this.dispose=function(){}}}const $i=new Dn,Dv=new se;function Uv(s,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,nu(s)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function i(v,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(v,p):p.isMeshToonMaterial?(r(v,p),u(v,p)):p.isMeshPhongMaterial?(r(v,p),h(v,p)):p.isMeshStandardMaterial?(r(v,p),f(v,p),p.isMeshPhysicalMaterial&&d(v,p,x)):p.isMeshMatcapMaterial?(r(v,p),g(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),m(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?c(v,p,y,_):p.isSpriteMaterial?l(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===xn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===xn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const y=t.get(p),_=y.envMap,x=y.envMapRotation;_&&(v.envMap.value=_,$i.copy(x),$i.x*=-1,$i.y*=-1,$i.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),v.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler($i)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function c(v,p,y,_){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*y,v.scale.value=_*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function l(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function u(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function f(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function d(v,p,y){v.ior.value=p.ior,p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,p){p.matcap&&(v.matcap.value=p.matcap)}function m(v,p){const y=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nv(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=i[y.id];x===void 0&&(g(y),x=h(y),i[y.id]=x,y.addEventListener("dispose",v));const T=_.program;n.updateUBOMapping(y,T);const b=t.render.frame;r[y.id]!==b&&(f(y),r[y.id]=b)}function h(y){const _=u();y.__bindingPointIndex=_;const x=s.createBuffer(),T=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,T,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=i[y.id],x=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,P=x.length;b<P;b++){const I=Array.isArray(x[b])?x[b]:[x[b]];for(let w=0,M=I.length;w<M;w++){const k=I[w];if(d(k,b,w,T)===!0){const X=k.__offset,st=Array.isArray(k.value)?k.value:[k.value];let ht=0;for(let K=0;K<st.length;K++){const J=st[K],E=m(J);typeof J=="number"||typeof J=="boolean"?(k.__data[0]=J,s.bufferSubData(s.UNIFORM_BUFFER,X+ht,k.__data)):J.isMatrix3?(k.__data[0]=J.elements[0],k.__data[1]=J.elements[1],k.__data[2]=J.elements[2],k.__data[3]=0,k.__data[4]=J.elements[3],k.__data[5]=J.elements[4],k.__data[6]=J.elements[5],k.__data[7]=0,k.__data[8]=J.elements[6],k.__data[9]=J.elements[7],k.__data[10]=J.elements[8],k.__data[11]=0):(J.toArray(k.__data,ht),ht+=E.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,X,k.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,_,x,T){const b=y.value,P=_+"_"+x;if(T[P]===void 0)return typeof b=="number"||typeof b=="boolean"?T[P]=b:T[P]=b.clone(),!0;{const I=T[P];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return T[P]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function g(y){const _=y.uniforms;let x=0;const T=16;for(let P=0,I=_.length;P<I;P++){const w=Array.isArray(_[P])?_[P]:[_[P]];for(let M=0,k=w.length;M<k;M++){const X=w[M],st=Array.isArray(X.value)?X.value:[X.value];for(let ht=0,K=st.length;ht<K;ht++){const J=st[ht],E=m(J),A=x%T,C=A%E.boundary,U=A+C;x+=C,U!==0&&T-U<E.storage&&(x+=T-U),X.__data=new Float32Array(E.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=x,x+=E.storage}}}const b=x%T;return b>0&&(x+=T-b),y.__size=x,y.__cache={},this}function m(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function v(y){const _=y.target;_.removeEventListener("dispose",v);const x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class kv{constructor(t={}){const{canvas:e=ad(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),m=new Int32Array(4);let v=null,p=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=hn;let b=0,P=0,I=null,w=-1,M=null;const k=new Re,X=new Re;let st=null;const ht=new Yt(0);let K=0,J=e.width,E=e.height,A=1,C=null,U=null;const z=new Re(0,0,J,E),V=new Re(0,0,J,E);let G=!1;const j=new Ol;let rt=!1,F=!1;const q=new se,Z=new $,D=new Re,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let dt=!1;function mt(){return I===null?A:1}let L=n;function lt(S,B){return e.getContext(S,B)}try{const S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tl}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),L===null){const B="webgl2";if(L=lt(B,S),L===null)throw lt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let at,O,Y,ft,ct,vt,Ot,Pt,N,R,ut,pt,Mt,gt,Ht,At,Ut,Gt,bt,Tt,te,Vt,Rt,ce;function et(){at=new qg(L),at.init(),Vt=new Rv(L,at),O=new Og(L,at,t,Vt),Y=new Tv(L,at),O.reversedDepthBuffer&&f&&Y.buffers.depth.setReversed(!0),ft=new Zg(L),ct=new dv,vt=new Av(L,at,Y,ct,O,Vt,ft),Ot=new Vg(x),Pt=new Xg(x),N=new ep(L),Rt=new zg(L,N),R=new Yg(L,N,ft,Rt),ut=new jg(L,R,N,ft),bt=new $g(L,O,vt),At=new Bg(ct),pt=new fv(x,Ot,Pt,at,O,Rt,At),Mt=new Uv(x,ct),gt=new mv,Ht=new Mv(at),Gt=new kg(x,Ot,Pt,Y,ut,d,c),Ut=new wv(x,ut,O),ce=new Nv(L,ft,O,Y),Tt=new Fg(L,at,ft),te=new Kg(L,at,ft),ft.programs=pt.programs,x.capabilities=O,x.extensions=at,x.properties=ct,x.renderLists=gt,x.shadowMap=Ut,x.state=Y,x.info=ft}et();const Dt=new Lv(x,L);this.xr=Dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=at.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=at.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(S){S!==void 0&&(A=S,this.setSize(J,E,!1))},this.getSize=function(S){return S.set(J,E)},this.setSize=function(S,B,W=!0){if(Dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,E=B,e.width=Math.floor(S*A),e.height=Math.floor(B*A),W===!0&&(e.style.width=S+"px",e.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(J*A,E*A).floor()},this.setDrawingBufferSize=function(S,B,W){J=S,E=B,A=W,e.width=Math.floor(S*W),e.height=Math.floor(B*W),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(k)},this.getViewport=function(S){return S.copy(z)},this.setViewport=function(S,B,W,nt){S.isVector4?z.set(S.x,S.y,S.z,S.w):z.set(S,B,W,nt),Y.viewport(k.copy(z).multiplyScalar(A).round())},this.getScissor=function(S){return S.copy(V)},this.setScissor=function(S,B,W,nt){S.isVector4?V.set(S.x,S.y,S.z,S.w):V.set(S,B,W,nt),Y.scissor(X.copy(V).multiplyScalar(A).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(S){Y.setScissorTest(G=S)},this.setOpaqueSort=function(S){C=S},this.setTransparentSort=function(S){U=S},this.getClearColor=function(S){return S.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,W=!0){let nt=0;if(S){let tt=!1;if(I!==null){const xt=I.texture.format;tt=xt===Dl||xt===Ll||xt===Il}if(tt){const xt=I.texture.type,Et=xt===si||xt===rs||xt===ur||xt===fr||xt===Cl||xt===Pl,Ft=Gt.getClearColor(),Bt=Gt.getClearAlpha(),jt=Ft.r,Jt=Ft.g,Qt=Ft.b;Et?(g[0]=jt,g[1]=Jt,g[2]=Qt,g[3]=Bt,L.clearBufferuiv(L.COLOR,0,g)):(m[0]=jt,m[1]=Jt,m[2]=Qt,m[3]=Bt,L.clearBufferiv(L.COLOR,0,m))}else nt|=L.COLOR_BUFFER_BIT}B&&(nt|=L.DEPTH_BUFFER_BIT),W&&(nt|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Gt.dispose(),gt.dispose(),Ht.dispose(),ct.dispose(),Ot.dispose(),Pt.dispose(),ut.dispose(),Rt.dispose(),ce.dispose(),pt.dispose(),Dt.dispose(),Dt.removeEventListener("sessionstart",fn),Dt.removeEventListener("sessionend",Vn),Ye.stop()};function zt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Zt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=ft.autoReset,B=Ut.enabled,W=Ut.autoUpdate,nt=Ut.needsUpdate,tt=Ut.type;et(),ft.autoReset=S,Ut.enabled=B,Ut.autoUpdate=W,Ut.needsUpdate=nt,Ut.type=tt}function Ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function wt(S){const B=S.target;B.removeEventListener("dispose",wt),Kt(B)}function Kt(S){$t(S),ct.remove(S)}function $t(S){const B=ct.get(S).programs;B!==void 0&&(B.forEach(function(W){pt.releaseProgram(W)}),S.isShaderMaterial&&pt.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,W,nt,tt,xt){B===null&&(B=it);const Et=tt.isMesh&&tt.matrixWorld.determinant()<0,Ft=de(S,B,W,nt,tt);Y.setMaterial(nt,Et);let Bt=W.index,jt=1;if(nt.wireframe===!0){if(Bt=R.getWireframeAttribute(W),Bt===void 0)return;jt=2}const Jt=W.drawRange,Qt=W.attributes.position;let pe=Jt.start*jt,be=(Jt.start+Jt.count)*jt;xt!==null&&(pe=Math.max(pe,xt.start*jt),be=Math.min(be,(xt.start+xt.count)*jt)),Bt!==null?(pe=Math.max(pe,0),be=Math.min(be,Bt.count)):Qt!=null&&(pe=Math.max(pe,0),be=Math.min(be,Qt.count));const we=be-pe;if(we<0||we===1/0)return;Rt.setup(tt,nt,Ft,W,Bt);let me,Ee=Tt;if(Bt!==null&&(me=N.get(Bt),Ee=te,Ee.setIndex(me)),tt.isMesh)nt.wireframe===!0?(Y.setLineWidth(nt.wireframeLinewidth*mt()),Ee.setMode(L.LINES)):Ee.setMode(L.TRIANGLES);else if(tt.isLine){let re=nt.linewidth;re===void 0&&(re=1),Y.setLineWidth(re*mt()),tt.isLineSegments?Ee.setMode(L.LINES):tt.isLineLoop?Ee.setMode(L.LINE_LOOP):Ee.setMode(L.LINE_STRIP)}else tt.isPoints?Ee.setMode(L.POINTS):tt.isSprite&&Ee.setMode(L.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Ee.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const re=tt._multiDrawStarts,Oe=tt._multiDrawCounts,Me=tt._multiDrawCount,Ke=Bt?N.get(Bt).bytesPerElement:1,En=ct.get(nt).currentProgram.getUniforms();for(let on=0;on<Me;on++)En.setValue(L,"_gl_DrawID",on),Ee.render(re[on]/Ke,Oe[on])}else if(tt.isInstancedMesh)Ee.renderInstances(pe,we,tt.count);else if(W.isInstancedBufferGeometry){const re=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Oe=Math.min(W.instanceCount,re);Ee.renderInstances(pe,we,Oe)}else Ee.render(pe,we)};function Ae(S,B,W){S.transparent===!0&&S.side===ve&&S.forceSinglePass===!1?(S.side=xn,S.needsUpdate=!0,Nt(S,B,W),S.side=Oi,S.needsUpdate=!0,Nt(S,B,W),S.side=ve):Nt(S,B,W)}this.compile=function(S,B,W=null){W===null&&(W=S),p=Ht.get(W),p.init(B),_.push(p),W.traverseVisible(function(tt){tt.isLight&&tt.layers.test(B.layers)&&(p.pushLight(tt),tt.castShadow&&p.pushShadow(tt))}),S!==W&&S.traverseVisible(function(tt){tt.isLight&&tt.layers.test(B.layers)&&(p.pushLight(tt),tt.castShadow&&p.pushShadow(tt))}),p.setupLights();const nt=new Set;return S.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const xt=tt.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){const Ft=xt[Et];Ae(Ft,W,tt),nt.add(Ft)}else Ae(xt,W,tt),nt.add(xt)}),p=_.pop(),nt},this.compileAsync=function(S,B,W=null){const nt=this.compile(S,B,W);return new Promise(tt=>{function xt(){if(nt.forEach(function(Et){ct.get(Et).currentProgram.isReady()&&nt.delete(Et)}),nt.size===0){tt(S);return}setTimeout(xt,10)}at.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ge=null;function un(S){ge&&ge(S)}function fn(){Ye.stop()}function Vn(){Ye.start()}const Ye=new wu;Ye.setAnimationLoop(un),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(S){ge=S,Dt.setAnimationLoop(S),S===null?Ye.stop():Ye.start()},Dt.addEventListener("sessionstart",fn),Dt.addEventListener("sessionend",Vn),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Dt.enabled===!0&&Dt.isPresenting===!0&&(Dt.cameraAutoUpdate===!0&&Dt.updateCamera(B),B=Dt.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,B,I),p=Ht.get(S,_.length),p.init(B),_.push(p),q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(q,ei,B.reversedDepth),F=this.localClippingEnabled,rt=At.init(this.clippingPlanes,F),v=gt.get(S,y.length),v.init(),y.push(v),Dt.enabled===!0&&Dt.isPresenting===!0){const xt=x.xr.getDepthSensingMesh();xt!==null&&ci(xt,B,-1/0,x.sortObjects)}ci(S,B,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(C,U),dt=Dt.enabled===!1||Dt.isPresenting===!1||Dt.hasDepthSensing()===!1,dt&&Gt.addToRenderList(v,S),this.info.render.frame++,rt===!0&&At.beginShadows();const W=p.state.shadowsArray;Ut.render(W,S,B),rt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const nt=v.opaque,tt=v.transmissive;if(p.setupLights(),B.isArrayCamera){const xt=B.cameras;if(tt.length>0)for(let Et=0,Ft=xt.length;Et<Ft;Et++){const Bt=xt[Et];yt(nt,tt,S,Bt)}dt&&Gt.render(S);for(let Et=0,Ft=xt.length;Et<Ft;Et++){const Bt=xt[Et];ot(v,S,Bt,Bt.viewport)}}else tt.length>0&&yt(nt,tt,S,B),dt&&Gt.render(S),ot(v,S,B);I!==null&&P===0&&(vt.updateMultisampleRenderTarget(I),vt.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(x,S,B),Rt.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],rt===!0&&At.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?v=y[y.length-1]:v=null};function ci(S,B,W,nt){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){nt&&D.setFromMatrixPosition(S.matrixWorld).applyMatrix4(q);const Et=ut.update(S),Ft=S.material;Ft.visible&&v.push(S,Et,Ft,W,D.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){const Et=ut.update(S),Ft=S.material;if(nt&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),D.copy(S.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),D.copy(Et.boundingSphere.center)),D.applyMatrix4(S.matrixWorld).applyMatrix4(q)),Array.isArray(Ft)){const Bt=Et.groups;for(let jt=0,Jt=Bt.length;jt<Jt;jt++){const Qt=Bt[jt],pe=Ft[Qt.materialIndex];pe&&pe.visible&&v.push(S,Et,pe,W,D.z,Qt)}}else Ft.visible&&v.push(S,Et,Ft,W,D.z,null)}}const xt=S.children;for(let Et=0,Ft=xt.length;Et<Ft;Et++)ci(xt[Et],B,W,nt)}function ot(S,B,W,nt){const tt=S.opaque,xt=S.transmissive,Et=S.transparent;p.setupLightsView(W),rt===!0&&At.setGlobalState(x.clippingPlanes,W),nt&&Y.viewport(k.copy(nt)),tt.length>0&&St(tt,B,W),xt.length>0&&St(xt,B,W),Et.length>0&&St(Et,B,W),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function yt(S,B,W,nt){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[nt.id]===void 0&&(p.state.transmissionRenderTarget[nt.id]=new Bi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Vs:si,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const xt=p.state.transmissionRenderTarget[nt.id],Et=nt.viewport||k;xt.setSize(Et.z*x.transmissionResolutionScale,Et.w*x.transmissionResolutionScale);const Ft=x.getRenderTarget(),Bt=x.getActiveCubeFace(),jt=x.getActiveMipmapLevel();x.setRenderTarget(xt),x.getClearColor(ht),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),dt&&Gt.render(W);const Jt=x.toneMapping;x.toneMapping=yi;const Qt=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),p.setupLightsView(nt),rt===!0&&At.setGlobalState(x.clippingPlanes,nt),St(S,W,nt),vt.updateMultisampleRenderTarget(xt),vt.updateRenderTargetMipmap(xt),at.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let be=0,we=B.length;be<we;be++){const me=B[be],Ee=me.object,re=me.geometry,Oe=me.material,Me=me.group;if(Oe.side===ve&&Ee.layers.test(nt.layers)){const Ke=Oe.side;Oe.side=xn,Oe.needsUpdate=!0,_t(Ee,W,nt,re,Oe,Me),Oe.side=Ke,Oe.needsUpdate=!0,pe=!0}}pe===!0&&(vt.updateMultisampleRenderTarget(xt),vt.updateRenderTargetMipmap(xt))}x.setRenderTarget(Ft,Bt,jt),x.setClearColor(ht,K),Qt!==void 0&&(nt.viewport=Qt),x.toneMapping=Jt}function St(S,B,W){const nt=B.isScene===!0?B.overrideMaterial:null;for(let tt=0,xt=S.length;tt<xt;tt++){const Et=S[tt],Ft=Et.object,Bt=Et.geometry,jt=Et.group;let Jt=Et.material;Jt.allowOverride===!0&&nt!==null&&(Jt=nt),Ft.layers.test(W.layers)&&_t(Ft,B,W,Bt,Jt,jt)}}function _t(S,B,W,nt,tt,xt){S.onBeforeRender(x,B,W,nt,tt,xt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),tt.onBeforeRender(x,B,W,nt,S,xt),tt.transparent===!0&&tt.side===ve&&tt.forceSinglePass===!1?(tt.side=xn,tt.needsUpdate=!0,x.renderBufferDirect(W,B,nt,tt,S,xt),tt.side=Oi,tt.needsUpdate=!0,x.renderBufferDirect(W,B,nt,tt,S,xt),tt.side=ve):x.renderBufferDirect(W,B,nt,tt,S,xt),S.onAfterRender(x,B,W,nt,tt,xt)}function Nt(S,B,W){B.isScene!==!0&&(B=it);const nt=ct.get(S),tt=p.state.lights,xt=p.state.shadowsArray,Et=tt.state.version,Ft=pt.getParameters(S,tt.state,xt,B,W),Bt=pt.getProgramCacheKey(Ft);let jt=nt.programs;nt.environment=S.isMeshStandardMaterial?B.environment:null,nt.fog=B.fog,nt.envMap=(S.isMeshStandardMaterial?Pt:Ot).get(S.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,jt===void 0&&(S.addEventListener("dispose",wt),jt=new Map,nt.programs=jt);let Jt=jt.get(Bt);if(Jt!==void 0){if(nt.currentProgram===Jt&&nt.lightsStateVersion===Et)return ie(S,Ft),Jt}else Ft.uniforms=pt.getUniforms(S),S.onBeforeCompile(Ft,x),Jt=pt.acquireProgram(Ft,Bt),jt.set(Bt,Jt),nt.uniforms=Ft.uniforms;const Qt=nt.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Qt.clippingPlanes=At.uniform),ie(S,Ft),nt.needsLights=$e(S),nt.lightsStateVersion=Et,nt.needsLights&&(Qt.ambientLightColor.value=tt.state.ambient,Qt.lightProbe.value=tt.state.probe,Qt.directionalLights.value=tt.state.directional,Qt.directionalLightShadows.value=tt.state.directionalShadow,Qt.spotLights.value=tt.state.spot,Qt.spotLightShadows.value=tt.state.spotShadow,Qt.rectAreaLights.value=tt.state.rectArea,Qt.ltc_1.value=tt.state.rectAreaLTC1,Qt.ltc_2.value=tt.state.rectAreaLTC2,Qt.pointLights.value=tt.state.point,Qt.pointLightShadows.value=tt.state.pointShadow,Qt.hemisphereLights.value=tt.state.hemi,Qt.directionalShadowMap.value=tt.state.directionalShadowMap,Qt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Qt.spotShadowMap.value=tt.state.spotShadowMap,Qt.spotLightMatrix.value=tt.state.spotLightMatrix,Qt.spotLightMap.value=tt.state.spotLightMap,Qt.pointShadowMap.value=tt.state.pointShadowMap,Qt.pointShadowMatrix.value=tt.state.pointShadowMatrix),nt.currentProgram=Jt,nt.uniformsList=null,Jt}function ae(S){if(S.uniformsList===null){const B=S.currentProgram.getUniforms();S.uniformsList=oa.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function ie(S,B){const W=ct.get(S);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function de(S,B,W,nt,tt){B.isScene!==!0&&(B=it),vt.resetTextureUnits();const xt=B.fog,Et=nt.isMeshStandardMaterial?B.environment:null,Ft=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ks,Bt=(nt.isMeshStandardMaterial?Pt:Ot).get(nt.envMap||Et),jt=nt.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Jt=!!W.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Qt=!!W.morphAttributes.position,pe=!!W.morphAttributes.normal,be=!!W.morphAttributes.color;let we=yi;nt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(we=x.toneMapping);const me=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=me!==void 0?me.length:0,re=ct.get(nt),Oe=p.state.lights;if(rt===!0&&(F===!0||S!==M)){const dn=S===M&&nt.id===w;At.setState(nt,S,dn)}let Me=!1;nt.version===re.__version?(re.needsLights&&re.lightsStateVersion!==Oe.state.version||re.outputColorSpace!==Ft||tt.isBatchedMesh&&re.batching===!1||!tt.isBatchedMesh&&re.batching===!0||tt.isBatchedMesh&&re.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&re.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&re.instancing===!1||!tt.isInstancedMesh&&re.instancing===!0||tt.isSkinnedMesh&&re.skinning===!1||!tt.isSkinnedMesh&&re.skinning===!0||tt.isInstancedMesh&&re.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&re.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&re.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&re.instancingMorph===!1&&tt.morphTexture!==null||re.envMap!==Bt||nt.fog===!0&&re.fog!==xt||re.numClippingPlanes!==void 0&&(re.numClippingPlanes!==At.numPlanes||re.numIntersection!==At.numIntersection)||re.vertexAlphas!==jt||re.vertexTangents!==Jt||re.morphTargets!==Qt||re.morphNormals!==pe||re.morphColors!==be||re.toneMapping!==we||re.morphTargetsCount!==Ee)&&(Me=!0):(Me=!0,re.__version=nt.version);let Ke=re.currentProgram;Me===!0&&(Ke=Nt(nt,B,tt));let En=!1,on=!1,Gi=!1;const We=Ke.getUniforms(),Un=re.uniforms;if(Y.useProgram(Ke.program)&&(En=!0,on=!0,Gi=!0),nt.id!==w&&(w=nt.id,on=!0),En||M!==S){Y.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),We.setValue(L,"projectionMatrix",S.projectionMatrix),We.setValue(L,"viewMatrix",S.matrixWorldInverse);const yn=We.map.cameraPosition;yn!==void 0&&yn.setValue(L,Z.setFromMatrixPosition(S.matrixWorld)),O.logarithmicDepthBuffer&&We.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&We.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,on=!0,Gi=!0)}if(tt.isSkinnedMesh){We.setOptional(L,tt,"bindMatrix"),We.setOptional(L,tt,"bindMatrixInverse");const dn=tt.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),We.setValue(L,"boneTexture",dn.boneTexture,vt))}tt.isBatchedMesh&&(We.setOptional(L,tt,"batchingTexture"),We.setValue(L,"batchingTexture",tt._matricesTexture,vt),We.setOptional(L,tt,"batchingIdTexture"),We.setValue(L,"batchingIdTexture",tt._indirectTexture,vt),We.setOptional(L,tt,"batchingColorTexture"),tt._colorsTexture!==null&&We.setValue(L,"batchingColorTexture",tt._colorsTexture,vt));const Nn=W.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&bt.update(tt,W,Ke),(on||re.receiveShadow!==tt.receiveShadow)&&(re.receiveShadow=tt.receiveShadow,We.setValue(L,"receiveShadow",tt.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(Un.envMap.value=Bt,Un.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&B.environment!==null&&(Un.envMapIntensity.value=B.environmentIntensity),on&&(We.setValue(L,"toneMappingExposure",x.toneMappingExposure),re.needsLights&&Se(Un,Gi),xt&&nt.fog===!0&&Mt.refreshFogUniforms(Un,xt),Mt.refreshMaterialUniforms(Un,nt,A,E,p.state.transmissionRenderTarget[S.id]),oa.upload(L,ae(re),Un,vt)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(oa.upload(L,ae(re),Un,vt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&We.setValue(L,"center",tt.center),We.setValue(L,"modelViewMatrix",tt.modelViewMatrix),We.setValue(L,"normalMatrix",tt.normalMatrix),We.setValue(L,"modelMatrix",tt.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){const dn=nt.uniformsGroups;for(let yn=0,Na=dn.length;yn<Na;yn++){const Wi=dn[yn];ce.update(Wi,Ke),ce.bind(Wi,Ke)}}return Ke}function Se(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function $e(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,B,W){const nt=ct.get(S);nt.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),ct.get(S.texture).__webglTexture=B,ct.get(S.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:W,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){const W=ct.get(S);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const ee=L.createFramebuffer();this.setRenderTarget=function(S,B=0,W=0){I=S,b=B,P=W;let nt=!0,tt=null,xt=!1,Et=!1;if(S){const Bt=ct.get(S);if(Bt.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(L.FRAMEBUFFER,null),nt=!1;else if(Bt.__webglFramebuffer===void 0)vt.setupRenderTarget(S);else if(Bt.__hasExternalTextures)vt.rebindTextures(S,ct.get(S.texture).__webglTexture,ct.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Qt=S.depthTexture;if(Bt.__boundDepthTexture!==Qt){if(Qt!==null&&ct.has(Qt)&&(S.width!==Qt.image.width||S.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(S)}}const jt=S.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Et=!0);const Jt=ct.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?tt=Jt[B][W]:tt=Jt[B],xt=!0):S.samples>0&&vt.useMultisampledRTT(S)===!1?tt=ct.get(S).__webglMultisampledFramebuffer:Array.isArray(Jt)?tt=Jt[W]:tt=Jt,k.copy(S.viewport),X.copy(S.scissor),st=S.scissorTest}else k.copy(z).multiplyScalar(A).floor(),X.copy(V).multiplyScalar(A).floor(),st=G;if(W!==0&&(tt=ee),Y.bindFramebuffer(L.FRAMEBUFFER,tt)&&nt&&Y.drawBuffers(S,tt),Y.viewport(k),Y.scissor(X),Y.setScissorTest(st),xt){const Bt=ct.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Bt.__webglTexture,W)}else if(Et){const Bt=B;for(let jt=0;jt<S.textures.length;jt++){const Jt=ct.get(S.textures[jt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+jt,Jt.__webglTexture,W,Bt)}}else if(S!==null&&W!==0){const Bt=ct.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bt.__webglTexture,W)}w=-1},this.readRenderTargetPixels=function(S,B,W,nt,tt,xt,Et,Ft=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(Bt=Bt[Et]),Bt){Y.bindFramebuffer(L.FRAMEBUFFER,Bt);try{const jt=S.textures[Ft],Jt=jt.format,Qt=jt.type;if(!O.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-nt&&W>=0&&W<=S.height-tt&&(S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft),L.readPixels(B,W,nt,tt,Vt.convert(Jt),Vt.convert(Qt),xt))}finally{const jt=I!==null?ct.get(I).__webglFramebuffer:null;Y.bindFramebuffer(L.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(S,B,W,nt,tt,xt,Et,Ft=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=ct.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Et!==void 0&&(Bt=Bt[Et]),Bt)if(B>=0&&B<=S.width-nt&&W>=0&&W<=S.height-tt){Y.bindFramebuffer(L.FRAMEBUFFER,Bt);const jt=S.textures[Ft],Jt=jt.format,Qt=jt.type;if(!O.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,pe),L.bufferData(L.PIXEL_PACK_BUFFER,xt.byteLength,L.STREAM_READ),S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft),L.readPixels(B,W,nt,tt,Vt.convert(Jt),Vt.convert(Qt),0);const be=I!==null?ct.get(I).__webglFramebuffer:null;Y.bindFramebuffer(L.FRAMEBUFFER,be);const we=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await od(L,we,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,pe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xt),L.deleteBuffer(pe),L.deleteSync(we),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,W=0){const nt=Math.pow(2,-W),tt=Math.floor(S.image.width*nt),xt=Math.floor(S.image.height*nt),Et=B!==null?B.x:0,Ft=B!==null?B.y:0;vt.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,Et,Ft,tt,xt),Y.unbindTexture()};const De=L.createFramebuffer(),Q=L.createFramebuffer();this.copyTextureToTexture=function(S,B,W=null,nt=null,tt=0,xt=null){xt===null&&(tt!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=tt,tt=0):xt=0);let Et,Ft,Bt,jt,Jt,Qt,pe,be,we;const me=S.isCompressedTexture?S.mipmaps[xt]:S.image;if(W!==null)Et=W.max.x-W.min.x,Ft=W.max.y-W.min.y,Bt=W.isBox3?W.max.z-W.min.z:1,jt=W.min.x,Jt=W.min.y,Qt=W.isBox3?W.min.z:0;else{const Nn=Math.pow(2,-tt);Et=Math.floor(me.width*Nn),Ft=Math.floor(me.height*Nn),S.isDataArrayTexture?Bt=me.depth:S.isData3DTexture?Bt=Math.floor(me.depth*Nn):Bt=1,jt=0,Jt=0,Qt=0}nt!==null?(pe=nt.x,be=nt.y,we=nt.z):(pe=0,be=0,we=0);const Ee=Vt.convert(B.format),re=Vt.convert(B.type);let Oe;B.isData3DTexture?(vt.setTexture3D(B,0),Oe=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(vt.setTexture2DArray(B,0),Oe=L.TEXTURE_2D_ARRAY):(vt.setTexture2D(B,0),Oe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const Me=L.getParameter(L.UNPACK_ROW_LENGTH),Ke=L.getParameter(L.UNPACK_IMAGE_HEIGHT),En=L.getParameter(L.UNPACK_SKIP_PIXELS),on=L.getParameter(L.UNPACK_SKIP_ROWS),Gi=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,jt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Jt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qt);const We=S.isDataArrayTexture||S.isData3DTexture,Un=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){const Nn=ct.get(S),dn=ct.get(B),yn=ct.get(Nn.__renderTarget),Na=ct.get(dn.__renderTarget);Y.bindFramebuffer(L.READ_FRAMEBUFFER,yn.__webglFramebuffer),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,Na.__webglFramebuffer);for(let Wi=0;Wi<Bt;Wi++)We&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(S).__webglTexture,tt,Qt+Wi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(B).__webglTexture,xt,we+Wi)),L.blitFramebuffer(jt,Jt,Et,Ft,pe,be,Et,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST);Y.bindFramebuffer(L.READ_FRAMEBUFFER,null),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(tt!==0||S.isRenderTargetTexture||ct.has(S)){const Nn=ct.get(S),dn=ct.get(B);Y.bindFramebuffer(L.READ_FRAMEBUFFER,De),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,Q);for(let yn=0;yn<Bt;yn++)We?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nn.__webglTexture,tt,Qt+yn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Nn.__webglTexture,tt),Un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,xt,we+yn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,xt),tt!==0?L.blitFramebuffer(jt,Jt,Et,Ft,pe,be,Et,Ft,L.COLOR_BUFFER_BIT,L.NEAREST):Un?L.copyTexSubImage3D(Oe,xt,pe,be,we+yn,jt,Jt,Et,Ft):L.copyTexSubImage2D(Oe,xt,pe,be,jt,Jt,Et,Ft);Y.bindFramebuffer(L.READ_FRAMEBUFFER,null),Y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Un?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Oe,xt,pe,be,we,Et,Ft,Bt,Ee,re,me.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(Oe,xt,pe,be,we,Et,Ft,Bt,Ee,me.data):L.texSubImage3D(Oe,xt,pe,be,we,Et,Ft,Bt,Ee,re,me):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xt,pe,be,Et,Ft,Ee,re,me.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xt,pe,be,me.width,me.height,Ee,me.data):L.texSubImage2D(L.TEXTURE_2D,xt,pe,be,Et,Ft,Ee,re,me);L.pixelStorei(L.UNPACK_ROW_LENGTH,Me),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ke),L.pixelStorei(L.UNPACK_SKIP_PIXELS,En),L.pixelStorei(L.UNPACK_SKIP_ROWS,on),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gi),xt===0&&B.generateMipmaps&&L.generateMipmap(Oe),Y.unbindTexture()},this.initRenderTarget=function(S){ct.get(S).__webglFramebuffer===void 0&&vt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?vt.setTextureCube(S,0):S.isData3DTexture?vt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?vt.setTexture2DArray(S,0):vt.setTexture2D(S,0),Y.unbindTexture()},this.resetState=function(){b=0,P=0,I=null,Y.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}const Zl=41.9785,Cu=34.0075,$l=Zl*Math.PI/180,bl=.00669438,Pu=6378137,zv=Pu/Math.sqrt(1-bl*Math.sin($l)**2),Fv=zv*Math.cos($l)*Math.PI/180,Ov=Pu*(1-bl)/Math.pow(1-bl*Math.sin($l)**2,1.5)*Math.PI/180,Iu=s=>Cu+s/Fv,Lu=s=>Zl-s/Ov,he=(s,t,e)=>s<t?t:s>e?e:s,fe=(s,t,e)=>s+(t-s)*e,Bv=(s,t,e)=>{const n=he((e-s)/(t-s),0,1);return n*n*(3-2*n)};function an(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Vv(s,t,e){let n=!1;for(let i=0,r=s.length-2;i<s.length;r=i,i+=2){const a=s[i+1],o=s[r+1];a>e!=o>e&&t<(s[r]-s[i])*(e-a)/(o-a)+s[i]&&(n=!n)}return n}function Sl(s){let t=0;for(let e=0,n=s.length-2;e<s.length;n=e,e+=2)t+=s[n]*s[e+1]-s[e]*s[n+1];return t/2}class ss{c;m;s;constructor(t=40){this.c=t,this.m=new Map,this.s=[]}add(t,e,n,i,r){const a=this.s.push([t,e,n,i,r])-1,o=this.c;for(let c=Math.floor(Math.min(t,n)/o);c<=Math.floor(Math.max(t,n)/o);c++)for(let l=Math.floor(Math.min(e,i)/o);l<=Math.floor(Math.max(e,i)/o);l++){const h=c*100003+l;let u=this.m.get(h);u||this.m.set(h,u=[]),u.push(a)}}addLine(t,e,n=!1){for(let i=0;i+3<t.length;i+=2)this.add(t[i],t[i+1],t[i+2],t[i+3],e);n&&this.add(t[t.length-2],t[t.length-1],t[0],t[1],e)}near(t,e,n,i){const r=this.c;let a=n*n,o=null;for(let c=Math.floor((t-n)/r);c<=Math.floor((t+n)/r);c++)for(let l=Math.floor((e-n)/r);l<=Math.floor((e+n)/r);l++){const h=this.m.get(c*100003+l);if(h)for(const u of h){const f=this.s[u];if(i&&!i(f[4]))continue;const d=f[2]-f[0],g=f[3]-f[1],m=d*d+g*g||1e-9,v=he(((t-f[0])*d+(e-f[1])*g)/m,0,1),p=f[0]+d*v,y=f[1]+g*v,_=(t-p)**2+(e-y)**2;_<a&&(a=_,o={d:0,x:p,z:y,ref:f[4],dx:d,dz:g})}}return o&&(o.d=Math.sqrt(a)),o}}class Du{c;m;constructor(t=40){this.c=t,this.m=new Map}add(t,e){let n=1e9,i=1e9,r=-1e9,a=-1e9;for(let c=0;c<t.length;c+=2)n=Math.min(n,t[c]),r=Math.max(r,t[c]),i=Math.min(i,t[c+1]),a=Math.max(a,t[c+1]);const o={p:t,ref:e};for(let c=Math.floor(n/this.c);c<=Math.floor(r/this.c);c++)for(let l=Math.floor(i/this.c);l<=Math.floor(a/this.c);l++){const h=c*100003+l;let u=this.m.get(h);u||this.m.set(h,u=[]),u.push(o)}}at(t,e){const n=this.m.get(Math.floor(t/this.c)*100003+Math.floor(e/this.c));if(n){for(const i of n)if(Vv(i.p,t,e))return i.ref}return null}}class Sh{x0;z0;step;nx;nz;data;constructor(t,e,n,i,r,a){Object.assign(this,{x0:t,z0:e,step:n,nx:i,nz:r,data:a})}at(t,e){const n=he((t-this.x0)/this.step,0,this.nx-1.001),i=he((e-this.z0)/this.step,0,this.nz-1.001),r=n|0,a=i|0,o=n-r,c=i-a,l=a*this.nx+r,h=this.data,u=h[l],f=h[l+1],d=h[l+this.nx],g=h[l+this.nx+1];return o+c<=1?u+(f-u)*o+(d-u)*c:g+(d-g)*(1-o)+(f-g)*(1-c)}}const jl=()=>({v:1,b:{},y:{}}),Ma="abana.duzen",Hv=["ev","ahsap","resmi","ticari","cami","hamam","abanaevi"],Gv=["asphalt","parke","pave","dirt"],Wv=/^(primary|secondary|tertiary|unclassified|residential|living_street|service|pedestrian|track|cycleway|footway|path|steps)(_link)?$/;function wl(s){const t=jl(),e=(c,l,h)=>Number.isFinite(c)?he(c,l,h):void 0,n=(c,l)=>Array.isArray(c)&&c.length>=l&&c.length<=4e3&&c.length%2===0&&c.every(h=>Number.isFinite(h)&&Math.abs(h)<9e3)?c:void 0,i=c=>typeof c=="string"?c.slice(0,60):void 0,r=(c,l,h)=>{for(const u in h)h[u]===void 0&&delete h[u];Object.keys(h).length&&(c[l]=h)},a=(c,l)=>typeof c=="string"&&c.trim()?c.trim().slice(0,l):void 0,o=c=>{if(!c||typeof c!="object")return;const l={};for(const[h,u]of Object.entries(c).slice(0,80))/^\d{1,3}_[0-2]$/.test(h)&&u&&typeof u=="object"&&r(l,h,{ad:a(u.ad,28),tn:a(u.tn,40),r:/^#[0-9a-f]{6}$/i.test(u.r)?u.r:void 0,t:u.t===void 0?void 0:u.t?1:0});return Object.keys(l).length?l:void 0};if(!s||typeof s!="object")return t;for(const[c,l]of Object.entries(s.b||{})){if(!l||typeof l!="object")continue;const h=c[0]==="n",u=n(l.p,6);h&&!u||r(t.b,c,{sil:l.sil&&!h?1:void 0,p:u,f:Number.isFinite(l.f)?Math.round(he(l.f,1,20)):void 0,k:Hv.includes(l.k)?l.k:void 0,d:l.d===void 0?void 0:l.d?1:0,c:l.c===""||/^#[0-9a-f]{6}$/i.test(l.c)?l.c:void 0,n:i(l.n),h:e(l.h,2.2,7),ds:o(l.ds),oz:l.oz===0?0:void 0})}for(const[c,l]of Object.entries(s.y||{})){if(!l||typeof l!="object")continue;const h=c[0]==="n",u=n(l.kp,4);h&&!u||r(t.y,c,{sil:l.sil&&!h?1:void 0,kp:u,n:i(l.n),w:e(l.w,1,20),c:Wv.test(l.c)?l.c:void 0,t:Gv.includes(l.t)?l.t:void 0})}return t}async function Xv(){try{const s=localStorage.getItem(Ma);if(s)return wl(JSON.parse(s))}catch{}try{const s=await fetch("veri/duzen.json",{cache:"no-cache"});if(s.ok)return wl(await s.json())}catch{}return jl()}async function qv(s){const t=JSON.stringify(s);if(/^(localhost|127\.)/.test(location.hostname))try{if((await fetch("duzen",{method:"POST",headers:{"Content-Type":"application/json"},body:t})).ok){try{localStorage.removeItem(Ma)}catch{}return"dosya"}}catch{}try{return localStorage.setItem(Ma,t),"tarayici"}catch{return null}}const Yv=()=>{try{localStorage.removeItem(Ma)}catch{}},ba=(s,t=0)=>{let e=1e9,n=1e9,i=-1e9,r=-1e9;for(let a=0;a<s.length;a+=2)e=Math.min(e,s[a]),i=Math.max(i,s[a]),n=Math.min(n,s[a+1]),r=Math.max(r,s[a+1]);return[e-t,n-t,i+t,r+t]};function Uu(s,t=2.5){const e=[s[0],s[1]];for(let n=0;n+3<s.length;n+=2){const i=Math.hypot(s[n+2]-s[n],s[n+3]-s[n+1]),r=Math.max(1,Math.ceil(i/t));if(!(i<.05))for(let a=1;a<=r;a++)e.push(+(s[n]+(s[n+2]-s[n])*a/r).toFixed(2),+(s[n+1]+(s[n+3]-s[n+1])*a/r).toFixed(2))}return e}function Kv(s,t=.6){const e=s.length/2,n=new Uint8Array(e);n[0]=n[e-1]=1;const i=[[0,e-1]];for(;i.length;){const[a,o]=i.pop();let c=t,l=-1;const h=s[a*2],u=s[a*2+1],f=s[o*2]-h,d=s[o*2+1]-u,g=f*f+d*d||1e-9;for(let m=a+1;m<o;m++){const v=he(((s[m*2]-h)*f+(s[m*2+1]-u)*d)/g,0,1),p=Math.hypot(s[m*2]-h-f*v,s[m*2+1]-u-d*v);p>c&&(c=p,l=m)}l>0&&(n[l]=1,i.push([a,l],[l,o]))}const r=[];for(let a=0;a<e;a++)n[a]&&r.push(s[a*2],s[a*2+1]);return r}const Zv=s=>{let t=7;for(const e of s)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return Math.floor(an(t)()*1e6)},$v=s=>s.p[0]+"_"+s.p[1],jv=s=>[s.p[0],s.p[1],s.p[s.p.length-2],s.p[s.p.length-1],s.p.length].join("_");function Jv(s,t){let e=1e9,n=-1e9;for(let i=0;i<t.p.length;i+=2){const r=s.G.at(t.p[i],t.p[i+1]);e=Math.min(e,r),n=Math.max(n,r)}t.lo=e,t.b=Math.min(n,e+2.6),t.a=Math.round(Math.abs(Sl(t.p)))}function Nu(s,t){if(!s.asil){const i=(a,o)=>{const c=new Map;for(const l of a){let h=o(l),u=2;for(;c.has(h);)h=o(l)+"~"+u++;l.key=h,c.set(h,{o:{...l},c:l,son:"",var:!0})}return c};s.asil={b:i(s.blds,$v),y:i(s.roads,jv),lamps:s.lamps,cars:s.cars,signs:s.signs},s.yon=Math.sign(Sl(s.blds[0].p))||1;const r=new ss(40);s.roads.forEach(a=>r.addLine(a.p,a)),s.asil.tab=s.signs.map(a=>r.near(a[0],a[1],20,o=>o.n===a[3])?.ref)}const e={b:[],y:[],sekil:!1},n=(i,r)=>{const a=s.asil[i];for(const o of Object.keys(t[i]))!a.has(o)&&o[0]==="n"&&a.set(o,{o:null,c:{key:o},son:"",var:!1});for(const[o,c]of a){const l=t[i][o],h=l?JSON.stringify(l):"";if(h===c.son)continue;const u=c.var?c.c.p:null;for(const d in c.c)delete c.c[d];c.o&&Object.assign(c.c,c.o),c.c.key=o,c.son=h,c.var=c.o?!l?.sil:!!l,c.var&&l&&r(c.c,l,o);const f=c.var?c.c.p:null;(!u||!f||u.join()!==f.join())&&(e.sekil=!0),e[i].push({eski:u,yeni:f,k:o})}return[...a.values()].filter(o=>o.var).map(o=>o.c)};return s.blds=n("b",(i,r,a)=>{i.p||Object.assign(i,{f:3,k:"ev",s:Zv(a)});const{c:o,n:c,...l}=r;if(Object.assign(i,l),r.p){if(Math.sign(Sl(i.p))!==s.yon){const h=[];for(let u=i.p.length-2;u>=0;u-=2)h.push(i.p[u],i.p[u+1]);i.p=h}Jv(s,i)}r.k&&delete i.m,o===""?delete i.c:o&&(i.c=o),c===""?delete i.n:c&&(i.n=c)}),s.roads=n("y",(i,r)=>{i.p||Object.assign(i,{n:"",c:"residential",w:5.5});const{kp:a,...o}=r;Object.assign(i,o),a&&(i.p=Uu(a),delete i.y)}),(e.b.length||e.y.length)&&Qv(s),e}function Qv(s){const t=s.asil,e=new ss(40),n=new Du(40),i=new ss(40);let r=!1;s.degisen={kutu:[],bi:n,bs:new ss(40),yi:new ss(40)};for(const o of t.b.values())if(o.son&&o.var){if(!JSON.parse(o.son).p)continue;r=!0,e.addLine(o.c.p,0,!0),s.degisen.bs.addLine(o.c.p,0,!0),s.degisen.kutu.push(ba(o.c.p,3))}for(const o of t.y.values())if(o.son){const c=JSON.parse(o.son);if(!c.sil&&!c.kp&&!c.w)continue;r=!0,o.o&&e.addLine(o.o.p,0),o.var&&(e.addLine(o.c.p,0),s.degisen.yi.addLine(o.c.p,o.c),s.degisen.kutu.push(ba(o.c.p,o.c.w)))}for(const o of s.blds)n.add(o.p,o);for(const o of s.roads)i.addLine(o.p,o);const a=(o,c,l)=>{if(!e.near(o,c,16))return!0;if(n.at(o,c))return!1;const h=i.near(o,c,14);return!!h&&h.d>h.ref.w/2+l&&h.d<h.ref.w/2+3.2};s.lamps=r?t.lamps.filter(o=>a(o[0],o[1],.3)):t.lamps,s.cars=r?t.cars.filter(o=>a(o[0],o[1],.1)):t.cars,s.signs=t.signs.flatMap((o,c)=>{const l=t.tab[c];return l?!s.roads.includes(l)||!l.n?[]:[[o[0],o[1],o[2],l.n]]:[o]});for(const[o,c]of t.y)if(o[0]==="n"&&c.var&&c.c.n){const l=c.c.p,h=Math.min(4,l.length-4)&-2,u=l[h+2]-l[h],f=l[h+3]-l[h+1],d=Math.hypot(u,f)||1,g=c.c.w/2+1.1;s.signs.push([l[h]-f/d*g,l[h+1]+u/d*g,Math.atan2(u,f),c.c.n])}}const ku=s=>{const t=s.degisen;return(e,n)=>{if(t.bi.at(e,n)||t.bs.near(e,n,1.6))return!0;const i=t.yi.near(e,n,12);return!!i&&i.d<i.ref.w/2+1.4}};function zu(s){s.sabit=s.bSeg?s.bSeg.s.filter(t=>t[4].solid&&!t[4].arac):[],s.roadIdx=new ss(40);for(const t of s.roads)for(let e=0;e+3<t.p.length;e+=2)s.roadIdx.add(t.p[e],t.p[e+1],t.p[e+2],t.p[e+3],{r:t,i:e});s.bIdx=new Du(40),s.bSeg=new ss(40);for(const t of s.blds)s.bIdx.add(t.p,t),s.bSeg.addLine(t.p,t,!0)}function Fu(s){for(const t of s.sabit)s.bSeg.add(t[0],t[1],t[2],t[3],t[4]);s.sabit=[]}let Ou=8;const t2=s=>Ou=s;function Ie(s,t,e){const n=document.createElement("canvas");return n.width=s,n.height=t,e(n.getContext("2d",{willReadFrequently:!0}),s,t),n}function Le(s,{srgb:t=!0,rep:e=!0,mip:n=!0}={}){const i=new Hd(s);return t&&(i.colorSpace=hn),e&&(i.wrapS=i.wrapT=ua),i.anisotropy=Ou,n||(i.generateMipmaps=!1,i.minFilter=Cn),i}function Bs(s){const t=an(s),e=new Float32Array(65536).map(()=>t()),n=(i,r,a)=>{const o=Math.floor(i),c=Math.floor(r),l=i-o,h=r-c,u=l*l*(3-2*l),f=h*h*(3-2*h),d=(g,m)=>e[(g%a+a)%a*256+(m%a+a)%a];return(d(o,c)*(1-u)+d(o+1,c)*u)*(1-f)+(d(o,c+1)*(1-u)+d(o+1,c+1)*u)*f};return(i,r,a,o=4)=>{let c=0,l=.5,h=0;for(let u=0;u<o;u++)c+=n(i*a,r*a,a)*l,h+=l,l*=.55,a*=2;return c/h}}function Ui(s,t,e,n){const i=s.getImageData(0,0,t,e),r=i.data;for(let a=0;a<e;a++)for(let o=0;o<t;o++){const c=(a*t+o)*4,l=n(o/t,a/e,r[c],r[c+1],r[c+2]);r[c]=l[0],r[c+1]=l[1],r[c+2]=l[2],r[c+3]=l[3]??255}s.putImageData(i,0,0)}const bi=(s,t,e)=>`rgb(${s|0},${t|0},${e|0})`;function e2(){const t=Bs(1),e=Bs(2),n=an(5),i=Ie(512,512,l=>{Ui(l,512,512,(h,u)=>{const f=t(h,u,8),d=e(h,u,32,3);return[78+f*50+d*22,104+f*42+d*30,46+f*22+d*12]});for(let h=0;h<9e3;h++){const u=n()*512,f=n()*512,d=n();l.strokeStyle=`rgba(${70+d*100},${105+d*90},${40+d*45},.5)`,l.lineWidth=1,l.beginPath(),l.moveTo(u,f),l.lineTo(u+(n()-.5)*6,f-3-n()*7),l.stroke()}}),r=Ie(512,512,l=>{l.fillStyle="#6c6a66",l.fillRect(0,0,512,512);for(let h=0;h<6500;h++){const u=n()*512,f=n()*512,d=2+n()*n()*9,g=96+n()*88,m=n()<.25?14:3;for(const v of[0,u<12?512:-512])for(const p of[0,f<12?512:-512])Math.abs(v)&&u>12&&u<500||Math.abs(p)&&f>12&&f<500||(l.save(),l.translate(u+v,f+p),l.rotate(h),l.fillStyle="rgba(30,30,32,.55)",l.beginPath(),l.ellipse(1.2,1.6,d,d*.7,0,0,7),l.fill(),l.fillStyle=bi(g+m,g+m*.5,g),l.beginPath(),l.ellipse(0,0,d,d*.7,0,0,7),l.fill(),l.fillStyle="rgba(255,255,255,.16)",l.beginPath(),l.ellipse(-d*.2,-d*.2,d*.5,d*.3,0,0,7),l.fill(),l.restore())}}),a=Ie(512,512,l=>Ui(l,512,512,(h,u)=>{const f=t(h,u,6),g=116+e(h,u,64,2)*30+f*28;return[g,g-6,g-17]})),o=Ie(512,512,l=>{Ui(l,512,512,(h,u)=>{const f=t(h,u,8),d=e(h,u,48,3);return[52+f*34+d*22,62+f*40+d*20,30+f*18+d*12]});for(let h=0;h<2600;h++){const u=n();l.fillStyle=`rgba(${90+u*60},${74+u*50},${36+u*20},.45)`,l.beginPath(),l.ellipse(n()*512,n()*512,1+n()*3,1+n()*2,n()*3,0,7),l.fill()}}),c=Ie(512,512,l=>Ui(l,512,512,(h,u)=>{const f=t(h,u*.6,10,5),d=e(h,u,5),g=Math.abs(f-.5)<.02?-34:0,m=92+f*80+d*26+g;return[m+6,m+2,m-6]}));return{grass:Le(i),pebble:Le(r),soil:Le(a),forest:Le(o),rock:Le(c)}}function n2(){const t=Bs(11),e=Bs(12),n=an(9),i=Ie(512,512,c=>{Ui(c,512,512,(l,h)=>{const u=t(l,h,4),f=n(),d=104+u*24+(f-.5)*24+(f>.985?34:0);return[d+2,d,d-2]}),c.strokeStyle="rgba(50,48,46,.4)";for(let l=0;l<5;l++){let h=n()*512,u=n()*512;c.lineWidth=.8+n(),c.beginPath(),c.moveTo(h,u);for(let f=0;f<16;f++)c.lineTo(h+=(n()-.5)*26,u+=(n()-.3)*20);c.stroke()}c.fillStyle="rgba(60,58,56,.16)";for(let l=0;l<2;l++)c.fillRect(n()*400,n()*400,40+n()*70,50+n()*110)}),r=Ie(512,512,c=>{c.fillStyle="#5e5a54",c.fillRect(0,0,512,512);const l=32,h=16;for(let u=0;u<512/h;u++)for(let f=-1;f<512/l;f++){const d=128+n()*34,g=n()<.12?14:0;c.fillStyle=bi(d+g,d-3,d-10);const m=f*l+(u%2?l/2:0);c.fillRect(m+1,u*h+1,l-2,h-2),m+l>512&&c.fillRect(m-512+1,u*h+1,l-2,h-2),c.fillStyle="rgba(255,255,255,.1)",c.fillRect(m+1,u*h+1,l-2,2)}}),a=Ie(256,256,c=>{c.fillStyle="#8b8378",c.fillRect(0,0,256,256);for(let l=0;l<8;l++)for(let h=0;h<8;h++){const u=160+n()*26,f=(h+l)%4===0;c.fillStyle=f?bi(u,u*.66,u*.56):bi(u,u-6,u-14),c.fillRect(h*32+1,l*32+1,30,30)}}),o=Ie(512,512,c=>Ui(c,512,512,(l,h)=>{const u=t(l,h,6),f=e(l,h,64,2);return[128+u*40+f*26,112+u*34+f*24,84+u*26+f*20]}));return{asphalt:Le(i),parke:Le(r),pave:Le(a),dirt:Le(o)}}function ji(s,t,e=256){const i=e*4,r=an(t),a=Bs(t),o=Ie(i,i,f=>{f.fillStyle="rgb(0,225,0)",f.fillRect(0,0,i,i)}),c=Ie(i,i,f=>{f.fillStyle="#c0c0c0",f.fillRect(0,0,i,i)}),l=o.getContext("2d"),h=c.getContext("2d"),u=Ie(i,i,f=>{const d=(g,m,v,p,y,_=1)=>{h.fillStyle="#e8e8e8",h.fillRect(g-9,m-9,v+18,p+18),h.fillStyle="#505050",h.fillRect(g,m,v,p),f.fillStyle="rgba(0,0,0,.28)",f.fillRect(g-8,m+p+7,v+16,7),f.fillStyle=y,f.fillRect(g-8,m-8,v+16,p+16),f.fillStyle="#e9e5dc",f.fillRect(g-13,m+p+4,v+26,7);const x=f.createLinearGradient(g,m,g,m+p);x.addColorStop(0,"#26323b"),x.addColorStop(1,"#46545c"),f.fillStyle=x,f.fillRect(g,m,v,p);const T=r();if(T<.6){f.fillStyle=`rgba(${214+r()*34},${206+r()*34},${190+r()*40},${.35+r()*.4})`;const b=v*(.16+r()*.22);f.fillRect(g,m,b,p),f.fillRect(g+v-b,m,b,p)}else T<.75&&(f.fillStyle="rgba(236,232,222,.8)",f.fillRect(g,m,v,p*(.3+r()*.5)));l.fillStyle="rgb(0,26,150)",l.fillRect(g,m,v,p),f.fillStyle=y;for(let b=1;b<=_;b++)f.fillRect(g+v*b/(_+1)-3,m,6,p);f.fillStyle="rgba(0,0,0,.35)",f.fillRect(g,m,v,5),f.fillRect(g,m,4,p)};f.fillStyle="#fff",f.fillRect(0,0,i,i);for(let g=0;g<4;g++)for(let m=0;m<4;m++)s({c:f,b:h,m:l,r,glass:d,x:m*e,y:g*e,C:e,i:m,j:g});Ui(f,i,i,(g,m,v,p,y)=>{const _=.9+a(g,m,8)*.12+(a(g*1,m*.25,64,2)-.5)*.09;return[v*_,p*_,y*_]})});return{map:Le(u),mr:Le(o,{srgb:!1}),bump:Le(c,{srgb:!1})}}function i2(){const s=c=>{c.c.fillStyle="rgba(0,0,0,.09)",c.c.fillRect(c.x,c.y+c.C-5,c.C,5)},t=ji(c=>{s(c);const{x:l,y:h,r:u,glass:f}=c,d="#f4f2ec",g=(c.i+c.j*0)%4;g===2?f(l+92,h+78,72,74,d,0):g===1?f(l+40,h+58,176,116,d,2):f(l+62,h+58,132,116,d,1),u()<.16&&(c.c.fillStyle="#dcdcd8",c.c.fillRect(l+6,h+180,46,32),c.c.fillStyle="#888",c.c.beginPath(),c.c.arc(l+25,h+196,11,0,7),c.c.fill())},21),e=ji(c=>{const{x:l,y:h,glass:u,r:f}=c;u(l+74,h+60,108,122,f()<.5?"#f6f3ea":"#7a5236",1)},22),n=(c,l,h)=>ji(u=>{const{c:f,b:d,r:g,x:m,y:v,C:p,glass:y}=u;for(let _=0;_<14;_++){const x=p/14,T=.82+g()*.3;f.fillStyle=bi(c[0]*T,c[1]*T,c[2]*T),f.fillRect(m,v+_*x,p,x),f.fillStyle="rgba(0,0,0,.38)",f.fillRect(m,v+_*x+x-2,p,2.4),d.fillStyle="#707070",d.fillRect(m,v+_*x+x-2,p,3)}f.fillStyle=l,u.i%4===0&&f.fillRect(m,v,14,p),f.fillRect(m,v+p-12,p,12),y(m+44,v+40,66,150,l,1),y(m+146,v+40,66,150,l,1),f.fillStyle=l;for(const _ of[44,146])f.fillRect(m+_,v+112,66,6),f.fillRect(m+_-14,v+24,94,9)},h),i=ji(c=>{const{c:l,x:h,y:u,C:f,r:d,glass:g}=c,m=["#3b3f44","#e8e6e0","#6b3a22","#2d4a3a"][c.j];if(l.fillStyle="#cfcac0",l.fillRect(h,u,f,f),c.i%4===3)l.fillStyle=m,l.fillRect(h+60,u+50,120,f-50),g(h+74,u+66,92,150,m,0);else{g(h+16,u+62,f-32,160,m,1),l.globalAlpha=.55;for(let v=0;v<9;v++)l.fillStyle=`hsl(${d()*360},${40+d()*35}%,${45+d()*25}%)`,l.fillRect(h+24+d()*190,u+150+d()*40,12+d()*20,20+d()*26);l.globalAlpha=1}},25),r=ji(c=>{s(c);const{x:l,y:h,c:u,C:f,glass:d}=c;u.fillStyle="rgba(120,96,70,.14)",u.fillRect(l,h,22,f),d(l+48,h+46,168,140,"#e9eef0",2)},26),a=ji(c=>{const{c:l,m:h,b:u,x:f,y:d,C:g}=c;if(c.j%2){for(const[m,v]of[[10,"#e9e4d8"],[0,"#2f4650"]])l.fillStyle=v,l.beginPath(),l.moveTo(f+84-m,d+214+m),l.lineTo(f+84-m,d+108),l.arc(f+128,d+108,44+m,Math.PI,0),l.lineTo(f+172+m,d+214+m),l.fill();h.fillStyle="rgb(0,30,130)",h.fillRect(f+84,d+80,88,134),l.strokeStyle="#d8d2c2",l.lineWidth=3;for(let m=1;m<4;m++)l.beginPath(),l.moveTo(f+84+m*22,d+66),l.lineTo(f+84+m*22,d+214),l.moveTo(f+84,d+80+m*34),l.lineTo(f+172,d+80+m*34),l.stroke();u.fillStyle="#555",u.fillRect(f+84,d+80,88,134)}else l.fillStyle="rgba(0,0,0,.08)",l.fillRect(f,d+g-6,g,6)},27);return{hatil:ji(c=>{const{c:l,x:h,y:u,C:f,glass:d}=c,g="#3a2c26";d(h+26,u+34,204,112,g,3),l.strokeStyle=g,l.lineWidth=9,l.beginPath();for(const[m,v,p,y]of[[8,252,64,176],[64,176,120,252],[136,252,192,176],[192,176,248,252]])l.moveTo(h+m,u+v),l.lineTo(h+p,u+y);l.stroke(),l.fillStyle=g,l.fillRect(h,u,11,f),l.fillRect(h+124,u+168,9,88),l.fillRect(h,u+164,f,9),l.fillRect(h,u+f-11,f,11),l.fillRect(h,u+10,f,8)},28),apt:t,house:e,wood:n([104,86,70],"#6d5a4a",23),blue:n([138,176,194],"#f3f1ea",24),shop:i,official:r,mosque:a}}function s2(){const t=an(31),e=Ie(512,512,n=>{n.fillStyle="#6e2f1f",n.fillRect(0,0,512,512);const i=32,r=42.67;for(let a=11;a>=0;a--)for(let o=0;o<16;o++){const c=.8+t()*.36,l=t()<.1?.72:1,h=n.createLinearGradient(o*i,0,o*i+i,0),u=f=>bi(196*c*l*f,98*c*l*f,66*c*l*f);h.addColorStop(0,u(.55)),h.addColorStop(.4,u(1.12)),h.addColorStop(1,u(.62)),n.fillStyle=h,n.fillRect(o*i,a*r,i-1,r),n.fillStyle="rgba(30,8,4,.5)",n.fillRect(o*i,a*r+r-4,i,4)}});return Le(e)}function r2(){const t=an(51),e=Bs(52),n=(c,l,h=1.5)=>Le(Ie(512,512,u=>{u.fillStyle="#77716a",u.fillRect(0,0,512,512);const f=512/c;for(let d=0;d<c;d++)for(let g=0;g<c;g++){const[m,v,p]=l(g,d),y=.9+t()*.16;u.fillStyle=bi(m*y,v*y,p*y),u.fillRect(g*f+h,d*f+h,f-h*2,f-h*2)}})),i=n(16,()=>[184,134,118]),r=n(8,()=>[176,173,165],2),a=n(16,(c,l)=>c%4<2!=l%4<2?[186,122,108]:[204,200,190]),o=Le(Ie(512,512,c=>Ui(c,512,512,(l,h)=>{const u=e(l,h,5,5),f=e(h,l,14,3),d=Math.pow(1-Math.abs(u-.5)*2,9)*62+(f>.56?(f-.56)*260:0),g=172+u*26-d;return[g,g+2,g+4]})));return{kirmizi:i,gri:r,desen:a,mermer:o}}function wh(s,t,e,n=512,i=256,r=74){return Le(Ie(n,i,a=>{a.fillStyle=t,a.fillRect(0,0,n,i),a.strokeStyle=e,a.lineWidth=6,a.strokeRect(10,10,n-20,i-20),a.fillStyle=e,a.font=`700 ${r}px "Barlow Condensed","Arial Narrow",Arial`,a.textAlign="center",a.textBaseline="middle",s.forEach((o,c)=>a.fillText(o,n/2,i/2+(c-(s.length-1)/2)*r*1.12,n-50))}),{rep:!1})}function a2(s){const e=an(40+s);return Le(Ie(256,256,n=>{if(n.clearRect(0,0,256,256),s===1)for(let i=0;i<1500;i++){const r=e()*6.28,a=Math.sqrt(e())*96,o=128+Math.cos(r)*a,c=128+Math.sin(r)*a*.72,l=e(),h=r+(e()-.5)*1.6;n.strokeStyle=bi(34+l*52,66+l*58,32+l*34),n.lineWidth=1.7,n.beginPath(),n.moveTo(o,c),n.lineTo(o+Math.cos(h)*24,c+Math.sin(h)*24),n.stroke()}else{const i=[0,1,2,3,4,5,6].map(r=>[128+Math.cos(r*.9+e())*(r?62:0),128+Math.sin(r*.9+e())*(r?62:0),22+e()*22]);for(let r=0;r<900;r++){const a=i[r%7],o=e()*6.28,c=Math.pow(e(),.7)*a[2]*1.35,l=a[0]+Math.cos(o)*c,h=a[1]+Math.sin(o)*c,u=e()*.75+(1-h/256)*.25,f=3.6+e()*4.2;n.save(),n.translate(l,h),n.rotate(e()*6.28),n.fillStyle=bi(58+u*74,92+u*82,30+u*36),n.beginPath(),n.ellipse(0,0,f,f*.52,0,0,7),n.fill(),n.strokeStyle="rgba(20,40,10,.2)",n.lineWidth=1,n.beginPath(),n.moveTo(-f,0),n.lineTo(f,0),n.stroke(),n.restore()}}}),{rep:!1})}class He{p;n;u;c;i;constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.i=[]}v(t,e,n,i,r,a,o,c,l=1,h=l,u=l){return this.p.push(t,e,n),this.n.push(i,r,a),this.u.push(o,c),this.c.push(l,h,u),this.p.length/3-1}q(t,e,n,i){this.i.push(t,e,n,t,n,i)}build(){const t=new Fe;return t.setAttribute("position",new le(this.p,3)),t.setAttribute("normal",new le(this.n,3)),t.setAttribute("uv",new le(this.u,2)),t.setAttribute("color",new le(this.c,3)),t.setIndex(this.i),t}}async function o2(s){const t=[["abana.json","json"],["arazi.txt"],["ortu.txt"],["uzak.txt"],["agac.txt"]],e={};let n=0;await Promise.all(t.map(async([c,l])=>{const h=await fetch("veri/"+c);if(!h.ok)throw new Error(c+" okunamadı");e[c]=l?await h.json():Uint8Array.from(atob((await h.text()).trim()),u=>u.charCodeAt(0)).buffer,s(++n/t.length)}));const i=e["abana.json"],r=(c,l)=>{const h=new Int16Array(c),u=new Float32Array(h.length);for(let f=0;f<h.length;f++)u[f]=h[f]/l;return u},a=i.grid,o=i.far;return i.G=new Sh(a.x0,a.z0,a.step,a.nx,a.nz,r(e["arazi.txt"],a.scale)),i.F=new Sh(o.x0,o.z0,o.step,o.nx,o.nz,r(e["uzak.txt"],o.scale)),i.cover=new Uint8Array(e["ortu.txt"]),i.trees=new Int16Array(e["agac.txt"]),i.x1=a.x0+(a.nx-1)*a.step,i.z1=a.z0+(a.nz-1)*a.step,i.duzen=await Xv(),Nu(i,i.duzen),zu(i),Fu(i),i.surface=(c,l)=>{let h=i.G.at(c,l),u=null;const f=i.roadIdx.near(c,l,9);if(f){const{r:g,i:m}=f.ref;if(f.d<g.w/2+.2){if(u=g,h+=.06,g.y){const v=g.y[m/2],p=g.y[m/2+1];if(v!=null||p!=null){const y=Math.hypot(f.dx,f.dz)||1,_=Math.hypot(f.x-g.p[m],f.z-g.p[m+1])/y,x=v??i.G.at(g.p[m],g.p[m+1])+.06,T=p??i.G.at(g.p[m+2],g.p[m+3])+.06;h=Math.max(h,fe(x,T,_))}}}else if(g.sw&&f.d<g.w/2+1.55){const v=g.sw[(l-f.z)*f.dx-(c-f.x)*f.dz>0?1:0];v[m/2]&&v[m/2+1]&&(h+=.165)}}i.lastRoad=f;const d=i.meydan?.(c,l);return d&&(u=i.meydanYol,h=Math.max(h,i.G.at(c,l)+d)),i.onRoad=u,h},i}function l2(s,t){const{G:e}=t,{nx:n,nz:i,step:r,x0:a,z0:o}=e,c=new Uint8Array(n*i*4),l=e2(),h=[[255,0,0,0],[40,0,0,0],[0,255,0,0],[130,0,125,0],[255,0,0,0],[0,0,0,255],[30,170,55,0],[200,0,55,0],[255,0,0,0],[12,0,243,0]];for(let I=0;I<n*i;I++){const w=h[t.cover[I]];c.set(w,I*4)}for(let I=1;I<i-1;I++)for(let w=1;w<n-1;w++){const M=I*n+w,k=Math.hypot(e.data[M+1]-e.data[M-1],e.data[M+n]-e.data[M-n])/(2*r);k>.75&&t.cover[M]!==5&&(c[M*4+3]=Math.max(c[M*4+3],Math.min(230,(k-.75)*420)))}const u=new Ra(c,n,i,Pn);u.magFilter=u.minFilter=Cn,u.needsUpdate=!0;const f=new Pe({roughness:.97,metalness:0});f.onBeforeCompile=I=>{Object.assign(I.uniforms,{tS:{value:u},t0:{value:l.forest},t1:{value:l.grass},t2:{value:l.pebble},t3:{value:l.soil},t4:{value:l.rock},uB:{value:new Re(a,o,1/(n*r),1/(i*r))}}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW; uniform sampler2D tS,t0,t1,t2,t3,t4; uniform vec4 uB;
      vec3 dt(sampler2D t,vec2 p,float s){return mix(texture2D(t,p*s).rgb,texture2D(t,p*s*.173+.37).rgb,.45);}`).replace("#include <map_fragment>",`vec2 p=vW.xz; vec4 w=texture2D(tS,(p-uB.xy+3.)*uB.zw); float r=max(0.,1.-w.r-w.g-w.b-w.a);
      float h=texture2D(t3,p*.031).r-.5; w=clamp(w+vec4(h*.35)*step(.02,w)*step(w,vec4(.98)),0.,1.); float S=w.r+w.g+w.b+w.a+r+.0001;
      vec3 c=(dt(t0,p,.16)*r+dt(t1,p,.21)*w.r+dt(t2,p,.3)*w.g+dt(t3,p,.17)*w.b+dt(t4,p+vW.y,.12)*w.a)/S;
      c*=.82+.36*texture2D(t0,p*.0061).g/.35*.5; float wet=1.-smoothstep(.12,.75,vW.y); c*=mix(1.,.5,wet); diffuseColor.rgb*=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(roughness,.35,(1.-smoothstep(.12,.55,vW.y)));")};const d=60,g=[],m=(I,w)=>{const M=e.data[w*n+Math.max(0,I-1)],k=e.data[w*n+Math.min(n-1,I+1)],X=e.data[Math.max(0,w-1)*n+I],st=e.data[Math.min(i-1,w+1)*n+I],ht=M-k,K=X-st,J=2*r,E=Math.hypot(ht,J,K);return[ht/E,J/E,K/E]},v=(I,w,M)=>{const k=d/M+1,X=[],st=[],ht=[];for(let A=-1;A<=k;A++)for(let C=-1;C<=k;C++){const U=I*d+he(C,0,k-1)*M,z=w*d+he(A,0,k-1)*M,V=C<0||A<0||C===k||A===k;X.push(a+U*r,e.data[z*n+U]-(V?5:0),o+z*r),st.push(...m(U,z))}const K=k+2;for(let A=0;A<K-1;A++)for(let C=0;C<K-1;C++){const U=A*K+C;ht.push(U,U+K,U+1,U+1,U+K,U+K+1)}const J=new Fe;J.setAttribute("position",new le(X,3)),J.setAttribute("normal",new le(st,3)),J.setIndex(ht),J.computeBoundingSphere();const E=new ue(J,f);return E.receiveShadow=!0,E.matrixAutoUpdate=!1,E},p=new Te;s.add(p);for(let I=0;I<(i-1)/d;I++)for(let w=0;w<(n-1)/d;w++){const M=v(w,I,1),k=v(w,I,3);p.add(M,k),g.push({a:M,b:k,x:a+(w+.5)*d*r,z:o+(I+.5)*d*r})}const y=t.F,_=[],x=[],T=[];for(let I=0;I<y.nz;I++)for(let w=0;w<y.nx;w++){const M=y.x0+w*y.step,k=y.z0+I*y.step,X=y.data[I*y.nx+w],st=M>a+90&&M<t.x1-90&&k>o+90&&k<t.z1-90,ht=.8+.2*Math.sin(M*.004+k*.007)*Math.cos(k*.005);_.push(M,st?X-60:X-1.5,k),x.push(.085*ht,.135*ht,.06*ht)}for(let I=0;I<y.nz-1;I++)for(let w=0;w<y.nx-1;w++){const M=I*y.nx+w;T.push(M,M+y.nx,M+1,M+1,M+y.nx,M+y.nx+1)}const b=new Fe;b.setAttribute("position",new le(_,3)),b.setAttribute("color",new le(x,3)),b.setIndex(T),b.computeVertexNormals();const P=new ue(b,new Pe({vertexColors:!0,roughness:1}));return p.add(P),{grp:p,update(I,w,M){for(const k of g){const X=Math.hypot(k.x-I,k.z-w);k.a.visible=X<M,k.b.visible=!k.a.visible}}}}const c2={primary:9,secondary:8,tertiary:7,primary_link:6,secondary_link:6,tertiary_link:6,unclassified:5,residential:5,living_street:4,service:3,services:3,pedestrian:4,track:2,cycleway:2,footway:1,path:0,steps:1};function h2(s,t){const e=n2(),n={},i=new Te;s.add(i);const r=()=>{for(const a of i.children)a.geometry.dispose();i.clear(),u2(i,t,e,n)};return r(),{grp:i,yenile:r}}function u2(s,t,e,n){const i=t.G,r={asphalt:new He,parke:new He,pave:new He,dirt:new He},a=new He,o=new He,c=new He,l=new He,h=new He,u=(v,p)=>{const y=v.length;let _=v[p]-v[Math.max(0,p-2)],x=v[p+1]-v[Math.max(1,p-1)],T=v[Math.min(y-2,p+2)]-v[p],b=v[Math.min(y-1,p+3)]-v[p+1],P=Math.hypot(_,x),I=Math.hypot(T,b);P<1e-6&&(_=T,x=b,P=I),I<1e-6&&(T=_,b=x,I=P),_/=P,x/=P,T/=I,b/=I;let w=_+T,M=x+b;const k=Math.hypot(w,M)||1;w/=k,M/=k;const X=Math.min(1.6,1/Math.max(.5,w*T+M*b));return[-M*X,w*X]};for(const v of t.roads){delete v.sw;const p=v.p,y=K=>t.bSeg.near(p[K],p[K+1],32),_=y(Math.floor(p.length/4)*2)||y(0),x=v.w/2,T=c2[v.c],b=v.t||(T>=6||v.c==="unclassified"?"asphalt":v.c==="track"||v.c==="path"?"dirt":v.c==="footway"||v.c==="pedestrian"||v.c==="cycleway"||v.c==="steps"?"pave":_&&i.at(p[0],p[1])<26?"parke":"asphalt"),P=r[b],I=Math.max(2,Math.ceil(v.w/1.8)+1),w=b==="pave"?.5:b==="parke"?.28:.16,M=.045+T*.006;let k=0,X=null;v.k=b;const st=K=>v.y?.[K/2]??null,ht=[];for(let K=0;K<p.length;K+=2){K&&(k+=Math.hypot(p[K]-p[K-2],p[K+1]-p[K-1]));const[J,E]=u(p,K),A=st(K),C=[];for(let U=0;U<I;U++){const z=fe(-x,x,U/(I-1)),V=p[K]+J*z,G=p[K+1]+E*z,j=U===0||U===I-1?.8:1;C.push(P.v(V,A!=null?Math.max(A,i.at(V,G)+M):i.at(V,G)+M,G,0,1,0,z*w,k*w,j))}if(X)for(let U=0;U<I-1;U++)P.q(X[U],X[U+1],C[U+1],C[U]);X=C,ht.push([J,E,k,A])}if(T>=8||T===7&&!_){const K=[];for(let E=0;E<p.length;E+=2){const A=t.roadIdx.near(p[E],p[E+1],12,C=>C.r!==v&&C.r.w>=4.5&&(C.r.n!==v.n||!v.n||Math.abs(C.r.w-v.w)>.1));K.push(!A||A.d>A.ref.r.w/2+x*.75)}const J=(E,A,C,U)=>{for(let z=0;z+3<p.length;z+=2){if(!K[z/2]||!K[z/2+1])continue;const V=ht[z/2],G=ht[z/2+1];if(G[2]<C||V[2]>U)continue;const j=(lt,at,O)=>{const Y=p[at]+lt[0]*O,ft=p[at+1]+lt[1]*O;return[Y,(lt[3]??i.at(Y,ft)+M)+.012,ft]},rt=G[2]-V[2]||1,F=he((C-V[2])/rt,0,1),q=he((U-V[2])/rt,0,1),Z=j(V,z,E-A),D=j(V,z,E+A),it=j(G,z+2,E+A),dt=j(G,z+2,E-A),mt=(lt,at,O)=>lt.map((Y,ft)=>fe(Y,at[ft],O)),L=[mt(Z,dt,F),mt(D,it,F),mt(D,it,q),mt(Z,dt,q)].map(lt=>c.v(lt[0],lt[1],lt[2],0,1,0,0,0));c.q(L[0],L[1],L[2],L[3])}};for(let E=4;E<k-4;E+=9)J(0,.07,E,E+4);T>=8&&(J(x-.35,.06,0,k),J(-x+.35,.06,0,k))}if(T>=4&&v.w>=5)for(const K of[-1,1]){let J=null;for(let E=0;E<p.length;E+=2){const[A,C,U,z]=ht[E/2],V=p[E]+A*K*(x+.75),G=p[E+1]+C*K*(x+.75);let j=y(E)&&z==null&&i.at(p[E],p[E+1])<40;if(j){const lt=t.roadIdx.near(V,G,8,at=>at.r!==v&&at.r.w>2);(lt&&lt.d<lt.ref.r.w/2+.85||t.bIdx.at(V,G))&&(j=!1)}if(!j){J=null;continue}(v.sw||=[[],[]])[K>0?1:0][E/2]=1;const rt=(lt,at)=>{const O=p[E]+A*K*lt,Y=p[E+1]+C*K*lt;return[O,i.at(O,Y)+at,Y]},F=rt(x,.02),q=rt(x,.16),Z=rt(x+.16,.165),D=rt(x+1.5,.165),it=rt(x+1.55,-.3),dt=A*-K,mt=C*-K,L=[o.v(F[0],F[1],F[2],dt,.3,mt,0,0,.55),o.v(q[0],q[1],q[2],dt,.5,mt,0,0,.95),o.v(Z[0],Z[1],Z[2],0,1,0,0,0,.95),a.v(Z[0],Z[1],Z[2],0,1,0,U*.5,0),a.v(D[0],D[1],D[2],0,1,0,U*.5,.7),o.v(D[0],D[1],D[2],-dt,.2,-mt,0,0,.8),o.v(it[0],it[1],it[2],-dt,.2,-mt,0,0,.6)];if(J){const lt=(at,O,Y)=>K>0?at.q(J[O],J[Y],L[Y],L[O]):at.q(J[Y],J[O],L[O],L[Y]);lt(o,0,1),lt(o,1,2),lt(a,3,4),lt(o,5,6)}J=L}}if(v.y)for(let K=0;K+3<p.length;K+=2){const J=st(K),E=st(K+2);if(!(J==null||E==null))for(const A of[-1,1]){const C=ht[K/2],U=ht[K/2+1],z=x+.35,V=p[K]+C[0]*A*z,G=p[K+1]+C[1]*A*z,j=p[K+2]+U[0]*A*z,rt=p[K+3]+U[1]*A*z,F=p[K]+C[0]*A*(x-.1),q=p[K+1]+C[1]*A*(x-.1),Z=p[K+2]+U[0]*A*(x-.1),D=p[K+3]+U[1]*A*(x-.1),it=C[0]*A,dt=C[1]*A,mt=(L,lt,at,O)=>{const Y=lt.map(ft=>L.v(ft[0],ft[1],ft[2],at[0],at[1],at[2],0,0,O));L.q(...Y),L.i.push(Y[0],Y[2],Y[1],Y[0],Y[3],Y[2])};mt(l,[[V,J-1,G],[j,E-1,rt],[j,E+.25,rt],[V,J+.25,G]],[it,0,dt],.8),mt(l,[[V,J+.25,G],[j,E+.25,rt],[Z,E+.25,D],[F,J+.25,q]],[0,1,0],.95),mt(l,[[F,J-.1,q],[Z,E-.1,D],[Z,E+.25,D],[F,J+.25,q]],[-it,0,-dt],.8);for(const L of[.62,1])mt(h,[[V,J+L,G],[j,E+L,rt],[j,E+L+.06,rt],[V,J+L+.06,G]],[it,0,dt],1);if(mt(h,[[V-C[1]*.04,J+.2,G+C[0]*.04],[V+C[1]*.04,J+.2,G-C[0]*.04],[V+C[1]*.04,J+1.06,G-C[0]*.04],[V-C[1]*.04,J+1.06,G+C[0]*.04]],[it,0,dt],1),A>0){const L=p[K]-C[0]*z,lt=p[K+1]-C[1]*z,at=p[K+2]-U[0]*z,O=p[K+3]-U[1]*z;if(mt(l,[[V,J-1,G],[j,E-1,rt],[at,E-1,O],[L,J-1,lt]],[0,-1,0],.4),K%6===0)for(const Y of[-.3,.3])for(const ft of[-1,1])mt(l,[[p[K]+C[0]*x*Y*2.4-C[1]*.5*ft,J-6,p[K+1]+C[1]*x*Y*2.4+C[0]*.5*ft],[p[K]+C[0]*x*Y*2.4+C[1]*.5*ft,J-6,p[K+1]+C[1]*x*Y*2.4-C[0]*.5*ft],[p[K]+C[0]*x*Y*2.4+C[1]*.5*ft,J-.9,p[K+1]+C[1]*x*Y*2.4-C[0]*.5*ft],[p[K]+C[0]*x*Y*2.4-C[1]*.5*ft,J-.9,p[K+1]+C[1]*x*Y*2.4+C[0]*.5*ft]],[C[0],0,C[1]],.7)}}}}let f=0;const d=(v,p,y=-2)=>{const _=f++;if(!v.i.length)return;const x=new ue(v.build(),n[_]||=new Pe({vertexColors:!0,roughness:.92,polygonOffset:y!==0,polygonOffsetFactor:y,polygonOffsetUnits:y*2,side:ve,...p}));return x.receiveShadow=!0,s.add(x),x};d(r.dirt,{map:e.dirt}),d(r.pave,{map:e.pave}),d(r.parke,{map:e.parke,roughness:.85},-3),d(r.asphalt,{map:e.asphalt,roughness:.88},-4),d(c,{color:15790056,roughness:.7},-7),d(a,{map:e.pave},-1),d(o,{color:12170667},-1);const g=d(l,{color:12564909},0);g&&(g.castShadow=!0);const m=d(h,{color:3108767,metalness:.4,roughness:.5},0);m&&(m.castShadow=!0)}const Bu=`
  uniform vec3 uSun,uZen,uHor,uSunC,uCld; uniform float uT,uCov;
  float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=vn(p)*a;p=p*2.03+7.1;a*=.5;}return s;}
  vec3 sky(vec3 d,float cl){float h=max(d.y,0.);vec3 c=mix(uHor,uZen,1.-exp(-h*3.4));float s=max(dot(d,uSun),0.);c+=uSunC*(pow(s,6.)*.10+pow(s,60.)*.22)*(1.-h*.4);
    if(cl>0.&&d.y>.015){vec2 p=d.xz/(d.y+.12)*1.15+vec2(uT*.006,0.);float n=fb(p),m=fb(p+uSun.xz*.22);float k=smoothstep(uCov,uCov+.28,n);vec3 cc=mix(uCld*.62,uCld,clamp(.55+(n-m)*3.2,0.,1.));c=mix(c,cc,k*smoothstep(.015,.2,d.y)*.92);}
    return c;}`;function f2(s,t){const e=new ue(new ai(11e3,32,20),new Sn({side:xn,depthWrite:!1,fog:!1,uniforms:t,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Bu+`varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=sky(n,1.);float s=dot(n,uSun);c+=uSunC*smoothstep(.99955,.9998,s)*18.;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));return e.renderOrder=-10,e.frustumCulled=!1,s.add(e),e}function d2(s,t,e){const{G:n}=t,i=new Uint8Array(n.nx*n.nz);for(let m=0;m<i.length;m++)i[m]=he((n.data[m]+4)/6*255,0,255);const r=new Ra(i,n.nx,n.nz,Aa);r.magFilter=r.minFilter=Cn,r.unpackAlignment=1,r.needsUpdate=!0;const a={...e,uH:{value:r},uB:{value:new Re(n.x0,n.z0,1/(n.nx*n.step),1/(n.nz*n.step))},uFogC:{value:new Yt},uFogD:{value:0}},o=m=>new Sn({transparent:!0,depthWrite:!m,uniforms:{...a,uR:{value:m?1:0}},vertexShader:"varying vec3 w;varying vec2 vU;void main(){w=(modelMatrix*vec4(position,1.)).xyz;vU=uv;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:Bu+`varying vec3 w;varying vec2 vU;uniform sampler2D uH;uniform vec4 uB;uniform vec3 uFogC;uniform float uFogD,uR;
    float wv(vec2 p,float t){float s=0.;s+=sin(dot(p,vec2(.21,.93))*.42+t*1.1)*.5;s+=sin(dot(p,vec2(-.4,.8))*.9+t*1.6)*.22;s+=(vn(p*.55+vec2(t*.35,-t*.5))-.5)*.7;s+=(vn(p*1.7-vec2(t*.6,t*.3))-.5)*.32;s+=(vn(p*4.6+vec2(t*.9,-t))-.5)*.11;return s;}
    void main(){vec3 V=cameraPosition-w;float ds=length(V);V/=ds;float t=uT;vec2 p=w.xz;if(uR>.5)p=vec2(vU.x*3.,vU.y*1.2-t*1.9);
      float e=.12+ds*.0025,a=wv(p,t),k=mix(1.,.12,smoothstep(60.,1600.,ds))*(uR>.5?.32:.42);vec3 N=normalize(vec3(-(wv(p+vec2(e,0.),t)-a)/e*k,1.,-(wv(p+vec2(0.,e),t)-a)/e*k));
      vec2 q=(w.xz-uB.xy+3.)*uB.zw;float dep=3.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)dep=w.y-(texture2D(uH,q).r*6.-4.);if(uR>.5)dep=max(.12,.9-abs(vU.x)*.8);
      float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);vec3 R=reflect(-V,N);R.y=abs(R.y)+.02;vec3 rf=sky(normalize(R),0.);
      vec3 dc=uZen*vec3(.10,.26,.34)+vec3(.004,.028,.04),sc=uHor*vec3(.24,.42,.38);vec3 c=mix(sc,dc,1.-exp(-max(dep,0.)*.75));if(uR>.5)c=uHor*vec3(.24,.30,.22);
      c=mix(c,rf,clamp(F,0.,1.)*.85);vec3 Hh=normalize(V+uSun);c+=uSunC*pow(max(dot(N,Hh),0.),420.)*5.*step(0.,uSun.y);
      float fo=0.;if(uR<.5&&dep<1.1){float br=sin(dep*7.5+t*1.15+vn(w.xz*.09)*7.),n=vn(w.xz*1.6+t*.25)*.6+vn(w.xz*5.)*.4;fo=smoothstep(.45,.95,br)*smoothstep(1.05,.25,dep)*smoothstep(.25,.6,n);fo=max(fo,smoothstep(.17,.03,dep)*smoothstep(.3,.55,n));}
      if(uR>.5)fo=smoothstep(.66,.85,vn(vec2(vU.x*9.,vU.y*1.4-t*2.2))*.7+vn(vec2(vU.x*22.,vU.y*4.-t*3.))*.4)*.55;
      c=mix(c,(uSunC*.42+uHor*.55),fo*.9);float al=uR>.5?mix(.35,.86,smoothstep(.1,.5,dep)):mix(.25,1.,smoothstep(0.,1.1,dep));al=max(al,fo);
      c=mix(c,uFogC,1.-exp(-ds*ds*uFogD*uFogD));gl_FragColor=vec4(c,al);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),c=new ue(new bn(24e3,14e3).rotateX(-Math.PI/2),o(!1));c.position.set(0,.04,-6300),c.renderOrder=1,s.add(c);const l=new He,h=t.river;let u=0,f;h.forEach((m,v)=>{const p=h[Math.max(0,v-2)],y=h[Math.min(h.length-1,v+2)],_=y[0]-p[0],x=y[1]-p[1],T=Math.hypot(_,x)||1;v&&(u+=Math.hypot(m[0]-h[v-1][0],m[1]-h[v-1][1]));const b=[-1,1].map(P=>l.v(m[0]-x/T*P*15,m[2]+.05,m[1]+_/T*P*15,0,1,0,P,u*.4));f&&l.i.push(f[0],f[1],b[0],f[1],b[1],b[0]),f=b});const d=o(!0);d.side=ve;const g=new ue(l.build(),d);return g.renderOrder=2,g.frustumCulled=!1,s.add(g),{sea:c,riv:g,uni:a}}const p2=["MARKET","FIRIN","MANAV","BERBER","KASAP","ÇAY OCAĞI","BALIKÇI","KIRTASİYE","LOKANTA","PASTANE","BAKKAL","TERZİ","KURUYEMİŞ","ÇİÇEKÇİ","HIRDAVAT","BÜFE"],m2=["#a51d24","#7a4a1f","#2f6d3a","#1f3f73","#8d1c1c","#5b3a20","#1a5f7d","#53307a","#9a3d14","#a33a62","#1d5a3b","#3a3a3a","#80510f","#3d7a42","#444c55","#b0651a"],Jl={celikbas:{boy:8,bas:!0},kahve:{boy:12.6,bas:!1},kahveyan:{boy:10.2,bas:!0}},Vu={"-150.1_-15.5":[{tur:"celikbas",i:6}],"-109_-36.2":[{tur:"kahve",i:2},{tur:"kahveyan",i:4}]};function g2(s,t,e){const n=s.oz===0?null:Vu[s.key||""]?.find(a=>a.i===t);if(!n)return null;const{boy:i,bas:r}=Jl[n.tur];return e<i+.4?null:{tur:n.tur,u0:r?0:e-i,u1:r?i:e}}const hr={celikbas:{ad:"Fotoğraftaki dükkân",tn:"ÇELİKBAŞ DEKORASYON VE NALBUR"},kahve:{ad:"Kıraathane",tn:""}},Hu=s=>s.ds[s.i+"_2"]||{};function Gu(s){if(!s.genel)return[];const t=Math.floor(an(s.s)()*16),e=Math.min(s.L/2-.15,1.7),n=[];for(const i of s.L>=7.4?[0,1]:[0]){const r=s.L/2+(s.L>=7.4?(i?1:-1)*s.L/4:0),a=s.i+"_"+i,o=s.ds[a]||{};s.oz&&r+e>s.oz.u0-.2&&r-e<s.oz.u1+.2||n.push({sk:a,x:s.ax+s.dx*r,z:s.az+s.dz*r,w:e,ad:o.ad||p2[t],renk:o.r||m2[t],tente:o.t===void 0?!!((s.s>>2)%3):!!o.t,tn:o.tn||""})}return n}const xi=s=>{const t=new Yt(s);return[t.r,t.g,t.b]},er=["#f3efe4","#efe6d0","#f0dcc0","#e9cfae","#f2e3b8","#e8ddd0","#dfe5e3","#eccdb8","#f6f4ee","#d9e2d2","#f4e9d6","#e6d3c4"].map(xi),v2=[[1,1,1],[1.25,1.05,.9],[.85,.85,.88],[1.5,1.35,1.15]];function Ts(s){let t=null;for(let g=0;g<s.length;g+=2){const m=(g+2)%s.length,v=s[m]-s[g],p=s[m+1]-s[g+1],y=Math.hypot(v,p);if(y<.5)continue;const _=v/y,x=p/y;let T=1e9,b=-1e9,P=1e9,I=-1e9;for(let M=0;M<s.length;M+=2){const k=s[M]*_+s[M+1]*x,X=-s[M]*x+s[M+1]*_;T=Math.min(T,k),b=Math.max(b,k),P=Math.min(P,X),I=Math.max(I,X)}const w=(b-T)*(I-P);(!t||w<t.A)&&(t={A:w,ux:_,uz:x,a:T,b,c:P,d:I})}let{ux:e,uz:n,a:i,b:r,c:a,d:o}=t;const c=(i+r)/2,l=(a+o)/2;let h=(r-i)/2,u=(o-a)/2;const f=c*e-l*n,d=c*n+l*e;return u>h&&([h,u]=[u,h],[e,n]=[-n,e]),{cx:f,cz:d,ux:e,uz:n,w:h,h:u,A:t.A}}const Eh=400,x2=s=>{let t=0,e=0;for(let n=0;n<s.length;n+=2)t+=s[n],e+=s[n+1];return[t*2/s.length,e*2/s.length]},Sa=s=>{const[t,e]=x2(s.p);return Math.floor(t/Eh)+","+Math.floor(e/Eh)};function _2(s,t){const e=i2(),n=s2(),i={},r=(l,h)=>i[l]||=new Pe({vertexColors:!0,roughness:1,...h}),a=new Te,o=new Map;s.add(a);const c=l=>{const h=new Map([...l].map(u=>[u,[]]));for(const u of t.blds)h.get(Sa(u))?.push(u);for(const[u,f]of h){const d=o.get(u);if(d&&(a.remove(d.grp),d.grp.traverse(g=>g.geometry&&g.geometry.dispose()),o.delete(u)),f.length){const g=y2(t,f,e,n,r);o.set(u,g),a.add(g.grp)}}};return c(new Set(t.blds.map(Sa))),{grp:a,yenile:c,get shops(){return[...o.values()].flatMap(l=>l.shops)},get plates(){return[...o.values()].flatMap(l=>l.plates)}}}function y2(s,t,e,n,i){const r={};for(const m of["apt","house","wood","blue","shop","official","hatil","mosque","plain","stone","roof","dome","trim","metal"])r[m]=new He;const a=[],o=[],c=[],l=[],h=(m,v,p,y,_,x,T,b,P=b)=>{const I=[m.v(...v,...x,T[0],T[1],...b),m.v(...p,...x,T[2],T[1],...b),m.v(...y,...x,T[2],T[3],...P),m.v(..._,...x,T[0],T[3],...P)];m.q(I[0],I[3],I[2],I[1])},u=(m,v,p,y,_,x,T,b,P,I)=>{const w=(k,X,st)=>[v+_*k-x*X,st,y+x*k+_*X],M=[[-T,-b,T,-b,x,-_],[T,-b,T,b,_,x],[T,b,-T,b,-x,_],[-T,b,-T,-b,-_,-x]];for(const[k,X,st,ht,K,J]of M)h(m,w(k,X,p),w(st,ht,p),w(st,ht,p+P),w(k,X,p+P),[K,0,J],[0,0,1,1],I);h(m,w(-T,-b,p+P),w(T,-b,p+P),w(T,b,p+P),w(-T,b,p+P),[0,1,0],[0,0,1,1],I),h(m,w(T,-b,p),w(-T,-b,p),w(-T,b,p),w(T,b,p),[0,-1,0],[0,0,1,1],I.map(k=>k*.6))},f=(m,v)=>m.map(p=>p*v);for(const m of t){const v=an(m.s+1),p=m.p,y=p.length,_=m.k,x=m.h||(_==="cami"?3.6:_==="resmi"?3.4:_==="hamam"?4.4:2.95),T=[0,0,0];for(let z=0;z<y;z+=2){const V=(z+2)%y,G=Math.hypot(p[V]-p[z],p[V+1]-p[z+1]),j=(p[V+1]-p[z+1])/(G||1),rt=-(p[V]-p[z])/(G||1),F=(p[z]+p[V])/2,q=(p[z+1]+p[V+1])/2,Z=G>3&&s.roadIdx.near(F+j*2,q+rt*2,22,D=>D.r.w>=4.5);Z&&(Z.x-F)*j+(Z.z-q)*rt>0&&G/(Z.d+4)>T[0]&&(T[0]=G/(Z.d+4),T[1]=s.G.at(F+j*.4,q+rt*.4),T[2]=1)}const b=(T[2]?Math.min(Math.max(T[1],m.lo),m.lo+3.2):m.b)+.18,P=b+m.f*x,I=m.c?xi(m.c):_==="ahsap"?v2[Math.floor(v()*4)]:_==="abanaevi"?[1,1,1]:_==="cami"?xi("#f1ede2"):_==="hamam"?xi("#c9b899"):_==="resmi"?er[[0,1,8][Math.floor(v()*3)]]:er[Math.floor(v()*er.length)],w=m.m==="hatil"?"hatil":_==="ahsap"?"wood":_==="abanaevi"?"blue":_==="cami"?"mosque":_==="resmi"||_==="ticari"?"official":_==="hamam"?"stone":m.f>=3?"apt":"house";m.top=P,m.taban=b;const M=Ts(p),k=m.a/M.A>.8&&m.a<700,X=(k||m.m==="ahsap"||m.f===1&&m.d)&&(_!=="cami"||m.m==="ahsap")&&_!=="hamam"&&(m.f<5||v()<.7),st=X?0:.7,ht=Math.floor(v()*4),K=Math.floor(v()*4),J=v()<.3?er[Math.floor(v()*er.length)]:I;let E=null;for(let z=0;z<y;z+=2){const V=(z+2)%y,G=p[z],j=p[z+1],rt=p[V],F=p[V+1],q=rt-G,Z=F-j,D=Math.hypot(q,Z);if(D<.05)continue;const it=Z/D,dt=-q/D,mt=[it,0,dt],L=(G+rt)/2,lt=(j+F)/2,at=s.roadIdx.near(L+it*2,lt+dt*2,22,Pt=>Pt.r.w>=4.5),O=at&&(at.x-L)*it+(at.z-lt)*dt>0&&at.d<20;O&&D>3&&(!E||D>E.L)&&(E={L:D,mx:L,mz:lt,nx:it,nz:dt,dx:q/D,dz:Z/D,d:at.d});const Y=!!s.bIdx.at(L+it*.9,lt+dt*.9),ft=Math.max(1,Math.round(D/3.1)),ct=D<1.9||Y||_==="ev"&&!O&&D<7&&v()<.3;h(r.stone,[G,m.lo-1.2,j],[rt,m.lo-1.2,F],[rt,b,F],[G,b,j],mt,[0,0,D/3,(b-m.lo+1.2)/3],[.42,.4,.37],[.62,.6,.55]);const vt=g2(m,z,D);for(let Pt=0;Pt<m.f;Pt++){const N=b+Pt*x,R=N+x,ut=m.d&&Pt===0&&O&&D>3.2,pt=r[ut?"shop":ct?_==="ahsap"||_==="abanaevi"||_==="hamam"?w:"plain":w],Mt=ut?[1,1,1]:Pt===0&&m.f>2&&!ut?J:I,gt=ht/4+Pt%2*0,Ht=_==="cami"?(Pt?0:1)+2*(K%2):(K+Pt)%4,At=ut?Math.max(1,Math.round(D/3.6)):ft;if(vt&&Pt===0){const Ut=(bt,Tt)=>[G+q/D*bt,Tt,j+Z/D*bt],Gt=(bt,Tt,te,Vt,Rt)=>h(bt,Ut(Tt,Vt),Ut(te,Vt),Ut(te,R),Ut(Tt,R),mt,bt===r.plain?[0,0,(te-Tt)/4,.75]:[gt,Ht/4,gt+Rt/4,Ht/4+.25],f(Mt,Vt>N?1:.66),Mt);for(const[bt,Tt]of[[0,vt.u0],[vt.u1,D]])Tt-bt>.05&&Gt(ct||Tt-bt<1.9?r.plain:pt,bt,Tt,N,Math.max(1,Math.round((Tt-bt)/(ut?3.6:3.1))));x>2.96&&Gt(r.plain,vt.u0,vt.u1,N+2.95,1);continue}if(h(pt,[G,N,j],[rt,N,F],[rt,R,F],[G,R,j],mt,ct?pt===r.plain?[0,0,D/4,.75]:[gt,Ht/4,gt+.03,Ht/4+.25]:[gt,Ht/4,gt+At/4,Ht/4+.25],f(Mt,Pt===0?.66:.97),Mt),_==="ev"&&m.f>=3&&Pt>0&&!ct&&D>5.5&&(O||v()<.25)&&!Y){const Ut=Math.min(D/2-.5,1.6+m.s%3*.7),Gt=(m.s%2?1:-1)*Math.max(0,D/2-Ut-.6),bt=L+q/D*Gt+it*.6,Tt=lt+Z/D*Gt+dt*.6;if(!s.bIdx.at(bt+it*.7,Tt+dt*.7)){if(u(r.trim,bt,N-.14,Tt,q/D,Z/D,Ut,.6,.16,f(I,.92)),m.s%5<2){u(r.plain,bt+it*.57,N,Tt+dt*.57,q/D,Z/D,Ut,.05,.85,I);for(const Vt of[-1,1])u(r.plain,bt+q/D*(Ut-.05)*Vt,N,Tt+Z/D*(Ut-.05)*Vt,q/D,Z/D,.05,.6,.85,I)}else{for(const Vt of[.3,.6,.92])u(r.metal,bt+it*.57,N+Vt,Tt+dt*.57,q/D,Z/D,Ut,.02,.045,[.8,.8,.8]);for(let Vt=-Ut;Vt<=Ut+.01;Vt+=Ut/4)u(r.metal,bt+it*.57+q/D*Vt,N,Tt+dt*.57+Z/D*Vt,q/D,Z/D,.018,.018,.95,[.8,.8,.8]);for(const Vt of[-1,1])for(const Rt of[.3,.6,.92])u(r.metal,bt+q/D*Ut*Vt,N+Rt,Tt+Z/D*Ut*Vt,q/D,Z/D,.02,.58,.045,[.8,.8,.8])}v()<.12&&o.push([bt+it*.75,N+1.1,Tt+dt*.75,Math.PI*.85])}}}st&&(h(r.plain,[G,P,j],[rt,P,F],[rt,P+st,F],[G,P+st,j],mt,[0,0,D/4,.2],I),h(r.plain,[rt,P,F],[G,P,j],[G,P+st,j],[rt,P+st,F],[-it,0,-dt],[0,0,D/4,.2],f(I,.8)));const Ot=!!m.d&&!!O&&D>3.2;(Ot||vt)&&c.push({x:L,z:lt,ax:G,az:j,nx:it,nz:dt,dx:q/D,dz:Z/D,L:D,y:b+2.18,taban:b,s:m.s+z,i:z,key:m.key,ds:m.ds||{},genel:Ot,oz:vt})}if(X){const{cx:z,cz:V,ux:G,uz:j}=M,rt=.45,F=M.w+rt,q=M.h+rt,Z=Math.min(3.4,q*(_==="ahsap"||m.f<3?.56:.48)),D=P-.02,it=F-q,dt=(ft,ct,vt)=>[z+G*ft-j*ct,vt,V+j*ft+G*ct],mt=Math.hypot(q,Z),L=q/mt,lt=Z/mt,at=.34,O=[.86+v()*.28,.86+v()*.2,.86+v()*.18];m.ry=D+Z;const Y=(ft,ct,vt,Ot,Pt,N)=>{const R=dt(ft,ct,vt);return r.roof.v(R[0],R[1],R[2],G*Ot[0]-j*Ot[2],Ot[1],j*Ot[0]+G*Ot[2],Pt*at,N*at,...O)};for(const ft of[-1,1]){const ct=[0,L,ft*lt],vt=Y(-F,ft*q,D,ct,-F,0),Ot=Y(F,ft*q,D,ct,F,0),Pt=Y(it,0,D+Z,ct,it,mt),N=Y(-it,0,D+Z,ct,-it,mt);ft>0?r.roof.q(vt,Ot,Pt,N):r.roof.q(Ot,vt,N,Pt);const R=[ft*lt,L,0],ut=Y(ft*F,-q,D,R,-q,0),pt=Y(ft*F,q,D,R,q,0),Mt=Y(ft*it,0,D+Z,R,0,mt);ft>0?r.roof.i.push(pt,ut,Mt):r.roof.i.push(ut,pt,Mt)}if(u(r.trim,z,D-.16,V,G,j,F,q,.16,_==="ahsap"?[.3,.24,.18]:_==="abanaevi"?[.95,.94,.9]:[.86,.83,.77]),m.a>40&&v()<.8){const ft=(v()-.5)*F,ct=(v()<.5?-1:1)*q*.42,vt=dt(ft,ct,D+Z*.4);u(r.plain,vt[0],vt[1],vt[2],G,j,.28,.34,Z*.6+.9,[.72,.5,.42]),u(r.trim,vt[0],vt[1]+Z*.6+.9,vt[2],G,j,.36,.42,.1,[.7,.68,.64])}if(_==="ev"&&m.a>60&&v()<.38){const ft=j*0+G>=0?1:-1,ct=ft*q*.5,vt=dt((v()-.5)*it,ct,D+Z*.5+.15);a.push([vt[0],vt[1],vt[2]])}}else{const z=new ki;for(let j=0;j<y;j+=2)z.lineTo(p[j],p[j+1]);const V=ii.triangulateShape(z.getPoints().slice(0,y/2),[]),G=[];for(let j=0;j<y;j+=2)G.push(r.trim.v(p[j],P+(_==="cami"||_==="hamam"?st*.6:.05),p[j+1],0,1,0,0,0,.56,.54,.5));for(const j of V)r.trim.i.push(G[j[0]],G[j[2]],G[j[1]]);_==="ev"&&v()<.7&&a.push([M.cx,P+.1,M.cz])}const A=(z,V,G,j,rt=1,F=[.5,.55,.58])=>{const D=[];for(let it=0;it<=9;it++)for(let dt=0;dt<=28;dt++){const mt=dt/28*6.2832,L=it/9*1.5708,lt=Math.cos(mt)*Math.cos(L),at=Math.sin(L),O=Math.sin(mt)*Math.cos(L),Y=dt%2?.93:1;D.push(r.dome.v(z+lt*j,V+at*j*rt,G+O*j,lt,at,O,0,0,F[0]*Y,F[1]*Y,F[2]*Y))}for(let it=0;it<9;it++)for(let dt=0;dt<28;dt++){const mt=it*29+dt;r.dome.q(D[mt],D[mt+28+1],D[mt+28+2],D[mt+1])}C(r.metal,z,V+j*rt,G,.05,.05,1.2,6,[1,.8,.35])},C=(z,V,G,j,rt,F,q,Z,D)=>{const it=[];for(let dt=0;dt<=Z;dt++){const mt=dt/Z*6.2832,L=Math.cos(mt),lt=Math.sin(mt),at=(rt-F)/q;it.push(z.v(V+L*rt,G,j+lt*rt,L,at,lt,dt/Z*2,0,...D),z.v(V+L*F,G+q,j+lt*F,L,at,lt,dt/Z*2,q/3,...D))}for(let dt=0;dt<Z;dt++)z.q(it[dt*2],it[dt*2+1],it[dt*2+3],it[dt*2+2])},U=(z,V,G,j=1,rt=1)=>{const F=s.G.at(z[0],z[1])-.5;C(r.plain,z[0],F,z[1],1.55,1.55,7,8,V),C(r.plain,z[0],F+7,z[1],1.5,rt,1.6,16,V);let q=F+8.6,Z=rt;const D=G*.52/j;for(let it=0;it<j;it++){C(r.plain,z[0],q,z[1],Z,Z*.93,it?5:D,16,V),q+=it?5:D,Z*=.93,C(r.plain,z[0],q,z[1],Z,1.7,.9,16,V),C(r.trim,z[0],q+.9,z[1],1.72,1.72,.95,16,f(V,1.05));const dt=r.trim.v(z[0],q+.95,z[1],0,1,0,0,0,.8),mt=[];for(let L=0;L<=16;L++){const lt=L/16*6.2832;mt.push(r.trim.v(z[0]+Math.cos(lt)*1.7,q+.95,z[1]+Math.sin(lt)*1.7,0,1,0,0,0,.8))}for(let L=0;L<16;L++)r.trim.i.push(dt,mt[L+1],mt[L]);q+=.9}C(r.plain,z[0],q,z[1],Z*.9,Z*.86,4.6,16,V),C(r.dome,z[0],q+4.6,z[1],1.02,.02,5.4,16,[.6,.64,.67]),C(r.metal,z[0],q+10,z[1],.06,.04,1.3,6,[1,.8,.35]),m.ry=q+11};if(m.m==="sahil"){const z=I,V=[.7,.73,.76],G=6.9,j=(q,Z)=>[M.cx+M.ux*q-M.uz*Z,M.cz+M.uz*q+M.ux*Z],rt=P+.1;u(r.trim,M.cx,P+.28,M.cz,M.ux,M.uz,M.w+.35,M.h+.35,.28,[.62,.6,.58]),C(r.dome,M.cx,rt,M.cz,G+1,G+.5,1.9,40,V),C(r.plain,M.cx,rt+1.9,M.cz,G,G,2.6,40,z),C(r.trim,M.cx,rt+4.4,M.cz,G+.25,G+.25,.25,40,f(V,.8)),A(M.cx,rt+4.6,M.cz,G+.1,.52,V);for(let q=0;q<16;q++){const Z=(q+.5)/16*6.2832,D=M.cx+Math.cos(Z)*(G+.02),it=M.cz+Math.sin(Z)*(G+.02);u(r.trim,D,rt+2.3,it,-Math.sin(Z),Math.cos(Z),.52,.06,1.75,xi("#a5563f")),u(r.trim,D+Math.cos(Z)*.05,rt+2.4,it+Math.sin(Z)*.05,-Math.sin(Z),Math.cos(Z),.4,.06,1.5,xi("#e8e2d6"));for(const dt of[-.2,0,.2])u(r.trim,D+Math.cos(Z)*.1-Math.sin(Z)*dt,rt+2.5,it+Math.sin(Z)*.1+Math.cos(Z)*dt,-Math.sin(Z),Math.cos(Z),.05,.05,1.3,[.12,.15,.18])}for(const[q,Z]of[[1,0],[-1,0]]){const D=j(q*7.6,Z);A(D[0],rt-.1,D[1],3.5,.8,V)}for(const q of[-1,1])for(const Z of[-1,1]){const D=j(q*(M.w-1.9),Z*(M.h-1.9));A(D[0],rt,D[1],1.6,.75,V)}let F=null;for(const q of[-1,1])for(const Z of[-1,1]){const D=j(q*(M.w-.2),Z*(M.h+1.2));(!F||D[0]+D[1]<F[0]+F[1])&&(F=D)}U(F,xi("#d8cec4"),25,2,1.12)}else if(m.m==="ahsap"){const z=xi("#5a2f22"),V=[M.cx+M.ux*(M.w-2)-M.uz*(M.h-2),M.cz+M.uz*(M.w-2)+M.ux*(M.h-2)];C(r.trim,V[0],P-1,V[1],1,.95,6.5,10,z),C(r.trim,V[0],P+5.5,V[1],.95,1.55,.5,10,z),C(r.trim,V[0],P+6,V[1],1.55,1.55,.9,10,f(z,1.2)),C(r.trim,V[0],P+6,V[1],.75,.72,3,10,z),C(r.dome,V[0],P+9,V[1],1.1,.03,3.4,12,[.5,.55,.58]),m.ry=P+12}else if(_==="cami"){const z=Math.min(M.h*.82,9),V=P+.3;C(r.plain,M.cx,V-.4,M.cz,z*1.04,z*1.04,1.7,28,I),A(M.cx,V+1.3,M.cz,z,.78);const G=(D,it)=>[M.cx+M.ux*D-M.uz*it,M.cz+M.uz*D+M.ux*it];if(M.w>6&&M.h>5)for(const D of[-1,1])for(const it of[-1,1]){const dt=G(D*(M.w-1.5),it*(M.h-1.5));s.bIdx.at(dt[0],dt[1])===m&&A(dt[0],P+.3,dt[1],1.15,.8)}const j=G(M.w+.4,M.h+.4),rt=xi("#ece7da"),F=24+m.s%5,q=s.G.at(j[0],j[1])-.5;C(r.plain,j[0],q,j[1],1.55,1.55,6,8,rt),C(r.plain,j[0],q+6,j[1],1.5,1,1.6,16,rt),C(r.plain,j[0],q+7.6,j[1],1,.92,F*.52,16,rt);let Z=q+7.6+F*.52;C(r.plain,j[0],Z,j[1],.95,1.7,.9,16,rt),C(r.trim,j[0],Z+.9,j[1],1.72,1.72,.95,16,f(rt,.95));{const D=[],it=r.trim.v(j[0],Z+.95,j[1],0,1,0,0,0,.8);for(let dt=0;dt<=16;dt++){const mt=dt/16*6.2832;D.push(r.trim.v(j[0]+Math.cos(mt)*1.7,Z+.95,j[1]+Math.sin(mt)*1.7,0,1,0,0,0,.8))}for(let dt=0;dt<16;dt++)r.trim.i.push(it,D[dt+1],D[dt])}C(r.plain,j[0],Z+.9,j[1],.82,.8,4.6,16,rt),C(r.dome,j[0],Z+5.5,j[1],1.02,.02,5.2,16,[.5,.55,.58]),C(r.metal,j[0],Z+10.6,j[1],.06,.04,1.3,6,[1,.8,.35]),m.ry=Z+11}if(_==="hamam"){const z=Math.max(1,Math.round(M.w/M.h));for(let V=0;V<z;V++){const G=(V+.5)/z*2*M.w-M.w;A(M.cx+M.ux*G,P+.2,M.cz+M.uz*G,M.h*.7,.7,[.6,.56,.5])}}m.n&&E&&!/^\d/.test(m.n)&&l.push({...E,y:b+Math.min(m.f,2)*x-.15,t:m.n})}const d=new Te,g=(m,v)=>{const p=r[m];if(!p.i.length)return;const y=new ue(p.build(),i(m,v));return y.castShadow=y.receiveShadow=!0,d.add(y),y};for(const m of["apt","house","wood","blue","shop","official","hatil","mosque"])g(m,{map:e[m].map,roughnessMap:e[m].mr,metalnessMap:e[m].mr,metalness:1,bumpMap:e[m].bump,bumpScale:1.6,envMapIntensity:1});if(g("plain",{roughness:.93}),g("stone",{roughness:.95}),g("roof",{map:n,roughness:.85}),g("dome",{roughness:.45,metalness:.55}),g("trim",{roughness:.85}),g("metal",{roughness:.4,metalness:.7}),a.length){const m=new He,v=.72;for(const T of[-.52,.52]){const b=m.v(T-.48,0,.9,0,v,v,0,0,.05,.07,.13),P=m.v(T+.48,0,.9,0,v,v,1,0,.05,.07,.13),I=m.v(T+.48,1.25,-.3,0,v,v,1,1,.08,.11,.2),w=m.v(T-.48,1.25,-.3,0,v,v,0,1,.08,.11,.2);m.q(b,P,I,w)}const p=12,y=[];for(let T=0;T<=p;T++){const b=T/p*6.2832,P=Math.cos(b),I=Math.sin(b);y.push(m.v(-.95,1.5+P*.27,-.45+I*.27,0,P,I,0,0,.82),m.v(.95,1.5+P*.27,-.45+I*.27,0,P,I,0,0,.82))}for(let T=0;T<p;T++)m.q(y[T*2],y[T*2+2],y[T*2+3],y[T*2+1]);for(const T of[-.95,.95]){const b=[m.v(T-.03,0,-.45,0,0,1,0,0,.5),m.v(T+.03,0,-.45,0,0,1,0,0,.5),m.v(T+.03,1.4,-.45,0,0,1,0,0,.5),m.v(T-.03,1.4,-.45,0,0,1,0,0,.5)];m.q(b[0],b[1],b[2],b[3])}const _=new ni(m.build(),i("solar",{roughness:.25,metalness:.5,side:ve}),a.length),x=new se;a.forEach((T,b)=>_.setMatrixAt(b,x.makeTranslation(T[0],T[1],T[2]))),_.castShadow=!0,d.add(_),_.computeBoundingSphere()}if(o.length){const m=new ai(.62,16,5,0,6.29,0,.55).rotateX(-Math.PI/2+.5).translate(0,-.2,.5),v=new ni(m,i("dish",{vertexColors:!1,color:14211284,roughness:.5,side:ve}),o.length),p=new se;o.forEach((y,_)=>v.setMatrixAt(_,p.makeRotationY(y[3]).setPosition(y[0],y[1],y[2]))),d.add(v),v.computeBoundingSphere()}return{grp:d,shops:c,plates:l}}const Th=105;function M2(s){const t=an(70+s),e=[],n=[],i=[],r=[],a=[],o=[],c=[],l=[],h=(m,v,p,y,_,x,T,b)=>{const P=t()*6.28,I=(t()-.5)*1.9,w=Math.cos(P),M=Math.sin(P),k=-M*Math.sin(I),X=Math.cos(I),st=w*Math.sin(I),ht=e.length/3;let K=m-_,J=(v-x)*1.1+y*.35,E=p-T;const A=Math.hypot(K,J,E)||1;K/=A,J/=A,E/=A;for(const[C,U]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.push(m+(w*C+k*U)*y,v+X*U*y,p+(M*C+st*U)*y),n.push(K,J,E),i.push((C+1)/2,(U+1)/2),r.push(b,b,b);a.push(ht,ht+1,ht+2,ht,ht+2,ht+3)},u=(m,v,p,y,_,x,T,b,P=6)=>{const I=o.length/3;for(const[w,M,k,X]of[[m,v,p,y],[_,x,T,b]])for(let st=0;st<P;st++){const ht=st/P*6.283;o.push(w+Math.cos(ht)*X,M,k+Math.sin(ht)*X),c.push(Math.cos(ht),.1,Math.sin(ht))}for(let w=0;w<P;w++){const M=I+w,k=I+(w+1)%P;l.push(M,M+P,k,k,M+P,k+P)}},f=[9,14,15,4.6][s],d=[5.9,10.4,8,3][s];if(s===1){u(0,-.5,0,.27,.15,13,0,.07);for(let m=0;m<58;m++){const v=m/58,p=6+v*7.6,y=(1-Math.pow(v,2.2))*3*(.5+t()*.5)+.2,_=m*2.4+t();h(Math.cos(_)*y,p+(t()-.5)*.7,Math.sin(_)*y,1.35+t()*.5,0,d-2,0,.55+.5*v),m%5===0&&u(0,p-.5,0,.06,Math.cos(_)*y,p,Math.sin(_)*y,.02,4)}}else if(s===2){u(0,-.5,0,.22,0,13,0,.05);for(let m=0;m<52;m++){const v=m/52,p=1.8+v*12.8,y=Math.sin(Math.min(1,v*1.25+.22)*Math.PI)*1.05*(.5+t()*.5),_=m*2.4;h(Math.cos(_)*y,p,Math.sin(_)*y,.95+t()*.35,0,p-.8,0,.6+.4*v)}}else{const m=s===3?.48:1;u(0,-.5,0,.3*m,.1*m,3.4*m,0,.2*m);const v=[[0,6.8,0,2.5],[1.8,5.5,.6,2],[-1.6,5.7,1,2.05],[.2,5.2,-1.9,2.05],[-.6,4.9,1.9,1.8]];for(const p of v){u(.1*m,2.9*m,0,.13*m,p[0]*m,(p[1]-.4)*m,p[2]*m,.04*m,5);for(let y=0;y<22;y++){const _=t()*2-1,x=t()*6.283,T=Math.sqrt(1-_*_),b=p[3]*(.72+t()*.3);h((p[0]+Math.cos(x)*T*b)*m,(p[1]+_*b*.8)*m,(p[2]+Math.sin(x)*T*b)*m,(.86+t()*.5)*m*1.12,p[0]*m*.4,(p[1]-.4)*m,p[2]*m*.4,.58+.42*(_*.5+.5))}}}const g=(m,v,p,y,_)=>{const x=new Fe;return x.setAttribute("position",new le(m,3)),x.setAttribute("normal",new le(v,3)),y&&(x.setAttribute("uv",new le(y,2)),x.setAttribute("color",new le(_,3))),x.setIndex(p),x};return{leaf:g(e,n,a,i,r),trunk:g(o,c,l),H:f,W:[9.6,9,4.6,4.8][s]}}function b2(s,t,e,n,i=1500){const r=t.trees,a=r.length/3,o=240,c=new Map,l=an(3),h=[0,1,2,3].map(M2),u=[0,1,2,3].map(a2),f=new Float32Array(a),d=new Float32Array(a),g=new Float32Array(a),m=new Float32Array(a),v=new Float32Array(a),p=new Uint8Array(a);for(let D=0;D<a;D++){f[D]=r[D*3]/10,g[D]=r[D*3+1]/10,p[D]=r[D*3+2],d[D]=t.G.at(f[D],g[D])-.1,m[D]=.72+l()*.55,v[D]=l();const it=Math.floor(f[D]/o)*1e3+Math.floor(g[D]/o);let dt=c.get(it);dt||c.set(it,dt=[]),dt.push(D)}const y=256,_=new Bi(y*4,y*2,{samples:4,generateMipmaps:!0,minFilter:Li,type:Vs}),x=new dl,T=new Xl,b=e.getClearColor(new Yt),P=e.getClearAlpha(),I=e.toneMapping;e.toneMapping=yi,e.setClearColor(2637850,0),e.setRenderTarget(_),e.clear(),e.autoClear=!1,h.forEach((D,it)=>{x.clear();const dt=new ue(D.leaf,new ri({map:u[it],alphaTest:.4,side:ve,vertexColors:!0})),mt=new ue(D.trunk,new ri({color:4865070}));x.add(dt,mt),T.left=-D.W/2,T.right=D.W/2,T.bottom=0,T.top=D.H*1.06,T.near=-20,T.far=20,T.updateProjectionMatrix();for(const L of[0,1])dt.rotation.y=mt.rotation.y=L*1.7,_.viewport.set(it*y,L*y,y,y),_.scissor.copy(_.viewport),_.scissorTest=!0,e.setRenderTarget(_),e.render(x,T)}),_.scissorTest=!1,_.viewport.set(0,0,y*4,y*2),e.setRenderTarget(null),e.autoClear=!0,e.setClearColor(b,P),e.toneMapping=I;const w={value:new $},M={uAmb:{value:new Yt},uDir:{value:new Yt},uFogC:{value:new Yt},uFogD:{value:0}},k=new Sn({side:ve,alphaToCoverage:!0,uniforms:{m:{value:_.texture},uP:w,...M,uSun:n.uSun,uSz:{value:h.map(D=>new kt(D.W,D.H*1.06))}},vertexShader:`attribute vec4 a;attribute vec2 b;uniform vec3 uP;uniform vec2 uSz[4];varying vec2 vU,vQ;varying float vT,vD;varying vec3 vR,vF;
    void main(){int k=int(b.x);vec2 z=uSz[k]*a.w;vec3 c=a.xyz;float d=distance(c,uP);vec3 f=vec3(cameraPosition.x-c.x,0.,cameraPosition.z-c.z);f/=max(length(f),.001);vec3 r=vec3(f.z,0.,-f.x);vR=r;vF=f;
    vec3 p=c+r*position.x*z.x+vec3(0.,position.y*z.y,0.);if(d<${Th.toFixed(1)}*(.93+.07*b.y))p=c-vec3(0.,500.,0.);
    vQ=vec2(position.x*2.,position.y);float fl=fract(b.y*7.)<.5?-1.:1.;vU=vec2((b.x+.5+position.x*fl*.98)/4.,(position.y*.98+.01+(fract(b.y*13.)<.5?0.:1.))/2.);vT=b.y;vec4 v=viewMatrix*vec4(p,1.);vD=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform sampler2D m;uniform vec3 uAmb,uDir,uFogC,uSun;uniform float uFogD;varying vec2 vU,vQ;varying float vT,vD;varying vec3 vR,vF;
    void main(){vec4 t=texture2D(m,vU);float al=clamp(t.a*1.5,0.,1.);if(al<.35)discard;vec3 n=normalize(vR*vQ.x*.9+vec3(0.,(vQ.y-.35)*1.5,0.)+vF*.55);float l=max(0.,dot(n,uSun)*.72+.28);
    vec3 c=t.rgb/max(t.a,.3)*mix(vec3(.80,.86,.8),vec3(1.22,1.10,.86),vT)*(uAmb+uDir*l)*(.55+.55*vQ.y);c=mix(c,uFogC,1.-exp(-vD*vD*uFogD*uFogD));gl_FragColor=vec4(c,al);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`}),X=new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),st=new Te;s.add(st);const ht=[];for(const[,D]of c){const it=new Mu;it.setAttribute("position",new _n(X,3)),it.setIndex([0,1,2,0,2,3]);const dt=new Float32Array(D.length*4),mt=new Float32Array(D.length*2);let L=0,lt=0,at=0;D.sort((ct,vt)=>v[ct]-v[vt]),D.forEach((ct,vt)=>{dt.set([f[ct],d[ct],g[ct],m[ct]],vt*4),mt.set([p[ct],v[ct]],vt*2),L+=f[ct],lt+=d[ct],at+=g[ct]}),it.setAttribute("a",new vr(dt,4)),it.setAttribute("b",new vr(mt,2)),it.instanceCount=D.length;const O=new $(L/D.length,lt/D.length,at/D.length);let Y=0;for(const ct of D)Y=Math.max(Y,Math.hypot(f[ct]-O.x,d[ct]-O.y,g[ct]-O.z));it.boundingSphere=new oi(O,Y+16);const ft=new ue(it,k);ft.matrixAutoUpdate=!1,st.add(ft),ht.push({m:ft,c:O,n:D.length})}const K=h.map((D,it)=>{const dt=new qc({map:u[it],alphaTest:.38,side:ve,vertexColors:!0,alphaToCoverage:!0});dt.onBeforeCompile=lt=>{lt.uniforms.uT=n.uT,lt.vertexShader=lt.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float wq=uT*1.7+instanceMatrix[3].x*.3+instanceMatrix[3].z*.2;transformed.x+=sin(wq+position.y)*.018*position.y;transformed.z+=cos(wq*.8+position.x*2.)*.012*position.y;`),lt.fragmentShader=lt.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};const mt=new ni(D.leaf,dt,i),L=new ni(D.trunk,new qc({color:[10257769,11041882,11577234,10257769][it]}),i);mt.instanceMatrix.setUsage($h);for(const lt of[mt,L])lt.castShadow=!0,lt.frustumCulled=!1,lt.count=0,st.add(lt);return mt.receiveShadow=!1,mt.setColorAt(0,new Yt(1,1,1)),{L:mt,B:L}}),J=new se,E=new wn,A=new $(0,1,0),C=new $,U=new $,z=new Yt;let V=1e9,G=1e9;const j=new Uint8Array(a),rt=new Map([...c.keys()].map((D,it)=>[D,ht[it]]));let F=new Set;return{grp:st,light:M,X:f,Zz:g,hit:(D,it)=>{const dt=c.get(Math.floor(D/o)*1e3+Math.floor(it/o));if(dt){for(const mt of dt)if(!j[mt]&&Math.abs(f[mt]-D)<.7&&Math.abs(g[mt]-it)<.7)return mt}return-1},maske:(D,it)=>{const dt=new Set;for(const[mt,L,lt,at]of D)for(let O=Math.floor(mt/o);O<=Math.floor(lt/o);O++)for(let Y=Math.floor(L/o);Y<=Math.floor(at/o);Y++)dt.add(O*1e3+Y);for(const mt of new Set([...F,...dt])){const L=c.get(mt);if(!L)continue;const lt=rt.get(mt).m.geometry.attributes.a;L.forEach((at,O)=>{j[at]=dt.has(mt)&&it(f[at],g[at])?1:0,lt.setW(O,j[at]?0:m[at])}),lt.needsUpdate=!0}F=dt,V=1e9},density:1,update(D,it,dt,mt,L=!1){w.value.set(D,it,dt);for(const O of ht){const Y=Math.hypot(O.c.x-D,O.c.z-dt);O.m.visible=Y<mt,O.m.geometry.instanceCount=Math.ceil(O.n*this.density*(Y>1500?.7:1))}if(!L&&Math.hypot(D-V,dt-G)<6)return;V=D,G=dt;const lt=[0,0,0,0],at=Th+4;for(let O=Math.floor((D-at)/o);O<=Math.floor((D+at)/o);O++)for(let Y=Math.floor((dt-at)/o);Y<=Math.floor((dt+at)/o);Y++){const ft=c.get(O*1e3+Y);if(ft)for(const ct of ft){const vt=f[ct]-D,Ot=g[ct]-dt;if(j[ct]||vt*vt+Ot*Ot>at*at)continue;const Pt=p[ct],N=K[Pt];if(lt[Pt]>=i||this.density<1&&v[ct]>this.density&&Math.hypot(vt,Ot)>45)continue;J.compose(C.set(f[ct],d[ct],g[ct]),E.setFromAxisAngle(A,v[ct]*40),U.setScalar(m[ct])),N.L.setMatrixAt(lt[Pt],J),N.B.setMatrixAt(lt[Pt],J);const R=v[ct];N.L.setColorAt(lt[Pt],z.setRGB(.86+R*.42,.92+R*.22,.84+R*.06)),lt[Pt]++}}K.forEach((O,Y)=>{O.L.count=O.B.count=lt[Y],O.L.instanceMatrix.needsUpdate=O.B.instanceMatrix.needsUpdate=!0,O.L.instanceColor.needsUpdate=!0})}}}function S2(s,t,e,n=15e3){const r=new Mu,a=[],o=[];for(let y=0;y<9;y++){const _=y*2.4,x=.02+y*.014,T=Math.cos(_)*x,b=Math.sin(_)*x,P=Math.cos(_*2.1)*.011,I=Math.sin(_*2.1)*.011,w=a.length/3;a.push(T-P,0,b-I,T+P,0,b+I,T*1.9,.7+y*37%10*.045,b*1.9),o.push(w,w+1,w+2)}r.setAttribute("position",new le(a,3)),r.setIndex(o);const c=new Float32Array(n*4),l=new vr(c,4);l.setUsage($h),r.setAttribute("a",l);const h=an(8),u=new Float32Array(n),f=new Float32Array(n);for(let y=0;y<n;y++)u[y]=h()*36*2,f[y]=h()*36*2;let d=1e9,g=1e9;const m={uT:e.uT,uP:{value:new $},uL:{value:new Yt}},v=new ue(r,new Sn({side:ve,uniforms:m,vertexShader:"attribute vec4 a;uniform float uT;uniform vec3 uP;varying float h,q;void main(){h=position.y;q=fract(a.x*3.7);float d=distance(a.xyz,uP);float s=a.w*(1.-smoothstep(22.,35.,d));vec3 p=a.xyz+vec3(position.x,position.y,position.z)*vec3(1.3,s,1.3);p.x+=sin(uT*2.+a.x+a.z)*.09*h*h*s;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`uniform vec3 uL;varying float h,q;void main(){gl_FragColor=vec4(mix(vec3(.045,.075,.02),mix(vec3(.17,.27,.06),vec3(.32,.33,.12),q),h)*uL,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));v.frustumCulled=!1,s.add(v);const p=t.G;return{m:v,u:m,update(y,_,x,T=!1){if(m.uP.value.set(y,_,x),!(!T&&Math.hypot(y-d,x-g)<3)){d=y,g=x;for(let b=0;b<n;b++){const P=y-36+((u[b]-y)%72+72)%72,I=x-36+((f[b]-x)%72+72)%72,w=t.cover[Math.round((I-p.z0)/p.step)*p.nx+Math.round((P-p.x0)/p.step)];let M=w===0||w===4||w===1?.13+u[b]%1*.2:(w===3||w===7)&&u[b]%1<.5?.1+f[b]%1*.14:0;if(M){const k=t.roadIdx.near(P,I,7);(k&&k.d<k.ref.r.w/2+(k.ref.r.w>4.9?1.65:.15)||t.bIdx.at(P,I)||t.meydan?.(P,I))&&(M=0)}c[b*4]=P,c[b*4+1]=M?p.at(P,I)-.02:-99,c[b*4+2]=I,c[b*4+3]=M}l.needsUpdate=!0}}}}const As=3.15,nr=As-Jl.celikbas.boy,Wu="#1d3f98",w2="#7d5a26",ta="#ddd5c6",Ln=(s,t,e,n,i,r,a)=>{s.font=i,s.fillStyle=r,s.fillText(t,e,n,a)},qs=s=>{s.textAlign="center",s.textBaseline="middle"};function Ah(){return Le(Ie(1536,416,s=>{s.fillStyle="#1b1b1d",s.fillRect(0,0,1536,416),s.strokeStyle="#4c4c50",s.lineWidth=13;for(const t of[0,1])for(let e=0;e<3;e++)for(let n=0;n<3;n++){const i=46+n*78-e%2*22,r=178+e*82;s.beginPath(),s.arc(t?1536-i:i,r-(t?60:0),25,0,7),s.stroke()}s.fillStyle="#d3182c",s.beginPath(),s.moveTo(250,0),s.quadraticCurveTo(90,208,250,416),s.lineTo(1286,416),s.quadraticCurveTo(1446,208,1286,0),s.fill(),s.fillStyle="#1b1b1d",s.beginPath(),s.roundRect(258,96,176,176,22),s.fill(),s.fillStyle="#ffd21c",s.beginPath(),s.roundRect(258,88,176,128,20),s.fill(),s.strokeStyle="#3a2408",s.lineWidth=9,s.lineCap="round",s.beginPath(),s.arc(346,118,62,.35,2.8),s.stroke(),s.fillStyle="#8d1520";for(const t of[296,396])s.beginPath(),s.arc(t,128,13,0,7),s.fill();qs(s),Ln(s,"Polisan",868,172,'900 226px "Arial Black",Verdana,Arial,sans-serif',"#fff",770),Ln(s,"ÇELİK BAŞ TİCARET",768,346,"600 74px Arial,sans-serif","#d9d3d3",620)}),{rep:!1})}function E2(s){return Le(Ie(2048,124,t=>{t.fillStyle=Wu,t.fillRect(0,0,2048,124),qs(t);const e='700 74px "Times New Roman",Georgia,serif';if(s===hr.celikbas.tn)for(const[n,i,r]of[["ÇELİKBAŞ",400,330],["DEKORASYON",960,470],["VE",1330,110],["NALBUR",1650,300]])Ln(t,n,i,66,e,"#fff",r);else Ln(t,s,1024,66,e,"#fff",1940)}),{rep:!1})}const T2=s=>Le(Ie(128,1024,t=>{t.fillStyle=Wu,t.fillRect(0,0,128,1024),qs(t);const e=s.length,n=1e3/e;[...s].forEach((i,r)=>Ln(t,i,64,12+n*(r+.5),`italic 700 ${Math.min(100,n*.98)}px "Times New Roman",Georgia,serif`,"#fff"))}),{rep:!1}),Rh=()=>Le(Ie(512,640,s=>{s.fillStyle="#f6f5f0",s.fillRect(0,0,512,640),s.strokeStyle="#26407c",s.lineWidth=5,s.beginPath(),s.roundRect(20,20,472,600,34),s.stroke(),qs(s),Ln(s,"ÇELİKBAŞ",256,92,'900 92px "Arial Black",Arial',"#e0561c",430),Ln(s,"YAPI & DEKORASYON",256,176,"700 52px Arial","#1c3f94",430),s.fillStyle="#e9e4da",s.fillRect(46,226,200,210),s.fillRect(266,226,200,210),s.fillStyle="#2b2a2c",s.fillRect(66,250,160,62),s.fillStyle="#b9b1a4",s.fillRect(66,330,160,84),s.fillStyle="#b5562c",s.fillRect(286,246,70,170),s.fillStyle="#8f3f22",s.fillRect(368,300,80,116),s.fillStyle="#cfe0ea",s.fillRect(372,246,72,44),Ln(s,"HOŞGELDİNİZ",256,530,"700 54px Arial","#1c3f94",400)}),{rep:!1}),A2=()=>Le(Ie(1024,400,s=>{s.clearRect(0,0,1024,400),qs(s);const t="#ffe21a";Ln(s,"ÇELİKBAŞ YAPI DEKORASYON",512,70,'700 82px "Times New Roman",serif',t,990),Ln(s,"NALBURİYE",512,178,'700 104px "Times New Roman",serif',t,620)}),{rep:!1}),R2=()=>Le(Ie(256,512,s=>{s.fillStyle="#f7f6ee",s.fillRect(0,0,256,512),s.fillStyle="#f4efc4",s.fillRect(0,212,256,120),s.fillStyle="#a9d6d2",s.fillRect(0,336,256,176),qs(s),["Hazır","Branda","Bulunur"].forEach((t,e)=>Ln(s,t,128,46+e*62,"700 52px Arial","#2c4c8c",230)),["TAHTA","PARÇASI","BULUNUR"].forEach((t,e)=>Ln(s,t,128,236+e*36,"700 34px Arial","#222",230)),["KİLO İLE","POŞET","BULUNUR"].forEach((t,e)=>Ln(s,t,128,376+e*48,"700 42px Arial","#17343a",230))}),{rep:!1});function C2(){const s=[],t=new Te,e=an(616),n=E=>new Pe({roughness:.75,...E}),i=(E={})=>n({vertexColors:!0,side:ve,...E}),r=(E,A,C=0,U=0,z=0,V=!0)=>{const G=new ue(E,A);return G.position.set(C,U,z),G.castShadow=V,G.receiveShadow=!0,t.add(G),G},a=(E,A,C,U,z,V,G)=>[It(A-E,U-C,V-z),G,H((E+A)/2,(C+U)/2,(z+V)/2)],o=2.95,c=-.14,l=[a(nr,As,2.25,o,c,0,ta),a(nr,-4.4,0,2.25,c,0,ta),a(-3,-2.5,0,2.25,c,0,ta),a(-1,-.66,0,2.25,c,.015,"#e4ddcf"),a(-.66,2.5,0,.38,c,.02,"#e6e0d4"),a(2.5,As,0,2.25,c,0,ta),a(-.72,2.56,.36,.41,c,.07,"#efeae0")];for(let E=1;E<8;E++)l.push(a(-.66+E*.395,-.655+E*.395,.01,.36,.02,.023,"#bdb5a6"));l.push(a(-.66,2.5,.19,.196,.02,.023,"#bdb5a6"),a(-1,-.66,.74,.748,.015,.018,"#bdb5a6"),a(-1,-.66,1.5,1.508,.015,.018,"#bdb5a6")),l.push(a(-4.4,-3,0,2.25,-.42,-.36,"#6a3d22"),a(-4.3,-3.1,.02,1.95,-.36,-.32,"#33251f"),a(-3.72,-3.68,.02,1.95,-.32,-.29,"#6a4a34"),a(-4.2,-3.8,1,1.8,-.32,-.3,"#1d1a1a"),a(-3.6,-3.2,1,1.8,-.32,-.3,"#1d1a1a"),a(-4.2,-3.8,.2,.85,-.32,-.3,"#4a342a"),a(-3.6,-3.2,.2,.85,-.32,-.3,"#4a342a"),a(-4.06,-3.92,1.15,1.35,-.3,-.29,"#c9402a"),a(-4.44,-4.4,0,2.25,-.4,.01,"#5c3721"),a(-3,-2.96,0,2.25,-.4,.01,"#5c3721"));const h=(E,A,C,U,z=-.07)=>l.push(a(E,A,C,U,z-.04,z+.04,w2));h(-2.5,-1,2.16,2.25),h(-2.5,-2.43,0,2.25),h(-1.56,-1.48,0,2.25),h(-1.06,-1,0,2.25),h(-1.5,-1,0,.1),h(-1.5,-1,.78,.84),h(-2.5,-1,1.98,2.04),h(-.66,2.5,2.18,2.25),h(-.66,2.5,.41,.49),h(-.66,-.59,.4,2.25),h(2.43,2.5,.4,2.25),h(.86,.95,.4,2.25),h(-.66,2.5,1.98,2.02),r(qt(l),i()),r(qt([a(nr,-.95,-1.2,-.005,0,.5,"#d8d3c8"),a(nr,-.95,-.02,0,.47,.53,"#8f8b84"),a(-.95,As,-1.2,-.12,0,.06,"#cfc8bb")]),i());const u=[a(-2.5,2.5,-.02,0,-3,-.1,"#cfcac0"),a(-2.5,2.5,2.5,2.52,-3,-.1,"#b5b2aa"),a(-2.5,2.5,0,2.5,-3.02,-3,"#8f8a7e"),a(-2.52,-2.5,0,2.5,-3,-.1,"#7f7a70"),a(2.5,2.52,0,2.5,-3,-.1,"#7f7a70")],f=["#c9262e","#f0c21e","#1f56a8","#e9e7e0","#2f8a4c","#e8782a","#d9d6cc","#7a3f8c","#39a5c4","#f4f2ec"];for(let E=0;E<5;E++){const A=.3+E*.44;u.push(a(-2.4,2.4,A-.03,A,-2.95,-2.55,"#c9c6bd"));for(let C=-2.3;C<2.3;){const U=.14+e()*.16,z=.16+e()*.2,V=f[Math.floor(e()*10)],G=1+Math.floor(e()*3);for(let j=0;j<G&&C<2.3;j++)u.push(e()<.5?[Lt(U*.46,U*.46,z,10),V,H(C+U/2,A+z/2,-2.72)]:a(C,C+U*.92,A,A+z,-2.88,-2.6,V),a(C+U*.08,C+U*.84,A+z*.3,A+z*.62,-2.6,-2.585,"#f3f1ea")),C+=U;C+=.04}}for(const E of[-1,1])for(let A=0;A<4;A++){const C=.35+A*.5;u.push(a(E>0?2.15:-2.48,E>0?2.48:-2.2,C-.03,C,-2.4,-.7,"#bdbab2"));for(let U=-2.3;U<-.8;U+=.24)u.push(a(E>0?2.2:-2.44,E>0?2.44:-2.24,C,C+.18+e()*.2,U,U+.2,f[Math.floor(e()*10)]))}u.push(a(1.35,2.1,0,1,-1.1,-.45,"#e2e3e2"),a(0,.7,.41,.56,-.75,-.3,"#d8d5cc"));for(let E=0;E<9;E++)u.push([Lt(.09,.09,.2,12),E%3?"#eceae4":"#c9262e",H(-.45+E%3*.2,.6+Math.floor(E/3)*.22,-.45)]);for(let E=0;E<6;E++)u.push([Lt(.055,.055,.3,10),f[E*3%10],H(.42+E%3*.13,.72+Math.floor(E/3)*.32,-.5)]);for(const[E,A,C]of[[1.55,1.12,"#f1b51d"],[1.8,1.14,"#2466b8"],[2,1.1,"#2466b8"]])u.push([new ai(.13,14,8,0,6.29,0,1.6),C,H(E,A-.06,-.7)]);u.push(a(-1.6,1.6,2.44,2.49,-1.6,-1.45,"#ffffff")),r(qt(u),new ri({vertexColors:!0,color:7828589}),0,0,0,!1);const d=r(qt([a(0,.07,0,1.98,-.02,.02,"#241e1a"),a(.83,.9,0,1.98,-.02,.02,"#241e1a"),a(0,.9,0,.5,-.02,.02,"#2c2520"),a(0,.9,1.9,1.98,-.02,.02,"#241e1a"),a(.07,.83,.5,1.9,-.006,.006,"#cfd6d6"),a(.42,.62,.62,.8,.007,.009,"#f7f7f4"),[Lt(.012,.012,.3,8),"#c9ccd0",H(.78,1.05,.05)]]),i({roughness:.4}),-2.42,0,-.1);d.rotation.y=1.15;const g=new Pe({color:10467005,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:1.6,depthWrite:!1});for(const[E,A,C,U]of[[.1,1.24,1.5,1.5],[1.69,1.24,1.48,1.5],[-1.27,1.42,.42,1.14],[-1.27,.44,.42,.66]])r(new bn(C,U),g,E,A,-.06,!1).renderOrder=3;const m=r(new bn(1.42,.56),new ri({map:A2(),transparent:!0,depthWrite:!1,color:15132390}),1.69,1.62,-.045,!1);m.renderOrder=4,r(new bn(.29,.58),n({map:R2(),side:ve}),-1.27,1.35,-.04,!1);const v=n({color:1776413}),p=r(new Rn(4.05,1.08,.2),[v,v,v,v,n({map:Ah(),emissive:16777215,emissiveMap:Ah(),emissiveIntensity:.16,roughness:.35}),v],-.12,3.42,.22);p.rotation.x=.05;const y=-3.3,_=3.08,x=(y+_)/2,T=_-y,b=Math.hypot(1.08,.34),P=r(new Rn(T,.025,b),n({color:2905524,roughness:.9}),x,2.68,.62);P.rotation.x=Math.atan2(.34,1.08);const I=n({color:1916824,roughness:.9}),w=n({roughness:.9});let M="";r(new Rn(T,.38,.02),[I,I,I,I,w,I],x,2.3,1.165);const k=new He;for(const E of[y,_]){const A=k.v(E,2.86,.1,1,0,0,0,0),C=k.v(E,2.5,1.16,1,0,0,0,0),U=k.v(E,2.13,1.16,1,0,0,0,0);k.i.push(A,C,U)}r(k.build(),n({color:1916824,side:ve,roughness:.9})),r(qt([a(y,_,2.48,2.53,1.13,1.2,"#eceae4"),a(y,_,2.84,2.93,.02,.14,"#e4e2dc"),...[-2.6,2.4].map(E=>[It(.035,.035,1.1),"#e4e2dc",H(E,2.52,.6,.22)]),...[-1.3,1.5].map(E=>a(E-.03,E+.03,2.86,3,.02,.22,"#1b1b1d")),a(.02,.14,2.72,2.86,0,.07,"#dfe0de")]),i());for(const[E,A]of[["BANYO DOLABI",-2.69],["DUŞAKABİN",2.69]])r(new Rn(.33,2.05,.07),[I,I,I,I,n({map:T2(E),roughness:.5}),I],A,1.38,.04);const X=(E,A,C,U,z=0,V=0,G=0)=>{const j=new Te,rt=new ue(C,U);return rt.castShadow=rt.receiveShadow=!0,rt.rotation.set(z,V,G),j.add(rt),t.add(j),s.push({g:j,x:E,z:A}),j},st=i({roughness:.6}),ht=i({roughness:.32,metalness:.65}),K=(E,A=.16,C=.12,U=.27)=>[[new On(A,C,U,18,1,!0),E,H(0,U/2,0)],[Lt(C,C,.01,18),E,H(0,.01,0)],[new Be(A,.012,6,20).rotateX(Math.PI/2),E,H(0,U,0)]];{const E=X(-3,2.05,qt([[It(.4,.04,.4),"#c9551e",H(0,.02,0)],[Lt(.13,.17,.2,18),"#df6420",H(0,.14,0)],[Lt(.09,.13,.16,18),"#f2efe8",H(0,.32,0)],[Lt(.055,.09,.18,18),"#df6420",H(0,.49,0)]]),st),A=n({color:15790057}),C=new ue(new Rn(.62,.78,.05),[A,A,A,A,n({map:Rh(),roughness:.5}),n({map:Rh(),roughness:.5})]);C.position.set(0,.96,0),C.castShadow=!0,E.add(C)}{const E=[];for(const A of[-1,1])for(const[C,U]of[[.17,-.1],[-.17,.1]])E.push([It(.035,1.75,.05),"#c3c7c9",H(A*(.2-0),.87,C,U)]);for(let A=1;A<7;A++)E.push([It(.4,.025,.07),"#d2d5d6",H(0,A*.25,.255-A*.025)]);E.push([It(.42,.03,.16),"#7f8587",H(0,1.72,0)]),X(-.98,.62,qt(E),ht,0,.12)}{const E=K("#8fce1f",.19,.15,.32);for(const[A,C,U,z,V]of[[-.22,.1,"#d1242c","#2a62c4",1.45],[.05,-.05,"#e8e6df","#2a62c4",1.6],[.2,.12,"#d1242c","#efc51f",1.5],[-.05,.22,"#20202a","#d2521c",1.3]]){E.push([Lt(.012,.012,V,8),U,H(A*V*.32,V/2+.02,C*V*.3,C*.55,0,-A*.6)],[It(.3,.09,.07),z,H(A*V*.68,V+.03,C*V*.58,0,A*2,0)]);for(let G=-5;G<=5;G++)E.push([It(.018,.09,.05),G%2?z:"#f0e9c8",H(A*V*.68+G*.026,V+.1,C*V*.58)])}X(-1.72,.88,qt(E),st)}X(-1.36,1,qt([...K("#e4502a",.19,.15,.34),...K("#ef7a45",.17,.13,.4)]),st),X(-.86,1.12,qt([...K("#2f8fd0",.22,.17,.26),[new Be(.16,.045,8,20).rotateX(Math.PI/2),"#3aa2dd",H(0,.28,0)],[new Be(.15,.045,8,20).rotateX(Math.PI/2),"#2c86c6",H(0,.36,0)]]),st),X(-1.02,1.42,qt(K("#35b24a",.23,.18,.15)),st);const J=(E,A)=>{const C=[],U=new He,z=[[-.3,.36,-.36],[.3,.36,-.36],[.3,.36,.3],[-.3,.36,.3],[-.36,.62,-.52],[.36,.62,-.52],[.36,.62,.42],[-.36,.62,.42]],V=(rt,F,q,Z,D)=>{const it=[rt,F,q,Z].map(dt=>U.v(z[dt][0],z[dt][1],z[dt][2],D[0],D[1],D[2],0,0));U.q(it[0],it[1],it[2],it[3])};V(0,1,2,3,[0,1,0]),V(0,1,5,4,[0,.3,1]),V(2,3,7,6,[0,.3,-1]),V(1,2,6,5,[-1,.3,0]),V(3,0,4,7,[1,.3,0]),C.push([U.build(),E]);const G=(rt,F,q=.018,Z=A)=>{const D=F.clone().sub(rt),it=Lt(q,q,D.length(),9);it.applyMatrix4(new se().compose(rt.clone().add(F).multiplyScalar(.5),new wn().setFromUnitVectors(new $(0,1,0),D.normalize()),new $(1,1,1))),C.push([it,Z])},j=(rt,F,q)=>new $(rt,F,q);for(const rt of[-1,1])G(j(rt*.07,.2,-.72),j(rt*.24,.35,-.3)),G(j(rt*.24,.35,-.3),j(rt*.27,.4,.42)),G(j(rt*.27,.4,.42),j(rt*.29,.6,.92)),G(j(rt*.29,.6,.86),j(rt*.3,.67,1.03),.024,"#d9481c"),G(j(rt*.25,.37,.2),j(rt*.27,.02,.3)),G(j(rt*.27,.02,.3),j(rt*.27,.38,.42));return C.push([new Be(.15,.04,8,20).rotateY(Math.PI/2),"#26262a",H(0,.19,-.74)],[Lt(.1,.1,.05,14),A,H(0,.19,-.74,0,0,Math.PI/2)]),qt(C)};{const E=J("#c8cccd","#d3d6d7");X(-.38,1.85,E,ht,-1.12,.25),X(.52,1.95,E,ht,-1.12,-.2),X(-.32,.78,J("#1d6b4a","#22573f"),st,0,1.75)}{const E=[];for(const[A,C,U]of[[.12,0,"#4d5356"],[.12,.24,"#5a6063"],[.33,.11,"#6d7376"],[.53,.08,"#878c8e"]]){E.push([Lt(.11,.11,1.7,16),U,H(0,A,C,0,0,Math.PI/2)]);for(let z=0;z<28;z++)E.push([new Be(.112,.004,4,14).rotateY(Math.PI/2),"#a9aeb0",H(-.83+z*.061,A,C)])}E.push([Lt(.113,.113,.12,14),"#c9463c",H(.72,.53,.08,0,0,Math.PI/2)]),X(.95,.34,qt(E),ht)}{const E=[];for(const[A,C,U]of[[-.42,.36,"#b18a6c"],[0,.46,"#cfc8bb"],[.42,.42,"#b59a86"]])if(E.push([It(C,.52,.025),U,H(A,.26,0,-.25)]),U!=="#cfc8bb")for(let z=0;z<9;z++)E.push([It(.05+e()*.09,.04+e()*.08,.004),z%2?"#8c6248":"#d3b79c",H(A+(e()-.5)*C*.72,.1+e()*.32,.058-0,-.25)]);X(2.02,1.02,qt(E),st)}{const E=new zi(1,4),A=E.attributes.position;for(let C=0;C<A.count;C++){const U=A.getX(C),z=A.getY(C),V=A.getZ(C),G=1+Math.sin(U*7+z*9)*.07+Math.cos(V*8-z*5)*.07+Math.sin(z*17+U*4)*.03;A.setXYZ(C,U*G*.34*(1.12-z*.22),.62+z*G*.6,V*G*.27)}E.computeVertexNormals(),X(2.5,.52,E,n({color:2071686,roughness:.45,transparent:!0,opacity:.93})),X(3.02,.3,qt([[It(.05,1,.5),"#26211f",H(0,.5,0,0,0,.12)],[It(.05,.9,.46),"#3a302a",H(.08,.45,.03,0,0,.15)]]),st)}return{g:t,mallar:s,kutular:[[-1.9,2.8,.1,1.2,1],[-.75,.9,1.2,2.2,1],[-3.25,-2.75,1.85,2.25,1]],x0:nr-.1,x1:As,sag:As,derin:E=>Math.max(1,Math.min(7,E-1.4)),yuk:.15,yaya:2.7,yaz(E){const A=hr.celikbas,C=E.tn||A.tn;M!==C&&(M=C,w.map?.dispose(),w.map=E2(C),w.needsUpdate=!0)}}}const Ss=Jl.kahve.boy,wa="#e4d9c0",Ch="#874c45",ws="#5a3a22",El=2.95,zn=-.16,Fi=s=>new Pe({roughness:.8,...s}),ne=(s,t,e,n,i,r,a)=>[It(t-s,n-e,r-i),a,H((s+t)/2,(e+n)/2,(i+r)/2)],vn=(s,t,e,n,i=new se)=>{const r=i.clone().multiply(H(s,0,t,0,e,0)),a=(o,c,l)=>[o,c,r.clone().multiply(l)];return[a(It(.4,.05,.4),n,H(0,.45,0)),a(It(.36,.3,.035),n,H(0,.78,-.2,-.12)),...[-1,1].flatMap(o=>[a(Lt(.012,.012,.45,7),"#26221f",H(o*.17,.225,.17,.05)),a(Lt(.012,.012,.94,7),"#26221f",H(o*.185,.47,-.19,-.06))])]},So=(s,t,e="#c8b48a")=>[[It(s,.035,t),e,H(0,.74,0)],[It(s+.01,.02,t+.01),"#6b5638",H(0,.715,0)],...[-1,1].flatMap(n=>[-1,1].map(i=>[Lt(.014,.014,.72,7),"#2b2725",H(n*(s/2-.05),.36,i*(t/2-.05))]))],Ls=(s,t,e=.76)=>[[Lt(.055,.045,.008,14),"#f1efe8",H(s,e+.004,t)],[Lt(.028,.02,.075,10),"#a3371a",H(s,e+.045,t)]],P2=()=>{const s=an(405),t=Le(Ie(256,256,e=>{e.fillStyle="#807d76",e.fillRect(0,0,256,256);for(let n=0;n<900;n++){const i=165+s()*85;e.fillStyle=`rgb(${i},${i-4},${i-12})`,e.beginPath(),e.ellipse(s()*256,s()*256,2+s()*4,2+s()*3,s()*3,0,7),e.fill()}}),{rep:!0});return Fi({map:t,roughness:.95})};let I2=null;const la=(s,t,e)=>{const n=It(e-t,2.3,.2),i=n.attributes.uv,r=new ue(n,I2||=P2());for(let a=0;a<i.count;a++)i.setXY(a,i.getX(a)*(e-t)*1.6,i.getY(a)*3.7);r.position.set((t+e)/2,1.15,-.08),r.castShadow=r.receiveShadow=!0,s.add(r)},Xu=()=>Fi({color:9348781,transparent:!0,opacity:.26,roughness:.05,metalness:.2,envMapIntensity:1.6,depthWrite:!1});function L2(){const s=new Te,t=[],e=Fi({vertexColors:!0,side:ve}),n=Fi({vertexColors:!0,roughness:.45,metalness:.35}),i=(b,P,I=!0)=>{const w=new ue(b,P);return w.castShadow=I,w.receiveShadow=!0,s.add(w),w},r=[[.85,3.75,3],[4.2,5.95,2],[7.5,11.3,4]],a=6.02,o=7.02,c=[ne(0,Ss,2.3,El,zn,0,wa)];for(const[b,P,I]of r){c.push(ne(b,P,0,.86,zn,0,Ch),ne(b-.04,P+.04,.86,.93,zn,.07,"#d9d0bd"));const w=(P-b)/I;for(let M=0;M<=I;M++)c.push(ne(b+w*M-(M?.04:0),b+w*M+(M<I?.04:0),.93,2.3,-.12,-.03,ws));for(const M of[.93,1.88,2.23])c.push(ne(b,P,M,M+.07,-.12,-.03,ws))}c.push(ne(a,a+.08,0,2.3,-.12,.01,ws),ne(o-.08,o,0,2.3,-.12,.01,ws),ne(a,o,2.2,2.3,-.12,.01,ws),ne(a+.08,o-.08,.05,1,-.1,-.05,"#c9a45c"),ne(a+.08,o-.08,1,1.08,-.1,-.03,"#a98443"),ne(a+.08,a+.16,1,2.2,-.1,-.04,"#8a6636"),ne(o-.16,o-.08,1,2.2,-.1,-.04,"#8a6636"),ne(o-.24,o-.2,.95,1.2,-.05,0,"#c9ccd0"),ne(5.95,a,0,2.3,zn,0,ws)),c.push(ne(11.3,Ss,0,2.3,zn,0,wa),ne(11.3,Ss,0,.86,-.02,.01,Ch),[Lt(.05,.05,2.9,12),"#eeeae0",H(11.75,1.45,.09)],ne(a-.25,o+.25,-.9,-.005,0,.34,"#c6c1b6"),ne(0,a-.25,-1.1,.02,-.05,.012,"#77423c"),ne(o+.25,Ss,-1.1,.02,-.05,.012,"#77423c")),i(qt(c),e);for(const[b,P]of[[0,.85],[3.75,4.2],[7.02,7.5]])la(s,b,P);const l=[ne(.17,11.4,-.02,0,-6.3,-.1,"#8b7a63"),ne(.17,11.4,2.6,2.62,-6.3,-.1,"#c9c2b2"),ne(.17,11.4,0,2.6,-6.32,-6.3,"#b9ad94"),ne(.17,11.4,0,1.1,-6.3,-6.27,"#6b4a33"),ne(11.4,11.42,0,2.6,-6.3,-.1,"#b0a48c"),ne(8.2,10.9,0,1.05,-5.7,-5.1,"#7b5232"),ne(8.1,11,1.05,1.1,-5.8,-5,"#d8d2c4"),[Lt(.17,.2,.5,16),"#c9ccd0",H(8.8,1.35,-5.4)],[Lt(.1,.12,.2,14),"#c0392b",H(8.8,1.7,-5.4)],ne(9.5,10.8,1.5,1.54,-6.25,-6,"#8a6636"),ne(1.4,2.5,1.35,2.05,-6.27,-6.22,"#1c2126"),ne(3.6,4.2,1.4,2.1,-6.27,-6.24,"#a51d24")];for(let b=0;b<8;b++)l.push([Lt(.035,.028,.09,10),b%2?"#a3401c":"#e8e4da",H(9.6+b*.14,1.585,-6.12)]);for(const b of[2,5.2,8.4])l.push(ne(b,b+1.2,2.55,2.59,-2.6,-2.45,"#ffffff"));for(const[b,P]of[[1.7,-1.4],[4.6,-1.5],[8.6,-1.4],[2.6,-3.3],[5.8,-3.4],[10.3,-1.8],[1.9,-5]]){l.push(ne(b-.4,b+.4,.72,.76,P-.4,P+.4,"#2f6d4a"),ne(b-.03,b+.03,0,.72,P-.03,P+.03,"#3a2c20"));for(const[I,w]of[[-.62,0],[.62,0],[0,.62],[0,-.62]])l.push(ne(b+I-.19,b+I+.19,.42,.46,P+w-.19,P+w+.19,"#7a2f2a"),ne(b+I-.19+(I>0?.34:0),b+I+.19-(I<0?.34:0),.46,.88,P+w-.19+(w>0?.34:0),P+w+.19-(w<0?.34:0),"#7a2f2a"),ne(b+I-.03,b+I+.03,0,.42,P+w-.03,P+w+.03,"#2a2420"))}i(qt(l),new ri({vertexColors:!0,color:8024678}),!1);const h=Xu();for(const[b,P,I,w]of[...r.map(M=>[M[0],M[1],.97,2.26]),[a+.1,o-.1,1.06,2.2]]){const M=i(new bn(P-b,w-I),h,!1);M.position.set((b+P)/2,(I+w)/2,-.07),M.renderOrder=3}i(qt([[7.58,8.41,1.5],[8.49,9.36,1.35],[9.44,10.31,1.62],[10.39,11.22,1.4]].map(([b,P,I])=>ne(b,P,I,2.24,-.15,-.135,"#d8ccac"))),e,!1);const u=[.055,.42,.25],f=[.86,.86,.8],d=[.84,.73,.52],g=new He,m=(b,P)=>{const I=[[.02,b]];for(let w=0;w<=9;w++){const M=Math.PI/2*(1-w/9);I.push([P*.42+Math.cos(M)*P*.58,b-.74+Math.sin(M)*.7])}return I},v=(b,P,I,w,M,k)=>{const X=m(I,w),st=Math.round((P-b)/.17),ht=(P-b)/st,K=X[X.length-1];for(let E=0;E<st;E++){const A=E%2?f:u,C=b+E*ht,U=C+ht;let z=null;X.forEach(([V,G],j)=>{const rt=X[Math.max(0,j-1)],F=X[Math.min(X.length-1,j+1)],q=Math.hypot(F[0]-rt[0],F[1]-rt[1])||1,Z=(F[0]-rt[0])/q,D=(rt[1]-F[1])/q,it=[g.v(C,G,V,0,Z,D,0,0,A[0],A[1],A[2]),g.v(U,G,V,0,Z,D,0,0,A[0],A[1],A[2])];z&&g.q(z[0],it[0],it[1],z[1]),z=it});for(let V=0;V<4;V++){const G=q=>.27+.045*Math.abs(Math.sin((C+ht*q-b)/.34*Math.PI)),j=(q,Z,D)=>g.v(C+ht*q,K[1]-Z,K[0]+.012,0,.1,1,0,0,d[0]*D,d[1]*D,d[2]*D),rt=V/4,F=(V+1)/4;g.q(j(rt,0,1),j(rt,G(rt),.82),j(F,G(F),.82),j(F,0,1))}}for(const[E,A]of[[b,M],[P,k]])if(A){const C=Math.round((X[0][1]-K[1])/.11),U=V=>{for(let G=X.length-1;G>0;G--)if(V<=X[G-1][1]){const[j,rt]=X[G],[F,q]=X[G-1];return j+(F-j)*(V-rt)/(q-rt||1)}return X[1][0]};for(let V=0;V<C;V++){const G=V%2?f:u,j=(X[0][1]-K[1])/C,rt=K[1]+j*V,F=rt+j,q=(Z,D)=>g.v(E,D,Z,E===b?-1:1,0,0,0,0,G[0],G[1],G[2]);g.q(q(.02,rt),q(U(rt),rt),q(U(F),F),q(.02,F))}const z=(V,G,j)=>g.v(E,G,V,E===b?-1:1,0,0,0,0,d[0]*j,d[1]*j,d[2]*j);g.q(z(.02,K[1],1),z(.02,K[1]-.27,.82),z(K[0],K[1]-.27,.82),z(K[0],K[1],1))}const J=[];for(const E of[3,7,X.length-1])J.push([Lt(.012,.012,P-b,6),"#f2efe6",H((b+P)/2,X[E][1]+.008,X[E][0]+.01,0,0,Math.PI/2)]);J.push([Lt(.018,.018,P-b,6),"#8f9496",H((b+P)/2,K[1]+.02,K[0]-.04,0,0,Math.PI/2)]);for(let E=b+.3;E<P;E+=2.9)J.push([Lt(.015,.015,K[0]-.05,6),"#8f9496",H(E,K[1]+.02,K[0]/2,Math.PI/2)]);i(qt(J),n,!1)};v(-.2,9.3,3.12,1.95,!0,!0),v(9.32,Ss-.05,3.02,1.75,!1,!0),i(g.build(),Fi({vertexColors:!0,side:ve,roughness:.92}));const p=new Pe({transparent:!0,depthWrite:!1,roughness:.9}),y=new ue(new bn(6.4,.2),p);y.position.set(4.55,2.26,1.985),y.receiveShadow=!0,y.visible=!1,s.add(y);let _="";const x=(b,P,I,w=e)=>{const M=new Te,k=new ue(qt(I),w);k.castShadow=k.receiveShadow=!0,M.add(k),s.add(M),t.push({g:M,x:b,z:P})};x(2.45,1.1,[...So(1.2,.75),...Ls(-.3,.12),...Ls(.32,-.1),...Ls(.1,.2),...vn(-.85,.02,Math.PI/2,"#8c2f2c"),...vn(.85,0,-Math.PI/2,"#8c2f2c"),...vn(-.25,.62,Math.PI,"#8c2f2c"),...vn(.33,.64,Math.PI+.2,"#8c2f2c")]);const T=(b,P,I,w)=>vn(0,0,0,w,H(b,1.24,P,0,I,0).multiply(H(0,0,0,Math.PI)));return x(4.75,1.1,[...So(1.25,.75),...T(-.32,.02,.1,"#2a2829"),...T(.3,-.03,Math.PI,"#2a2829"),...vn(-.86,0,Math.PI/2,"#2a2829"),...vn(.05,.62,Math.PI,"#8c2f2c")]),x(9.1,1.05,[...So(1.25,.75),...T(-.3,0,.2,"#2a2829"),...T(.33,0,Math.PI-.15,"#2a2829"),...vn(-.86,.05,Math.PI/2,"#8c2f2c")]),x(.5,.42,[[new On(.16,.12,.27,18,1,!0),"#d3202a",H(0,.135,0)],[Lt(.12,.12,.01,18),"#a8161f",H(0,.01,0)],[new Be(.16,.012,6,20).rotateX(Math.PI/2),"#e2363f",H(0,.27,0)]]),{g:s,mallar:t,kutular:[[1.4,3.5,.3,1.85,1],[3.7,5.6,.3,1.85,1],[8.1,9.95,.3,1.6,1]],x0:-.05,x1:Ss,sag:null,derin:b=>Math.max(1.6,Math.min(3.6,b+.75)),yuk:.215,yaya:2.2,yaz(b){const P=b.tn||"";P!==_&&(_=P,y.visible=!!P,p.map?.dispose(),p.map=P?Le(Ie(2048,64,I=>{I.clearRect(0,0,2048,64),I.font='700 54px "Barlow Condensed","Arial Narrow",Arial',I.fillStyle="#0b5a3c",I.textAlign="center",I.textBaseline="middle",I.fillText(P,1024,34,2020)}),{rep:!1}):null,p.needsUpdate=!0)}}}function D2(){const s=new Te,t=[],e=Fi({vertexColors:!0,side:ve}),n=Fi({vertexColors:!0,roughness:.4,metalness:.3}),i="#ecebe6",r=-10.2,a=(d,g,m=!0)=>{const v=new ue(d,g);return v.castShadow=m,v.receiveShadow=!0,s.add(v),v},o=[ne(-7.5,0,2.3,El,zn,0,wa),ne(r,-7.5,2.6,El,zn,0,wa),ne(-7.5,0,-1.1,.1,zn,.012,"#874c45"),ne(-7.5,-6.25,.1,2.3,zn,0,"#ded8ca"),ne(r,-10.05,-1.1,2.6,zn,0,"#c99a55")],c=(d,g,m,v)=>o.push(ne(d,g,m,v,-.12,-.02,i));for(const[d,g]of[[-2.95,-.85],[-5.95,-3.2]])c(d,g,.1,.2),c(d,g,2.2,2.3),c(d,g,1.88,1.95),c(d,d+.07,.1,2.3),c(g-.07,g,.1,2.3);c(-1.95,-1.86,.1,2.3),c(-4.03,-3.94,.1,2.3),c(-4.98,-4.9,.1,2.3),c(-3.95,-3.2,.72,.8),o.push(ne(-3.9,-3.86,.95,1.2,-.02,.03,"#8d9194"),ne(-4.05,-3.15,-.9,-.02,0,.3,"#c6c1b6"),ne(-6,-.82,.06,.11,zn,.06,"#d9d0bd")),o.push(ne(-10.1,-7.45,-.35,-.3,-2.4,0,"#a8a197"),ne(-10.05,-7.5,.55,2.6,-2.42,-2.4,"#e9e4da"),ne(-10.05,-7.5,-.3,.55,-2.42,-2.4,"#d8a79c"),ne(-7.52,-7.5,-.3,2.6,-2.4,-.01,"#e2dcd0"),ne(-10.05,-10.03,-.3,2.6,-2.4,-.01,"#e2dcd0"),ne(-10.05,-7.5,2.58,2.6,-2.4,0,"#cfc9bc"),ne(-9.5,-8.85,1.35,1.8,-2.4,-2.38,"#b3201f"),ne(r,-7.5,-1.2,-.35,zn,0,"#a8a197")),a(qt(o),e),la(s,-.85,0),la(s,-3.2,-2.95),la(s,-6.25,-5.95);const l=Xu();for(const[d,g]of[[-2.88,-.92],[-5.88,-3.27]]){const m=a(new bn(g-d,2),l,!1);m.position.set((d+g)/2,1.2,-.07),m.renderOrder=3}{const d=[];for(const g of[.75,1.15,1.55]){d.push(ne(-1.8,-1.05,g,g+.025,-.62,-.4,"#5a3a22"));for(const m of[-1.65,-1.42,-1.2])d.push([Lt(.055,.04,.1,10),"#b5603a",H(m,g+.075,-.5)],[new zi(.085,1),"#3f7a3c",H(m,g+.19,-.5)])}a(qt(d),new ri({vertexColors:!0,color:10130570}),!1)}{const v=a(It(5.85,.02,1.02),Fi({color:4864556,roughness:.95}));v.position.set((-6.3+-.45)/2,2.62,.5),v.rotation.x=.3,a(qt([ne(-6.3,-.45,2.43,2.49,.96,1.03,"#eceae4"),ne(-6.3,-.45,2.72,2.8,0,.08,"#3a2f26"),...[-5.6,-1.2].map(x=>[It(.03,.03,1),"#d8d6d0",H(x,2.55,.5,.28)])]),e);const p=new He,y=140,_=x=>.15+.04*Math.abs(Math.sin(x/y*5.85/.3*Math.PI));for(let x=0;x<y;x++){const T=-6.3+5.85*x/y,b=-6.3+5.85*(x+1)/y,P=(I,w)=>p.v(I,w,1,0,0,1,0,0,.03,.16,.1);p.q(P(T,2.44),P(T,2.44-_(x)),P(b,2.44-_(x+1)),P(b,2.44))}a(p.build(),e)}a(qt([ne(-6.8,-6.42,1.15,1.75,0,.22,"#e3b21c"),ne(-7.35,-7.08,1.45,1.9,0,.16,"#a8a598"),[Lt(.025,.025,2.6,8),"#e3b21c",H(-6.36,.9,.06)],[Lt(.025,.025,1.1,8),"#e3b21c",H(-6.9,2.18,.06,0,0,Math.PI/2)],[Lt(.03,.03,1.2,8),"#8f9496",H(-7.2,.85,.05)]]),n);const h=(d,g,m,v=e)=>{const p=new Te,y=new ue(qt(m),v);y.castShadow=y.receiveShadow=!0,p.add(y),s.add(p),t.push({g:p,x:d,z:g})},u="#7c2a2a",f=()=>[[Lt(.52,.52,.06,28),"#a39a88",H(0,.74,0)],[Lt(.24,.24,.68,18),"#8a5a38",H(0,.38,0)],[Lt(.45,.45,.05,24),"#8f7354",H(0,.03,0)],...Array.from({length:12},(d,g)=>[It(.012,.66,.012),"#5f3c24",H(Math.cos(g*.5236)*.24,.38,Math.sin(g*.5236)*.24)])];h(-1.95,.82,[...f(),...Ls(.12,.15,.77),...Ls(-.2,-.05,.77),...vn(.86,.05,-Math.PI/2-.15,u),...vn(-.84,.2,Math.PI/2+.2,u),...vn(-.3,-.52,.1,u)]),h(-4.75,.8,[...f(),...Ls(0,.2,.77),...vn(.86,.02,-Math.PI/2,u),...vn(-.86,0,Math.PI/2,u)]);{const d=[[Lt(.03,.03,2.7,10),"#9aa0a3",H(0,1.35,0)],[Lt(.31,.31,.012,32),"#f4f3ef",H(0,2.45,.04,Math.PI/2)],[Lt(.29,.29,.014,32),"#c8202b",H(0,2.45,.042,Math.PI/2)],[It(.42,.09,.01),"#f7f6f2",H(0,2.45,.05)],[Lt(.31,.31,.008,32),"#8d9396",H(0,2.45,.03,Math.PI/2)]];h(-2.95,1.5,d,n)}h(-6.5,.42,[[Lt(.22,.2,.8,18),"#7b6a55",H(0,.4,0)],[Lt(.19,.19,.01,18),"#3a2f26",H(0,.805,0)]]),h(-7.05,.36,[ne(-.24,.24,0,.62,-.2,.22,"#8d8b84"),...[0,1,2,3].map(d=>[new Be(.2,.085,9,22).rotateX(Math.PI/2),"#232326",H(d%2*.02,.71+d*.15,0)])]),h(-7,1.05,[...vn(0,0,Math.PI,"#26262a"),...vn(.03,.1,Math.PI,"#26262a",H(0,.12,0))]);{const d=[],g="#ecebea",m=(p,y,_=0)=>new $(p,y,_),v=(p,y,_=.016,x=g)=>{const T=y.clone().sub(p),b=Lt(_,_,T.length(),8);b.applyMatrix4(new se().compose(p.clone().add(y).multiplyScalar(.5),new wn().setFromUnitVectors(m(0,1),T.normalize()),m(1,1,1))),d.push([b,x])};for(const p of[-.42,.42]){d.push([new Be(.225,.028,8,26),"#26262a",H(p,.25,0)],[Lt(.03,.03,.07,10),"#b9bcbe",H(p,.25,0,Math.PI/2)]);for(let y=0;y<5;y++)d.push([It(.42,.008,.008),"#c9ccce",H(p,.25,0,0,0,y*Math.PI/5)])}v(m(.42,.25),m(0,.28)),v(m(.42,.25),m(.16,.6)),v(m(0,.28),m(.18,.68)),v(m(0,.28),m(-.27,.62)),v(m(.14,.56),m(-.26,.68)),v(m(-.42,.25),m(-.24,.82)),v(m(-.24,.82,-.24),m(-.24,.82,.24),.014,"#26262a"),d.push([It(.22,.05,.12),"#d9d8d4",H(.19,.71,0)],[Lt(.07,.07,.02,14),"#3a3a3e",H(0,.28,.05,Math.PI/2)],[It(.09,.02,.06),"#26262a",H(.1,.2,.1)]),h(-8.25,.95,d,n)}return{g:s,mallar:t,kutular:[[-2.95,-.9,.1,1.4,1],[-5.75,-3.75,.1,1.35,1],[-7.4,-6.2,.05,1.35,1],[-8.95,-7.6,.75,1.15,.8]],x0:r,x1:2.3,sag:0,derin:d=>Math.max(1.75,Math.min(2.4,d+.6)),yuk:.21,yaya:2.1}}const U2={celikbas:C2,kahve:L2,kahveyan:D2},N2={};let k2=null;const z2=()=>k2||=new Pe({map:Le(Ie(256,256,s=>{s.fillStyle="#b9b5ab",s.fillRect(0,0,256,256);let t=9;const e=()=>(t=Math.imul(t,48271)&2147483647)/2147483647;for(let n=0;n<2600;n++){const i=150+e()*70;s.fillStyle=`rgba(${i},${i-3},${i-10},.35)`;const r=1+e()*5;s.fillRect(e()*256,e()*256,r,r)}s.strokeStyle="rgba(80,76,68,.5)",s.lineWidth=2,s.strokeRect(0,0,256,256)})),roughness:.93,side:ve});function F2(s,t){const e=N2[t.oz.tur]||=U2[t.oz.tur](),n=[-t.dx,-t.dz],i=e.sag??t.L,r=t.ax+t.dx*i,a=t.az+t.dz*i,o=(y,_)=>[r+n[0]*y+t.nx*_,a+n[1]*y+t.nz*_];e.yaz?.(Hu(t)),e.g.matrixAutoUpdate=!1,e.g.matrix.makeBasis(new $(n[0],0,n[1]),new $(0,1,0),new $(t.nx,0,t.nz)).setPosition(r,t.taban,a),e.g.matrixWorldNeedsUpdate=!0;const[c,l]=o((e.x0+e.x1)/2,0),h=s.roadIdx.near(c+t.nx*2,l+t.nz*2,22,y=>y.r.w>=4.5),u=e.derin(h?(h.x-c)*t.nx+(h.z-l)*t.nz-h.ref.r.w/2:4),f=(y,_)=>{const[x,T]=o(y,_);return s.G.at(x,T)+e.yuk};for(const y of e.mallar)y.g.position.set(y.x,f(y.x,y.z)-t.taban,y.z);const d=new He,g=Math.ceil((e.x1-e.x0)/.5),m=Math.max(3,Math.ceil(u/.5)),v=e.x1-e.x0;for(let y=0;y<=m+1;y++)for(let _=0;_<=g;_++){const x=e.x0+v*_/g,T=u*Math.min(y,m)/m,[b,P]=o(x,T),I=y>m;d.v(b,f(x,T)-(I?.3:0),P,0,1,0,x/1.6,(T+(I?.3:0))/1.6)}for(let y=0;y<=m;y++)for(let _=0;_<g;_++){const x=y*(g+1)+_;d.q(x,x+g+1,x+g+2,x+1)}const p=new ue(d.build(),z2());p.receiveShadow=!0;for(const[y,_,x,T,b]of e.kutular)s.bSeg.addLine([o(y,x),o(_,x),o(_,T),o(y,T)].flat(),{solid:1,arac:1,top:t.taban+b},!0);return{grp:e.g,zemin:p,bolge:{s:t,u0:t.oz.u0,boy:t.oz.u1-t.oz.u0,on:Math.min(6.5,h?(h.x-c)*t.nx+(h.z-l)*t.nz:6.5),yaya:Math.max(e.yaya,u<e.yaya?u+.4:0)}}}const qu=(s,t,e)=>{const n=t-s.s.ax,i=e-s.s.az;return[n*s.s.dx+i*s.s.dz-s.u0,n*s.s.nx+i*s.s.nz]},Ph=(s,t,e,n=1)=>s.some(i=>{const[r,a]=qu(i,t,e);return r>-n&&r<i.boy+n&&a>-1&&a<i.on});function O2(s,t,e){for(const n of s){const[i,r]=qu(n,t,e);if(r<0||r>n.yaya||i<-4||i>n.boy+4)continue;const a=he(Math.min(i+4,n.boy+4-i)/3,0,1),o=(n.yaya-r)*a*a*(3-2*a);return[t+n.s.nx*o,e+n.s.nz*o]}return null}const Fn=(s,t,e)=>new $(s,t,e);function qt(s){const t=[],e=[],n=[],i=[];for(const[a,o,c]of s){let l=a.clone();c&&l.applyMatrix4(c);const h=l.attributes.position,u=l.attributes.normal,f=t.length/3,d=new Yt(o);for(let g=0;g<h.count;g++)t.push(h.getX(g),h.getY(g),h.getZ(g)),e.push(u.getX(g),u.getY(g),u.getZ(g)),n.push(d.r,d.g,d.b);if(l.index)for(const g of l.index.array)i.push(g+f);else for(let g=0;g<h.count;g++)i.push(g+f)}const r=new Fe;return r.setAttribute("position",new le(t,3)),r.setAttribute("normal",new le(e,3)),r.setAttribute("color",new le(n,3)),r.setIndex(i),r}const H=(s,t,e,n=0,i=0,r=0,a=1)=>new se().compose(Fn(s,t,e),new wn().setFromEuler(new Dn(n,i,r,"YXZ")),typeof a=="number"?Fn(a,a,a):Fn(a[0],a[1],a[2])),It=(s,t,e)=>new Rn(s,t,e),Lt=(s,t,e,n=10)=>new On(s,t,e,n),ze=(s,t=14,e=10)=>new ai(s,t,e);function ti(s,t=14,e=1,n=!0){const i=[],r=[];s.forEach(o=>{for(let c=0;c<t;c++){const l=c/t*6.28319,h=Math.cos(l),u=Math.sin(l),f=d=>Math.sign(d)*Math.pow(Math.abs(d),e);i.push((o.x||0)+f(h)*o.w,o.y+f(u)*o.h*(o.c??1),o.z+f(u)*o.h*(o.t??0))}});for(let o=0;o<s.length-1;o++)for(let c=0;c<t;c++){const l=o*t+c,h=o*t+(c+1)%t;r.push(l,h,l+t,h,h+t,l+t)}if(n)for(const[o,c]of[[0,1],[s.length-1,0]]){const l=i.length/3,h=s[o];i.push(h.x||0,h.y,h.z);for(let u=0;u<t;u++){const f=o*t+u,d=o*t+(u+1)%t;c?r.push(l,d,f):r.push(l,f,d)}}const a=new Fe;return a.setAttribute("position",new le(i,3)),a.setIndex(r),a.computeVertexNormals(),a}function Ih(s){const t=new ki,e=s?2.1:2;t.moveTo(-e,.32),t.lineTo(-e,.75),t.quadraticCurveTo(-e,.92,-e+.15,.95),t.lineTo(e-1.05,.93),t.quadraticCurveTo(e-.12,.84,e,.6),t.lineTo(e,.32),t.lineTo(-e,.32);const n=(h,u,f)=>{const d=new Pa(h,{depth:u,bevelEnabled:!0,bevelSize:f,bevelThickness:f,bevelSegments:2,curveSegments:5});return d.translate(0,0,-u/2),d.rotateY(-Math.PI/2),d},i=new ki,r=s?1.82:1.42;i.moveTo(-e+.1,.9),i.lineTo(-e+(s?.16:.42),r-.05),i.quadraticCurveTo(-e+.5,r,-e+.9,r),i.lineTo(s?.55:.1,r-.02),i.lineTo(e-1,.9),i.lineTo(-e+.1,.9);const a=new ki;a.moveTo(-e+(s?.2:.5),r-.04),a.lineTo(-e+.9,r+.025),a.lineTo(s?.5:.05,r+.01),a.lineTo(s?.62:.22,r-.08);const o=qt([[n(t,1.52,.09),"#fff"],[n(a,1.22,.06),"#fff"],...[-.72,.72].flatMap(h=>[[It(.05,r-.92,.07),"#fff",H(h*.97,(r+.9)/2,-.25)],[It(.05,r-.95,.08),"#fff",H(h*.96,(r+.9)/2,-1.25)]])]),c=[];for(const h of[-.78,.78])for(const u of[-1.28,1.25])c.push([Lt(.31,.31,.2,18),"#17181a",H(h,.31,u,0,0,Math.PI/2)],[Lt(.19,.19,.215,12),"#a9acb0",H(h,.31,u,0,0,Math.PI/2)]);const l=qt([[n(i,1.3,.05),"#10161b"],...c,[It(1.5,.16,.1),"#1d1f22",H(0,.4,e+.06)],[It(1.5,.16,.1),"#1d1f22",H(0,.4,-e-.06)],...[-.58,.58].flatMap(h=>[[It(.34,.13,.1),"#e9f0f4",H(h,.7,e+.03,-.3)],[It(.3,.15,.06),"#b3161a",H(h,.78,-e-.07)],[It(.16,.12,.1),"#22262a",H(h*1.62,.98,.62)]]),[It(.5,.11,.02),"#f2f2f2",H(0,.5,-e-.11)],[It(.5,.11,.02),"#f2f2f2",H(0,.42,e+.115)]]);return{body:o,rest:l}}function Yu(){const s=[];for(let h=0;h<=12;h++){const u=h/12,f=1.05*Math.pow(Math.sin(Math.min(1,(1-u)*1.35+.06)*Math.PI/2),.8)*(u<.1?.82+u*1.8:1),d=.72+.55*u*u+.12*(1-u),g=-.42+.5*Math.pow(u,5);s.push({z:-2.9+u*5.9,w:f,sh:d,k:g})}const e=[],n=[];s.forEach(h=>{for(let u=0;u<11;u++){const f=u/10*2-1,d=Math.abs(f),g=fe(h.k,h.sh,Math.pow(d,1.8));e.push(Math.sign(f)*Math.pow(d,.62)*h.w,g,h.z+(g-h.k)*(h.z>2?.25:0))}});for(let h=0;h<12;h++)for(let u=0;u<10;u++){const f=h*11+u;n.push(f,f+11,f+1,f+1,f+11,f+11+1)}const i=e.length/3;e.push(0,.2,-2.9);for(let h=0;h<10;h++)n.push(i,h+1,h);let r=new Fe;r.setAttribute("position",new le(e,3)),r.setIndex(n),r.computeVertexNormals();const a=new ki;s.forEach((h,u)=>u?a.lineTo(h.w*.94,h.z):a.moveTo(h.w*.94,h.z)),[...s].reverse().forEach(h=>a.lineTo(-h.w*.94,h.z));const o=new Gl(a).rotateX(Math.PI/2),c=[];for(let h=0;h<12;h++)for(const u of[-1,1]){const f=s[h],d=s[h+1],g=Fn(u*(d.w-f.w),d.sh-f.sh,d.z-f.z),m=g.length(),v=new se().compose(Fn(u*(f.w+d.w)/2,(f.sh+d.sh)/2,(f.z+d.z)/2),new wn().setFromUnitVectors(Fn(0,0,1),g.normalize()),Fn(1,1,1));c.push([It(.09,.1,m+.03),"#f4f1e8",v])}const l=qt([[o,"#a9794c",H(0,.42,0,0,0,0)],...c,[It(1.15,1.05,1.3),"#f2efe6",H(0,.92,-.7)],[It(1.35,.08,1.6),"#2b6b93",H(0,1.48,-.68)],[It(1,.42,.03),"#22313a",H(0,1.12,-.03)],[It(.03,.42,.95),"#22313a",H(.585,1.12,-.7)],[It(.03,.42,.95),"#22313a",H(-.585,1.12,-.7)],[Lt(.035,.05,2.4,6),"#d8d2c4",H(0,2.5,-.4)],[Lt(.02,.02,1.7,5),"#d8d2c4",H(0,2.2,.3,1)],[new Be(.2,.055,8,16),"#e8632c",H(.62,1,-.3,0,Math.PI/2)],[It(.7,.22,.5),"#3f7f63",H(0,.56,1.2)]]);return{hull:r,rest:l}}function Ku(){return Le(Ie(768,512,s=>{s.fillStyle="#e30a17",s.fillRect(0,0,768,512),s.fillStyle="#fff",s.beginPath(),s.arc(.5*512+40-40+0,256,.25*512,0,7),s.fill(),s.fillStyle="#e30a17",s.beginPath(),s.arc(.5625*512,256,.2*512,0,7),s.fill(),s.fillStyle="#fff",s.beginPath();for(let n=0;n<10;n++){const i=Math.PI+n*Math.PI/5,r=(n%2?.125*.382:.125)*512;s.lineTo(.8208*512+Math.cos(i)*r,256+Math.sin(i)*r)}s.fill()}),{rep:!1})}function Zu(s,t,e=9){const n=new Te,i=new ue(Lt(.05,.08,e,10).translate(0,e/2,0),new Pe({color:15132390,metalness:.6,roughness:.35}));i.castShadow=!0,n.add(i);const r=new Pe({map:t,side:ve,roughness:.8});r.onBeforeCompile=o=>{o.uniforms.uT=s.uT,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
float fx=uv.x;transformed.z+=sin(fx*7.-uT*5.)*.17*fx;transformed.y-=fx*fx*.18+sin(fx*5.-uT*4.)*.04*fx;`)};const a=new ue(new bn(2.1,1.4,20,6).translate(1.1,e-.8,0),r);return a.castShadow=!0,n.add(a),n}function B2(s,t,e,n){const i=t.G,r=an(77),a=new Te,o=new Te;let c=a;s.add(a),a.add(o);const l=ot=>new Pe({vertexColors:!0,roughness:.7,...ot}),h=new se,u=(ot,yt,St,_t,Nt=!0,ae=c)=>{const ie=new ni(ot,yt,St.length);return St.forEach((de,Se)=>{ie.setMatrixAt(Se,de),_t&&ie.setColorAt(Se,_t[Se])}),ie.castShadow=Nt,ie.receiveShadow=!0,ie.computeBoundingSphere(),ae.add(ie),ie},f=(ot,yt,St,_t,Nt)=>{const ae={};St.forEach((ie,de)=>{const Se=Math.floor(ie.elements[12]/400)+","+Math.floor(ie.elements[14]/400);(ae[Se]||=[]).push(de)});for(const ie of Object.values(ae))u(ot,yt,ie.map(de=>St[de]),_t&&ie.map(de=>_t[de]),Nt)},d=qt([[Lt(.055,.1,6.6,8),"#8d979b",H(0,3.3,0)],[Lt(.16,.2,.5,8),"#737c80",H(0,.25,0)],[Lt(.035,.045,1.7,6),"#8d979b",H(.75,6.75,0,0,0,-1.3)],[It(.7,.1,.24),"#7d868a",H(1.6,6.93,0)],[It(.56,.03,.18),"#fff6d8",H(1.6,6.87,0)]]),g=l({metalness:.3}),m=()=>f(d,g,t.lamps.filter(ot=>!Ph(A,ot[0],ot[1],.5)).map(ot=>H(ot[0],i.at(ot[0],ot[1]),ot[1],0,ot[2],0))),v=[Ih(!1),Ih(!0)],p=["#f4f4f2","#eeeeec","#9aa0a4","#c9cccd","#3a3f45","#a3202a","#23518c","#e8e4da"].map(ot=>new Yt(ot)),y=new Pe({vertexColors:!0,roughness:.28,metalness:.35}),_=l({roughness:.3,metalness:.25}),x=()=>{const ot=t.cars.filter(yt=>!Ph(A,yt[0],yt[1],2.4));for(const yt of[0,1]){const St=ot.filter((Nt,ae)=>ae%4===0==!!yt),_t=St.map(Nt=>{const ie=i.at(Nt[0]-Math.sin(Nt[2])*1.3,Nt[1]-Math.cos(Nt[2])*1.3),de=i.at(Nt[0]+Math.sin(Nt[2])*1.3,Nt[1]+Math.cos(Nt[2])*1.3);return H(Nt[0],(ie+de)/2+.13,Nt[1],-Math.atan2(de-ie,2*1.3),Nt[2],0)});f(v[yt].body,y,_t,St.map(Nt=>p[Nt[3]])),f(v[yt].rest,_,_t)}ot.forEach(yt=>{const St=Math.sin(yt[2]),_t=Math.cos(yt[2]),Nt=[];for(const[ie,de]of[[-.85,-2],[.85,-2],[.85,2],[-.85,2]])Nt.push(yt[0]+_t*ie+St*de,yt[1]-St*ie+_t*de);const ae={solid:1,arac:1,top:i.at(yt[0],yt[1])+1.4};t.bSeg.addLine(Nt,ae,!0)})},T=new Pe({roughness:.45,side:ve}),b=Lt(.035,.035,2.9,8),P=new Pe({color:11054512,metalness:.6,roughness:.4});let I=null,w={};const M=()=>{const ot=[...new Set([...t.signs.map(ee=>ee[3]),...n.plates.map(ee=>ee.t)])],yt=48,St=Math.ceil(ot.length/2),_t=1024,Nt=Math.max(512,Fa.ceilPowerOfTwo(St*yt)),ae=new Set(t.signs.map(ee=>ee[3])),ie=ot.map(ee=>ae.has(ee)+ee).join("|");ie!==I&&(I=ie,w={},T.map?.dispose(),T.map=Le(Ie(_t,Nt,ee=>ot.forEach((De,Q)=>{const S=Q%2*512,B=Math.floor(Q/2)*yt;w[De]=[S/_t,1-(B+yt)/Nt,.5,yt/Nt];const W=ae.has(De);ee.fillStyle=W?"#1b4fa0":"#f4f1e9",ee.fillRect(S,B,512,yt),ee.strokeStyle=W?"#fff":"#8a1c22",ee.lineWidth=3,ee.strokeRect(S+4,B+4,504,yt-8),ee.fillStyle=W?"#fff":"#8a1c22",ee.font='600 27px "Barlow Condensed","Arial Narrow",Arial',ee.textAlign="center",ee.textBaseline="middle",ee.fillText(De,S+256,B+yt/2+1,484)})),{rep:!1}),T.needsUpdate=!0);const de=new He,Se=[],$e=(ee,De,Q,S,B,W,nt,tt,xt,Et,Ft)=>{const Bt=[ee.v(De-B*nt,Q-tt,S-W*nt,Et,0,Ft,xt[0],xt[1]),ee.v(De+B*nt,Q-tt,S+W*nt,Et,0,Ft,xt[0]+xt[2],xt[1]),ee.v(De+B*nt,Q+tt,S+W*nt,Et,0,Ft,xt[0]+xt[2],xt[1]+xt[3]),ee.v(De-B*nt,Q+tt,S-W*nt,Et,0,Ft,xt[0],xt[1]+xt[3])];ee.q(...Bt)};for(const[ee,De,Q,S]of t.signs){const B=i.at(ee,De);Se.push(H(ee,B+1.45,De));const W=Math.sin(Q),nt=Math.cos(Q);for(const tt of[1,-1])$e(de,ee+-nt*.04*tt+W*0,B+2.65,De+W*.04*tt,W*tt,nt*tt,1,.1*1,w[S],-nt*tt,W*tt)}for(const ee of n.plates)$e(de,ee.mx+ee.nx*.09,ee.y,ee.mz+ee.nz*.09,-ee.dx,-ee.dz,Math.min(ee.L*.45,3.2),Math.min(ee.L*.45,3.2)*.094,w[ee.t],ee.nx,ee.nz);return de.i.length&&o.add(new ue(de.build(),T)),Se.length&&u(b,P,Se),$e},k=new Pe({roughness:.5,side:ve}),X=new Pe({vertexColors:!0,roughness:.9,side:ve});let st="",ht="";const K=new Pe({roughness:.9,side:ve}),J=ot=>{const yt=n.shops.flatMap(W=>Gu(W).map(nt=>({s:W,d:nt,k:nt.ad+"|"+nt.renk}))),St=[...new Set(yt.map(W=>W.k))].sort(),_t=4,Nt=Fa.ceilPowerOfTwo(Math.max(1,Math.ceil(St.length/_t))),ae=Math.min(128,4096/Nt),ie=St.join(`
`);ie!==st&&(st=ie,k.map?.dispose(),k.map=Le(Ie(2048,Nt*ae,W=>St.forEach((nt,tt)=>{const xt=tt%_t*512,Et=Math.floor(tt/_t)*ae,Ft=nt.lastIndexOf("|");W.fillStyle=nt.slice(Ft+1),W.fillRect(xt,Et,512,ae),W.fillStyle="rgba(255,255,255,.1)",W.fillRect(xt,Et,512,ae*.47);const Bt=new Yt(nt.slice(Ft+1)).getHSL({h:0,s:0,l:0},hn);W.fillStyle=Bt.l>.68?"#1c1c1c":"#fff",W.font=`700 ${ae*.62}px "Barlow Condensed","Arial Narrow",Arial`,W.textAlign="center",W.textBaseline="middle",W.fillText(nt.slice(0,Ft),xt+256,Et+ae*.53,476)})),{rep:!1}),k.needsUpdate=!0);const de=[...new Set(yt.filter(W=>W.d.tente&&W.d.tn).map(W=>W.d.tn+"|"+W.d.renk))].sort(),Se=Fa.ceilPowerOfTwo(Math.max(1,de.length)),$e=Math.min(96,4096/Se),ee=de.join(`
`),De=new He;ee!==ht&&(ht=ee,K.map?.dispose(),K.map=de.length?Le(Ie(1024,Se*$e,W=>de.forEach((nt,tt)=>{const xt=nt.lastIndexOf("|"),Et=new Yt(nt.slice(xt+1)).getHSL({h:0,s:0,l:0},hn);W.fillStyle=nt.slice(xt+1),W.fillRect(0,tt*$e,1024,$e),W.fillStyle=Et.l>.68?"#1c1c1c":"#fff",W.font=`700 ${$e*.7}px "Barlow Condensed","Arial Narrow",Arial`,W.textAlign="center",W.textBaseline="middle",W.fillText(nt.slice(0,xt),512,(tt+.54)*$e,990)})),{rep:!1}):null,K.needsUpdate=!0);const Q=new He,S=new He,B=new Map(St.map((W,nt)=>[W,nt]));for(const{s:W,d:nt,k:tt}of yt){const xt=B.get(tt),{x:Et,z:Ft,w:Bt}=nt;if(ot(Q,Et+W.nx*.14,W.y+.2,Ft+W.nz*.14,-W.dx,-W.dz,Bt,Bt*.25,[xt%_t/_t,1-(Math.floor(xt/_t)+1)/Nt,1/_t,1/Nt],W.nx,W.nz),!nt.tente)continue;const jt=new Yt(nt.renk),Jt=1.35,Qt=W.y-.22,pe=[Et-W.dx*Bt,Qt,Ft-W.dz*Bt],be=[Et+W.dx*Bt,Qt,Ft+W.dz*Bt],we=8;for(let me=0;me<we;me++){const Ee=me/we,re=(me+1)/we,Oe=me%2?[.9,.88,.82]:[jt.r,jt.g,jt.b],Me=(En,on,Gi)=>[fe(pe[0],be[0],En)+W.nx*on,Qt+Gi,fe(pe[2],be[2],En)+W.nz*on],Ke=[Me(Ee,.1,0),Me(re,.1,0),Me(re,Jt,-.5),Me(Ee,Jt,-.5),Me(re,Jt,-.72),Me(Ee,Jt,-.72)].map(En=>S.v(En[0],En[1],En[2],W.nx*.4,.9,W.nz*.4,0,0,Oe[0],Oe[1],Oe[2]));S.q(Ke[0],Ke[1],Ke[2],Ke[3]),S.q(Ke[3],Ke[2],Ke[4],Ke[5])}if(nt.tn){const me=de.indexOf(nt.tn+"|"+nt.renk);ot(De,Et+W.nx*(Jt+.012),Qt-.65,Ft+W.nz*(Jt+.012),-W.dx,-W.dz,Bt,.16,[0,1-(me+1)/Se,1,1/Se],W.nx,W.nz)}}if(De.i.length&&o.add(new ue(De.build(),K)),Q.i.length&&o.add(new ue(Q.build(),k)),S.i.length){const W=new ue(S.build(),X);W.castShadow=W.receiveShadow=!0,o.add(W)}},E=new Te;a.add(E);let A=[],C=[];const U=()=>{E.clear();for(const ot of C)ot.geometry.dispose();C=[],A=[];for(const ot of n.shops)if(ot.oz){const yt=F2(t,ot);E.add(yt.grp,yt.zemin),C.push(yt.zemin),A.push(yt.bolge)}},z=new Set([d,b,...v.flatMap(ot=>[ot.body,ot.rest])]),V=()=>{for(const ot of o.children)z.has(ot.geometry)||ot.geometry.dispose(),ot.dispose?.();o.clear(),c=o,U(),m(),x(),J(M()),c=a;for(const ot of[Mt,Gt])for(const yt of ot)if(!t.roads.includes(yt.q)){const St=(ot===Mt?ut:At).filter(_t=>t.roads.includes(_t));St.length&&(yt.q=St[ot.indexOf(yt)*7%St.length],yt.s=0)}},G="#8a5b34",j=qt([...[-.17,0,.17].map(ot=>[It(1.7,.045,.14),G,H(0,.46,ot)]),...[.62,.8].map((ot,yt)=>[It(1.7,.12,.04),G,H(0,ot,-.27-yt*.05,-.2)]),...[-.7,.7].flatMap(ot=>[[It(.06,.46,.42),"#2b2f31",H(ot,.23,0)],[It(.06,.5,.05),"#2b2f31",H(ot,.68,-.3,-.2)]])]);u(j,l(),t.benches.map(ot=>H(ot[0],i.at(ot[0],ot[1])+.02,ot[1],0,ot[2],0)));const rt=new zi(.95,1),F=rt.attributes.position;for(let ot=0;ot<F.count;ot++){const yt=F.getX(ot),St=F.getY(ot),_t=F.getZ(ot),Nt=1+(Math.sin(yt*5+_t*3)*.5+Math.cos(St*6+yt*2)*.5)*.2;F.setXYZ(ot,Math.round(yt*Nt*2.6)/2.6,St*Nt*.8,_t*Nt)}rt.computeVertexNormals(),f(rt,new Pe({roughness:.92,flatShading:!0}),t.rocks.map(ot=>H(ot[0],Math.max(-.5,i.at(ot[0],ot[1]))+r()*.5,ot[1],r()*3,r()*6,r()*3,ot[2])),t.rocks.map(()=>{const ot=.24+r()*.22;return new Yt(ot,ot*.97,ot*.92)}));const q=Yu(),Z=[],D=[],it=["#f2f2ee","#1f5f99","#c23327","#2f7f6a","#e8b23a","#f2f2ee","#3b8fbf"],dt=(ot,yt)=>i.at(ot,yt);for(let ot=870;ot<1240;ot+=9)for(let yt=-330;yt<-170;yt+=9){const St=ot+r()*3,_t=yt+r()*3,Nt=dt(St,_t);if(Nt<-.75&&Nt>-1.7&&r()<.62){const ie=dt(St+6,_t)-dt(St-6,_t),de=dt(St,_t+6)-dt(St,_t-6);Z.push([St,_t,Math.atan2(ie,de)+Math.PI+(r()-.5)*.5])}}const mt=(ot,yt)=>{for(let St=60;St>-420;St-=1.5)if(i.at(ot,St)<yt&&t.cover[Math.round((St-i.z0)/i.step)*i.nx+Math.round((ot-i.x0)/i.step)]===2)return St;return null};for(const ot of[-120,-112,-40,12,20,96,104,330,340,610,618,626]){const yt=mt(ot,2.1);yt!=null&&D.push([ot,yt,r()*.8-.4+Math.PI])}const L=ot=>ot.map((yt,St)=>new Yt(it[(St*3+(St>>2))%it.length])),lt=new Pe({roughness:.5,side:ve}),at=l({roughness:.75,side:ve}),O=Z.map(ot=>H(ot[0],.12,ot[1],0,ot[2],0)),Y=u(q.hull,lt,O,L(Z)),ft=u(q.rest,at,O),ct=D.map(ot=>H(ot[0],i.at(ot[0],ot[1])+.42,ot[1],0,ot[2],.1));ct.length&&(u(q.hull,lt,ct,L(D)),u(q.rest,at,ct),D.forEach(ot=>t.bSeg.addLine([ot[0]-1.2,ot[1]-3,ot[0]+1.2,ot[1]-3,ot[0]+1.2,ot[1]+3,ot[0]-1.2,ot[1]+3],{solid:1,top:9},!0)));const vt=[],Ot=[],Pt=[];for(let ot=-160;ot<520;ot+=6.5){if(r()<.25)continue;const yt=mt(ot,1.55);if(yt!=null){vt.push(H(ot,i.at(ot,yt),yt,(r()-.5)*.16,r()*6,0)),Ot.push(new Yt(["#1f6fa8","#d8432f","#f0c53a","#f2efe6","#2f8f7a"][Math.floor(ot/60+9)%5]));for(const St of[-1.1,1.1])Pt.push(H(ot+St,i.at(ot+St,yt)+.02,yt,0,Math.PI+(r()-.5)*.2,0))}}if(vt.length){const ot=new Di(1.45,.55,10,1,!0).toNonIndexed();ot.computeVertexNormals(),u(qt([[ot,"#fff",H(0,2.2,0)]]),l({side:ve,roughness:.9}),vt,Ot),u(Lt(.025,.025,2.4,6).translate(0,1.2,0),new Pe({color:15263976}),vt),u(qt([[It(.62,.06,1.25),"#f2f0ea",H(0,.32,.3)],[It(.62,.06,.7),"#f2f0ea",H(0,.52,-.58,.6)],...[[-.25,.8],[.25,.8],[-.25,-.3],[.25,-.3]].map(([yt,St])=>[It(.05,.32,.05),"#c9c6be",H(yt,.16,St)])]),l(),Pt)}{t.fener=[1400,-404];let ot=null;for(let yt=1340;yt<1440;yt+=3)for(let St=-430;St<-370;St+=3)i.at(yt,St)>1.2&&(!ot||yt>ot[0])&&(ot=[yt,St]);if(ot){t.fener=[ot[0]-9,ot[1]];const[yt,St]=t.fener,_t=i.at(yt,St),Nt=qt([[Lt(1.5,1.8,1.2,20),"#d9d6cd",H(0,.6,0)],[Lt(.95,1.15,2,20),"#c8202b",H(0,2.2,0)],[Lt(.8,.95,1.6,20),"#f3f1ea",H(0,4,0)],[Lt(.68,.8,1.5,20),"#c8202b",H(0,5.55,0)],[Lt(1.05,1.05,.12,20),"#f3f1ea",H(0,6.35,0)],[Lt(.45,.45,.9,12),"#ffe9a8",H(0,6.85,0)],[new Di(.7,.6,16),"#c8202b",H(0,7.6,0)]]),ae=new ue(Nt,l());ae.position.set(yt,_t,St),ae.castShadow=!0,a.add(ae)}}const N=Ku(),R=(ot,yt)=>{for(let St=0;St<26;St+=1.5)for(let _t=0;_t<6.28;_t+=.5){const Nt=ot+Math.cos(_t)*St,ae=yt+Math.sin(_t)*St,ie=t.roadIdx.near(Nt,ae,12);if(!(ie&&ie.d<ie.ref.r.w/2+2.6)&&!t.bSeg.near(Nt,ae,3)&&!t.bIdx.at(Nt,ae))return[Nt,ae]}return[ot,yt]};for(const ot of["Abana Kaymakamlığı","İnönü Anadolu Lisesi","Atatürk İlkokulu","Abana Limanı"]){const yt=t.pois.find(ae=>ae.n===ot);if(!yt)continue;const[St,_t]=R(yt.x+8,yt.z+8),Nt=Zu(e,N,8.5);Nt.position.set(St,i.at(St,_t),_t),a.add(Nt)}const ut=t.roads.filter(ot=>/primary$|secondary$|tertiary$/.test(ot.c)&&ot.p.length>60&&Math.abs(ot.p[0])<2200),pt=9,Mt=[];for(let ot=0;ot<pt;ot++){const yt=ut[Math.floor(ot*2.7)%ut.length];Mt.push({q:yt,s:r()*yt.p.length*2,v:8+r()*4,dir:ot%2?1:-1,c:ot%8,g:0,r:0})}const gt=new ni(v[0].body,y,pt),Ht=new ni(v[0].rest,_,pt);Mt.forEach((ot,yt)=>gt.setColorAt(yt,p[(yt*3+5)%8]));for(const ot of[gt,Ht])ot.castShadow=!0,ot.frustumCulled=!1,a.add(ot);const At=t.roads.filter(ot=>/footway|pedestrian|living|residential|tertiary|service/.test(ot.c)&&ot.p.length>24&&Math.abs(ot.p[0])<700&&ot.p[1]<200&&i.at(ot.p[0],ot.p[1])<20),Ut=44,Gt=[],bt=["#e2b18f","#d39d78","#c58c66"],Tt=["#b8322e","#e9e4d8","#2d5d8c","#e0b04a","#4d7a5a","#8d8f94","#d77f9a","#262b33"],te=["#2c3648","#51493d","#1f2226","#6f7f93","#c4b89e"],Vt=["#2a1d14","#4a3320","#8f8a84","#17120f"];for(let ot=0;ot<Ut;ot++){const yt=At[Math.floor(r()*At.length)];Gt.push({q:yt,s:r()*yt.p.length*2.4,v:1+r()*.5,dir:r()<.5?1:-1,o:(r()<.5?1:-1)*(yt.w>=5?yt.w/2+.85:.5),h:.92+r()*.16,t:r()*9,sc:r()<.25,k:[bt,Tt,te,Vt].map(St=>new Yt(St[Math.floor(r()*St.length)]))})}const Rt={torso:ti([{z:0,y:.82,w:.165,h:.11,c:0,t:1},{z:0,y:1.05,w:.15,h:.1,c:0,t:1},{z:0,y:1.3,w:.2,h:.12,c:0,t:1},{z:0,y:1.43,w:.17,h:.09,c:0,t:1},{z:0,y:1.48,w:.06,h:.06,c:0,t:1}],12).scale(1,1,-1),head:qt([[ze(.105),"#fff",H(0,1.62,.01,0,0,0,[.88,1.15,1])],[Lt(.05,.055,.12,8),"#fff",H(0,1.5,0)],[ze(.02,6,5),"#fff",H(0,1.61,.115)]]),hair:new ai(.115,14,8,0,6.29,0,1.75).applyMatrix4(H(0,1.645,-.015,-.35,0,0,[.92,1.08,1])),arm:qt([[Lt(.048,.036,.56,8),"#fff",H(0,-.28,0)]]),hand:ze(.045,8,6).translate(0,-.6,0),leg:qt([[Lt(.082,.052,.82,9),"#fff",H(0,-.41,0)]]),shoe:It(.09,.07,.25).translate(0,-.83,.05)},ce=new Pe({roughness:.85,side:ve}),et={},Dt=(ot,yt)=>{ot.deleteAttribute("color");const St=new ni(ot,ce,yt);return St.castShadow=!0,St.frustumCulled=!1,a.add(St),St};for(const ot in Rt)et[ot]=Dt(Rt[ot],/arm|hand|leg|shoe/.test(ot)?Ut*2:Ut);Gt.forEach((ot,yt)=>{const[St,_t,Nt,ae]=ot.k;et.torso.setColorAt(yt,_t),et.head.setColorAt(yt,St),et.hair.setColorAt(yt,ot.sc?_t:ae);for(const ie of[0,1])et.arm.setColorAt(yt*2+ie,_t),et.hand.setColorAt(yt*2+ie,St),et.leg.setColorAt(yt*2+ie,Nt),et.shoe.setColorAt(yt*2+ie,new Yt("#222"))});const zt=(ot,yt)=>{const St=ot.p;let _t=0;for(;_t+3<St.length;_t+=2){const Nt=Math.hypot(St[_t+2]-St[_t],St[_t+3]-St[_t+1]);if(yt<=Nt)return[fe(St[_t],St[_t+2],yt/Nt),fe(St[_t+1],St[_t+3],yt/Nt),(St[_t+2]-St[_t])/Nt,(St[_t+3]-St[_t+1])/Nt];yt-=Nt}return null},Zt=ot=>ot.L||=(()=>{let yt=0;for(let St=0;St+3<ot.p.length;St+=2)yt+=Math.hypot(ot.p[St+2]-ot.p[St],ot.p[St+3]-ot.p[St+1]);return yt})(),Ct=(ot,yt,St)=>{const _t=(((ot.dir<0?2*St-ot.s:ot.s)+ot.v*yt)%(2*St)+2*St)%(2*St);return _t<St?[_t,1]:[2*St-_t,-1]},wt=[],Kt=new Pe({color:16185076,side:ve,roughness:.8}),$t=new Fe;$t.setAttribute("position",new le([0,0,.12,0,0,-.1,.38,.06,.1,.38,.06,-.08,.8,0,-.1],3)),$t.setIndex([0,1,2,1,3,2,2,3,4]),$t.computeVertexNormals();for(let ot=0;ot<12;ot++){const yt=new Te,St=new ue(ze(.1,8,6).scale(.8,.8,2.6),Kt),_t=new ue($t,Kt),Nt=new ue($t,Kt);Nt.scale.x=-1,yt.add(St,_t,Nt),yt.scale.setScalar(1.25),a.add(yt),wt.push({g:yt,a:_t,c:Nt,x:-200+r()*1300,z:-230-r()*160,y:9+r()*16,R:14+r()*30,w:(.18+r()*.16)*(r()<.5?-1:1),t:r()*9})}V();const Ae=new wn,ge=new Dn,un=Fn(1,1,1),fn=Fn(0,0,0),Vn=new se,Ye=new se,ci=(ot,yt)=>Vn.compose(ot,Ae.setFromEuler(ge.set(yt,0,0)),un);return{grp:a,movers:Mt,ppl:Gt,yenile:V,beklet(ot,yt,St){for(const _t of Mt){if(_t.x==null)continue;const Nt=yt-_t.x,ae=St-_t.z,ie=Nt*_t.fx+ae*_t.fz,de=Math.abs(Nt*_t.fz-ae*_t.fx),Se=ie>0&&ie<14&&de<2.2?1-he((ie-5)/_t.v,0,1):0;_t.r=fe(_t.r,Se,Math.min(1,ot*4)),_t.g+=_t.r*ot}},update(ot,yt,St){Mt.forEach((_t,Nt)=>{const ae=Zt(_t.q),[ie,de]=Ct(_t,ot-_t.g,ae),Se=zt(_t.q,ie);if(!Se)return;const $e=Se[2]*de,ee=Se[3]*de,De=Se[0]-ee*_t.q.w*.24,Q=Se[1]+$e*_t.q.w*.24,S=zt(_t.q,he(ie-1.2,0,ae)),B=zt(_t.q,he(ie+1.2,0,ae));let W=S&&B?Math.atan2((B[0]-S[0])*de,(B[1]-S[1])*de):Math.atan2($e,ee);const nt=(de>0?ae-ie:ie)/_t.v,tt=(de>0?ie:ae-ie)/_t.v;nt<.4?W+=(1-nt/.4)*Math.PI/2:tt<.4&&(W-=(1-tt/.4)*Math.PI/2);const xt=t.surface(De-$e*1.3,Q-ee*1.3),Et=t.surface(De+$e*1.3,Q+ee*1.3);_t.x=De,_t.z=Q,_t.fx=$e,_t.fz=ee,h.compose(Fn(De,(xt+Et)/2,Q),Ae.setFromEuler(ge.set(-Math.atan2(Et-xt,2.6),W,0,"YXZ")),un),ge.order="XYZ",gt.setMatrixAt(Nt,h),Ht.setMatrixAt(Nt,h)}),gt.instanceMatrix.needsUpdate=Ht.instanceMatrix.needsUpdate=!0,Gt.forEach((_t,Nt)=>{const ae=Zt(_t.q),[ie,de]=Ct(_t,ot,ae),Se=zt(_t.q,ie);if(!Se)return;const $e=Se[2]*de,ee=Se[3]*de,De=Se[0]-Se[3]*_t.o,Q=Se[1]+Se[2]*_t.o,S=O2(A,De,Q),B=S?S[0]:De,W=S?S[1]:Q,nt=S?t.surface(B,W):t.G.at(B,W)+(_t.q.w>=5?.16:.07),tt=Math.abs(B-yt)+Math.abs(W-St)>260;_t.x=B,_t.z=W,h.compose(Fn(B,tt?-50:nt,W),Ae.setFromEuler(ge.set(0,Math.atan2($e,ee),0)),Fn(_t.h,_t.h,_t.h)),et.torso.setMatrixAt(Nt,h),et.head.setMatrixAt(Nt,h),et.hair.setMatrixAt(Nt,h);const xt=Math.sin(ot*5.2*_t.v+_t.t)*.5;for(const Et of[0,1]){const Ft=Et?1:-1;Ye.multiplyMatrices(h,ci(fn.set(Ft*.215,1.4,0),xt*Ft*.8)),et.arm.setMatrixAt(Nt*2+Et,Ye),et.hand.setMatrixAt(Nt*2+Et,Ye),Ye.multiplyMatrices(h,ci(fn.set(Ft*.085,.87,0),-xt*Ft)),et.leg.setMatrixAt(Nt*2+Et,Ye),et.shoe.setMatrixAt(Nt*2+Et,Ye)}});for(const _t in et)et[_t].instanceMatrix.needsUpdate=!0;for(const _t of wt){const Nt=ot*_t.w+_t.t;_t.g.position.set(_t.x+Math.cos(Nt)*_t.R,_t.y+Math.sin(Nt*2.3)*1.5,_t.z+Math.sin(Nt)*_t.R),_t.g.rotation.set(0,-Nt+(_t.w>0?0:Math.PI),_t.w>0?.35:-.35);const ae=Math.sin(ot*7+_t.t)*.45*(Math.sin(ot*.7+_t.t)>-.2?1:.1)+.12;_t.a.rotation.z=ae,_t.c.rotation.z=-ae}Z.forEach((_t,Nt)=>{h.copy(H(_t[0],.1+Math.sin(ot*1.1+Nt)*.05,_t[1],Math.sin(ot*.9+Nt*2)*.025,_t[2],Math.sin(ot*1.2+Nt)*.04)),Y.setMatrixAt(Nt,h),ft.setMatrixAt(Nt,h)}),Y.instanceMatrix.needsUpdate=ft.instanceMatrix.needsUpdate=!0}}}const oe=(s,t,e)=>new $(s,t,e),$u=oe(0,1,0),Ge=(s,t,e,n=e,i=10)=>{const r=t.clone().sub(s),a=Lt(n,e,r.length(),i);return a.applyMatrix4(new se().compose(s.clone().add(t).multiplyScalar(.5),new wn().setFromUnitVectors($u,r.normalize()),oe(1,1,1))),a},mn=.35,gi=-.46,wo=.62,ir=oe(0,.29,-.02),Es=.17,ea=-.32;function ju(s){const t=new Te,e=new Te;t.add(e),s.add(t),t.rotation.order="YXZ";const n=O=>new Pe({vertexColors:!0,...O}),i=n({roughness:.25,metalness:.35}),r=n({roughness:.22,metalness:.9}),a=n({roughness:.8,side:ve}),o="#c9242c",c="#c8ccd0",l="#17181a",h="#7b4526",u=(O,Y,ft)=>{const ct=new ue(Y,ft);return ct.castShadow=!0,O.add(ct),ct},f=oe(0,.84,-.2),d=oe(0,.74,.4),g=oe(0,.9,.35);oe(0,mn,gi),u(e,qt([[Ge(ir,f,.017),o],[Ge(ir,d,.021),o],[Ge(oe(0,.78,-.17),g,.017),o],[Ge(d,g,.024),o],...[-1,1].flatMap(O=>[[Ge(oe(O*.03,.29,-.04),oe(O*.06,mn,gi),.011),o],[Ge(oe(O*.02,.8,-.185),oe(O*.06,mn,gi),.009),o]])]),i);const m=(O,Y,ft)=>{const ct=new Be(mn+.035,.03,5,26,ft-Y);return ct.scale(1,1,.9),ct.rotateZ(Y),ct.rotateY(-Math.PI/2),ct.translate(0,mn,O),ct};u(e,qt([[m(gi,.75,3.25),o]]),i),u(e,qt([[Ge(f,oe(0,.95,-.235),.013),c],...[-1,1].flatMap(O=>[[Ge(oe(O*.075,.76,-.72),oe(O*.075,.76,-.24),.007,.007,6),c],[Ge(oe(O*.065,mn,gi),oe(O*.075,.76,-.62),.005,.005,6),c]]),...[-.7,-.58,-.46,-.34].map(O=>[Ge(oe(-.075,.76,O),oe(.075,.76,O),.005,.005,6),c])]),r),u(e,qt([[ti([{z:-.36,y:.975,w:.085,h:.03},{z:-.29,y:.98,w:.1,h:.035},{z:-.2,y:.975,w:.06,h:.03},{z:-.07,y:.97,w:.022,h:.022}],12),h],[It(.07,.05,.03),"#e01818",H(0,.7,-.76)],[It(.34,0,0),l]]),a);const v=()=>{const O=new Te,Y=[];for(let ct=0;ct<28;ct++){const vt=ct/28*6.2832,Ot=vt+(ct%2?.5:-.5),Pt=ct%4<2?.028:-.028;Y.push([Ge(oe(Pt,Math.sin(Ot)*.022,Math.cos(Ot)*.022),oe(0,Math.sin(vt)*.315,Math.cos(vt)*.315),.0016,.0016,4),c])}const ft=(ct,vt,Ot,Pt=40)=>[new Be(ct,vt,10,Pt).rotateY(Math.PI/2),Ot];return u(O,qt([ft(mn-.02,.021,"#1a1a1b"),[new Be(mn-.02,.0145,6,40).rotateY(Math.PI/2).scale(1.55,1,1),"#c9a679"]]),a),u(O,qt([ft(.314,.011,c),[Lt(.018,.018,.09,12),c,H(0,0,0,0,0,Math.PI/2)],[Lt(.03,.03,.008,12),c,H(.03,0,0,0,0,Math.PI/2)],[Lt(.03,.03,.008,12),c,H(-.03,0,0,0,0,Math.PI/2)],...Y]),r),u(O,qt([[It(.012,.045,.02),"#ff8a00",H(0,.2,0)],[It(.012,.045,.02),"#ff8a00",H(0,-.2,0)]]),a),O},p=v();p.position.set(0,mn,gi),e.add(p);const y=new Te;y.position.copy(ir),e.add(y);const _=[0,1,2,3,4].map(O=>[It(.006,.1,.016),c,new se().makeRotationX(O*1.2566).multiply(H(-.052,.05,0))]);u(y,qt([[new Be(.092,.006,6,36).rotateY(Math.PI/2).translate(-.052,0,0),c],..._,[It(.014,Es,.024),c,H(-.085,Es/2,0)],[It(.014,Es,.024),c,H(.085,-Es/2,0)],[Lt(.016,.016,.18,10),c,H(0,0,0,0,0,Math.PI/2)]]),r);const x=[-1,1].map(O=>{const Y=new Te;return u(Y,qt([[It(.09,.022,.085),l],[It(.02,.024,.012),"#ff8a00",H(0,0,-.043)]]),a),e.add(Y),Y});u(e,qt([[Ge(oe(-.052,.29+.09,-.02),oe(-.052,mn+.036,gi),.0045,.0045,5),"#55585c"],[Ge(oe(-.052,.29-.09,-.02),oe(-.052,mn-.036,gi),.0045,.0045,5),"#55585c"],[new Be(.036,.006,6,18).rotateY(Math.PI/2).translate(-.052,mn,gi),c]]),r);const T=g.clone(),b=new Te,P=new Te;b.position.copy(T),b.rotation.x=ea,b.add(P),e.add(b);const I=new se().makeRotationX(-ea).multiply(new se().makeTranslation(-T.x,-T.y,-T.z)),w=(O,Y,ft)=>oe(O,Y,ft).applyMatrix4(I),M=O=>O.applyMatrix4(I);u(P,qt([...[-1,1].flatMap(O=>[[Ge(w(O*.035,.73,.405),w(O*.052,mn,wo),.013,.009),o]]),[Ge(w(-.05,.735,.405),w(.05,.735,.405),.014),o],[M(m(wo,.55,2.5)),o]]),i),u(P,qt([[Ge(w(0,.88,.355),w(0,1.06,.3),.012),c],...[-1,1].flatMap(O=>[[Ge(w(0,1.05,.32),w(O*.17,1.085,.36),.0115),c],[Ge(w(O*.17,1.085,.36),w(O*.25,1.09,.27),.0115),c],[Ge(w(O*.25,1.09,.27),w(O*.3,1.09,.17),.0115),c],[Ge(w(O*.2,1.07,.36),w(O*.27,1.06,.25),.004,.004,5),c]]),[ze(.028,12,8).scale(1,.7,1),c,H(...w(.12,1.1,.33).toArray())],[ze(.045,14,10).scale(1,1,.8),c,H(...w(0,.92,.47).toArray())]]),r),u(P,qt([...[-1,1].map(O=>[Ge(w(O*.262,1.09,.25),w(O*.305,1.09,.16),.0165),h]),[Lt(.036,.036,.01,14),"#fffbe0",new se().makeTranslation(...w(0,.918,.508).toArray()).multiply(H(0,0,0,Math.PI/2-ea))]]),a);const k=[],X=.84,st=.62;for(let O=0;O<7;O++){const Y=X+O*.032,ft=1+O*.035,ct=[[-.15*ft,-.1*ft],[.15*ft,-.1*ft],[.15*ft,.1*ft],[-.15*ft,.1*ft]];for(let vt=0;vt<4;vt++){const Ot=ct[vt],Pt=ct[(vt+1)%4];k.push([Ge(w(Ot[0],Y,st+Ot[1]),w(Pt[0],Y,st+Pt[1]),O===6?.012:.0105,void 0,6),O%2?"#a9773f":"#bf8d50"])}}k.push([M(It(.29,.012,.19).translate(0,X,st)),"#a9773f"]);for(const[O,Y,ft]of[[-.05,0,.19],[.07,.02,.2],[.01,-.03,.225]])k.push([M(new Be(.055,.02,8,18).rotateX(1.3+O*4).translate(O,X+ft,st+Y)),"#b06a24"]);u(P,qt(k),a);const ht=v();ht.position.copy(w(0,mn,wo));const K=new Te;K.rotation.x=-ea,K.position.copy(ht.position),ht.position.set(0,0,0),K.add(ht),P.add(K);const J=new Te;e.add(J);const E=new Pe({color:"#d9a27c",roughness:.6}),A=new Pe({color:"#f1ede2",roughness:.85}),C=new Pe({color:"#27405e",roughness:.9}),U=new Pe({color:"#f4f4f2",roughness:.9}),z=oe(0,1.035,-.24);oe(0,1.44,0),oe(0,1.56,.055);const V=oe(0,1.695,.1),G=(O,Y,ft,ct)=>({z:O.z,y:O.y,w:Y,h:ft,c:-Math.sin(ct),t:Math.cos(ct)}),j=.5,rt=ti([G(oe(0,.985,-.26),.13,.1,.3),G(oe(0,1.06,-.235),.16,.118,.4),G(oe(0,1.17,-.18),.148,.105,j),G(oe(0,1.3,-.105),.172,.115,j),G(oe(0,1.42,-.035),.188,.115,j),G(oe(0,1.5,.015),.15,.085,j),G(oe(0,1.545,.04),.066,.062,j)].reverse(),20);u(J,rt,A).material.side=ve,u(J,ti([G(oe(0,.95,-.26),.1,.09,.2),G(oe(0,1,-.262),.165,.125,.25),G(oe(0,1.075,-.232),.166,.124,.4)].reverse(),18),C).material.side=ve,u(J,qt([[ti([{z:-.36,y:1.16,w:.1,h:.02,c:1,t:.5},{z:-.345,y:1.16,w:.125,h:.05,c:1,t:.5},{z:-.29,y:1.32,w:.145,h:.16,c:1,t:.5},{z:-.23,y:1.36,w:.145,h:.17,c:1,t:.5},{z:-.14,y:1.38,w:.12,h:.15,c:1,t:.5}],18,.7),"#e0952b"],[ti([{z:-.385,y:1.215,w:.07,h:.03,c:1,t:.5},{z:-.36,y:1.22,w:.1,h:.065,c:1,t:.5},{z:-.28,y:1.26,w:.1,h:.07,c:1,t:.5}],16,.7),"#b87218"],...[-1,1].map(O=>[Ge(oe(O*.1,1.19,-.13),oe(O*.12,1.5,.03),.014,.014,6),"#7a4a10"]),[new Be(.03,.007,6,12),"#7a4a10",H(0,1.53,-.16)]]),a);const F=new Te;F.position.copy(V),J.add(F),u(J,Ge(oe(0,1.51,.02),oe(0,1.63,.075),.056,.05,12),E),u(F,qt([[ze(.1,24,18),"#fff",H(0,0,0,0,0,0,[.8,1.16,.98])],[ze(.07,16,12),"#fff",H(0,-.055,.03,0,0,0,[.82,.8,.9])],[ze(.016,10,8),"#fff",H(0,-.012,.1,0,0,0,[.9,1.3,1.1])],...[-1,1].map(O=>[ze(.024,10,8),"#fff",H(O*.08,-.005,-.005,0,0,0,[.4,1.1,.8])])]),E),u(F,qt([...[-1,1].flatMap(O=>[[ze(.013,10,8),"#fff",H(O*.032,.015,.083)],[ze(.0075,8,6),"#2b1c10",H(O*.032,.015,.0925)],[It(.034,.007,.01),"#2a1b10",H(O*.032,.04,.09,0,0,O*-.12)],[It(.006,.075,.012),l,H(O*.078,-.04,.02,.25)]]),[It(.04,.006,.006),"#8d4a3c",H(0,-.062,.089)],[new ai(.1,20,12,0,6.29,0,1.9),"#2a1b10",H(0,.005,-.012,-.5,0,0,[.84,1.16,1])]]),a),u(F,qt([[new ai(.122,28,14,0,6.29,0,1.5),"#f3f3f0",H(0,.032,-.01,-.1,0,0,[.88,.98,1.18])],[new Be(.12,.008,6,30).rotateX(Math.PI/2),o,H(0,.038,-.01,-.1,0,0,[.88,1,1.18])],...[-.055,0,.055].map(O=>[It(.016,.012,.17),"#2a2d31",H(O,.15-Math.abs(O)*.55,-.02,-.1+0,0,-O*5)]),[It(.12,.01,.05),"#2a2d31",H(0,.055,.135,.25)]]),n({roughness:.35}));const q=(O,Y)=>new On(Y,O,1,12).translate(0,.5,0),Z=(O,Y,ft)=>{const ct=u(J,q(O,Y),ft),vt=u(J,ze(Y*1.03,12,10),ft);return ct.frustumCulled=vt.frustumCulled=!1,{g:ct,j:vt}},D=oe(0,0,0),it=(O,Y,ft)=>{D.subVectors(ft,Y);const ct=D.length();O.g.position.copy(Y),O.g.scale.set(1,ct,1),O.g.quaternion.setFromUnitVectors($u,D.multiplyScalar(1/ct)),O.j.position.copy(ft)},dt=[-1,1].map(O=>({s:O,th:Z(.083,.062,C),tk:Z(.058,.049,E),sh:Z(.052,.034,E),so:Z(.038,.036,U),shoe:(()=>{const Y=new Te;return u(Y,qt([[ti([{z:-.075,y:.035,w:.03,h:.035},{z:-.03,y:.045,w:.036,h:.045},{z:.06,y:.03,w:.043,h:.032},{z:.13,y:.02,w:.034,h:.02},{z:.155,y:.014,w:.012,h:.01}],12),"#d2302f"],[It(.074,.018,.225),"#f6f6f4",H(0,-.004,.035)]]),a),J.add(Y),Y})()})),mt=[-1,1].map(O=>({s:O,sl:Z(.056,.05,A),up:Z(.041,.037,E),lo:Z(.037,.027,E),hand:u(J,qt([[ze(.036,12,9),"#fff",H(0,0,0,0,0,0,[.8,.72,1.2])],[Lt(.011,.011,.05,6),"#fff",H(O*-.02,-.014,.022,.5)]]),E)}));for(const O of[-1,1])u(J,ze(.062,14,10).translate(O*.162,1.465,-.005),A);const L=(O,Y,ft,ct,vt)=>{const Ot=oe(0,0,0).subVectors(Y,O),Pt=Math.min(Ot.length(),ft+ct-.002);Ot.normalize();const N=(ft*ft+Pt*Pt-ct*ct)/(2*ft*Pt),R=ft*Math.sqrt(Math.max(0,1-N*N)),ut=vt.clone().addScaledVector(Ot,-vt.dot(Ot)).normalize();return O.clone().addScaledVector(Ot,N*ft).addScaledVector(ut,R)},lt=new se;function at(O,Y,ft,ct,vt,Ot){p.rotation.x=ht.rotation.x=ft,y.rotation.x=O,P.rotation.y=Y;const Pt=Math.sin(O*2)*.008*ct,N=Math.sin(O)*.018*ct;J.position.set(N,Pt,0),dt.forEach((R,ut)=>{const pt=O+(R.s<0?0:Math.PI),Mt=oe(R.s*.13,ir.y+Math.cos(pt)*Es,ir.z+Math.sin(pt)*Es);x[ut].position.set(R.s*.135,Mt.y,Mt.z);const gt=.22*Math.sin(pt-.6)-.05;Ot&&R.s>0&&Mt.set(.3,.02,.02);const Ht=oe(R.s*(Ot&&R.s>0?.3:.125)-N,Mt.y+.1-Pt,Mt.z-.085),At=oe(R.s*.085,z.y-.03,z.z+.01),Ut=L(At,Ht,.455,.455,oe(R.s*.12,.25,1)),Gt=At.clone().lerp(Ut,.62);it(R.th,At,Gt),it(R.tk,Gt,Ut);const bt=Ut.clone().lerp(Ht,.72);it(R.sh,Ut,bt),it(R.so,bt,Ht),R.shoe.position.set(Ht.x,Ht.y-.078,Ht.z+.02),R.shoe.rotation.x=Ot&&R.s>0?0:gt}),b.updateMatrix(),P.updateMatrix(),lt.multiplyMatrices(b.matrix,P.matrix),mt.forEach(R=>{const ut=w(R.s*.283,1.115,.205).applyMatrix4(lt);ut.x-=N,ut.y-=Pt;const pt=oe(R.s*.172,1.462,-.004),Mt=L(pt,ut.clone().add(oe(0,.01,-.03)),.285,.27,oe(R.s*.32,-.8,-.35)),gt=pt.clone().lerp(Mt,.55);it(R.sl,pt,gt),it(R.up,gt,Mt),it(R.lo,Mt,ut.clone().add(oe(0,.008,-.03))),R.hand.position.copy(ut),R.hand.rotation.set(.25,Y-R.s*.3,0)}),F.rotation.set(.02+Math.sin(vt*.7)*.015,he(Y*1.6,-.6,.6),0)}return at(0,0,0,0,0,!1),{root:t,lean:e,man:J,head:F,pose:at,fork:P,WR:mn,shirt:A}}class V2{D;trees;x=0;z=0;y=0;h=0;v=0;steer=0;lean=0;pitch=0;crank=0;wheel=0;dist=0;effort=0;vy=0;bump=0;hitT=0;park=!1;pedaling=!1;onRoad=null;near=null;constructor(t,e){this.D=t,this.trees=e}place(t,e,n){this.x=t,this.z=e,n!=null&&(this.h=n),this.v=0,this.steer=0,this.park=!0,this.y=this.D.surface(t,e),this.pitch=this.slope()}slope(){const e=Math.sin(this.h),n=Math.cos(this.h);return Math.atan2(this.D.surface(this.x+e*.54,this.z+n*.54)-this.D.surface(this.x-e*.54,this.z-n*.54),2*.54)}toRoad(t,e){let n=null;for(const r of[15,40,90,200,500])if(n=this.D.roadIdx.near(t,e,r,a=>a.r.w>=4.5))break;if(!n)return!1;const i=Math.atan2(n.dx,n.dz);return this.place(n.x,n.z,Math.cos(i-this.h)<0?i+Math.PI:i),!0}blocked(t,e){const{D:n}=this;if(n.bIdx.at(t,e))return!0;const i=n.bSeg.near(t,e,.42);return!!i&&(i.ref.top??99)>this.y}step(t,e){const n=this.D,i=n.surface(this.x,this.z)!==null&&n.onRoad,r=i&&i.k==="dirt",a={},o=he(e.go,0,1),c=he(e.brake,0,1),l=e.sprint?1:0,h=l?12.5:8.3,u=this.slope();this.pitch=fe(this.pitch,u,1-Math.exp(-t*9));let f=0;const d=o*(l?1.5:1);o&&(f+=Math.min(3.2,(l?26:16)/Math.max(1.8,this.v))*o*he((h+3-this.v)/3,0,1)),f-=9.81*Math.sin(this.pitch)*(o&&this.pitch>0?.5:.85),f-=.08+.0135*this.v*this.v*.9+(i?r?.22:0:.7+this.v*.13),this.v<0&&(f+=.6),c&&this.v>0&&(f-=c*7.5);let g=this.v+f*t;this.v>=0&&g<0&&!e.back&&(g=0),e.back&&this.v<=.3?g=fe(this.v,-1.6,t*3):this.v<0&&(g=Math.min(0,this.v+3*t)),o&&g<1.6&&this.pitch>0&&(g=fe(this.v,1.9,t*2)),this.v=he(g,-1.8,19),o||e.back?this.park=!1:c&&Math.abs(this.v)<.15&&(this.park=!0),this.park&&(this.v=0);const m=.62/(1+Math.max(0,this.v)*.19),v=e.steer*m;this.steer=fe(this.steer,v,1-Math.exp(-t*(Math.abs(v)>Math.abs(this.steer)?5:8)));const p=this.v*Math.tan(this.steer)/1.08;this.h+=p*t;const y=he(Math.atan(this.v*p/9.81)*1.05,-.6,.6);this.lean=fe(this.lean,y,1-Math.exp(-t*7));let _=this.x+Math.sin(this.h)*this.v*t,x=this.z+Math.cos(this.h)*this.v*t;const T=this.v>=0?.62:-.5,b=Math.sin(this.h)*T,P=Math.cos(this.h)*T,I=(X,st)=>n.surface(X,st)<.28;if(((X,st)=>X<n.grid.x0+45||X>n.x1-45||st>n.z1-45||st<n.grid.z0+45)(_+b,x+P))a.edge=!0,this.v*=.2,_=this.x,x=this.z;else if(I(_+b,x+P))a.sea=!0,this.v=0,_=this.x-Math.sin(this.h)*.02,x=this.z-Math.cos(this.h)*.02;else if(this.blocked(_+b,x+P)){const X=n.bSeg.near(_+b,x+P,1.6),st=X&&Math.hypot(X.dx,X.dz)||1;let ht=!1;if(X&&Math.abs(this.v)>.4){const K=X.dx/st,J=X.dz/st,E=Math.sin(this.h)*K+Math.cos(this.h)*J;if(Math.abs(E)>.55){const A=Math.sign(E),C=this.x+K*A*this.v*t*.8,U=this.z+J*A*this.v*t*.8,z=C-X.x,V=U-X.z,G=Math.hypot(z,V)||1;if(_=C+z/G*.03,x=U+V/G*.03,!this.blocked(_,x)){ht=!0;const j=Math.atan2(K*A,J*A);this.h+=Math.atan2(Math.sin(j-this.h),Math.cos(j-this.h))*Math.min(1,t*6),this.v*=1-t*1.5}}}if(!ht&&(this.v>2&&(a.hit=this.v,this.hitT=.5),this.v=this.v>0?-Math.min(1.2,this.v*.25):0,_=this.x,x=this.z,o&&X)){let K=X.dx/st,J=X.dz/st;Math.sin(this.h)*K+Math.cos(this.h)*J<0&&(K=-K,J=-J);const A=Math.atan2(K,J);this.h+=Math.sign(Math.atan2(Math.sin(A-this.h),Math.cos(A-this.h))||1)*t*1.8}}else this.trees&&this.trees.hit(_+b,x+P)>=0&&!i&&(this.v>2&&(a.hit=this.v),this.v=-Math.min(1,Math.abs(this.v)*.25),_=this.x,x=this.z);const M=Math.hypot(_-this.x,x-this.z);this.dist+=M,this.x=_,this.z=x;const k=n.surface(_,x);return this.onRoad=n.onRoad,this.near=n.lastRoad,this.y=fe(this.y,k,1-Math.exp(-t*22)),Math.abs(this.y-k)>.5&&(this.y=k),this.wheel+=this.v*t/.35,this.effort=fe(this.effort,d,1-Math.exp(-t*5)),this.pedaling=o>0&&this.v>=0,this.pedaling&&(this.crank+=he(this.v/.35/2.5,2.2,9.5)*t),a.rough=i?i.k==="parke"?.5:r?.8:.08:1,a}}const $n=(s,t,e)=>new $(s,t,e),Ju=s=>14.6-s*.101,Xe=s=>34-(s+29)*.039,jn=s=>Ju(s)+3.65,sn=.17,Ji=s=>s>-29?43.6:s>-94?44.6:fe(46,55,he((-95-s)/85,0,1)),Ve=[Xe(-57),-57],Jn=[Xe(-81),-81],H2=[35.4,-16],Ci=s=>Math.abs(s+81)<4.5?4.6:2.7;function G2(s,t,e){const n=t.G,i=new Te,r=r2(),a=an(515);s.add(i);const o=(E,A)=>n.at(E,A),c=E=>new Pe({roughness:.8,...E}),l=E=>c({vertexColors:!0,side:ve,...E}),h=(E,A,C=!0)=>{const U=new ue(E,A);return U.castShadow=C,U.receiveShadow=!0,i.add(U),U},u=(E,A,C,U)=>{const z=new ni(E,A,C.length);return C.forEach((V,G)=>{z.setMatrixAt(G,V),U&&z.setColorAt(G,U[G])}),z.castShadow=z.receiveShadow=!0,z.computeBoundingSphere(),i.add(z),z},f=(E,A,C,U=C,z=99,V=0)=>{const G=[];for(const[j,rt]of[[-C,-U],[C,-U],[C,U],[-C,U]])G.push(E+j*Math.cos(V)+rt*Math.sin(V),A-j*Math.sin(V)+rt*Math.cos(V));t.bSeg.addLine(G,{solid:1,top:z},!0)},d=(E,A,C,U=99)=>{const z=[];for(let V=0;V<14;V++)z.push(E+Math.cos(V/14*6.2832)*C,A+Math.sin(V/14*6.2832)*C);t.bSeg.addLine(z,{solid:1,top:U},!0)},g=(E,A,C,U,z,V,G=sn,j=1.5)=>{const rt=new He,F=Math.max(1,Math.ceil((A-E)/j));let q=null;for(let Z=0;Z<=F;Z++){const D=fe(E,A,Z/F),it=C(D),dt=U(D),mt=Math.max(1,Math.ceil((U(E)-C(E))/2)),L=[];for(let at=0;at<=mt;at++){const O=fe(it,dt,at/mt);L.push(rt.v(O,o(O,D)+G,D,0,1,0,O*V,D*V))}const lt=[[it,-1],[dt,1]].map(([at,O])=>[rt.v(at,o(at,D)+G,D,O,0,0,D*V,0,.8),rt.v(at,o(at,D)-.4,D,O,0,0,D*V,.3,.6)]);if(q){for(let at=0;at<mt;at++)rt.q(q.row[at],L[at],L[at+1],q.row[at+1]);for(const at of[0,1])rt.q(q.sk[at][0],q.sk[at][1],lt[at][1],lt[at][0])}q={row:L,sk:lt}}h(rt.build(),l({map:z,roughness:.86}),!1)},m=(E,A,C,U,z,V,G=sn)=>{const j=new He,rt=48;for(let F=0;F<=rt;F++){const q=F/rt*6.2832;for(const Z of[C,U]){const D=E+Math.cos(q)*Z,it=A+Math.sin(q)*Z;j.v(D,o(D,it)+G,it,0,1,0,D*V,it*V)}if(F){const Z=F*2;j.q(Z-2,Z,Z+1,Z-1)}}h(j.build(),l({map:z,roughness:.86}),!1)};g(-29,-4.7,jn,Ji,r.kirmizi,.22),g(-50.5,-29,E=>Xe(E)-Ci(E),E=>Xe(E)+Ci(E),r.kirmizi,.22),g(-94.5,-63.5,E=>Xe(E)-Ci(E),E=>Xe(E)+Ci(E),r.kirmizi,.22,sn,.75),m(Ve[0],Ve[1],4.6,7.4,r.kirmizi,.22,sn+.004),g(-58.2,-55.8,jn,()=>Ve[0]-7,r.kirmizi,.22,sn-.004),g(-94,-29,()=>42.9,()=>44.6,r.gri,.3),g(-181,-94.5,E=>E>-132?Math.max(jn(E),22.5):22.5,Ji,r.gri,.3),g(-130,-110,()=>31,()=>41,r.desen,.16,sn+.012),t.meydanYol={mey:1,k:"pave",n:"Hasan Doğan Meydanı",w:0},t.meydan=(E,A)=>A>-4.7||A<-181||E<18||E>56?0:A>-29?E>jn(A)&&E<Ji(A)?sn:0:A<-94.5?E>(A>-132?Math.max(jn(A),22.5):22.5)&&E<Ji(A)?sn:0:E>42.9&&E<44.6||Math.abs(E-Xe(A))<Ci(A)&&(A>-50.5||A<-63.5)||Math.hypot(E-Ve[0],A-Ve[1])<7.4||A<-55.8&&A>-58.2&&E>jn(A)&&E<Ve[0]?sn:0,t.meydanP=[[[jn(-4.7),-4.7],[43.6,-4.7],[43.6,-29],[jn(-29),-29]],[[31.3,-29],[36.7,-29],[39.2,-94.5],[33.8,-94.5]],[[23,-94.5],[46,-94.5],[55,-181],[22.5,-181]]],t.durakYer={"Atatürk Heykeli":[26.5,-15],"Hasan Doğan Parkı":[Xe(-88),-89.5]};const v=[],p=[],y=[new Yt("#e9bd2c"),new Yt("#2a6fae")];let _=0;const x=E=>{for(let A=0;A+1<E.length;A++){const[C,U]=[E[A],E[A+1]],z=Math.hypot(U[0]-C[0],U[1]-C[1]),V=Math.max(1,Math.round(z/.9));for(let G=0;G<V;G++){const j=(G+.5)/V,rt=fe(C[0],U[0],j),F=fe(C[1],U[1],j);v.push(H(rt,o(rt,F)+.16,F,0,Math.atan2(U[0]-C[0],U[1]-C[1]),0,[1,1,z/V/.9])),p.push(y[_++%2])}}},T=(E,A,C)=>{const U=[];for(let z=A;z>=C;z-=.75)U.push([Xe(z)+E*(Ci(z)+.1),z]);return U};for(const E of[-1,1])x(T(E,-29.2,-50)),x(T(E,-64,-93.8));x([[jn(-29.3)+.2,-29.3],[Xe(-29)-2.8,-29.3]]),x([[Xe(-29)+2.8,-29.3],[42.8,-29.3]]),x([[25.2,-94.2],[Xe(-94)-2.8,-94.2]]),x([[Xe(-94)+2.8,-94.2],[42.8,-94.2]]);{const E=[];for(let A=0;A<=30;A++){const C=A/30*6.2832;E.push([Ve[0]+Math.cos(C)*7.55,Ve[1]+Math.sin(C)*7.55])}for(let A=0;A<30;A++){const C=[(E[A][0]+E[A+1][0])/2,(E[A][1]+E[A+1][1])/2];Math.abs(C[0]-Xe(C[1]))<3.1||C[0]<Ve[0]&&Math.abs(C[1]+57)<1.6||x([E[A],E[A+1]])}}{const E=[];for(let A=0;A<=16;A++){const C=A/16*6.2832;E.push([Jn[0]+Math.cos(C)*1.7,Jn[1]+Math.sin(C)*1.7])}x(E)}u(It(.17,.34,.88),c({roughness:.75}),v,p);const b=o(Ve[0],Ve[1])+sn;{const E=[],A=new Be(4.45,.2,6,48).rotateX(Math.PI/2).scale(1,.55,1);E.push([new On(4.6,4.6,.62,48,1,!0),"#d9d4c8",H(0,.3,0)],[new On(4.28,4.28,.62,48,1,!0),"#2fa3bd",H(0,.3,0)],[A,"#ece8de",H(0,.62,0)],[new va(4.3,48).rotateX(-Math.PI/2),"#2aa0bb",H(0,.12,0)],[Lt(.35,.5,.75,16),"#d9d4c8",H(0,.4,0)],[Lt(.9,.3,.22,20),"#ece8de",H(0,.85,0)]),h(qt(E),l({roughness:.55})).position.set(Ve[0],b,Ve[1]),d(Ve[0],Ve[1],4.6),h(new va(4.28,48).rotateX(-Math.PI/2),c({color:"#5cc6d8",transparent:!0,opacity:.55,roughness:.06,metalness:.1}),!1).position.set(Ve[0],b+.46,Ve[1])}{const A=new Float32Array(1260),C=new Float32Array(420*2);for(let V=0;V<420;V++)C[V*2]=a(),C[V*2+1]=a();const U=new Fe;U.setAttribute("position",new _n(A,3)),U.setAttribute("s",new _n(C,2));const z=new Vd(U,new Sn({transparent:!0,depthWrite:!1,uniforms:{uT:e.uT},vertexShader:"attribute vec2 s;uniform float uT;varying float o;void main(){float t=fract(uT*.75+s.x);float a=s.y*6.283,R=t*(.7+.6*fract(s.y*17.));vec3 p=vec3(cos(a)*R,.95+t*5.2-t*t*5.7,sin(a)*R);o=.75*(1.-t*.6);vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(34./-v.z,1.,6.);gl_Position=projectionMatrix*v;}",fragmentShader:`varying float o;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(.9,.96,1.,o*(1.-d*1.6));
#include <colorspace_fragment>
}`}));z.position.set(Ve[0],b,Ve[1]),z.frustumCulled=!1,i.add(z)}{const C=[],V=["#5f94ab","#69a0b7"];for(let Z=0;Z<3;Z++)for(let D=0;D<6;D++)C.push([It(1.75*2+(D%2?0:.02),.19,1.3*2+(D%2?0:.02)),V[D%2],H(0,.3+Z*1.14+D*.19,0)]);for(let Z=0;Z<=3;Z++)C.push([It(1.75*2+.12,.07,1.3*2+.12),"#f2f0e8",H(0,.2+Z*1.14,0)]);for(const[Z,D]of[[-1,-1],[1,-1],[1,1],[-1,1]])C.push([It(.09,3.5,.09),"#f2f0e8",H(Z*1.75,1.95,D*1.3)]);const G=(Z,D,it,dt)=>C.push([It(.36,.66,.05),"#f2f0e8",H(Z,D,it,0,dt)],[It(.25,.54,.07),"#1d2a33",H(Z,D,it,0,dt)],[It(.03,.54,.085),"#f2f0e8",H(Z,D,it,0,dt)],[It(.25,.03,.085),"#f2f0e8",H(Z,D,it,0,dt)]);for(let Z=0;Z<3;Z++){for(const D of[-1.25,-.72,.72,1.25])for(const it of[-1,1])G(D,.82+Z*1.14,it*(1.3+.02),0);for(const D of[-.8,0,.8])for(const it of[-1,1])G(it*(1.75+.02),.82+Z*1.14,D,Math.PI/2)}const j=new ki;j.moveTo(-1.3-.3,0),j.lineTo(0,1),j.lineTo(1.3+.3,0),j.lineTo(-1.3-.3,0),C.push([new Pa(j,{depth:1.75*2+.5,bevelEnabled:!1}).rotateY(Math.PI/2).translate(-1.75-.25,3.68,0),"#c0573f"],[It(.3,.8,.3),"#c98f80",H(.6,4.6,.4)]);const rt=h(qt(C),l({roughness:.7}));rt.position.set(28.7,o(28.7,-70)-.1,-70),rt.rotation.y=.06,f(28.7,-70,1.9,1.45);const F=[],q=(Z,D,it,dt)=>{const mt=Math.hypot(it-Z,dt-D),L=Math.round(mt/.22),lt=Math.atan2(it-Z,dt-D);for(let at=0;at<=L;at++){const O=fe(Z,it,at/L),Y=fe(D,dt,at/L),ft=at%9===0;F.push([Lt(ft?.035:.012,ft?.035:.012,ft?1:.8,5),"#16181a",H(O,o(O,Y)+(ft?.5:.45),Y)])}for(const at of[.2,.82])F.push([It(.03,.03,mt),"#16181a",H((Z+it)/2,o((Z+it)/2,(D+dt)/2)+at,(D+dt)/2,0,lt)])};q(26.2,-72.3,31.5,-72.3),q(31.5,-72.3,31.5,-67.4),q(31.5,-67.4,26.2,-67.4),h(qt(F),l({roughness:.5,metalness:.5}))}const P=(E,A=1)=>{const C=[[0,0],[.34,0],[.34,.55],[.27,.62],[.27,.74],[.2,.82],[.165,1.2],[.15,E-.55],[.17,E-.5],[.17,E-.42],[.24,E-.24],[.27,E-.16],[.27,E],[0,E]].map(U=>new kt(U[0]*A,U[1]));return new Hl(C,18)};{const A=Xe(-93.2),C=2.95,U=o(A,-93.2)+sn,z=[];for(const rt of[-1,1])z.push([P(3.7,1.25),"#f4f3ef",H(rt*C,0,0)]),f(A+rt*C,-93.2,.42);const V="#1b1d1f";for(const rt of[3.78,4.12])for(const F of[-1,1])z.push([It(1.9,.06,.06),V,H(F*(C-.1),rt,.14)],[It(1.9,.06,.06),V,H(F*(C-.1),rt,-.14)]);for(const rt of[-1,1])for(let F=0;F<8;F++)z.push([It(.03,.4,.3),V,H(rt*(C-.1)-.92+F*.262,3.95,0,0,0,F%2?.5:-.5)]);for(const rt of[-.14,.14])for(const F of[1.98,1.66])z.push([new Be(F,.035,6,36,Math.PI).scale(1,.62,1),V,H(0,3.8,rt)]);for(let rt=1;rt<14;rt++){const F=rt/14*Math.PI;z.push([It(.03,.3,.28),V,H(Math.cos(F)*1.82,3.8+Math.sin(F)*1.13,0,0,0,F-Math.PI/2)])}for(const rt of[-1,1]){z.push([Lt(.03,.03,1.5,6),"#24523f",H(rt*C,5.1,0)]);for(const[F,q,Z]of[[-.85,5.75,.18],[-.45,6,.16],[0,6.05,.2],[.45,6,.16],[.85,5.75,.18]])z.push([new Be(Z,.018,5,5),"#24523f",H(rt*C+F,q,0,0,0,.3)]),F&&z.push([It(Math.abs(F),.025,.025),"#24523f",H(rt*C+F/2,(q+5.55)/2,0,0,0,Math.sign(F)*.45)])}h(qt(z),l({roughness:.5})).position.set(A,U,-93.2);const j=(rt,F)=>{h(new Rn(1.55,.8,.06),[0,0,0,0,1,1].map(Z=>c(Z?{map:wh(rt,"#d8bd72","#17130a"),roughness:.5}:{color:"#8d7a45"}))).position.set(A+F,U+4.58,-93.2)};j(["ABANA","BELEDİYESİ"],C),j(["HASAN DOĞAN","MEYDANI"],-C)}{const E=[],A=(C,U)=>{E.push(H(C,o(C,U)+.1,U)),f(C,U,.32)};for(let C=-99;C>-131;C-=5.2)A(24.3,C);for(let C=-99;C>-178;C-=6)(C<-128||C>-99.5)&&A(Ji(C)-.9,C);for(let C=-66;C>-90;C-=4.6)A(Ju(C)-5.9,C);u(P(3.5),c({color:"#f4f3ef",roughness:.6}),E)}const I=(E,A=.3,C=0)=>{E=E.toNonIndexed();const U=E.attributes.position,z=E.attributes.normal,V=E.attributes.uv;for(let G=0;G<U.count;G++){const j=U.getX(G),rt=U.getY(G),F=U.getZ(G),q=Math.abs(z.getX(G)),Z=Math.abs(z.getY(G)),D=Math.abs(z.getZ(G));Z>.7?V.setXY(G,j*A,F*A):C?V.setXY(G,V.getX(G)*C*A,rt*A):V.setXY(G,(q>D?F:j)*A+.3,rt*A)}return E};{const[E,A]=H2,C=o(E,A)+sn,U=(Y,ft,ct,vt,Ot)=>{const Pt=h(I(new Rn(ft,ct,vt)),Y);return Pt.position.set(E,C+Ot+ct/2,A),Pt},z=c({map:r.mermer,roughness:.32});h(I(new On(6,6,.9,56),.3,36),z).position.set(E,C-.27,A),d(E,A,6.05),U(z,4.6,.32,4.6,.16),U(z,3.7,.32,3.7,.48),U(z,2.2,2.5,2.2,.8),U(z,2.5,.3,2.5,3.3),U(z,2.2,.2,2.2,3.6),U(z,1.95,.2,1.95,3.8);const G="#8a7452",j="#786344",rt=(Y,ft=16)=>ti(Y.map(ct=>({y:ct[0],w:ct[1],h:ct[2],z:ct[3]||0,x:ct[4]||0,c:0,t:1})).reverse(),ft),F=[];F.push([new zi(.62,2).scale(1.05,.3,.9),j,H(0,.06,0)]);for(const Y of[-1,1])F.push([ti([{z:-.12,y:.24,w:.06,h:.06},{z:.02,y:.25,w:.07,h:.075},{z:.2,y:.21,w:.065,h:.045},{z:.29,y:.19,w:.03,h:.025}],12),j,H(Y*.16,0,Y*.05,0,Y*.2)],[rt([[.24,.075,.085,0,Y*.15],[.55,.085,.1,-.01,Y*.15],[.8,.075,.09,0,Y*.14],[.92,.1,.11,.01,Y*.14],[1.12,.15,.14,.01,Y*.13],[1.38,.135,.14,0,Y*.11]]),G]);F.push([rt([[1.12,.3,.2],[1.2,.295,.195],[1.4,.24,.165],[1.52,.225,.155],[1.7,.255,.17,.01],[1.95,.285,.175,.015],[2.08,.27,.15],[2.16,.14,.1],[2.22,.085,.08],[2.32,.08,.08,.01]],22),G],[rt([[1.46,.245,.175],[1.47,.25,.18],[1.54,.245,.175],[1.55,.24,.17]],22),j]);for(let Y=0;Y<5;Y++)F.push([ze(.016,6,5),j,H(0,1.62+Y*.1,.182)]);for(const Y of[-1,1])F.push([It(.13,.13,.03),j,H(Y*.13,1.86,.165)],[It(.13,.02,.17),j,H(Y*.22,2.07,0,0,0,Y*-.3)]);const q=(Y,ft,ct,vt)=>{const Ot=ft.clone().sub(Y),Pt=Lt(vt,ct,Ot.length(),12);return Pt.applyMatrix4(new se().compose(Y.clone().add(ft).multiplyScalar(.5),new wn().setFromUnitVectors($n(0,1,0),Ot.normalize()),$n(1,1,1))),Pt},Z=$n(.29,2.03,0),D=$n(.4,1.67,.02),it=$n(.3,1.72,.27),dt=$n(-.29,2.03,0),mt=$n(-.42,1.66,-.02),L=$n(-.36,1.33,.16);F.push([q(Z,D,.092,.075),G],[q(D,it,.075,.055),G],[q(dt,mt,.092,.075),G],[q(mt,L,.075,.055),G],[ze(.095),G,H(.28,2.03,0)],[ze(.095),G,H(-.28,2.03,0)],[ze(.077),G,H(...D.toArray())],[ze(.077),G,H(...mt.toArray())],[ze(.062),j,H(.27,1.73,.3)],[ze(.062),j,H(-.355,1.29,.18)],[Lt(.05,.04,.15,10),j,H(.22,1.78,.33)],[q($n(-.35,1.34,.2),$n(-.3,.2,.3),.02,.014),j]),F.push([ze(.125,20,16),G,H(0,2.45,.01,0,0,0,[.86,1.18,1])],[ze(.085,14,10),G,H(0,2.37,.045,0,0,0,[.85,.75,.9])],[ze(.022,8,6),G,H(0,2.44,.135,0,0,0,[.8,1.7,1])],[It(.12,.018,.03),j,H(0,2.49,.115)],[It(.055,.012,.02),j,H(0,2.375,.118)]);for(const Y of[-1,1])F.push([ze(.03,8,6),G,H(Y*.11,2.44,0,0,0,0,[.4,1.1,.8])]);F.push([rt([[2.5,.128,.142],[2.52,.136,.15],[2.62,.13,.143],[2.74,.112,.122],[2.78,.085,.095]],18),j]);const lt=h(qt(F),l({roughness:.42,metalness:.55}));lt.position.set(E,C+4,A),lt.rotation.y=-Math.PI/2,lt.scale.setScalar(1.12);const at=qt([[Lt(.13,.2,1.9,16).rotateX(Math.PI/2-.35),"#5a5f58",H(0,.95,.25)],[new Be(.14,.035,8,16),"#4d524c",H(0,1.27,1.13,-.35)],...[-1,1].flatMap(Y=>[[Lt(.62,.62,.1,24),"#7a4f30",H(Y*.42,.62,0,0,0,Math.PI/2)],[new Be(.6,.06,6,24).rotateY(Math.PI/2),"#4a3a2c",H(Y*.42,.62,0)],[Lt(.1,.1,.2,12),"#4a3a2c",H(Y*.46,.62,0,0,0,Math.PI/2)]]),[It(.2,.16,1.5),"#7a4f30",H(0,.48,-.7,.28)]]);u(at,l({roughness:.6,metalness:.35}),[[-4.1,2.6],[-4.1,-2.6]].map(([Y,ft])=>H(E+Y,C+.18,A+ft,0,-Math.PI/2)));const O=Ku();for(const[Y,ft,ct]of[[2.2,-4.7,11],[3.8,-3.3,11]]){const vt=Zu(e,O,ct);vt.position.set(E+Y,C+.1,A+ft),i.add(vt)}}const w=[],M=[],k=[],X=[],st=[],ht=["#c9213c","#e4567c","#f2d7dd","#d8372c","#f0b9c6","#f7f1e6"].map(E=>new Yt(E)),K=(E,A,C,U,z,V=U)=>{X.push(H(E,A+V*.55,C,0,a()*6,0,[U,V,U])),st.push(new Yt().setRGB(.1+a()*.06,.2+a()*.08,.05));const G=ht[Math.floor(a()*6)];for(let j=0;j<z;j++){const rt=a()*6.28,F=a()*1.35,q=1;M.push(H(E+Math.cos(rt)*Math.cos(F)*U*q,A+V*.55+Math.sin(F)*V*q,C+Math.sin(rt)*Math.cos(F)*U*q,a()*3,a()*6,0,.05+a()*.045)),k.push(G)}},J=(E,A)=>{const C=o(E,A)+sn;w.push(H(E,C,A)),K(E,C+.5,A,.5,16,.55),f(E,A,.5,.5,o(E,A)+1)};for(const[E,A]of[[21.6,-25.5],[24.6,-27.2],[28.2,-27.6],[38.5,-27.4],[41.6,-26.5],[21.4,-8.2],[25.4,-6.6],[29.2,-6.4],[41,-6.6],[25.5,-96.8],[30,-96.8],[43,-96.8]])J(E,A);u(qt([[new On(.62,.42,.55,6),"#eceae4",H(0,.3,0)],[Lt(.45,.45,.06,6),"#eceae4",H(0,.03,0)],[Lt(.5,.5,.02,6),"#4b3a2a",H(0,.575,0)]]),l({roughness:.8}),w);for(let E=-31;E>-93;E-=2.1)for(const A of[-1,1]){if(Math.abs(E-Ve[1])<9)continue;const C=Xe(E)+A*(Ci(E)+.85);a()<.82&&K(C,o(C,E),E+a(),.34+a()*.2,12,.42+a()*.25)}for(let E=0;E<20;E++){const A=E/20*6.28,C=Ve[0]+Math.cos(A)*8.35,U=Ve[1]+Math.sin(A)*8.35;Math.abs(C-Xe(U))<3.6||C<Ve[0]&&Math.abs(U+57)<2||C>42.5||C<jn(U)+.7||K(C,o(C,U),U,.4,14,.5)}for(const[E,A]of[[27,-89.5],[30.8,-87],[42,-88],[27.6,-34],[41.3,-46],[27.5,-79]])K(E,o(E,A),A,1.15,60,1.6);for(let E=0;E<26;E++){const A=a()*6.28,C=Math.sqrt(a())*1.4,U=Jn[0]+Math.cos(A)*C,z=Jn[1]+Math.sin(A)*C;K(U,o(U,z)+.15,z,.2,7,.24)}{const E=new zi(1,2),A=E.attributes.position;for(let C=0;C<A.count;C++){const U=1+Math.sin(A.getX(C)*9+A.getY(C)*7)*.08+Math.cos(A.getZ(C)*11)*.07;A.setXYZ(C,A.getX(C)*U,A.getY(C)*U,A.getZ(C)*U)}E.computeVertexNormals(),u(E,c({roughness:.95,flatShading:!0}),X,st),u(new zi(1,0),c({roughness:.7}),M,k)}h(qt([[Lt(.5,.62,1,20),"#e6e2d8",H(0,.5,0)],[ti([[1,.3,.26],[1.5,.27,.25],[2,.3,.27],[2.5,.22,.2],[2.75,.15,.15],[3,.17,.17],[3.25,.1,.1]].map(A=>({y:A[0],w:A[1],h:A[2],z:0,c:0,t:1})).reverse(),14),"#8a4526"]]),l()).position.set(Jn[0],o(Jn[0],Jn[1])+.15,Jn[1]),d(Jn[0],Jn[1],1.8);{const E=[];for(const[A,C]of[[30.4,-33.5],[39.3,-33.2],[30.9,-46],[39.9,-40],[31.7,-73.5],[32,-86.5],[41.2,-83]])E.push(H(A,o(A,C),C,0,a()*6,0,.8+a()*.5));u(qt([[new Di(.55,1.9,12),"#2f5a26",H(0,1.05,0)],[new Di(.42,1.1,12),"#3b6b2e",H(0,1.75,0)]]),l({roughness:.95}),E)}{const E=[[Lt(.12,.2,1.3,9),"#6e5a42",H(0,.6,0)]];for(let A=0;A<16;A++){const C=A/16*6.28,U=.9-A%3*.45,z=new bn(.16,1.5,1,5).translate(0,.75,0),V=z.attributes.position;for(let G=0;G<V.count;G++){const j=V.getY(G)/1.5;V.setZ(G,j*j*.75),V.setX(G,V.getX(G)*(1.3-j))}z.computeVertexNormals(),E.push([z,A%2?"#6f9040":"#577c33",H(0,1.2,0,1.1-U,C)])}u(qt(E),l({roughness:.8}),[[26.4,-31.6],[41.7,-31.4],[26.9,-51],[42,-65],[41.8,-92]].map(([A,C])=>H(A,o(A,C),C,0,a()*6,0,1.15)))}{const E=[];for(const[z,V]of[[27.2,-25.6],[40.8,-23.6],[22.8,-12],[Xe(-38)-3.6,-38],[Xe(-46)+3.6,-46],[Ve[0]-7.9,-52.5],[Ve[0]+7.6,-61.5],[Xe(-70)+3.6,-70],[Xe(-76)-5.4,-76],[Xe(-90)+3.6,-90]])E.push(H(z,o(z,V),V));u(qt([[Lt(.045,.07,3.4,8),"#e8e8e6",H(0,1.7,0)],[Lt(.12,.16,.4,8),"#d8d8d6",H(0,.2,0)],[ze(.27,18,14),"#fbfaf4",H(0,3.6,0)]]),l({roughness:.35}),E);const A=[],C="#8f979a",U=[[Lt(.07,.13,8.4,10),C,H(0,4.2,0)]];for(let z=0;z<3;z++){const V=z*2.094;U.push([Lt(.03,.03,1.5,6),C,H(Math.sin(V)*.65,8.35,Math.cos(V)*.65,1.25,V)],[ze(.2,12,8).scale(1,.75,1),"#e9ecec",H(Math.sin(V)*1.35,8.62,Math.cos(V)*1.35)])}for(const[z,V]of[[36,-106],[37.5,-136],[39,-166],[28,-100.5]])A.push(H(z,o(z,V)+.1,V)),f(z,V,.15);u(qt(U),l({metalness:.4,roughness:.45}),A)}{const E="#7a3b22",A=qt([...[-.17,0,.17].map(U=>[It(1.7,.045,.14),E,H(0,.46,U)]),...[.64,.82].map((U,z)=>[It(1.7,.12,.04),E,H(0,U,-.27-z*.05,-.2)]),...[-.7,.7].map(U=>[It(.06,.9,.4),"#1f2123",H(U,.45,-.08)])]),C=[];for(const[U,z]of[[-33.5,1],[-40.5,-1],[-44,1],[-67,1],[-75,1],[-88.5,-1]]){const V=Xe(U)+z*(Ci(U)+.8);C.push(H(V,o(V,U)+.1,U,0,-z*Math.PI/2))}for(let U=-136;U>-176;U-=8)C.push(H(Ji(U)-2.2,o(Ji(U)-2.2,U)+sn,U,0,-Math.PI/2));u(A,l(),C)}{const C="#c9b795",U="#b98d84",z="#c9a85a",V=[[Lt(2.1,2.2,.5,8),U,H(0,.25,0)],[Lt(2,2,1,8),C,H(0,1,0)],[Lt(2.25,2.2,.18,8),C,H(0,1.58,0)],[Lt(1.15,1.2,.3,8),C,H(0,1.8,0)],[Lt(1.08,1.08,1.35,8),C,H(0,2.6,0)],[Lt(1.28,1.2,.2,8),U,H(0,3.37,0)]];for(let F=0;F<8;F++){const q=(F+.5)/8*6.2832,Z=Math.sin(q),D=Math.cos(q);V.push([new xa(.36).scale(1.25,.85,.2),"#d9c9a8",H(Z*1.86,1,D*1.86,0,q)]);for(const it of[-1,1])for(const dt of[2.25,2.6,2.95])V.push([new xa(.13).scale(.7,1.3,.4),U,H(Z*1+D*it*.32,dt,D*1-Z*it*.32,0,q)])}const G=[[Lt(.055,.07,1.9,10),z,H(0,1,0)],[Lt(.045,.045,1,8),z,H(0,1.62,0,0,0,Math.PI/2)],[new Be(.13,.035,8,18),z,H(0,2.05,0)],[new Be(.75,.07,8,24,2.3),z,H(0,.78,0,0,0,Math.PI+.42)],...[-1,1].map(F=>[new Di(.17,.42,4),z,H(F*.72,.72,0,0,0,-F*.25)])].map(([F,q,Z])=>[F,q,H(0,3.5,0,0,.5,-.42).multiply(Z)]);h(qt([...V,...G]),l({roughness:.75})).position.set(44,o(44,-160)+.1,-160),d(44,-160,2.2),((F,q,Z,D)=>{const it=h(new bn(q,Z),c({map:F,side:ve}),!1);return it.position.set(44+D,o(44,-160)+2.95,-160+1.13),it})(wh(["Abana'da ekmeğini denizcilikten","kazanmış gemicilerimizin","anısına"],"#f4f3ee","#8a1c22",512,320,44),.86,.55,0)}{const C=o(9,-152),U=[];for(const mt of[-6,-2,2,6])for(const L of[-3,3])U.push([It(.16,2.7,.16),"#5a3420",H(mt,1.35,L)]);for(const mt of[-3,3])U.push([It(12.6,.2,.16),"#5a3420",H(0,2.7,mt)]);U.push([It(12.4,.12,6.4),"#8d8a84",H(0,.04,0)],[It(3,1.1,1),"#6b3a22",H(-4.2,.6,-2.2)]),h(qt(U),l()).position.set(9,C,-152);const V=new He,G=7,j=3.9,rt=1.5;for(const mt of[-1,1]){const L=[V.v(-G,0,mt*j,0,.9,mt*.4,0,0),V.v(G,0,mt*j,0,.9,mt*.4,6,0),V.v(G-2.6,rt,0,0,.9,mt*.4,5,1.6),V.v(-G+2.6,rt,0,0,.9,mt*.4,1,1.6)];V.q(L[0],L[1],L[2],L[3]);const lt=[V.v(mt*G,0,-j,mt*.5,.85,0,0,0),V.v(mt*G,0,j,mt*.5,.85,0,3,0),V.v(mt*(G-2.6),rt,0,mt*.5,.85,0,1.5,1.3)];V.i.push(...lt)}h(V.build(),l({color:"#b5563b"})).position.set(9,C+2.8,-152);for(const mt of[-6,-2,2,6])for(const L of[-3,3])f(9+mt,-152+L,.15);const q=[],Z=[],D=[],it=(mt,L)=>{q.push(H(mt,o(mt,L)+.1,L));for(let lt=0;lt<4;lt++){const at=lt*Math.PI/2+.3;Z.push(H(mt+Math.sin(at)*.85,o(mt,L)+.1,L+Math.cos(at)*.85,0,at+Math.PI))}f(mt,L,.5,.5,o(mt,L)+.9)};for(const mt of[-4,-1.3,1.4,4.1])for(const L of[-1.2,1.4])(mt>-3||L>0)&&it(9+mt,-152+L);for(const[mt,L]of[[6,-143.5],[11,-143],[16,-143.5],[18.4,-150],[18.6,-156.5]])it(mt,L),D.push(H(mt,o(mt,L)+.1,L));u(qt([[Lt(.45,.45,.04,16),"#f3f1ea",H(0,.74,0)],[Lt(.03,.03,.72,6),"#55585a",H(0,.37,0)],[Lt(.24,.24,.03,12),"#55585a",H(0,.02,0)]]),l(),q),u(qt([[It(.42,.04,.42),"#2459a8",H(0,.45,0)],[It(.42,.46,.04),"#2459a8",H(0,.7,-.2,-.12)],...[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]].map(([mt,L])=>[It(.035,.45,.035),"#1d4480",H(mt,.22,L)])]),l({roughness:.5}),Z);const dt=new Di(1.7,.6,8,1,!0).toNonIndexed();dt.computeVertexNormals(),u(qt([[dt,"#f6f5f0",H(0,2.5,0)],[Lt(.03,.03,2.7,6),"#d9d9d6",H(0,1.35,0)]]),l({roughness:.9}),D)}{const E=Yu();[["#1f6ea6",22],["#c8341f",32],["#2a5f97",42]].forEach(([A,C],U)=>{const V=o(C,-196),G=E.hull,j=c({roughness:.6,side:ve});j.onBeforeCompile=q=>{q.uniforms.uA={value:new Yt(A)},q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
varying float vTy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTy = position.y;`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
varying float vTy; uniform vec3 uA;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(uA, vec3(.88, .87, .82), smoothstep(.41, .43, vTy));`)};const rt=h(G,j);rt.position.set(C,V+.95,-196),rt.rotation.set(0,Math.PI/2+U*.12,.12*(U-1));const F=h(It(6.4,.7,2.2),c({color:"#b3aa98",roughness:.95}));F.position.set(C,V+.12,-196),F.rotation.y=U*.12,f(C,-196,3.1,1.1)})}return i}const nn=s=>document.getElementById(s),Cs=.5;function Qu(s){const t=document.createElement("canvas"),e=s.grid,n=(e.nx-1)*e.step*Cs,i=(e.nz-1)*e.step*Cs;t.width=n,t.height=i;const r=t.getContext("2d"),a=d=>(d-e.x0)*Cs,o=d=>(d-e.z0)*Cs,c=new ImageData(e.nx,e.nz),l=[[196,214,160],[136,172,116],[226,214,186],[226,222,210],[160,200,124],[170,166,160],[170,194,180],[178,200,158],[130,184,110],[226,222,210]];for(let d=0;d<e.nz;d++)for(let g=0;g<e.nx;g++){const m=d*e.nx+g,v=s.G.data[m],p=v<0?[96,158,186]:l[s.cover[m]],y=g&&d?he((s.G.data[m]-s.G.data[m-1-e.nx])*6,-26,26):0,_=v<0?he(v*5,-34,0):y;c.data.set([p[0]+_,p[1]+_,p[2]+_,255],m*4)}const h=document.createElement("canvas");h.width=e.nx,h.height=e.nz,h.getContext("2d").putImageData(c,0,0),r.imageSmoothingEnabled=!0,r.drawImage(h,0,0,n,i),r.strokeStyle="#5b9dbd",r.lineWidth=9,r.lineJoin=r.lineCap="round",r.beginPath(),s.river.forEach(d=>r.lineTo(a(d[0]),o(d[1]))),r.stroke();const u=d=>{r.beginPath();for(let g=0;g<d.p.length;g+=2)r.lineTo(a(d.p[g]),o(d.p[g+1]));r.stroke()},f=[...s.roads].sort((d,g)=>d.w-g.w);r.strokeStyle="rgba(70,66,58,.55)";for(const d of f)r.lineWidth=Math.max(1.6,d.w*.62+1.4),u(d);for(const d of f)r.strokeStyle=d.w>=8?"#f6c453":d.w>=7?"#fbe7a6":"#fff",r.lineWidth=Math.max(.8,d.w*.62),u(d);r.fillStyle="#f3dccf";for(const d of s.meydanP||[]){r.beginPath();for(const[g,m]of d)r.lineTo(a(g),o(m));r.fill()}r.fillStyle="#b0654a";for(const d of s.blds){r.beginPath();for(let g=0;g<d.p.length;g+=2)r.lineTo(a(d.p[g]),o(d.p[g+1]));r.fill()}return{c:t,X:a,Z:o}}class W2{kisiler=()=>[];constructor(t,e){this.D=t,this.stops=e,this.map=Qu(t),this.mm=nn("mini"),this.big=nn("buyuk"),this.tt=0,this.view={k:1,x:0,y:0},this.liste()}liste(){const t=this.stops.filter(e=>e.ok).length;nn("say").textContent=`${t}/${this.stops.length}`,nn("duraklar").replaceChildren(...this.stops.map((e,n)=>{const i=document.createElement("li"),r=document.createElement("button");return r.type="button",r.dataset.i=n,r.className=(e.ok?"ok ":"")+(this.hedef===e?"secili":""),r.textContent=e.n,i.append(r),i}))}toast(t,e,n=5200){const i=nn("bildirim");nn("bb").textContent=t,nn("ba").textContent=e||"",i.classList.add("ac"),clearTimeout(this.th),this.th=setTimeout(()=>i.classList.remove("ac"),n)}hud(t,e){if(this.tt-=e,this.tt>0)return;this.tt=.1,nn("hiz").textContent=Math.abs(t.v*3.6).toFixed(0),nn("yol").textContent=(t.dist/1e3).toFixed(2).replace(".",",")+" km",nn("rakim").textContent=Math.max(0,t.y).toFixed(0)+" m",nn("egim").textContent="%"+(Math.tan(t.pitch)*100).toFixed(0);const n=t.near,i=t.onRoad?.mey?t.onRoad.n:n&&n.d<9?n.ref.r.n:"";i?(this.sok=i,this.ss=3):(this.ss-=.1)<0&&(this.sok=""),nn("sokak").textContent=this.sok||(t.onRoad?"Adsız sokak":"Yol dışı");const r=this.hedef;if(r){const a=r.x-t.x,o=r.z-t.z,c=Math.hypot(a,o);nn("hed").textContent=r.n,nn("uz").textContent=c>950?(c/1e3).toFixed(1).replace(".",",")+" km":Math.round(c/10)*10+" m";const l=Math.atan2(a,o)-t.h;nn("ok").style.transform=`rotate(${(-l*180/Math.PI).toFixed(0)}deg)`,nn("hedef").hidden=!1}else nn("hedef").hidden=!0;this.mini(t),nn("harita").hidden||this.buyuk(t)}mini(t){const e=this.mm,n=e.width,i=e.getContext("2d"),r=1.5,a=this.map;i.save(),i.fillStyle="#609eba",i.fillRect(0,0,n,n),i.translate(n/2,n*.62),i.rotate(t.h+Math.PI),i.scale(r,r),i.drawImage(a.c,-a.X(t.x),-a.Z(t.z));for(const u of this.stops){const f=a.X(u.x)-a.X(t.x),d=a.Z(u.z)-a.Z(t.z);i.fillStyle=u.ok?"#3c8a4a":"#d3202a",i.beginPath(),i.arc(f,d,4.4,0,7),i.fill(),i.strokeStyle="#fff",i.lineWidth=1.4,i.stroke()}for(const u of this.kisiler())i.fillStyle="#ffd23f",i.beginPath(),i.arc(a.X(u.x)-a.X(t.x),a.Z(u.z)-a.Z(t.z),4,0,7),i.fill(),i.strokeStyle="#14233d",i.lineWidth=1.4,i.stroke();i.restore(),this.oku(i,n/2,n*.62,0,9),i.fillStyle="#12305f";const o=t.h+Math.PI;i.font='700 20px "Barlow Condensed",Arial',i.textAlign="center",i.textBaseline="middle";const c=n*.43,l=n/2+Math.sin(o)*c,h=n/2-Math.cos(o)*c;i.beginPath(),i.arc(l,h,13,0,7),i.fillStyle="#fff",i.fill(),i.fillStyle="#c4151f",i.fillText("K",l,h+1)}oku(t,e,n,i,r){t.save(),t.translate(e,n),t.rotate(i),t.beginPath(),t.moveTo(0,-r*1.3),t.lineTo(r,r),t.lineTo(0,r*.5),t.lineTo(-r,r),t.closePath(),t.fillStyle="#123f8c",t.fill(),t.strokeStyle="#fff",t.lineWidth=2.5,t.stroke(),t.restore()}ac(t){const e=this.big,n=e.getBoundingClientRect(),i=Math.min(2,devicePixelRatio||1);e.width=n.width*i,e.height=n.height*i;const r=this.view;r.k=Math.max(e.width/this.map.c.width,e.height/900)*1.15,r.x=e.width/2-this.map.X(t.x)*r.k,r.y=e.height/2-this.map.Z(t.z)*r.k,this.buyuk(t)}buyuk(t){const e=this.big,n=e.getContext("2d"),i=this.view,r=this.map,a=e.width/(e.clientWidth||e.width);i.x=he(i.x,e.width-r.c.width*i.k,0),i.y=he(i.y,Math.min(0,e.height-r.c.height*i.k),0),n.setTransform(1,0,0,1,0,0),n.fillStyle="#609eba",n.fillRect(0,0,e.width,e.height),n.drawImage(r.c,i.x,i.y,r.c.width*i.k,r.c.height*i.k),n.textAlign="center",n.textBaseline="middle";for(const l of this.kisiler()){const h=i.x+r.X(l.x)*i.k,u=i.y+r.Z(l.z)*i.k;n.fillStyle="#ffd23f",n.beginPath(),n.arc(h,u,6*a,0,7),n.fill(),n.strokeStyle="#14233d",n.lineWidth=2*a,n.stroke(),n.font=`600 ${15*a}px "Barlow Condensed",Arial`,n.lineWidth=3*a,n.strokeStyle="#fff",n.strokeText(l.ad,h,u-14*a),n.fillStyle="#14233d",n.fillText(l.ad,h,u-14*a)}const o=this.stops.map(l=>[r.X(l.x)*i.k+i.x-9*a,r.Z(l.z)*i.k+i.y-9*a,18*a,18*a]),c=l=>!o.some(h=>l[0]<h[0]+h[2]&&h[0]<l[0]+l[2]&&l[1]<h[1]+h[3]&&h[1]<l[1]+l[3]);for(const l of this.stops){const h=r.X(l.x)*i.k+i.x,u=r.Z(l.z)*i.k+i.y;n.beginPath(),n.arc(h,u,8*a,0,7),n.fillStyle=l.ok?"#2f7d3e":"#d3202a",n.fill(),n.lineWidth=2*a,n.strokeStyle="#fff",n.stroke(),n.font=`600 ${15*a}px "Barlow Condensed",Arial`,n.lineWidth=4*a,n.strokeStyle="rgba(255,255,255,.92)";const f=n.measureText(l.n).width,d=18*a;let g=null;for(const[m,v]of[[0,-19*a],[f/2+14*a,0],[-f/2-14*a,0],[0,19*a],[f/2+14*a,-16*a],[-f/2-14*a,16*a],[f/2+14*a,18*a],[-f/2-14*a,-16*a],[0,-38*a],[0,38*a]]){const p=[h+m-f/2,u+v-d/2,f,d];if(c(p)){g=[m,v],o.push(p);break}}g&&(n.strokeText(l.n,h+g[0],u+g[1]),n.fillStyle="#14233d",n.fillText(l.n,h+g[0],u+g[1]))}this.oku(n,r.X(t.x)*i.k+i.x,r.Z(t.z)*i.k+i.y,-t.h+Math.PI,11*a)}dunya(t){const e=this.big,n=e.getBoundingClientRect(),i=this.view,r=e.width/n.width;return[((t.clientX-n.left)*r-i.x)/i.k/Cs+this.D.grid.x0,((t.clientY-n.top)*r-i.y)/i.k/Cs+this.D.grid.z0]}}class X2{on=!0;c;m;constructor(){this.on=!0}start(){if(this.c)return this.c.resume();const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.c=new t;this.m=e.createGain(),this.m.gain.value=this.on?.8:0;const n=e.createDynamicsCompressor();this.m.connect(n).connect(e.destination);const i=e.createBuffer(2,e.sampleRate*6,e.sampleRate);for(let a=0;a<2;a++){const o=i.getChannelData(a);let c=0,l=0,h=0;for(let f=0;f<o.length;f++){const d=Math.random()*2-1;c=.997*c+d*.03,l=.97*l+d*.07,h=.8*h+d*.12,o[f]=(c+l+h)*.8}const u=e.sampleRate/4|0;for(let f=0;f<u;f++)o[f]=o[f]*f/u+o[o.length-u+f]*(1-f/u)}const r=(a,o,c)=>{const l=e.createBufferSource();l.buffer=i,l.loop=!0,l.loopEnd=4.5;const h=e.createBiquadFilter();h.type=a,h.frequency.value=o,h.Q.value=c;const u=e.createGain();return u.gain.value=0,l.connect(h).connect(u).connect(this.m),l.start(0,Math.random()*3),{f:h,g:u}};this.sea=r("lowpass",700,.3),this.sea2=r("bandpass",2300,.4),this.wind=r("bandpass",480,.5),this.tyre=r("bandpass",1500,.8),this.leaf=r("highpass",3800,.3),this.tick=0,this.gull=4,this.t=0}set(t){this.on=t,this.m&&this.m.gain.setTargetAtTime(t?.8:0,this.c.currentTime,.1)}ping(t,e,n,i="sine",r){const a=this.c;if(!a)return;const o=a.createOscillator(),c=a.createGain(),l=a.currentTime;o.type=i,o.frequency.setValueAtTime(t,l),r&&o.frequency.exponentialRampToValueAtTime(r,l+e),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(n,l+.004),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o.connect(c).connect(this.m),o.start(l),o.stop(l+e+.02)}zil(){for(const t of[0,130])setTimeout(()=>{for(const[e,n,i]of[[2093,.16,1.1],[4210,.08,.7],[5630,.045,.5]])this.ping(e,i,n)},t)}bul(){[523,659,784,1047].forEach((t,e)=>setTimeout(()=>{this.ping(t,.7,.13,"triangle"),this.ping(t*2,.4,.04)},e*95))}carp(){this.ping(150,.22,.5,"triangle",48),this.ping(820,.07,.12,"square",210)}marti(){const t=2+Math.random()*3|0;for(let e=0;e<t;e++)setTimeout(()=>this.ping(1250+Math.random()*200,.3,.028,"sawtooth",760),e*260)}update(t,e,n,i){if(!this.c||!this.on)return;this.t+=t;const r=this.c.currentTime,a=(h,u)=>h.gain.setTargetAtTime(u,r,.12),o=Math.exp(-n/130),c=.6+.4*Math.sin(this.t*.62)*Math.sin(this.t*.23+1),l=Math.abs(e.v);a(this.sea.g,o*c*.85),a(this.sea2.g,o*o*Math.pow(c,3)*.32),a(this.wind.g,.03+Math.min(.5,l*l*.0021)),this.wind.f.frequency.setTargetAtTime(340+l*46,r,.2),a(this.tyre.g,Math.min(.24,l*.016)*(.35+i*1.1)),this.tyre.f.frequency.setTargetAtTime(700+l*90-i*260,r,.1),a(this.leaf.g,(1-o)*.035),!e.pedaling&&l>.8&&(this.tick+=t*l*5.2,this.tick>1&&(this.tick%=1,this.ping(3300,.018,.05,"square"))),this.gull-=t,this.gull<0&&(this.gull=5+Math.random()*11,o>.15&&this.marti())}}const q2="modulepreload",Y2=function(s,t){return new URL(s,t).href},Lh={},ca=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let l=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");i=l(e.map(h=>{if(h=Y2(h,n),h in Lh)return;Lh[h]=!0;const u=h.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(n)for(let g=a.length-1;g>=0;g--){const m=a[g];if(m.href===h&&(!u||m.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${f}`))return;const d=document.createElement("link");if(d.rel=u?"stylesheet":q2,u||(d.as="script"),d.crossOrigin="",d.href=h,c&&d.setAttribute("nonce",c),document.head.appendChild(d),u)return new Promise((g,m)=>{d.addEventListener("load",g),d.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})},tf=s=>((180-s*180/Math.PI)%360+360)%360,Dh=(s,t,e)=>`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${Lu(t).toFixed(6)},${Iu(s).toFixed(6)}&heading=${tf(e).toFixed(0)}`,K2=(s,t,e,n)=>`https://www.google.com/maps/embed/v1/streetview?key=${encodeURIComponent(s)}&location=${Lu(e).toFixed(6)},${Iu(t).toFixed(6)}&heading=${tf(n).toFixed(0)}&pitch=0&fov=85&language=tr`;class Z2{tiles=null;ok=!1;off=0;next=0;session=!1;grp;ray;scene;cam;ren;D;constructor(t,e,n,i){Object.assign(this,{scene:t,cam:e,ren:n,D:i,off:0}),this.ray=new bu,this.next=0}async open(t,e){const n=await ca(()=>import("./google-karo-DboWXa4j.js"),[],import.meta.url),i=this.tiles=new n.TilesRenderer;this.session=!1,i.registerPlugin(new n.GoogleCloudAuthPlugin({apiToken:t,autoRefreshToken:!0}));const r=new n.DRACOLoader().setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");i.registerPlugin(new n.GLTFExtensionsPlugin({dracoLoader:r})),i.registerPlugin(new n.TilesFadePlugin),i.registerPlugin(new n.ReorientationPlugin({lat:Zl*Math.PI/180,lon:Cu*Math.PI/180,height:0,recenter:!0})),i.addEventListener("load-error",a=>{this.ok||e?.(a)}),i.addEventListener("load-model",()=>{this.ok=!0}),i.errorTarget=14,i.setCamera(this.cam),i.setResolutionFromRenderer(this.cam,this.ren),this.grp=new Te,this.grp.rotation.y=Math.PI,this.grp.add(i.group),this.scene.add(this.grp),this.off=0}close(){this.tiles&&(this.scene.remove(this.grp),this.tiles.dispose(),this.tiles=null,this.ok=!1)}update(t,e,n,i){const r=this.tiles;if(!r)return"";if(this.cam.updateMatrixWorld(),r.setResolutionFromRenderer(this.cam,this.ren),r.update(),this.ok&&i>this.next){this.next=i+.4,this.ray.set(new $(t,900,n),new $(0,-1,0)),this.ray.far=2e3,this.ray.firstHitOnly=!0;const o=this.ray.intersectObject(this.grp,!0)[0];if(o){const c=e-.04-o.point.y;this.off=Math.abs(c)>4?this.off+c:this.off+c*.35}}this.grp.position.y=this.off;const a=[];return r.getAttributions(a),a.filter(o=>o.type==="string").map(o=>o.value).filter(Boolean).join("; ")}}const $2=["#f3efe4","#ffffff","#efe6d0","#f2e3b8","#e8c98a","#e9cfae","#eccdb8","#d99a7c","#c98473","#b5563b","#d9e2d2","#9db89a","#dfe5e3","#9fb9c9","#5f94ab","#a9a7a2"],j2=[["ev","Ev / apartman"],["ahsap","Ahşap ev"],["abanaevi","Mavi konak"],["ticari","İş yeri"],["resmi","Resmî bina"],["cami","Cami"],["hamam","Hamam"]],ef=[["asphalt","Asfalt","unclassified"],["parke","Parke taşı","residential"],["pave","Yaya yolu","pedestrian"],["dirt","Toprak yol","track"]],J2=`
<header><h2>Düzenleme</h2><button data-i="bitti" class="ana2">Bitti</button></header>
<div class="alet"><button data-a="sec">Seç</button><button data-a="bina">Bina ekle</button><button data-a="yol">Yol çiz</button></div>
<div class="alet"><button data-i="geri" title="Ctrl+Z">Geri al</button><button data-i="ileri" title="Ctrl+Y">Yinele</button></div>
<p class="ipucu"></p>
<div class="cizim" hidden><button data-i="yolbitir" class="ana2">Yolu bitir</button><button data-i="sonnokta">Son noktayı sil</button><button data-i="vazgec">Vazgeç</button></div>
<div class="fb" hidden>
  <h3>Bina</h3>
  <label>Kat<span class="ad"><button data-s="f" data-d="-1">−</button><input data-b="f" type="number" min="1" max="20"><button data-s="f" data-d="1">+</button></span></label>
  <label>Kat yüksekliği (m)<span class="ad"><button data-s="h" data-d="-0.2">−</button><input data-b="h" type="number" min="2.2" max="7" step="0.1"><button data-s="h" data-d="0.2">+</button></span></label>
  <label>Tür<select data-b="k">${j2.map(([s,t])=>`<option value="${s}">${t}</option>`).join("")}</select></label>
  <label class="onay"><input data-b="d" type="checkbox"> Altında dükkân var</label>
  <label class="onay ozl"><input data-b="oz" type="checkbox"> Fotoğraftaki gerçek vitrin</label>
  <div class="dk" hidden><div class="et">Dükkân tabelaları ve tente yazıları</div><div class="dl"></div></div>
  <div class="et">Renk</div><div class="renk">${$2.map(s=>`<button data-r="${s}" style="background:${s}" aria-label="Renk ${s}"></button>`).join("")}<input data-b="c" type="color" aria-label="Başka renk"></div>
  <label>Bina adı (tabelada yazar)<input data-b="n" type="text" maxlength="60"></label>
  <label>Uzun kenar (m)<span class="ad"><button data-s="en" data-d="-1">−</button><input data-b="en" type="number" min="3" max="120"><button data-s="en" data-d="1">+</button></span></label>
  <label>Kısa kenar (m)<span class="ad"><button data-s="boy" data-d="-1">−</button><input data-b="boy" type="number" min="3" max="120"><button data-s="boy" data-d="1">+</button></span></label>
  <div class="alet"><button data-i="sol">⟲ Döndür</button><button data-i="sag">⟳ Döndür</button><button data-i="hizala">Yola hizala</button><button data-i="kopya">Kopyala</button></div>
</div>
<div class="fy" hidden>
  <h3>Yol</h3>
  <label>Sokak adı<input data-y="n" type="text" maxlength="60"></label>
  <label>Genişlik (m)<span class="ad"><button data-s="w" data-d="-0.5">−</button><input data-y="w" type="number" min="1" max="20" step="0.5"><button data-s="w" data-d="0.5">+</button></span></label>
  <label>Zemin<select data-y="t">${ef.map(([s,t])=>`<option value="${s}">${t}</option>`).join("")}</select></label>
  <div class="alet"><button data-i="bol">Noktadan böl</button><button data-i="noktasil">Noktayı sil</button></div>
</div>
<div class="alet ortak" hidden><button data-i="eski">Eski haline al</button><button data-i="sil" class="kir">Sil</button></div>
<details><summary>Dosya ve sıfırlama</summary><div class="alet"><button data-i="indir">Dosya olarak indir</button><button data-i="yukle">Dosyadan yükle</button><button data-i="sifirla" class="kir">Hepsini sıfırla</button></div></details>
<label class="onay"><input data-g="agac" type="checkbox" checked> Ağaçları göster</label>
<p class="durum" role="status"></p><input type="file" accept="application/json,.json" hidden>`;class Q2{constructor(t){this.b=t;const e=this.el_=document.createElement("section");e.id="duzenle",e.hidden=!0,e.innerHTML=J2,document.body.append(e),this.g.visible=!1,t.scene.add(this.g),this.hayalet=new ue(new Fe,new ri({color:16765503,transparent:!0,opacity:.26,depthTest:!1,side:ve,fog:!1})),this.hayalet.renderOrder=20,this.hayalet.frustumCulled=!1,this.tut=new ni(new ai(1,14,10),new ri({depthTest:!1,transparent:!0,fog:!1}),400),this.tut.renderOrder=21,this.tut.frustumCulled=!1,this.tut.count=0,this.tut.setColorAt(0,new Yt),this.g.add(this.hayalet,this.tut),e.addEventListener("click",n=>this.tikla(n.target)),e.addEventListener("change",n=>{const i=n.target;this.degisti(i),/checkbox|color|select/.test(i.type)&&i.blur()}),e.addEventListener("focusin",n=>{const i=n.target;/^(ad|tn)$/.test(i.dataset?.t||"")&&setTimeout(()=>i.select())}),this.q("input[type=file]").addEventListener("change",()=>this.dosyadan())}b;acik=!1;hedef={x:0,y:0,z:0};yaw=0;el=.85;R=70;alet="sec";sec=null;nokta=-1;ciz=[];imlec=null;gecmis=[];gelecek=[];par=new Map;is=null;kz=0;tus=new Set;no=0;el_;ray=new bu;g=new Te;hayalet;tut;noktalar=[];q(t){return this.el_.querySelector(t)}get dz(){return this.b.D.duzen}ac(t,e,n){this.acik=!0,this.hedef.x=t,this.hedef.z=e,this.yaw=n+Math.PI,this.el=.85,this.R=70,this.g.visible=!0,this.el_.hidden=!1,this.aletSec("sec"),this.durum(""),this.no=Math.max(this.no,...[...Object.keys(this.dz.b),...Object.keys(this.dz.y)].map(i=>i[0]==="n"&&+i.slice(1)||0))}kapat(t=!1){this.sec=null,this.ciz=[],this.imlec=null,this.par.clear(),this.is=null,this.tus.clear(),this.acik=!1,this.g.visible=!1,this.el_.hidden=!0,this.b.agac.grp.visible=!0,this.hemenKaydet(),this.b.bitti(t?[this.hedef.x,this.hedef.z]:null)}durum(t){this.q(".durum").textContent=t}aletSec(t){this.alet=t,this.ciz=[],this.imlec=null,t!=="sec"&&(this.sec=null);for(const e of this.el_.querySelectorAll("[data-a]"))e.classList.toggle("secili",e.dataset.a===t);this.goster()}an(){this.gecmis.push(JSON.stringify(this.dz)),this.gecmis.length>200&&this.gecmis.shift(),this.gelecek=[]}yaz(t,e,n){const i=this.dz[t];i[e]={...i[e],...n}}uygula(){const{D:t,bina:e,yollar:n,esya:i,agac:r}=this.b,a=Nu(t,this.dz);if(a.b.length||a.y.length){const o=[...a.b,...a.y].flatMap(l=>[l.eski,l.yeni]).filter(Boolean).map(l=>ba(l,25)),c=new Set;for(const l of a.b)for(const h of[l.eski,l.yeni])h&&c.add(Sa({p:h}));for(const l of t.blds){const h=ba(l.p);o.some(u=>h[0]<u[2]&&h[2]>u[0]&&h[1]<u[3]&&h[3]>u[1])&&c.add(Sa(l))}if(zu(t),(a.sekil||a.y.length)&&n.yenile(),e.yenile(c),Fu(t),i.yenile(),t.degisen&&r.maske(t.degisen.kutu,ku(t)),this.b.sonra(),this.sec){const l=this.sec;(l.t==="b"?t.blds:t.roads).includes(l.o)||(this.sec=null)}}this.goster(),this.durum("Kaydediliyor"),clearTimeout(this.kz),this.kz=setTimeout(()=>this.hemenKaydet(),500)}async hemenKaydet(){clearTimeout(this.kz);const t=await qv(this.dz);this.durum(t==="dosya"?"Oyunun dosyasına kaydedildi.":t==="tarayici"?"Bu tarayıcıda saklandı.":"Kaydedilemedi. Dosya olarak indir.")}yukle(t){this.b.D.duzen=t,this.uygula()}geri(t,e){const n=t.pop();n&&(e.push(JSON.stringify(this.dz)),this.nokta=-1,this.yukle(JSON.parse(n)))}yeniAd(){return"n"+ ++this.no}secilen(t,e){const n=(e==="b"?this.b.D.blds:this.b.D.roads).find(i=>i.key===t);this.sec=n?{t:e,o:n}:null,this.nokta=-1}bina(t){this.sec?.t==="b"&&(this.an(),this.yaz("b",this.sec.o.key,t),this.uygula())}donustur(t,e=this.sec.o.p){const n=Ts(e),i=[];for(let r=0;r<e.length;r+=2){const a=e[r]-n.cx,o=e[r+1]-n.cz,[c,l]=t(a*n.ux+o*n.uz,-a*n.uz+o*n.ux);i.push(+(n.cx+c*n.ux-l*n.uz).toFixed(2),+(n.cz+c*n.uz+l*n.ux).toFixed(2))}return i}dondur(t){const e=Math.cos(t),n=Math.sin(t);this.bina({p:this.donustur((i,r)=>[i*e-r*n,i*n+r*e])})}yolAcisi(t,e){const n=this.b.D.roadIdx.near(t,e,60,i=>i.r.w>=3);return n?Math.atan2(n.dz,n.dx):0}binaEkle(t,e){const n=this.yolAcisi(t,e),i=Math.cos(n),r=Math.sin(n),a=[];for(const[c,l]of[[-7,-5],[7,-5],[7,5],[-7,5]])a.push(+(t+c*i-l*r).toFixed(2),+(e+c*r+l*i).toFixed(2));this.an();const o=this.yeniAd();this.dz.b[o]={p:a,f:4,k:"ev",d:0},this.aletSec("sec"),this.uygula(),this.secilen(o,"b"),this.goster()}kp(t){return this.dz.y[t.key]?.kp||Kv(t.p)}yolYaz(t,e){this.an(),this.yaz("y",t.key,{kp:e.map(n=>+n.toFixed(2))}),this.uygula()}yapis(t,e,n){const i=this.b.D.roadIdx.near(t,e,3.5,r=>r.r!==n);return i?[i.x,i.z]:[t,e]}yolBitir(){const t=this.ciz;if(t.length>=4){this.an();const e=this.yeniAd();this.dz.y[e]={kp:t.map(n=>+n.toFixed(2)),n:"",w:5.5,c:"residential",t:"parke"},this.aletSec("sec"),this.uygula(),this.secilen(e,"y"),this.goster()}else this.aletSec("sec")}bol(){const t=this.sec;if(t?.t!=="y")return;const e=t.o,n=this.kp(e),i=this.nokta;if(i<=0||i>=n.length/2-1)return this.durum("Önce yolun ortasındaki bir kırmızı noktaya dokun, sonra böl.");this.an();const r={n:e.n||"",w:e.w,c:e.c,t:e.k||"asphalt"},a=this.yeniAd(),o=this.yeniAd();this.dz.y[a]={...r,kp:n.slice(0,i*2+2)},this.dz.y[o]={...r,kp:n.slice(i*2)},e.key[0]==="n"?delete this.dz.y[e.key]:this.dz.y[e.key]={sil:1},this.uygula(),this.secilen(o,"y"),this.goster(),this.durum("Yol ikiye bölündü. Seçili parçayı ayrı düzenleyebilirsin.")}sil(){const t=this.sec;if(!t)return;this.an();const e=this.dz[t.t],n=t.o.key;n[0]==="n"?delete e[n]:e[n]={sil:1},this.sec=null,this.uygula()}tikla(t){const e=t.closest("button");if(!e)return;const n=e.dataset,i=this.sec;if(e.blur(),n.a)return this.aletSec(n.a);if(n.r)return this.bina({c:n.r});if(n.s){const a=this.q(`[data-b="${n.s}"],[data-y="${n.s}"]`);return a.value=String(+he((+a.value||0)+ +n.d,+a.min,+a.max).toFixed(2)),this.degisti(a)}({bitti:()=>this.kapat(),geri:()=>this.geri(this.gecmis,this.gelecek),ileri:()=>this.geri(this.gelecek,this.gecmis),yolbitir:()=>this.yolBitir(),sonnokta:()=>{this.ciz.splice(-2),this.goster()},vazgec:()=>this.aletSec("sec"),sil:()=>this.sil(),sol:()=>this.dondur(-Math.PI/36),sag:()=>this.dondur(Math.PI/36),bol:()=>this.bol(),hizala:()=>{if(i?.t!=="b")return;const a=Ts(i.o.p),o=this.yolAcisi(a.cx,a.cz)-Math.atan2(a.uz,a.ux);this.dondur(o-Math.round(o/(Math.PI/2))*Math.PI/2)},kopya:()=>{if(i?.t!=="b")return;const a=Ts(i.o.p),o=a.w*2+1,c=this.yeniAd(),{f:l,d:h,c:u,h:f}=i.o;this.an(),this.dz.b[c]=JSON.parse(JSON.stringify({p:i.o.p.map((d,g)=>+(d+(g%2?a.uz:a.ux)*o).toFixed(2)),f:l,k:i.o.k,d:h?1:0,c:u,h:f})),this.uygula(),this.secilen(c,"b"),this.goster()},noktasil:()=>{if(i?.t!=="y")return;const a=[...this.kp(i.o)];if(this.nokta<0||a.length<=4)return this.durum(a.length<=4?"Yolda en az iki nokta kalmalı.":"Önce bir kırmızı noktaya dokun.");a.splice(this.nokta*2,2),this.nokta=-1,this.yolYaz(i.o,a)},eski:()=>{i&&(this.an(),delete this.dz[i.t][i.o.key],this.uygula())},indir:()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(this.dz)],{type:"application/json"})),a.download="duzen.json",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),1e3)},yukle:()=>this.q("input[type=file]").click(),sifirla:()=>{confirm("Yaptığın bütün düzenlemeler silinip harita ilk haline dönecek. Emin misin?")&&(this.an(),Yv(),this.sec=null,this.yukle(jl()))}})[n.i||""]?.()}degisti(t){if(t.dataset.g==="agac"){this.b.agac.grp.visible=t.checked;return}const e=t.dataset.b,n=t.dataset.y,i=t.dataset.t,r=this.sec,a=()=>he(+t.value||0,+t.min,+t.max);if(i&&r?.t==="b"){const o=t.closest("[data-sk]").dataset.sk,c={...r.o.ds},l=t.value.trim();return c[o]={...c[o],[i]:i==="t"?t.checked?1:0:l||void 0,...i==="tn"&&l&&!o.endsWith("_2")?{t:1}:{}},this.bina({ds:JSON.parse(JSON.stringify(c))})}if(e&&r?.t==="b"){if(e==="d")return this.bina({d:t.checked?1:0});if(e==="oz")return this.bina({oz:t.checked?void 0:0});if(e==="en"||e==="boy"){const o=Ts(r.o.p),c=a()/2;return this.bina({p:this.donustur((l,h)=>e==="en"?[l*c/o.w,h]:[l,h*c/o.h])})}return this.bina({[e]:e==="f"?Math.round(a()):e==="h"?a():t.value.trim()})}if(n&&r?.t==="y"){this.an();const o=r.o;if(n==="n"){const c=o.n,l=t.value.trim();for(const h of c?this.b.D.roads.filter(u=>u.n===c):[o])this.yaz("y",h.key,{n:l})}else n==="w"?this.yaz("y",o.key,{w:a()}):this.yaz("y",o.key,{t:t.value,c:ef.find(c=>c[0]===t.value)[2]});this.uygula()}}async dosyadan(){const t=this.q("input[type=file]"),e=t.files[0];if(t.value="",!!e)try{const n=JSON.parse(await e.text());if(n?.v!==1)throw 0;this.an(),this.sec=null,this.yukle(wl(n))}catch{this.durum("Bu dosya bir düzenleme dosyası değil.")}}dukler(t){return this.b.bina.shops.filter(e=>e.key===t.key).flatMap(Gu)}ozelleri(t){return this.b.bina.shops.filter(e=>e.key===t.key&&e.oz&&hr[e.oz.tur])}tabelalar(t){const e=this.dukler(t),n=this.ozelleri(t),i=t.key+"|"+[...n.map(o=>o.i+"_2"),...e.map(o=>o.sk)].join(),r=this.q(".dl");this.q(".dk").hidden=!e.length&&!n.length,r.dataset.k!==i&&(r.dataset.k=i,r.innerHTML=n.map(o=>{const c=hr[o.oz.tur];return`<div class="ds" data-sk="${o.i}_2"><label>${c.ad}: tente yazısı<input data-t="tn" type="text" maxlength="40"></label></div>`}).join("")+e.map((o,c)=>`<div class="ds" data-sk="${o.sk}"><input data-t="ad" type="text" maxlength="28" aria-label="${c+1}. tabelanın yazısı"><input data-t="r" type="color" aria-label="${c+1}. tabelanın rengi"><label class="onay"><input data-t="t" type="checkbox"> Tente</label><input data-t="tn" type="text" maxlength="40" placeholder="Tente yazısı" aria-label="${c+1}. tentenin yazısı"></div>`).join(""));const a=(o,c,l)=>{const h=o.querySelector(`[data-t=${c}]`);h&&(h.value=l)};n.forEach((o,c)=>{const l=hr[o.oz.tur],h=Hu(o);a(r.children[c],"tn",h.tn||l.tn)}),e.forEach((o,c)=>{const l=r.children[n.length+c];a(l,"tn",o.tn),l.querySelector("[data-t=ad]").value=o.ad,l.querySelector("[data-t=r]").value=o.renk,l.querySelector("[data-t=t]").checked=o.tente})}tabelaSec(t,e){const n=this.sec,i=this.q(".dl");let r=4,a="";if(n?.t==="b")for(const o of this.dukler(n.o)){const c=Math.hypot(o.x-t,o.z-e);c<r&&(r=c,a=o.sk)}if(n?.t==="b")for(const o of this.ozelleri(n.o)){const c=(t-o.ax)*o.dx+(e-o.az)*o.dz;Math.abs((t-o.ax)*o.nx+(e-o.az)*o.nz)<1.5&&c>o.oz.u0&&c<o.oz.u1&&(a=o.i+"_2")}for(const o of i.children){const c=o.dataset.sk===a;o.classList.toggle("sec",c),c&&o.scrollIntoView({block:"center"})}}goster(){const t=this.sec,e=this.alet==="yol";if(this.q(".fb").hidden=t?.t!=="b",this.q(".fy").hidden=t?.t!=="y",this.q(".ortak").hidden=!t,this.q(".cizim").hidden=!e,this.q("[data-i=geri]").disabled=!this.gecmis.length,this.q("[data-i=ileri]").disabled=!this.gelecek.length,this.q(".ipucu").textContent=e?"Yolun geçeceği yerlere sırayla dokun. Var olan bir yola yaklaşınca kendisi yapışır.":this.alet==="bina"?"Binanın duracağı yere dokun.":t?.t==="b"?"Binayı tutup sürükleyerek taşı. Bir dükkâna dokununca tabelası panelde açılır.":t?.t==="y"?t.o.y?"Köprünün şekli değişmez; adını ve genişliğini değiştirebilirsin.":"Kırmızı noktayı sürükle: yol kayar. Beyaz noktayı sürükle: yeni köşe açılır.":"Bir binaya ya da yola dokun. Sürükle: gez. Sağ tuş: döndür. Tekerlek: yaklaş.",t?.t==="b"){const n=t.o,i=Ts(n.p),r={f:n.f,h:+(((n.top??0)-this.taban(n))/n.f).toFixed(2),k:n.k,c:/^#/.test(n.c||"")?n.c:"#f3efe4",n:n.n||"",en:+(i.w*2).toFixed(1),boy:+(i.h*2).toFixed(1)};for(const a in r)this.q(`[data-b="${a}"]`).value=r[a];this.q("[data-b=d]").checked=!!n.d,this.q(".ozl").hidden=!Vu[n.key],this.q("[data-b=oz]").checked=n.oz!==0,this.tabelalar(n)}if(t?.t==="y"&&(this.q("[data-y=n]").value=t.o.n||"",this.q("[data-y=w]").value=t.o.w,this.q("[data-y=t]").value=t.o.k||"asphalt"),t){const n=this.dz[t.t][t.o.key];this.q("[data-i=eski]").hidden=!n||t.o.key[0]==="n"}this.golge(t?.t==="b"?t.o.p:null,e?[...this.ciz,...this.imlec&&this.ciz.length?this.imlec:[]]:t?.t==="y"&&!t.o.y?this.kp(t.o):null,t?.t==="y"?t.o:null)}taban(t){return t.taban??t.b+.18}golge(t,e,n){const{G:i}=this.b.D,r=new He;if(this.noktalar=[],this.hayalet.position.set(0,0,0),t&&this.sec?.t==="b"){const c=this.sec.o,l=c.lo-.3,h=(c.top??c.lo+6)+.25;for(let u=0;u<t.length;u+=2){const f=(u+2)%t.length;r.q(r.v(t[u],l,t[u+1],0,1,0,0,0),r.v(t[f],l,t[f+1],0,1,0,0,0),r.v(t[f],h,t[f+1],0,1,0,0,0),r.v(t[u],h,t[u+1],0,1,0,0,0))}}const a=e&&e.length>=4?Uu(e,3):n?.y?n.p:null,o=(n?.w||5.5)/2;if(a){let c=null;for(let l=0;l<a.length;l+=2){const h=Math.max(0,l-2),u=Math.min(a.length-2,l+2),f=a[u]-a[h],d=a[u+1]-a[h+1],g=Math.hypot(f,d)||1,m=[-1,1].map(v=>{const p=a[l]-d/g*o*v,y=a[l+1]+f/g*o*v;return r.v(p,(n?.y?.[l/2]??i.at(p,y))+.25,y,0,1,0,0,0)});c&&r.q(c[0],m[0],m[1],c[1]),c=m}}if(this.hayalet.geometry.dispose(),this.hayalet.geometry=r.build(),this.hayalet.visible=r.i.length>0,e)for(let c=0;c<e.length;c+=2)this.noktalar.push({x:e[c],z:e[c+1],i:c/2,ara:!1}),n&&c+3<e.length&&Math.hypot(e[c+2]-e[c],e[c+3]-e[c+1])>8&&this.noktalar.push({x:(e[c]+e[c+2])/2,z:(e[c+1]+e[c+3])/2,i:c/2,ara:!0});this.noktalar.length=Math.min(this.noktalar.length,400)}kamera(t,e){const n=this.hedef,{D:i}=this.b,r=this.R*.9*t,a=Math.sin(this.yaw),o=Math.cos(this.yaw),c=(d,g)=>this.tus.has(d)||this.tus.has(g)?1:0,l=c("KeyW","ArrowUp")-c("KeyS","ArrowDown"),h=c("KeyD","ArrowRight")-c("KeyA","ArrowLeft");this.yaw+=(c("KeyQ","KeyQ")-c("KeyE","KeyE"))*t*1.5,n.x=he(n.x+(-a*l+o*h)*r,i.grid.x0+60,i.x1-60),n.z=he(n.z+(-o*l-a*h)*r,i.grid.z0+60,i.z1-60),n.y=Math.max(0,i.G.at(n.x,n.z)),e.position.set(n.x+a*Math.cos(this.el)*this.R,n.y+Math.sin(this.el)*this.R,n.z+o*Math.cos(this.el)*this.R),e.position.y=Math.max(e.position.y,i.G.at(e.position.x,e.position.z)+2),e.up.set(0,1,0),e.lookAt(n.x,n.y,n.z),e.fov!==50&&(e.fov=50,e.updateProjectionMatrix()),e.updateMatrixWorld();const u=new se,f=new Yt;this.noktalar.forEach((d,g)=>{const m=i.G.at(d.x,d.z)+.4,v=e.position.distanceTo(new $(d.x,m,d.z))*(d.ara?.0075:.0115);this.tut.setMatrixAt(g,u.makeScale(v,v,v).setPosition(d.x,m,d.z)),this.tut.setColorAt(g,f.set(d.ara?"#ffffff":d.i===this.nokta&&this.alet==="sec"?"#1a52b0":"#d3202a"))}),this.tut.count=this.noktalar.length,this.tut.instanceMatrix.needsUpdate=!0,this.tut.instanceColor&&(this.tut.instanceColor.needsUpdate=!0)}isin(t,e=!0){const{D:n,cam:i,cv:r}=this.b,a=r.getBoundingClientRect();this.ray.setFromCamera(new kt((t.clientX-a.left)/a.width*2-1,1-(t.clientY-a.top)/a.height*2),i);const o=this.ray.ray.origin,c=this.ray.ray.direction,l=n.bIdx.at(o.x,o.z);for(let h=1;h<1500;h+=h<250?.35:1.2){const u=o.x+c.x*h,f=o.y+c.y*h,d=o.z+c.z*h;if(u<n.grid.x0||u>n.x1||d<n.grid.z0||d>n.z1){if(c.y>=0)return null;continue}if(e&&f<90){const g=n.bIdx.at(u,d);if(g&&g!==l&&f<Math.max(g.top??0,Math.min(g.ry??0,(g.top??0)+4)))return{b:g,x:u,z:d}}if(f<=Math.max(0,n.G.at(u,d)))return{b:null,x:u,z:d}}return null}tutamak(t){const{D:e,cam:n,cv:i}=this.b,r=i.getBoundingClientRect(),a=new $;let o=t.pointerType==="touch"?26:14,c=null;for(const l of this.noktalar){if(a.set(l.x,e.G.at(l.x,l.z)+.4,l.z).project(n),a.z>1)continue;const h=Math.hypot((a.x+1)/2*r.width+r.left-t.clientX,(1-a.y)/2*r.height+r.top-t.clientY)+(l.ara?3:0);h<o&&(o=h,c=l)}return c}bas(t){if(this.par.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.b.cv.setPointerCapture(t.pointerId),document.activeElement?.blur?.(),this.par.size>1){this.goster(),this.is={t:"iki"};return}const e=this.sec;if(this.is={t:t.button===2||t.button===1?"don":"gez",x:t.clientX,y:t.clientY,m:!1},!t.button){if(this.alet==="sec"&&e?.t==="y"&&!e.o.y){const n=this.tutamak(t);if(n){const i=[...this.kp(e.o)];n.ara&&i.splice(n.i*2+2,0,n.x,n.z),this.is={...this.is,t:"nokta",i:n.ara?n.i+1:n.i,kp:i};return}}if(this.alet==="sec"&&e?.t==="b"&&this.isin(t)?.b===e.o){const i=this.isin(t,!1);i&&(this.is={...this.is,t:"tasi",x0:i.x,z0:i.z})}}}surukle(t){const e=this.par.get(t.pointerId);if(!e){if(this.alet==="yol"&&this.ciz.length){const l=this.isin(t,!1);this.imlec=l?this.yapis(l.x,l.z):null,this.goster()}return}const n=t.clientX-e.x,i=t.clientY-e.y,r=this.is,a=2*Math.tan(25*Math.PI/180)*this.R/innerHeight;if(!r)return;if(r.t==="iki"){const l=[...this.par.entries()].find(h=>h[0]!==t.pointerId)?.[1];if(l){const h=Math.hypot(e.x-l.x,e.y-l.y),u=Math.hypot(t.clientX-l.x,t.clientY-l.y);this.R=he(this.R*h/Math.max(20,u),14,420),this.yaw-=Math.atan2(t.clientY-l.y,t.clientX-l.x)-Math.atan2(e.y-l.y,e.x-l.x)}e.x=t.clientX,e.y=t.clientY;return}if(!r.m&&Math.hypot(t.clientX-r.x,t.clientY-r.y)<5)return;r.m=!0,e.x=t.clientX,e.y=t.clientY;const o=Math.sin(this.yaw),c=Math.cos(this.yaw);if(r.t==="gez"){const l=i*a/Math.max(.35,Math.sin(this.el));this.hedef.x-=c*n*a+o*l,this.hedef.z-=-o*n*a+c*l}else if(r.t==="don")this.yaw-=n*.006,this.el=he(this.el+i*.005,.22,1.5);else{const l=this.isin(t,!1);if(!l)return;if(r.t==="tasi")r.dx=l.x-r.x0,r.dz=l.z-r.z0,this.hayalet.position.set(r.dx,0,r.dz);else if(this.sec?.t==="y"){const[h,u]=this.yapis(l.x,l.z,this.sec.o);r.kp[r.i*2]=h,r.kp[r.i*2+1]=u,this.nokta=r.i,this.golge(null,r.kp,this.sec.o)}}}birak(t,e=!1){this.par.delete(t.pointerId);const n=this.is;if(!n||n.t==="iki"){this.par.size||(this.is=null);return}if(this.is=null,e)return this.goster();if(n.m){n.t==="tasi"&&this.sec?.t==="b"&&n.dx!=null?this.bina({p:this.sec.o.p.map((r,a)=>+(r+(a%2?n.dz:n.dx)).toFixed(2))}):n.t==="nokta"&&this.sec?.t==="y"&&this.yolYaz(this.sec.o,n.kp);return}if(n.t==="don")return;if(n.t==="nokta")return this.nokta=n.i,this.goster();const i=this.isin(t,this.alet==="sec");if(i){if(this.alet==="bina")return this.binaEkle(i.x,i.z);if(this.alet==="yol"){const[r,a]=this.yapis(i.x,i.z),o=this.ciz,c=o.length;return(!c||Math.hypot(o[c-2]-r,o[c-1]-a)>.8)&&o.push(r,a),this.goster()}if(this.nokta=-1,i.b)return this.sec={t:"b",o:i.b},this.goster(),this.tabelaSec(i.x,i.z);{const r=this.b.D.roadIdx.near(i.x,i.z,12);this.sec=r&&r.d<r.ref.r.w/2+1?{t:"y",o:r.ref.r}:null}this.goster()}}teker(t){this.R=he(this.R*Math.exp(t.deltaY*.001),14,420)}tusBas(t){if(t.ctrlKey||t.metaKey){(t.code==="KeyZ"||t.code==="KeyY")&&(t.preventDefault(),t.code==="KeyY"||t.shiftKey?this.geri(this.gelecek,this.gecmis):this.geri(this.gecmis,this.gelecek));return}if(/^(Key[WASDQE]|Arrow)/.test(t.code)){this.tus.add(t.code),t.preventDefault();return}t.repeat||(t.code==="Escape"?this.alet!=="sec"?this.aletSec("sec"):this.sec?(this.sec=null,this.goster()):this.kapat():t.code==="Enter"&&this.alet==="yol"?this.yolBitir():t.code==="Backspace"&&this.alet==="yol"?(this.ciz.splice(-2),this.goster()):t.code==="Delete"&&this.sec&&this.sil())}tusBirak(t){this.tus.delete(t.code)}odakGitti(){this.tus.clear()}}const Uh={apiKey:"AIzaSyDDQckZYW0EkItvOq7KLr_VqKcuIgDzIVM",authDomain:"abana-simulasyonu.firebaseapp.com",databaseURL:"https://abana-simulasyonu-default-rtdb.europe-west1.firebasedatabase.app",projectId:"abana-simulasyonu",storageBucket:"abana-simulasyonu.firebasestorage.app",messagingSenderId:"548263870331",appId:"1:548263870331:web:0e93a907a2894eeebac7de"};async function tx(s,t,e,n,i){const[{initializeApp:r},a,o]=await Promise.all([ca(()=>import("./index.esm-nWl8XfYj.js"),__vite__mapDeps([0,1]),import.meta.url),ca(()=>import("./index.esm-D140HwnG.js"),__vite__mapDeps([2,1]),import.meta.url),ca(()=>import("./index.esm-BsjAqtEm.js"),__vite__mapDeps([3,1]),import.meta.url)]),c=r(s),l=a.initializeAuth(c,{persistence:a.browserSessionPersistence}),h=o.getDatabase(c);t&&(a.connectAuthEmulator(l,"http://127.0.0.1:9099",{disableWarnings:!0}),o.connectDatabaseEmulator(h,"127.0.0.1",9e3)),await l.authStateReady();const u=(l.currentUser||(await a.signInAnonymously(l)).user).uid,f=o.ref(h,"oyuncular/"+u);let d=n,g=!1;o.onValue(o.ref(h,".info/connected"),async T=>{if(!T.val()){g&&i.durum("koptu"),g=!1;return}try{await o.onDisconnect(f).remove(),await o.set(f,{ad:e,p:d}),g=!0,i.durum("bagli")}catch(b){console.warn("Çevrimiçi kayıt olmadı",b),i.durum("koptu")}});const m=o.ref(h,"oyuncular"),v=T=>{T.key!==u&&i.oyuncu(T.key,T.val())},p=()=>i.durum("koptu");o.onChildAdded(m,v,p),o.onChildChanged(m,v,p),o.onChildRemoved(m,T=>{T.key!==u&&i.oyuncu(T.key,null)},p);const y=o.ref(h,"sohbet"),_=o.query(y,o.orderByKey(),o.limitToLast(40));let x=!1;return o.onChildAdded(_,T=>{const b=T.val();i.ileti({id:T.key,uid:b.uid,ad:b.ad,m:b.m},x)},p),o.onChildRemoved(_,T=>i.iletiSil(T.key),p),o.onValue(_,()=>{x=!0},p,{onlyOnce:!0}),o.get(o.query(y,o.orderByKey(),o.limitToFirst(20))).then(T=>T.forEach(b=>{b.val().t<Date.now()-9e7&&o.remove(b.ref).catch(()=>0)})).catch(()=>0),{uid:u,konum(T){d=T,g&&o.set(o.child(f,"p"),T).catch(()=>0)},async yaz(T){if(!g)throw new Error("bağlantı yok");const b=o.push(y).key;await o.update(o.ref(h),{["sohbet/"+b]:{uid:u,ad:e,m:T,t:o.serverTimestamp()},["son/"+u]:o.serverTimestamp()})}}}function ex(s,t,e){const n="s"+Math.random().toString(36).slice(2,10),i=new BroadcastChannel("abana"),r=c=>i.postMessage({...c,uid:n,ad:s});let a=t,o=0;return i.onmessage=({data:c})=>{c.t==="p"?e.oyuncu(c.uid,{ad:c.ad,p:c.p}):c.t==="sor"?(e.oyuncu(c.uid,{ad:c.ad,p:c.p}),r({t:"p",p:a})):c.t==="cik"?e.oyuncu(c.uid,null):c.t==="m"&&e.ileti({id:c.uid+c.n,uid:c.uid,ad:c.ad,m:c.m},!0)},r({t:"sor",p:a}),addEventListener("pagehide",()=>r({t:"cik"})),setTimeout(()=>e.durum("bagli")),{uid:n,konum(c){a=c,r({t:"p",p:a})},async yaz(c){o++,r({t:"m",m:c,n:o}),e.ileti({id:n+o,uid:n,ad:s,m:c},!0)}}}const je=s=>document.getElementById(s),na=["#1f6fa8","#e0952b","#2f7f6a","#8d3f8c","#d8432f","#3a3f45","#6b8e23","#c2557a"],nx=45,ix=14,sx=.32,Nh=5,kh=s=>{let t=7;for(const e of s)t=Math.imul(t,31)+e.charCodeAt(0)>>>0;return t},ha=s=>s.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g,"").replace(/\s+/g," ").trim();class rx{constructor(t,e){this.scene=t,this.D=e;const n=/^(localhost|127\.|\[::1\])/.test(location.hostname);this.emulator=n&&new URLSearchParams(location.search).has("emulator"),this.yerel=!Uh&&!this.emulator,this.acik=!this.yerel||n&&"BroadcastChannel"in window,je("sohbet").hidden=je("adkutu").hidden=!this.acik,this.acik&&(je("sform").onsubmit=i=>{i.preventDefault(),this.yolla()},je("syaz").onkeydown=i=>{i.key==="Escape"&&(i.stopPropagation(),je("syaz").blur())},je("sbas").onclick=()=>this.panel(je("sohbet").classList.contains("kapali")),je("sliste").onclick=i=>{const r=i.target.dataset?.uid;if(!r||r===this.tas?.uid)return;const a=!this.sessiz.has(r);a?this.sessiz.add(r):this.sessiz.delete(r);for(const o of je("sliste").children)o.dataset.kim===r&&o.classList.toggle("sessiz",a);this.satir("",i.target.textContent+(a?" sessize alındı.":" yeniden duyuluyor."),"bilgi")},matchMedia("(pointer:coarse),(max-width:760px)").matches&&this.panel(!1),this.sayi("Bağlanıyor"))}scene;D;l=new Map;bos=[];tas=null;t=0;sonP="";sonT=0;benim={soz:"",sozT:-99,et:null};sessiz=new Set;v=new $;okunmadi=0;gonderT=-9;acik;yerel;emulator;async baglan(t,e){if(!this.acik||this.tas)return;const n=this.paket(e),i={oyuncu:(r,a)=>this.oyuncu(r,a),ileti:(r,a)=>this.ileti(r,a),iletiSil:r=>{for(const a of je("sliste").children)if(a.dataset.id===r){a.remove();break}},durum:r=>{if(r==="bagli")this.sayi();else{this.sayi("Bağlantı koptu, yeniden deneniyor");for(const a of[...this.l.keys()])this.oyuncu(a,null)}}};try{this.tas=this.yerel?ex(t,n,i):await tx(Uh||{apiKey:"yerel",projectId:"demo-abana",appId:"yerel",databaseURL:"http://127.0.0.1:9000/?ns=demo-abana-default-rtdb"},this.emulator,t,n,i),this.sonP=n}catch(r){console.warn("Çevrimiçi olunamadı",r),this.sayi("Çevrimiçi olunamadı")}this.yerel&&this.satir("","Deneme kipi: yalnızca bu bilgisayardaki sekmeler birbirini görür.","bilgi")}paket(t){return[t.x.toFixed(2),t.z.toFixed(2),Math.atan2(Math.sin(t.h),Math.cos(t.h)).toFixed(2),t.v.toFixed(1),t.steer.toFixed(2),t.lean.toFixed(2),t.pedaling?1:0].join(",")}oyuncu(t,e){let n=this.l.get(t);if(!e){n&&(this.birak(n),n.et?.remove(),this.l.delete(t),this.sayi());return}const i=String(e.p||"").split(",").map(Number);if(i.length!==7||i.some(o=>!Number.isFinite(o)))return;const r={t:this.t,x:i[0],z:i[1],h:i[2],v:he(i[3],-3,25),st:he(i[4],-1,1),ln:he(i[5],-1,1),pe:i[6]?1:0};n||(this.l.set(t,n={ad:String(e.ad).slice(0,16),k:[],x:r.x,z:r.z,y:this.D.surface(r.x,r.z),h:r.h,yol:0,bis:null,et:null,soz:"",sozT:-99,dur:9}),this.sayi());const a=n.k[n.k.length-1];a&&Math.hypot(a.x-r.x,a.z-r.z)>30?n.k=[]:a&&r.t-a.t>.6&&Math.abs(a.v)<.3&&n.k.push({...a,t:r.t-.2}),n.k.push(r),n.k.length>12&&n.k.shift()}sayi(t){je("sbas").querySelector("span").textContent=t||`${this.l.size+1} kişi çevrimiçi`}panel(t){je("sohbet").classList.toggle("kapali",!t),je("sbas").setAttribute("aria-expanded",String(t)),t&&(this.okunmadi=0,je("sbas").classList.remove("yeni"),je("sliste").scrollTop=1e6)}odak(){return this.acik?(this.panel(!0),je("syaz").focus(),!0):!1}satir(t,e,n="",i="",r=""){const a=document.createElement("p"),o=je("sliste"),c=o.scrollHeight-o.scrollTop-o.clientHeight<40;if(n&&(a.className=n),i&&(a.dataset.id=i),r&&(a.dataset.kim=r),t){const l=document.createElement(r===this.tas?.uid?"b":"button");l.textContent=t,l.dataset.uid=r,r!==this.tas?.uid&&(l.title="Sessize al / aç"),l.style.color=na[kh(r)%na.length],a.append(l," ")}for(a.append(e),o.append(a);o.children.length>80;)o.firstChild.remove();return c&&(o.scrollTop=1e6),a}ileti(t,e){const n=ha(String(t.m)).slice(0,120),i=ha(String(t.ad)).slice(0,16);if(!n||!i)return;const r=this.sessiz.has(t.uid);if(this.satir(i,n,r?"sessiz":"",t.id,t.uid),!e||r)return;je("sohbet").classList.contains("kapali")&&(this.okunmadi++,je("sbas").classList.add("yeni"));const a=t.uid===this.tas?.uid?this.benim:this.l.get(t.uid);a&&(a.soz=n,a.sozT=this.t)}async yolla(){const t=je("syaz"),e=ha(t.value).slice(0,120);if(!e){t.blur();return}if(!this.tas)return void this.satir("","Henüz bağlanılmadı.","bilgi");if(this.t-this.gonderT<1.2)return void this.satir("","Biraz yavaş, saniyede bir ileti gönderebilirsin.","bilgi");this.gonderT=this.t,t.value="",t.blur();try{await this.tas.yaz(e)}catch{t.value||(t.value=e),this.satir("","Gönderilemedi. Bağlantını kontrol edip yeniden dene.","bilgi")}}birak(t){t.bis&&(t.bis.root.visible=!1,this.bos.push(t.bis),t.bis=null),t.et&&(t.et.hidden=!0)}etiket(t,e,n,i,r,a,o){t||(t=document.createElement("div"),t.className="kisi",t.append(document.createElement("q"),document.createElement("b")),je("etiketler").append(t));const c=this.v.set(i,r,a).project(o),[l,h]=t.children;let u=c.z<1&&Math.abs(c.x)<1.1&&Math.abs(c.y)<1.2;const f=o.position;for(let d=1;u&&d<14;d++){const g=d/14,m=fe(f.x,i,g),v=fe(f.z,a,g),p=this.D.bIdx.at(m,v);p&&fe(f.y,r,g)<(p.top??0)&&(u=!1)}return t.hidden=!u||!e&&!n,t.hidden||(h.textContent!==e&&(h.textContent=e),h.hidden=!e,l.textContent!==n&&(l.textContent=n),l.hidden=!n,t.style.transform=`translate(${((c.x+1)/2*innerWidth).toFixed(1)}px,${((1-c.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`),t}get noktalar(){return[...this.l.values()]}ciz(t,e,n,i,r,a){if(this.t=t,!this.tas)return;const o=[...this.l.values()];let c=1e9;for(const h of o){const u=h.k,f=t-sx;for(;u.length>2&&u[1].t<=f;)u.shift();const d=u[0],g=u[1];let m=d.x,v=d.z,p=d.h,y=d.v,_=d.st,x=d.ln;if(g&&f>d.t){const I=he((f-d.t)/Math.max(.001,g.t-d.t),0,1);m=fe(d.x,g.x,I),v=fe(d.z,g.z,I),p=d.h+Math.atan2(Math.sin(g.h-d.h),Math.cos(g.h-d.h))*I,y=fe(d.v,g.v,I),_=fe(d.st,g.st,I),x=fe(d.ln,g.ln,I)}const T=g||d,b=he(f-T.t,0,.4);b>0&&(m=T.x+Math.sin(T.h)*T.v*b,v=T.z+Math.cos(T.h)*T.v*b,p=T.h,y=T.v,_=T.st,x=T.ln);const P=Math.hypot(m-h.x,v-h.z);h.yol+=P>5?0:P*(y<0?-1:1),h.dur=P<.002&&Math.abs(y)<.15?h.dur+e:0,h.x=m,h.z=v,h.h=p,h.y=this.D.surface(m,v),h.u=Math.hypot(m-n.x,v-n.z),h.e=[y,_,x,T.pe],c=Math.min(c,h.u)}o.sort((h,u)=>h.u-u.u).forEach((h,u)=>{if(u>=ix||h.u>320)return this.birak(h);const[f,d,g,m]=h.e;if(!h.bis){h.bis=this.bos.pop()||ju(this.scene),h.bis.root.visible=!0;let T=0;for(const[b,P]of this.l)P===h&&(T=kh(b));h.bis.shirt.color.set(na[T%na.length])}const v=Math.sin(h.h),p=Math.cos(h.h),y=Math.atan2(this.D.surface(h.x+v*.54,h.z+p*.54)-this.D.surface(h.x-v*.54,h.z-p*.54),1.08),_=h.dur>.4;h.bis.root.position.set(h.x,h.y,h.z),h.bis.root.rotation.set(-y,h.h,0),h.bis.lean.rotation.z=-g+(_?-.07:0),h.u<160&&h.bis.pose(h.yol/.35*.42,d,h.yol/.35,m&&f>.3?1:0,t,_);const x=t-h.sozT<Nh&&h.u<nx?h.soz:"";r&&(h.u<90||x)?h.et=this.etiket(h.et,h.ad,x,h.x,h.y+2,h.z,i):h.et&&(h.et.hidden=!0)});const l=t-this.benim.sozT<Nh?this.benim.soz:"";if(r&&a&&l?this.benim.et=this.etiket(this.benim.et,"",l,n.x,n.y+2,n.z,i):this.benim.et&&(this.benim.et.hidden=!0),t-this.sonT>=(c<150?.2:1)){const h=this.paket(n);h!==this.sonP&&(this.sonP=h,this.sonT=t,this.tas.konum(h))}}}const Ea=10,ax=[{a:0,b:3.4,yol:[[39.6,-121],[39.3,-112],[38.2,-103],[36.9,-94],[37.9,-87]],kam:[{t:0,p:[43,2.4,-127],b:[38,1.6,-108],f:48},{t:1,p:[37.6,1.9,-102.5],b:[37.2,1.8,-88],f:54}]},{a:3.4,b:6.8,yol:[[40.2,-61],[41.1,-56.6],[39.5,-52.6],[36.8,-50],[34.9,-46.8]],kam:[{t:0,p:[33.4,1.9,-44.6],b:[37.4,1.1,-57],f:46},{t:1,p:[32.9,1.7,-42.4],b:[35.8,1.2,-52],f:50}]},{a:6.8,b:10,yol:[[34.2,-36],[33.4,-30],[30.6,-24],[27.6,-17],[26.2,-10.5]],kam:[{t:0,p:[24.2,1.9,-9.2],b:[33.4,2.8,-24],f:54},{t:.5,p:[24,3.9,-5],b:[32.8,3.8,-20],f:56},{t:1,p:[24.5,9,1.5],b:[35,4.4,-22],f:58}]}];function ox(s){const t=ax.map(u=>{const f=new hu(u.yol.map(([d,g])=>new $(d,0,g)),!1,"centripetal");return f.arcLengthDivisions=400,{...u,c:f,L:f.getLength()}}),e=u=>t.find(f=>u<f.b)||t[t.length-1],n=new $,i=new $,r=new $,a=(u,f)=>Math.atan2(Math.sin(u-f),Math.cos(u-f)),o=(u,f)=>(u.getTangentAt(he(f,0,1),n),Math.atan2(n.x,n.z)),c=u=>{const f=e(u),d=he((u-f.a)/(f.b-f.a),0,1),g=f.L/(f.b-f.a),m=.45/f.L,v=f.c.getPointAt(d),p=o(f.c,d),y=a(o(f.c,d+m),o(f.c,d-m))/(2*m*f.L),_=d*f.L+f.a*5,x=s.surface(v.x,v.z),T=.54,b=Math.atan2(s.surface(v.x+Math.sin(p)*T,v.z+Math.cos(p)*T)-s.surface(v.x-Math.sin(p)*T,v.z-Math.cos(p)*T),2*T);return{x:v.x,y:x,z:v.z,h:p,v:g,pitch:b,lean:he(Math.atan(g*g*y/9.81),-.5,.5),steer:he(Math.atan(y*1.08),-.5,.5),crank:_/.35/2.5,wheel:_/.35,effort:1,pedaling:!0,dur:0}};return{poz:c,kamera:(u,f)=>{const d=e(u),g=he((u-d.a)/(d.b-d.a),0,1);let m=0;for(;m<d.kam.length-2&&g>d.kam[m+1].t;)m++;const v=d.kam[m],p=d.kam[m+1],y=Bv(0,1,(g-v.t)/(p.t-v.t))*.6+(g-v.t)/(p.t-v.t)*.4,_=(T,b,P)=>T.set(fe(b[0],P[0],y),fe(b[1]+s.G.at(b[0],b[2]),P[1]+s.G.at(P[0],P[2]),y),fe(b[2],P[2],y));_(i,v.p,p.p),_(r,v.b,p.b);const x=c(u);r.lerp(n.set(x.x,x.y+1.2,x.z),.45),f.position.copy(i),f.up.set(0,1,0),f.fov=fe(v.f,p.f,y),f.updateProjectionMatrix(),f.lookAt(r)},gunes:(u,f)=>{const d=.4+u*.012,g=fe(.7,.78,u/Ea);return f.set(Math.sin(d+.35)*.6,g,Math.cos(d+.35)*.6).normalize()}}}window.DURATION=Ea;const Wt=s=>document.getElementById(s),Xn=(s,t)=>{try{return t===void 0?localStorage.getItem("abana."+s):t===null?localStorage.removeItem("abana."+s):localStorage.setItem("abana."+s,t)}catch{return null}},lx=()=>new Promise(s=>setTimeout(s,0)),Pi=async(s,t)=>{Wt("cubuk").firstChild.style.width=s+"%",t&&(Wt("yukm").textContent=t),await lx()},cx=[["Atatürk Heykeli","Meydanın çarşı tarafındaki gri mermer kaideli heykel."],["Hasan Doğan Parkı","Sütunlu kapısı ve havuzuyla ilçe meydanı."],["Sahil Yeni Cami","Sahile bir sokak mesafede."],["Abana Tarihi Hamamı","Çarşının üst yanındaki tarihi hamam."],["Abana Evi","Yamaçtaki ahşap konak."],["Harmason Köprüsü","Ezine Çayı üzerindeki ana geçiş."],["Harmason Camii","1846 yapımı cami."],["Harmason Plajı","Çayın batısındaki uzun çakıl sahil."],["Abana Plajı","Dalgakıranların arasındaki ilçe plajı."],["Abana Limanı","Balıkçı tekneleri ve mendirek."],["Abana Kent Ormanı","Tepeden denize bakan orman."],["Hacıveli Plajı","Doğudaki sakin koy."]],zh={Sabah:{sun:[.86,.34,.3],sc:[1,.8,.58],si:3.3,zen:[.16,.34,.62],hor:[.74,.76,.76],cld:[1.08,.98,.9],amb:.62,fog:23e-5,ex:.8,cov:.5},Öğle:{sun:[.42,.8,.46],sc:[1,.95,.86],si:3.9,zen:[.1,.29,.66],hor:[.6,.75,.87],cld:[1.12,1.12,1.13],amb:.72,fog:16e-5,ex:.74,cov:.52},"Gün batımı":{sun:[-.9,.13,-.36],sc:[1,.5,.22],si:3.6,zen:[.16,.23,.47],hor:[.98,.58,.36],cld:[1.2,.72,.52],amb:.6,fog:26e-5,ex:1,cov:.46}};async function hx(){let s;try{s=new kv({canvas:Wt("sahne"),antialias:!0,powerPreference:"high-performance"})}catch{Wt("yukm").textContent="Bu tarayıcıda WebGL açılamadı. Güncel bir Chrome, Edge veya Firefox dene; donanım hızlandırma da açık olmalı.";return}s.outputColorSpace=hn,s.toneMapping=Bh,s.shadowMap.enabled=!0,s.shadowMap.type=Oh,t2(Math.min(8,s.capabilities.getMaxAnisotropy()));const t=new dl,e=new Mn(62,1,.12,16e3),n={uSun:{value:new $(0,1,0)},uZen:{value:new Yt},uHor:{value:new Yt},uSunC:{value:new Yt},uCld:{value:new Yt},uT:{value:0},uCov:{value:.5}};await Pi(4,"Sokaklar yükleniyor");const i=await o2(Q=>{Wt("cubuk").firstChild.style.width=4+Q*26+"%"});document.fonts?.load?.('600 27px "Barlow Condensed"').catch(()=>0),await Promise.race([document.fonts?.ready,new Promise(Q=>setTimeout(Q,1200))]),await Pi(34,"Arazi kuruluyor");const r=l2(t,i),a=f2(t,n),o=d2(t,i,n);await Pi(48,"Yollar döşeniyor");const c=h2(t,i);await Pi(60,"Binalar örülüyor");const l=_2(t,i);await Pi(72,"Ağaçlar dikiliyor");const h=b2(t,i,s,n),u=S2(t,i,n);i.degisen&&h.maske(i.degisen.kutu,ku(i)),await Pi(86,"Sahil hazırlanıyor");const f=G2(t,i,n),d=B2(t,i,n,l),g=ju(t),m=new V2(i,h),v=new X2,p=new Z2(t,e,s,i),y=new k0(16777215,5922882,1),_=new B0(16777215,3);_.castShadow=!0,_.shadow.bias=-12e-5,_.shadow.normalBias=.03,Object.assign(_.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:40,far:380}),t.add(y,_,_.target);const x=t.fog=new Fl(16777215,2e-4),T=new yl(s),b=new dl,P=new ue(a.geometry,a.material);b.add(P);let I=null,w="Öğle";function M(Q){w=Q;const S=zh[Q];n.uSun.value.set(...S.sun).normalize(),n.uZen.value.setRGB(...S.zen),n.uHor.value.setRGB(...S.hor),n.uSunC.value.setRGB(...S.sc),n.uCld.value.setRGB(...S.cld),n.uCov.value=S.cov,_.color.setRGB(...S.sc),_.intensity=S.si;const B=new Yt().setRGB(...S.zen).lerp(n.uHor.value,.78);y.color.copy(B),y.groundColor.setRGB(.42,.4,.3),y.intensity=S.amb*1.5,s.toneMappingExposure=S.ex;const W=n.uHor.value.clone().multiplyScalar(.97);x.color.copy(W),x.density=S.fog,o.uni.uFogC.value.copy(W),o.uni.uFogD.value=S.fog,h.light.uFogC.value.copy(W),h.light.uFogD.value=S.fog,h.light.uAmb.value.copy(B).multiplyScalar(S.amb*.9),h.light.uDir.value.setRGB(...S.sc).multiplyScalar(S.si*.42),u.u.uL.value.copy(B).multiplyScalar(S.amb).add(new Yt().setRGB(...S.sc).multiplyScalar(S.si*.36)),I?.dispose(),I=T.fromScene(b,0,1,2e4),t.environment=I.texture,t.environmentIntensity=S.amb*.62,Wt("bsaat").textContent=Q}let k=+(Xn("kalite")??1),X=1;const st=[{pr:.8,sh:1024,R:260,den:.55,vis:2200,ot:!1},{pr:1,sh:2048,R:480,den:1,vis:4200,ot:!0},{pr:1.75,sh:4096,R:900,den:1,vis:9e3,ot:!0}],ht=()=>{const Q=innerWidth,S=innerHeight;s.setPixelRatio(Math.min(devicePixelRatio||1,st[k].pr)*X),s.setSize(Q,S,!1),e.aspect=Q/S,e.updateProjectionMatrix()};function K(Q){k=Q,Xn("kalite",Q),X=1,_.shadow.mapSize.set(st[Q].sh,st[Q].sh),_.shadow.map?.dispose(),_.shadow.map=null,h.density=st[Q].den,u.m.visible=st[Q].ot&&!p.tiles;for(const S of Wt("kalite").children)S.classList.toggle("sec",+S.dataset.q===Q);ht()}addEventListener("resize",ht);const J=[];for(const[Q,S]of cx){let B=i.pois.find(nt=>nt.n===Q);if(!B){const nt=i.roads.find(tt=>tt.n===Q);if(nt){const tt=nt.y?nt.y.map((Et,Ft)=>Et==null?-1:Ft).filter(Et=>Et>=0):[nt.p.length>>2],xt=tt[tt.length>>1];B={x:nt.p[xt*2],z:nt.p[xt*2+1]}}}if(!B)continue;if(i.durakYer[Q]){J.push({n:Q,a:S,x:i.durakYer[Q][0],z:i.durakYer[Q][1],w:5});continue}let W=null;for(const nt of[30,90,250,700])if(W=i.roadIdx.near(B.x,B.z,nt,tt=>tt.r.w>=2.2))break;J.push({n:Q,a:S,x:W?W.x:B.x,z:W?W.z:B.z,dx:W?.dx,dz:W?.dz,w:W?.ref.r.w||5})}const E=new Set((Xn("durak")||"").split("|"));J.forEach(Q=>Q.ok=E.has(Q.n));const A=new Sn({transparent:!0,depthWrite:!1,side:ve,uniforms:{uT:n.uT},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float uT;void main(){float a=pow(1.-u.y,2.)*(.55+.25*sin(uT*3.+u.y*9.));gl_FragColor=vec4(.95,.08,.10,a);
#include <colorspace_fragment>
}`}),C=new On(3,3,3.4,40,1,!0).translate(0,1.7,0);J.forEach(Q=>{const S=Q.m=new ue(C,A);S.position.set(Q.x,i.surface(Q.x,Q.z),Q.z),S.renderOrder=3,S.visible=!Q.ok,t.add(S)});const U=new W2(i,J),z=()=>{let Q=null,S=1e12;for(const B of J)if(!B.ok){const W=(B.x-m.x)**2+(B.z-m.z)**2;W<S&&(S=W,Q=B)}U.hedef=Q,U.liste()},V=new rx(t,i);U.kisiler=()=>V.noktalar;const G={},j={KeyW:"git",ArrowUp:"git",KeyS:"fren",ArrowDown:"fren",KeyA:"sol",ArrowLeft:"sol",KeyD:"sag",ArrowRight:"sag",Space:"el",ShiftLeft:"hiz",ShiftRight:"hiz"};let rt=!1;const F=new Q2({D:i,cam:e,cv:Wt("sahne"),scene:t,bina:l,yollar:c,esya:d,agac:h,sonra:()=>{m.near=null},bitti:Q=>{Wt("hud").hidden=!1;for(const S of J)S.m.visible=!S.ok;U.map=Qu(i),Q?m.toRoad(Q[0],Q[1]):m.blocked(m.x,m.z)?m.toRoad(m.x,m.z):m.place(m.x,m.z,m.h),Vn(1,!0)}}),q=()=>{at()&&O(),p.tiles&&(p.close(),gt());for(const Q in G)G[Q]=0;Wt("hud").hidden=!0,Wt("bildirim").classList.remove("ac");for(const Q of J)Q.m.visible=!1;F.ac(m.x,m.z,m.h)};let Z=!1,D=0,it=0,dt=0,mt=9,L=0;const lt=["Arkadan","Yandan","Gözünden","Kuşbakışı"],at=()=>!Wt("harita").hidden||!Wt("menu").hidden,O=()=>{Wt("harita").hidden=Wt("menu").hidden=!0},Y=()=>{if(!Wt("harita").hidden)return O();O(),Wt("harita").hidden=!1,U.ac(m)},ft=()=>{if(at())return O();Wt("menu").hidden=!1,Wt("svl").href=Dh(m.x,m.z,m.h),U.liste()},ct=()=>{D=(D+1)%lt.length,it=dt=0,U.toast(lt[D],"",900)},vt=()=>{v.set(!v.on),Wt("bses").textContent=v.on?"Ses açık":"Ses kapalı"},Ot=()=>{const Q=Object.keys(zh);M(Q[(Q.indexOf(w)+1)%Q.length])},Pt=/^(localhost|127\.|\[::1\])/.test(location.hostname);Wt("gk").hidden=!Pt;let N=1e9,R=1e9,ut=0;const pt=()=>{if(!Wt("sv").hidden){Wt("sv").hidden=!0,Wt("svf").src="about:blank";return}if(Pt&&Xn("anahtar"))Wt("sv").hidden=!1,N=1e9;else{const S=window.open(Dh(m.x,m.z,m.h),"_blank");S?S.opener=null:ft()}},Mt=async()=>{const Q=Wt("gdurum");if(p.tiles)p.close(),Q.textContent="Google 3D kapatıldı.";else{const S=Xn("anahtar");if(!Pt||!S){U.toast("Google 3D için anahtar gerekli","Menüdeki Google anahtarı bölümünden ekleyebilirsin.");return}Q.textContent="Google 3D bağlanıyor";try{await p.open(S,()=>{p.close(),gt(),Q.textContent="Google 3D açılamadı. Anahtarın Map Tiles API yetkisini ve faturalandırmasını kontrol et.",U.toast("Google 3D açılamadı","Anahtarı ve Map Tiles API yetkisini kontrol et. Oyun kendi haritasıyla sürüyor.")})}catch(B){p.close(),Q.textContent="Google 3D yüklenemedi: "+B.message}}gt()};function gt(){const Q=!!(p.tiles&&p.ok);for(const S of[r.grp,c.grp,o.sea,o.riv,h.grp,d.grp,f])S.visible=!Q;l.grp.visible=!Q||Wt("osmb").checked,u.m.visible=!Q&&st[k].ot,Wt("g3d").textContent=p.tiles?"Google 3D'yi kapat":"Google 3D'yi aç",Wt("gatif").textContent=""}Wt("kaydet").onclick=()=>{const Q=Wt("anahtar").value.trim();Q&&(Xn("anahtar",Q),Wt("anahtar").value="",Wt("gdurum").textContent="Anahtar kaydedildi.")},Wt("sil").onclick=()=>{Xn("anahtar",null),p.close(),gt(),Wt("gdurum").textContent="Anahtar silindi."},Wt("g3d").onclick=Mt,Wt("osmb").onchange=gt,Wt("svk").onclick=pt;const Ht=()=>{m.toRoad(m.x,m.z),Vn(1,!0)};addEventListener("keydown",Q=>{if(rt||/INPUT|SELECT|TEXTAREA/.test(Q.target.tagName))return;if(F.acik)return F.tusBas(Q);if(j[Q.code]){G[j[Q.code]]=1,Z&&Q.preventDefault(),Q.target.tagName==="BUTTON"&&Z&&Q.target.blur();return}if(Q.repeat||!Z||Q.ctrlKey||Q.metaKey)return;if(Q.key==="Enter"&&!at()&&!/BUTTON|A/.test(Q.target.tagName)&&V.odak()){Q.preventDefault();for(const B in G)G[B]=0;return}const S={KeyC:ct,KeyM:Y,KeyT:Ot,KeyN:vt,KeyB:()=>v.zil(),KeyR:Ht,KeyV:pt,KeyG:Mt,KeyE:q,Escape:ft}[Q.code];S?.()}),addEventListener("keyup",Q=>{F.tusBirak(Q),j[Q.code]&&(G[j[Q.code]]=0)}),addEventListener("blur",()=>{F.odakGitti();for(const Q in G)G[Q]=0});for(const Q of Wt("dokun").querySelectorAll("button"))Q.onpointerdown=S=>{S.preventDefault(),Q.setPointerCapture(S.pointerId),G[Q.dataset.k]=1},Q.onpointerup=Q.onpointercancel=Q.onlostpointercapture=()=>G[Q.dataset.k]=0;const At=Wt("sahne");let Ut=null;At.oncontextmenu=Q=>Q.preventDefault(),At.onpointerdown=Q=>{if(Wt("syaz").blur(),F.acik)return F.bas(Q);Ut=[Q.clientX,Q.clientY],At.setPointerCapture(Q.pointerId)},At.onpointermove=Q=>{if(F.acik)return F.surukle(Q);Ut&&(it-=(Q.clientX-Ut[0])*.005,dt=he(dt+(Q.clientY-Ut[1])*.004,-.5,1.1),Ut=[Q.clientX,Q.clientY],mt=0)},At.onpointerup=Q=>{F.acik&&F.birak(Q),Ut=null},At.onpointercancel=Q=>{F.acik&&F.birak(Q,!0),Ut=null};let Gt=1;At.addEventListener("wheel",Q=>{if(Q.preventDefault(),F.acik)return F.teker(Q);Gt=he(Gt*Math.exp(Q.deltaY*.001),.55,3)},{passive:!1}),Wt("bduzen").onclick=()=>q(),Wt("bkam").onclick=ct,Wt("bsaat").onclick=Ot,Wt("bses").onclick=vt,Wt("bmenu").onclick=ft,Wt("mini").onclick=Y,document.querySelectorAll("[data-kapat]").forEach(Q=>Q.onclick=O),Wt("kalite").onclick=Q=>{Q.target.dataset.q&&K(+Q.target.dataset.q)},Wt("duraklar").onclick=Q=>{const S=Q.target.dataset.i;S!=null&&(U.hedef=J[S],U.liste(),O(),U.toast(J[S].n,"Hedef olarak seçildi.",2200))};let bt=null;const Tt=Wt("buyuk");Tt.onpointerdown=Q=>{bt={x:Q.clientX,y:Q.clientY,m:0},Tt.setPointerCapture(Q.pointerId)},Tt.onpointermove=Q=>{if(!bt)return;const S=Tt.width/Tt.clientWidth,B=Q.clientX-bt.x,W=Q.clientY-bt.y;bt.m+=Math.abs(B)+Math.abs(W),bt.m>6&&(U.view.x+=B*S,U.view.y+=W*S),bt.x=Q.clientX,bt.y=Q.clientY,U.buyuk(m)},Tt.onpointerup=Q=>{if(bt&&bt.m<=6){const[S,B]=U.dunya(Q);m.toRoad(S,B)?(O(),Vn(1,!0)):U.toast("Burada yol yok","Kıyıya veya bir sokağa daha yakın bir yer seç.")}bt=null},Tt.addEventListener("wheel",Q=>{Q.preventDefault();const S=U.view,B=Tt.getBoundingClientRect(),W=Tt.width/B.width,nt=(Q.clientX-B.left)*W,tt=(Q.clientY-B.top)*W,xt=he(S.k*Math.exp(-Q.deltaY*.0012),Tt.width/U.map.c.width,9);S.x=nt-(nt-S.x)*xt/S.k,S.y=tt-(tt-S.y)*xt/S.k,S.k=xt,U.buyuk(m)},{passive:!1});const te=new $,Vt=new $,Rt=new $,ce=new $;let et=0,Dt=62;const zt=1/60,Zt=["x","y","z","v","pitch","lean","steer","crank","wheel","effort"],Ct=()=>({x:m.x,y:m.y,z:m.z,h:m.h,v:m.v,pitch:m.pitch,lean:m.lean,steer:m.steer,crank:m.crank,wheel:m.wheel,effort:m.effort,pedaling:m.pedaling,dur:wt});let wt=0,Kt=Ct(),$t=Ct(),Ae=0,ge=0;const un=()=>{Kt=Ct(),$t=Ct()},fn=Q=>{const S=Ct(),B={...S};for(const W of Zt)B[W]=fe(Kt[W],S[W],Q);B.h=Kt.h+Math.atan2(Math.sin(S.h-Kt.h),Math.cos(S.h-Kt.h))*Q,$t=B};function Vn(Q,S=!1){S&&un();const B=$t,W=Math.abs(B.v);mt+=Q,mt>1.6&&W>1&&(it*=Math.exp(-Q*2.5),dt*=Math.exp(-Q*2.5));const nt=Math.atan2(Math.sin(B.h-et),Math.cos(B.h-et));et=S?B.h:et+nt*(1-Math.exp(-Q*3.4));let tt=60+W*.75;if(g.head.visible=!0,g.man.visible=!0,D===2){const xt=B.h,Et=xt+it;Rt.set(B.x+Math.sin(xt)*.12,B.y+1.72,B.z+Math.cos(xt)*.12),Rt.x+=Math.cos(xt)*-Math.sin(B.lean)*1.6,Rt.z+=-Math.sin(xt)*-Math.sin(B.lean)*1.6,ce.set(Rt.x+Math.sin(Et+B.steer*.5)*10,Rt.y-2.3-dt*8+Math.sin(B.pitch)*9,Rt.z+Math.cos(Et+B.steer*.5)*10),te.copy(Rt),Vt.copy(ce),tt=74,g.head.visible=!1}else{const xt=(D===3?26:D===1?4:4.1+W*.11)*Gt,Et=et+it+(D===1?1.75:Math.PI),Ft=(D===3?.78:D===1?.16:.27)+dt,Bt=D===3?0:1.12;Rt.set(B.x+Math.sin(Et)*Math.cos(Ft)*xt,B.y+Bt+Math.sin(Ft)*xt,B.z+Math.cos(Et)*Math.cos(Ft)*xt);for(let jt=1;jt<=8;jt++){const Jt=jt/8,Qt=fe(B.x,Rt.x,Jt),pe=fe(B.z,Rt.z,Jt),be=fe(B.y+1.3,Rt.y,Jt),we=i.bIdx.at(Qt,pe);if(we&&be<(we.ry||we.top)+.2){const me=Math.max(.24,(jt-1.3)/8);Rt.set(fe(B.x,Rt.x,me),fe(B.y+1.6,Rt.y,me)+.35,fe(B.z,Rt.z,me));break}}Rt.y=Math.max(Rt.y,i.G.at(Rt.x,Rt.z)+.45,.6),ce.set(B.x+Math.sin(B.h)*(D?0:1.6+W*.12),B.y+1.18+(D?0:Math.sin(B.pitch)*1.2),B.z+Math.cos(B.h)*(D?0:1.6+W*.12)),S?(te.copy(Rt),Vt.copy(ce)):(te.lerp(Rt,1-Math.exp(-Q*9)),Vt.lerp(ce,1-Math.exp(-Q*12)))}e.position.copy(te),e.up.set(D===2?-Math.cos(B.h)*Math.sin(B.lean)*.6:0,1,D===2?Math.sin(B.h)*Math.sin(B.lean)*.6:0),e.lookAt(Vt),Dt=fe(Dt,tt,1-Math.exp(-Q*3)),Math.abs(e.fov-Dt)>.05&&(e.fov=Dt,e.updateProjectionMatrix())}const Ye={go:0,brake:0,steer:0,sprint:0,back:0};function ci(){if(Ae++,Kt=Ct(),!Z||at()||F.acik)return;const Q=zt;Ye.go=G.git?1:0,Ye.brake=G.fren||G.el?1:0,Ye.back=G.fren&&!G.git?1:0,Ye.sprint=G.hiz?1:0,Ye.steer=fe(Ye.steer,(G.sol?1:0)-(G.sag?1:0),1-Math.exp(-Q*10));const S=m.step(Q,Ye);d.beklet(Q,m.x,m.z),wt=Math.abs(m.v)<.15?wt+Q:0,L-=Q,S.hit&&v.carp(),L<0&&(S.sea?(L=5,U.toast("Karadeniz’e bisikletle girilmez","Geri dönmek için S, yola dönmek için R.",2600)):S.edge&&(L=5,U.toast("Haritanın sonu","Yol oyunda buraya kadar. R ile yola dönebilirsin.",2600))),v.update(Q,m,Math.max(0,m.z+230),S.rough||0),U.hud(m,Q);for(const B of J)if(!B.ok&&Math.hypot(B.x-m.x,B.z-m.z)<7){B.ok=!0,B.m.visible=!1,Xn("durak",J.filter(nt=>nt.ok).map(nt=>nt.n).join("|")),v.bul();const W=J.filter(nt=>!nt.ok).length;z(),U.toast(B.n,W?B.a:"Son durak buydu. Abana turunu tamamladın!",W?5200:9e3)}if(!Wt("sv").hidden&&(ut-=Q)<0&&Math.hypot(m.x-N,m.z-R)>25){ut=5,N=m.x,R=m.z;const B=Xn("anahtar");B&&(Wt("svf").src=K2(B,m.x,m.z,m.h))}}const ot=new $,yt=new $,St=new $;function _t(Q,S,B=!1){n.uT.value=Q;const W=S.dur>.4;g.root.position.set(S.x,S.y,S.z),g.root.rotation.set(-S.pitch,S.h,0),g.lean.rotation.z=-S.lean+(W?-.07:0),g.pose(S.crank,S.steer,S.wheel,S.pedaling?S.effort:0,Q,W),window.__kam&&!B&&window.__kam(e);const nt=F.acik?F.hedef:S,tt=n.uSun.value,xt=140/_.shadow.mapSize.x;yt.set(tt.z,0,-tt.x).normalize(),St.crossVectors(tt,yt).normalize();const Et=e.getWorldDirection(ot),Ft=F.acik?0:34;let Bt=nt.x+Et.x*Ft,jt=nt.y,Jt=nt.z+Et.z*Ft;const Qt=Bt*yt.x+jt*yt.y+Jt*yt.z,pe=Bt*St.x+jt*St.y+Jt*St.z,be=Math.round(Qt/xt)*xt-Qt,we=Math.round(pe/xt)*xt-pe;Bt+=yt.x*be+St.x*we,jt+=yt.y*be+St.y*we,Jt+=yt.z*be+St.z*we,_.target.position.set(Bt,jt,Jt),_.position.set(Bt+tt.x*220,jt+tt.y*220,Jt+tt.z*220),a.position.copy(e.position);const me=e.position;if(r.update(me.x,me.z,st[k].R),h.update(me.x,me.y,me.z,st[k].vis,B),u.m.visible&&u.update(nt.x,nt.y,nt.z,B),d.update(Q,nt.x,nt.z),p.tiles){const Ee=p.update(S.x,S.y,S.z,Q);p.ok&&Wt("gatif").textContent===""&&gt(),p.ok&&(Wt("gatif").textContent="Zemin: Google Maps"+(Ee?" | "+Ee:"")+(l.grp.visible?" · Binalar: OpenStreetMap":""))}s.render(t,e)}let Nt=performance.now(),ae=0,ie=0,de=0;function Se(){fn(ge/zt);const Q=Math.max(ae,(Ae-1)*zt+ge),S=Q-ae;if(ae=Q,F.acik)F.kamera(S,e);else if(Z)Vn(S);else{const B=2.5+Math.sin(Q*.05)*.35,W=7.2;e.position.set($t.x+Math.sin($t.h+B)*W,$t.y+1.75,$t.z+Math.cos($t.h+B)*W),e.up.set(0,1,0),e.lookAt($t.x,$t.y+1.25,$t.z)}Z&&V.ciz(Q,S,$t,e,!F.acik&&!at(),D!==2),_t(Q,$t)}function $e(Q){const S=Math.max(0,Q-Nt)/1e3;for(Nt=Q,ge+=Math.min(.1,S);ge>=zt;)ci(),ge-=zt;if(Se(),ie+=S,de++,ie>3){const B=de/ie;Z&&B<27&&X>.55&&!document.hidden&&S<.5&&(X*=.85,ht()),ie=de=0}}const ee=ox(i);window.renderAt=Q=>{if(!rt){rt=!0,Wt("etiketler").hidden=!0,Wt("giris").hidden=Wt("hud").hidden=!0;for(const S of J)S.m.visible=!1;for(const S of d.movers)S.g=0;g.head.visible=g.man.visible=!0,X=1,ht()}Q=he(Q,0,Ea),ee.gunes(Q,n.uSun.value),ee.kamera(Q,e),e.updateMatrixWorld(),_t(Q,ee.poz(Q),!0)},m.place(38,-124,.06),et=m.h,M("Öğle"),K(k),z(),await Pi(96,"Son kontroller"),un(),s.compile(t,e),Se(),await Pi(100),Wt("yuk").hidden=!0,Wt("hazir").hidden=!1,Wt("basla").focus(),Wt("ad").value=Xn("ad")||"Bisikletli "+(100+Math.floor(Math.random()*900)),Wt("ad").onkeydown=Q=>{Q.key==="Enter"&&Wt("basla").click()},Wt("basla").onclick=()=>{const Q=ha(Wt("ad").value).slice(0,16)||"Bisikletli";Xn("ad",Q),V.baglan(Q,$t),Z=!0,Wt("giris").hidden=!0,Wt("hud").hidden=!1,Wt("basla").blur(),v.start(),Vn(1,!0),U.toast(J.length+" durak seni bekliyor","Üstteki oku izle ya da canının istediği sokağa sap.",5e3)};let De=!1;if(Nt=performance.now(),s.setAnimationLoop(Q=>{!De&&!rt&&$e(Q)}),new URLSearchParams(location.search).has("film")){let Q=0,S=!new URLSearchParams(location.search).has("dur");const B=Ea*60,W=xt=>{Q=xt,window.renderAt(Q/60),Wt("fsur").value=Q/60,Wt("fsay").textContent=(Q/60).toFixed(2).replace(".",",")+" sn"},nt=()=>{S&&W(Q>=B?0:Q+1),requestAnimationFrame(nt)},tt=()=>Wt("foyna").textContent=S?"Durdur":"Oynat";Wt("film").hidden=!1,Wt("fsur").oninput=()=>{S=!1,tt(),W(Math.round(+Wt("fsur").value*60))},Wt("foyna").onclick=()=>{S=!S,tt()},tt(),W(0),nt()}window.__oyun={sur:m,D:i,K:G,cam:e,ren:s,stops:J,ui:U,saatSec:M,kaliteSec:K,goog:p,kamera:Vn,set km(Q){D=Q},elle(Q){De=Q},adim(Q=1){for(let S=0;S<Q;S++)ci();ge=0,Se()},duz:F,agac:h,bina:l,esya:d,cev:V}}hx().catch(s=>{console.error(s),Wt("yuk").hidden=!1,Wt("yukm").textContent=location.protocol==="file:"?"Oyun dosyadan doğrudan açılamaz. Klasördeki Baslat.bat dosyasına çift tıkla.":"Oyun yüklenemedi: "+s.message});export{Dd as $,mx as A,_n as B,Yt as C,B0 as D,ue as E,yx as F,gx as G,ou as H,ni as I,vx as J,Vd as K,br as L,xx as M,Sr as N,Ze as O,Sx as P,wn as Q,ua as R,hn as S,ux as T,Te as U,kt as V,Mn as W,Fa as X,Xl as Y,au as Z,_x as _,dx as a,fa as a0,ul as a1,ru as a2,rn as a3,ya as a4,_a as a5,La as a6,Ce as a7,Oi as a8,Ia as a9,Vi as aa,oi as ab,L0 as ac,Hs as ad,Mr as ae,Dn as af,Tx as ag,Ol as ah,D0 as ai,_e as aj,Qi as ak,Rx as al,le as am,Kh as an,si as ao,Ra as ap,kv as aq,Bi as ar,Sn as as,uf as at,hf as au,rf as av,Ax as aw,Su as ax,Re as ay,fx as b,wx as c,ks as d,bx as e,se as f,$ as g,vr as h,Mx as i,Ex as j,px as k,Li as l,ka as m,Lf as n,Cn as o,In as p,ko as q,is as r,Bd as s,Hi as t,Od as u,Pe as v,ve as w,ri as x,ke as y,Fe as z};
