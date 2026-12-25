var aa="186",Kn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oa=0,ws=1,la=2;var M0=1,ca=2,Yi=3,Zi=0,Xe=1,ve=2,yn=0,b0=1,Es=2,As=3,Ts=4,ha=5;var Ji=100,ua=101,da=102,fa=103,pa=104,ma=200,ga=201,_a=202,xa=203,ya=204,va=205,Ma=206,ba=207,Sa=208,wa=209,Ea=210,Aa=211,Ta=212,Ra=213,Ca=214,Pa=0,Ia=1,La=2,Rs=3,Da=4,Na=5,Ua=6,Fa=7,Oa=0,Ba=1,za=2,pn=0,Cs=1,Ps=2,Is=3,S0=4,Ls=5,Ds=6,Ns=7;var ji=301,ci=302,m1=303,g1=304,w0=306,ka=1000,_1=1001,Ga=1002,ti=1003,Ha=1004;var E0=1005;var qe=1006,x1=1007;var hi=1008;var mn=1009,Va=1010,Wa=1011,A0=1012,Us=1013,ei=1014,Un=1015,vn=1016,Fs=1017,Os=1018,$i=1020,Xa=35902,qa=35899,Ya=1021,Za=1022,Mn=1023,ui=1026,di=1027,Ja=1028,Bs=1029,fi=1030,zs=1031;var ks=1033,y1=33776,v1=33777,M1=33778,b1=33779,Gs=35840,Hs=35841,Vs=35842,Ws=35843,Xs=36196,qs=37492,Ys=37496,Zs=37488,Js=37489,S1=37490,js=37491,$s=37808,Ks=37809,Qs=37810,tr=37811,er=37812,nr=37813,ir=37814,sr=37815,rr=37816,ar=37817,or=37818,lr=37819,cr=37820,hr=37821,ur=36492,dr=36494,fr=36495,pr=36283,mr=36284,w1=36285,gr=36286;var _r=0,ja=1,pi="",$a="srgb",xr="srgb-linear",yr="linear",he="srgb";var Ka=512,Qa=513,to=514,E1=515,eo=516,no=517,A1=518,io=519;var vr=35048;var Mr="300 es",br=2000;function $3(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function K3(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function v0(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function so(){let t=v0("canvas");return t.style.display="block",t}var B2={},Xi=null;function Sr(...t){let e="THREE."+t.shift();if(Xi)Xi("log",e,...t);else console.log(e,...t)}function ro(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ut(...t){t=ro(t);let e="THREE."+t.shift();if(Xi)Xi("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Ft(...t){t=ro(t);let e="THREE."+t.shift();if(Xi)Xi("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function li(...t){let e=t.join(" ");if(e in B2)return;B2[e]=!0,Ut(...t)}function ao(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var oo={[0]:1,[2]:6,[4]:7,[3]:5,[1]:0,[6]:2,[7]:4,[5]:3};class bn{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],z2=1234567,x0=Math.PI/180,qi=180/Math.PI;function Ki(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(De[t&255]+De[t>>8&255]+De[t>>16&255]+De[t>>24&255]+"-"+De[e&255]+De[e>>8&255]+"-"+De[e>>16&15|64]+De[e>>24&255]+"-"+De[n&63|128]+De[n>>8&255]+"-"+De[n>>16&255]+De[n>>24&255]+De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function Yt(t,e,n){return Math.max(e,Math.min(n,t))}function wr(t,e){return(t%e+e)%e}function Q3(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function t4(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function y0(t,e,n){return(1-n)*t+n*e}function e4(t,e,n,i){return y0(t,e,1-Math.exp(-n*i))}function n4(t,e=1){return e-Math.abs(wr(t,e*2)-e)}function i4(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function s4(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function r4(t,e){return t+Math.floor(Math.random()*(e-t+1))}function a4(t,e){return t+Math.random()*(e-t)}function o4(t){return t*(0.5-Math.random())}function l4(t){if(t!==void 0)z2=t;let e=z2+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c4(t){return t*x0}function h4(t){return t*qi}function u4(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function d4(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function f4(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function p4(t,e,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),m=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":t.set(o*u,l*d,l*h,o*c);break;case"YZY":t.set(l*h,o*u,l*d,o*c);break;case"ZXZ":t.set(l*d,l*h,o*u,o*c);break;case"XZX":t.set(o*u,l*g,l*m,o*c);break;case"YXY":t.set(l*m,o*u,l*g,o*c);break;case"ZYZ":t.set(l*g,l*m,o*u,o*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:case Uint8ClampedArray:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("THREE.MathUtils: Invalid component type.")}}function ke(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("THREE.MathUtils: Invalid component type.")}}var Er={DEG2RAD:x0,RAD2DEG:qi,generateUUID:Ki,clamp:Yt,euclideanModulo:wr,mapLinear:Q3,inverseLerp:t4,lerp:y0,damp:e4,pingpong:n4,smoothstep:i4,smootherstep:s4,randInt:r4,randFloat:a4,randFloatSpread:o4,seededRandom:l4,degToRad:c4,radToDeg:h4,isPowerOfTwo:u4,ceilPowerOfTwo:d4,floorPowerOfTwo:f4,setQuaternionFromProperEuler:p4,normalize:ke,denormalize:Vi};class Ot{static{Ot.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],u=n[i+3],d=s[r+0],h=s[r+1],m=s[r+2],g=s[r+3];if(u!==g||o!==d||l!==h||c!==m){let v=o*d+l*h+c*m+u*g;if(v<0)d=-d,h=-h,m=-m,g=-g,v=-v;let p=1-a;if(v<0.9995){let f=Math.acos(v),E=Math.sin(f);p=Math.sin(p*f)/E,a=Math.sin(a*f)/E,o=o*p+d*a,l=l*p+h*a,c=c*p+m*a,u=u*p+g*a}else{o=o*p+d*a,l=l*p+h*a,c=c*p+m*a,u=u*p+g*a;let f=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=f,l*=f,c*=f,u*=f}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],u=s[r],d=s[r+1],h=s[r+2],m=s[r+3];return t[e]=a*m+c*u+o*h-l*d,t[e+1]=o*m+c*d+l*u-a*h,t[e+2]=l*m+c*h+a*d-o*u,t[e+3]=c*m-a*u-o*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),u=a(s/2),d=o(n/2),h=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=d*c*u+l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u-d*h*m;break;case"YXZ":this._x=d*c*u+l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u+d*h*m;break;case"ZXY":this._x=d*c*u-l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u-d*h*m;break;case"ZYX":this._x=d*c*u-l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u+d*h*m;break;case"YZX":this._x=d*c*u+l*h*m,this._y=l*h*u+d*c*m,this._z=l*c*m-d*h*u,this._w=l*c*u-d*h*m;break;case"XZY":this._x=d*c*u-l*h*m,this._y=l*h*u-d*c*m,this._z=l*c*m+d*h*u,this._w=l*c*u+d*h*m;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10],d=n+a+u;if(d>0){let h=0.5/Math.sqrt(d+1);this._w=0.25/h,this._x=(c-o)*h,this._y=(s-l)*h,this._z=(r-i)*h}else if(n>a&&n>u){let h=2*Math.sqrt(1+n-a-u);this._w=(c-o)/h,this._x=0.25*h,this._y=(i+r)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-n-u);this._w=(s-l)/h,this._x=(i+r)/h,this._y=0.25*h,this._z=(o+c)/h}else{let h=2*Math.sqrt(1+u-n-a);this._w=(r-i)/h,this._x=(s+l)/h,this._y=(o+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{static{k.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(k2.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(k2.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),c=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+o*l+r*u-a*c,this.y=n+o*c+a*l-s*u,this.z=i+o*u+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return is.copy(this).projectOnVector(t),this.sub(is)}reflect(t){return this.sub(is.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var is=new k,k2=new sn;class zt{static{zt.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],m=n[8],g=i[0],v=i[3],p=i[6],f=i[1],E=i[4],C=i[7],x=i[2],y=i[5],b=i[8];return s[0]=r*g+a*f+o*x,s[3]=r*v+a*E+o*y,s[6]=r*p+a*C+o*b,s[1]=l*g+c*f+u*x,s[4]=l*v+c*E+u*y,s[7]=l*p+c*C+u*b,s[2]=d*g+h*f+m*x,s[5]=d*v+h*E+m*y,s[8]=d*p+h*C+m*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],u=c*r-a*l,d=a*o-c*s,h=l*s-r*o,m=e*u+n*d+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(i*l-c*n)*g,t[2]=(a*n-i*r)*g,t[3]=d*g,t[4]=(c*e-i*o)*g,t[5]=(i*s-a*e)*g,t[6]=h*g,t[7]=(n*o-l*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ss.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ss.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ss.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var ss=new zt,G2=new zt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),H2=new zt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function m4(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return li("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return li("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:G2,fromXYZ:H2,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:G2,fromXYZ:H2,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var Jt=m4();function Dn(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function Wi(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Pi;class Ar{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Pi===void 0)Pi=v0("canvas");Pi.width=t.width,Pi.height=t.height;let i=Pi.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Pi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=v0("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Dn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Dn(e[n]/255)*255);else e[n]=Dn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var g4=0;class T0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g4++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width,e.height,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(rs(i[r].image));else s.push(rs(i[r]))}else s=rs(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function rs(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Ar.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Ut("Texture: Unable to serialize Texture."),{}}var _4=0,as=new k;class Ue extends bn{constructor(t=Ue.DEFAULT_IMAGE,e=Ue.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ue.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:_4++}),this.uuid=Ki(),this.name="",this.source=new T0(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(as).x}get height(){return this.source.getSize(as).y}get depth(){return this.source.getSize(as).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=300;Ue.DEFAULT_ANISOTROPY=1;class xe{static{xe.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,l=o[0],c=o[4],u=o[8],d=o[1],h=o[5],m=o[9],g=o[2],v=o[6],p=o[10];if(Math.abs(c-d)<0.01&&Math.abs(u-g)<0.01&&Math.abs(m-v)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(u+g)<0.1&&Math.abs(m+v)<0.1&&Math.abs(l+h+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,C=(h+1)/2,x=(p+1)/2,y=(c+d)/4,b=(u+g)/4,A=(m+v)/4;if(E>C&&E>x)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=y/n,s=b/n;else if(C>x)if(C<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(C),n=y/i,s=A/i;else if(x<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(x),n=b/s,i=A/s;return this.set(n,i,s,e),this}let f=Math.sqrt((v-m)*(v-m)+(u-g)*(u-g)+(d-c)*(d-c));if(Math.abs(f)<0.001)f=1;return this.x=(v-m)/f,this.y=(u-g)/f,this.z=(d-c)/f,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tr extends bn{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},s=new Ue(i),r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)if(this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0)this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new T0(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $e extends Tr{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class T1 extends Ue{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rr extends Ue{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class _e{static{_e.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,u,d,h,m,g,v){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,u,d,h,m,g,v)}set(t,e,n,i,s,r,a,o,l,c,u,d,h,m,g,v){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=h,p[7]=m,p[11]=g,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _e().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ii.setFromMatrixColumn(t,0).length(),s=1/Ii.setFromMatrixColumn(t,1).length(),r=1/Ii.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=r*c,h=r*u,m=a*c,g=a*u;e[0]=o*c,e[4]=-o*u,e[8]=l,e[1]=h+m*l,e[5]=d-g*l,e[9]=-a*o,e[2]=g-d*l,e[6]=m+h*l,e[10]=r*o}else if(t.order==="YXZ"){let d=o*c,h=o*u,m=l*c,g=l*u;e[0]=d+g*a,e[4]=m*a-h,e[8]=r*l,e[1]=r*u,e[5]=r*c,e[9]=-a,e[2]=h*a-m,e[6]=g+d*a,e[10]=r*o}else if(t.order==="ZXY"){let d=o*c,h=o*u,m=l*c,g=l*u;e[0]=d-g*a,e[4]=-r*u,e[8]=m+h*a,e[1]=h+m*a,e[5]=r*c,e[9]=g-d*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let d=r*c,h=r*u,m=a*c,g=a*u;e[0]=o*c,e[4]=m*l-h,e[8]=d*l+g,e[1]=o*u,e[5]=g*l+d,e[9]=h*l-m,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let d=r*o,h=r*l,m=a*o,g=a*l;e[0]=o*c,e[4]=g-d*u,e[8]=m*u+h,e[1]=u,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=h*u+m,e[10]=d-g*u}else if(t.order==="XZY"){let d=r*o,h=r*l,m=a*o,g=a*l;e[0]=o*c,e[4]=-u,e[8]=l*c,e[1]=d*u+g,e[5]=r*c,e[9]=h*u-m,e[2]=m*u-h,e[6]=a*c,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x4,t,y4)}lookAt(t,e,n){let i=this.elements;if(Je.subVectors(t,e),Je.lengthSq()===0)Je.z=1;if(Je.normalize(),qn.crossVectors(n,Je),qn.lengthSq()===0){if(Math.abs(n.z)===1)Je.x+=0.0001;else Je.z+=0.0001;Je.normalize(),qn.crossVectors(n,Je)}return qn.normalize(),j0.crossVectors(Je,qn),i[0]=qn.x,i[4]=j0.x,i[8]=Je.x,i[1]=qn.y,i[5]=j0.y,i[9]=Je.y,i[2]=qn.z,i[6]=j0.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],m=n[2],g=n[6],v=n[10],p=n[14],f=n[3],E=n[7],C=n[11],x=n[15],y=i[0],b=i[4],A=i[8],_=i[12],S=i[1],L=i[5],R=i[9],P=i[13],G=i[2],I=i[6],O=i[10],W=i[14],z=i[3],nt=i[7],X=i[11],tt=i[15];return s[0]=r*y+a*S+o*G+l*z,s[4]=r*b+a*L+o*I+l*nt,s[8]=r*A+a*R+o*O+l*X,s[12]=r*_+a*P+o*W+l*tt,s[1]=c*y+u*S+d*G+h*z,s[5]=c*b+u*L+d*I+h*nt,s[9]=c*A+u*R+d*O+h*X,s[13]=c*_+u*P+d*W+h*tt,s[2]=m*y+g*S+v*G+p*z,s[6]=m*b+g*L+v*I+p*nt,s[10]=m*A+g*R+v*O+p*X,s[14]=m*_+g*P+v*W+p*tt,s[3]=f*y+E*S+C*G+x*z,s[7]=f*b+E*L+C*I+x*nt,s[11]=f*A+E*R+C*O+x*X,s[15]=f*_+E*P+C*W+x*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],u=t[6],d=t[10],h=t[14],m=t[3],g=t[7],v=t[11],p=t[15],f=o*h-l*d,E=a*h-l*u,C=a*d-o*u,x=r*h-l*c,y=r*d-o*c,b=r*u-a*c;return e*(g*f-v*E+p*C)-n*(m*f-v*x+p*y)+i*(m*E-g*x+p*b)-s*(m*C-g*y+v*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],u=t[9],d=t[10],h=t[11],m=t[12],g=t[13],v=t[14],p=t[15],f=e*a-n*r,E=e*o-i*r,C=e*l-s*r,x=n*o-i*a,y=n*l-s*a,b=i*l-s*o,A=c*g-u*m,_=c*v-d*m,S=c*p-h*m,L=u*v-d*g,R=u*p-h*g,P=d*p-h*v,G=f*P-E*R+C*L+x*S-y*_+b*A;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/G;return t[0]=(a*P-o*R+l*L)*I,t[1]=(i*R-n*P-s*L)*I,t[2]=(g*b-v*y+p*x)*I,t[3]=(d*y-u*b-h*x)*I,t[4]=(o*S-r*P-l*_)*I,t[5]=(e*P-i*S+s*_)*I,t[6]=(v*C-m*b-p*E)*I,t[7]=(c*b-d*C+h*E)*I,t[8]=(r*R-a*S+l*A)*I,t[9]=(n*S-e*R-s*A)*I,t[10]=(m*y-g*C+p*f)*I,t[11]=(u*C-c*y-h*f)*I,t[12]=(a*_-r*L-o*A)*I,t[13]=(e*L-n*_+i*A)*I,t[14]=(g*E-m*x-v*f)*I,t[15]=(c*x-u*E+d*f)*I,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,c=r+r,u=a+a,d=s*l,h=s*c,m=s*u,g=r*c,v=r*u,p=a*u,f=o*l,E=o*c,C=o*u,{x,y,z:b}=n;return i[0]=(1-(g+p))*x,i[1]=(h+C)*x,i[2]=(m-E)*x,i[3]=0,i[4]=(h-C)*y,i[5]=(1-(d+p))*y,i[6]=(v+f)*y,i[7]=0,i[8]=(m+E)*b,i[9]=(v-f)*b,i[10]=(1-(d+g))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Ii.set(i[0],i[1],i[2]).length(),a=Ii.set(i[4],i[5],i[6]).length(),o=Ii.set(i[8],i[9],i[10]).length();if(s<0)r=-r;hn.copy(this);let l=1/r,c=1/a,u=1/o;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=c,hn.elements[5]*=c,hn.elements[6]*=c,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i),m,g;if(o)m=s/(r-s),g=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),h=-(n+i)/(n-i),m,g;if(o)m=1/(r-s),g=r/(r-s);else if(a===2000)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Ii=new k,hn=new _e,x4=new k(0,0,0),y4=new k(1,1,1),qn=new k,j0=new k,Je=new k,V2=new _e,W2=new sn;class Nn{constructor(t=0,e=0,n=0,i=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],u=i[2],d=i[6],h=i[10];switch(e){case"XYZ":if(this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Yt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,h),this._z=Math.atan2(o,l);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(d,h),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Yt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,h);break;case"XZY":if(this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,h),this._y=0;break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return V2.makeRotationFromQuaternion(t),this.setFromRotationMatrix(V2,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return W2.setFromEuler(this),this.setFromQuaternion(W2,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class R1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var v4=0,X2=new k,Li=new sn,Rn=new _e,$0=new k,p0=new k,M4=new k,b4=new sn,q2=new k(1,0,0),Y2=new k(0,1,0),Z2=new k(0,0,1),J2={type:"added"},S4={type:"removed"},Di={type:"childadded",child:null},os={type:"childremoved",child:null};class Ce extends bn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:v4++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();let t=new k,e=new Nn,n=new sn,i=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _e},normalMatrix:{value:new zt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new R1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.multiply(Li),this}rotateOnWorldAxis(t,e){return Li.setFromAxisAngle(t,e),this.quaternion.premultiply(Li),this}rotateX(t){return this.rotateOnAxis(q2,t)}rotateY(t){return this.rotateOnAxis(Y2,t)}rotateZ(t){return this.rotateOnAxis(Z2,t)}translateOnAxis(t,e){return X2.copy(t).applyQuaternion(this.quaternion),this.position.add(X2.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(q2,t)}translateY(t){return this.translateOnAxis(Y2,t)}translateZ(t){return this.translateOnAxis(Z2,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)$0.copy(t);else $0.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),p0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Rn.lookAt(p0,$0,this.up);else Rn.lookAt($0,p0,this.up);if(this.quaternion.setFromRotationMatrix(Rn),i)Rn.extractRotation(i.matrixWorld),Li.setFromRotationMatrix(Rn),this.quaternion.premultiply(Li.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Ft("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(J2),Di.child=t,this.dispatchEvent(Di),Di.child=null;else Ft("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(S4),os.child=t,this.dispatchEvent(os),os.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(J2),Di.child=t,this.dispatchEvent(Di),Di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p0,t,M4),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p0,b4,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null)i.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let u=o[l];s(t.shapes,u)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),u=r(t.shapes),d=r(t.skeletons),h=r(t.animations),m=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(u.length>0)n.shapes=u;if(d.length>0)n.skeletons=d;if(h.length>0)n.animations=h;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ce.DEFAULT_UP=new k(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $n extends Ce{constructor(){super();this.isGroup=!0,this.type="Group"}}var w4={type:"move"};class R0{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let g of t.hand.values()){let v=e.getJointPose(g,n),p=this._getHandJoint(l,g);if(v!==null)p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius;p.visible=v!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=0.02,m=0.005;if(l.inputState.pinching&&d>h+m)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=h-m)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(w4)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var lo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},K0={h:0,s:0,l:0};function ls(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=wr(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ls(r,s,t+0.3333333333333333),this.g=ls(r,s,t),this.b=ls(r,s,t-0.3333333333333333)}return Jt.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=lo[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Ut("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Dn(t.r),this.g=Dn(t.g),this.b=Dn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return Jt.workingToColorSpace(Ne.copy(this),t),Math.round(Yt(Ne.r*255,0,255))*65536+Math.round(Yt(Ne.g*255,0,255))*256+Math.round(Yt(Ne.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ne.copy(this),e);let{r:n,g:i,b:s}=Ne,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let u=r-a;switch(l=c<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t="srgb"){Jt.workingToColorSpace(Ne.copy(this),t);let{r:e,g:n,b:i}=Ne;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(K0);let n=y0(Yn.h,K0.h,e),i=y0(Yn.s,K0.s,e),s=y0(Yn.l,K0.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ne=new Vt;Vt.NAMES=lo;class C1 extends Ce{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){if(super.copy(t,e),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var un=new k,Cn=new k,cs=new k,Pn=new k,Ni=new k,Ui=new k,j2=new k,hs=new k,us=new k,ds=new k,fs=new xe,ps=new xe,ms=new xe;class nn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){un.subVectors(i,e),Cn.subVectors(n,e),cs.subVectors(t,e);let r=un.dot(un),a=un.dot(Cn),o=un.dot(cs),l=Cn.dot(Cn),c=Cn.dot(cs),u=r*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*o-a*c)*d,m=(r*c-a*o)*d;return s.set(1-h-m,m,h)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Pn)===null)return!1;return Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Pn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Pn.x),o.addScaledVector(r,Pn.y),o.addScaledVector(a,Pn.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return fs.setScalar(0),ps.setScalar(0),ms.setScalar(0),fs.fromBufferAttribute(t,e),ps.fromBufferAttribute(t,n),ms.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(fs,s.x),r.addScaledVector(ps,s.y),r.addScaledVector(ms,s.z),r}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Cn.subVectors(t,e),un.cross(Cn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),un.cross(Cn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;Ni.subVectors(i,n),Ui.subVectors(s,n),hs.subVectors(t,n);let o=Ni.dot(hs),l=Ui.dot(hs);if(o<=0&&l<=0)return e.copy(n);us.subVectors(t,i);let c=Ni.dot(us),u=Ui.dot(us);if(c>=0&&u<=c)return e.copy(i);let d=o*u-c*l;if(d<=0&&o>=0&&c<=0)return r=o/(o-c),e.copy(n).addScaledVector(Ni,r);ds.subVectors(t,s);let h=Ni.dot(ds),m=Ui.dot(ds);if(m>=0&&h<=m)return e.copy(s);let g=h*l-o*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ui,a);let v=c*m-h*u;if(v<=0&&u-c>=0&&h-m>=0)return j2.subVectors(s,i),a=(u-c)/(u-c+(h-m)),e.copy(i).addScaledVector(j2,a);let p=1/(v+g+d);return r=g*p,a=d*p,e.copy(n).addScaledVector(Ni,r).addScaledVector(Ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class mi{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,dn);else dn.fromBufferAttribute(s,r);dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Q0.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Q0.copy(n.boundingBox)}Q0.applyMatrix4(t.matrixWorld),this.union(Q0)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(m0),t1.subVectors(this.max,m0),Fi.subVectors(t.a,m0),Oi.subVectors(t.b,m0),Bi.subVectors(t.c,m0),Zn.subVectors(Oi,Fi),Jn.subVectors(Bi,Oi),si.subVectors(Fi,Bi);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-si.z,si.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,si.z,0,-si.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-si.y,si.x,0];if(!gs(e,Fi,Oi,Bi,t1))return!1;if(e=[1,0,0,0,1,0,0,0,1],!gs(e,Fi,Oi,Bi,t1))return!1;return e1.crossVectors(Zn,Jn),e=[e1.x,e1.y,e1.z],gs(e,Fi,Oi,Bi,t1)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(dn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var In=[new k,new k,new k,new k,new k,new k,new k,new k],dn=new k,Q0=new mi,Fi=new k,Oi=new k,Bi=new k,Zn=new k,Jn=new k,si=new k,m0=new k,t1=new k,e1=new k,ri=new k;function gs(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){ri.fromArray(t,r);let o=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),l=e.dot(ri),c=n.dot(ri),u=i.dot(ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var we=new k,n1=new Ot,E4=0;class Fe extends bn{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E4++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)n1.fromBufferAttribute(this,e),n1.applyMatrix3(t),this.setXY(e,n1.x,n1.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=Vi(n,this.array);return n}setComponent(t,e,n){if(this.normalized)n=ke(n,this.array);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=Vi(e,this.array);return e}setX(t,e){if(this.normalized)e=ke(e,this.array);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=Vi(e,this.array);return e}setY(t,e){if(this.normalized)e=ke(e,this.array);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=Vi(e,this.array);return e}setZ(t,e){if(this.normalized)e=ke(e,this.array);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=Vi(e,this.array);return e}setW(t,e){if(this.normalized)e=ke(e,this.array);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=ke(e,this.array),n=ke(n,this.array);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=ke(e,this.array),n=ke(n,this.array),i=ke(i,this.array),s=ke(s,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}}class P1 extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class I1 extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fn extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}}var A4=new mi,g0=new k,_s=new k;class C0{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else A4.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;g0.subVectors(t,this.center);let e=g0.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(g0,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else _s.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(g0.copy(t.center).add(_s)),this.expandByPoint(g0.copy(t.center).sub(_s));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var T4=0,en=new _e,xs=new Ce,zi=new k,je=new mi,_0=new mi,Re=new k;class rn extends bn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T4++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new(($3(t))?I1:P1)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return xs.lookAt(t),xs.updateMatrix(),this.applyMatrix4(xs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new fn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new mi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(je.setFromBufferAttribute(s),this.morphTargetsRelative)Re.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Re);else this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new C0;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(_0.setFromBufferAttribute(a),this.morphTargetsRelative)Re.addVectors(je.min,_0.min),je.expandByPoint(Re),Re.addVectors(je.max,_0.max),je.expandByPoint(Re);else je.expandByPoint(_0.min),je.expandByPoint(_0.max)}je.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Re.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Re.fromBufferAttribute(a,l),o)zi.fromBufferAttribute(t,l),Re.add(zi);i=Math.max(i,n.distanceToSquared(Re))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Fe(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[];for(let A=0;A<n.count;A++)a[A]=new k,o[A]=new k;let l=new k,c=new k,u=new k,d=new Ot,h=new Ot,m=new Ot,g=new k,v=new k;function p(A,_,S){l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,S),d.fromBufferAttribute(s,A),h.fromBufferAttribute(s,_),m.fromBufferAttribute(s,S),c.sub(l),u.sub(l),h.sub(d),m.sub(d);let L=1/(h.x*m.y-m.x*h.y);if(!isFinite(L))return;g.copy(c).multiplyScalar(m.y).addScaledVector(u,-h.y).multiplyScalar(L),v.copy(u).multiplyScalar(h.x).addScaledVector(c,-m.x).multiplyScalar(L),a[A].add(g),a[_].add(g),a[S].add(g),o[A].add(v),o[_].add(v),o[S].add(v)}let f=this.groups;if(f.length===0)f=[{start:0,count:t.count}];for(let A=0,_=f.length;A<_;++A){let S=f[A],{start:L,count:R}=S;for(let P=L,G=L+R;P<G;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let E=new k,C=new k,x=new k,y=new k;function b(A){x.fromBufferAttribute(i,A),y.copy(x);let _=a[A];E.copy(_),E.sub(x.multiplyScalar(x.dot(_))).normalize(),C.crossVectors(y,_);let L=C.dot(o[A])<0?-1:1;r.setXYZW(A,E.x,E.y,E.z,L)}for(let A=0,_=f.length;A<_;++A){let S=f[A],{start:L,count:R}=S;for(let P=L,G=L+R;P<G;P+=3)b(t.getX(P+0)),b(t.getX(P+1)),b(t.getX(P+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let i=new k,s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k;if(t)for(let d=0,h=t.count;d<h;d+=3){let m=t.getX(d+0),g=t.getX(d+1),v=t.getX(d+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),a.add(c),o.add(c),l.add(c),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,h=e.count;d<h;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),u.subVectors(i,s),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:u}=a,d=new l.constructor(o.length*c),h=0,m=0;for(let g=0,v=o.length;g<v;g++){if(a.isInterleavedBufferAttribute)h=o[g]*a.data.stride+a.offset;else h=o[g]*c;for(let p=0;p<c;p++)d[m++]=l[h++]}return new Fe(d,c,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new rn,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=t(d,n);o.push(h)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],u=s[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var ys=new k,R4=new k,C4=new zt;class We{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ys.subVectors(n,e).cross(R4.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ys),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C4.getNormalMatrix(t),i=this.coplanarPoint(ys).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var P4=0;class gi extends bn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:P4++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Vt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessRange=t.iridescenceThicknessRange;if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new We().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ot().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale);if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Ln=new k,vs=new k,i1=new k,s1=new k;class P0{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){vs.copy(t).add(e).multiplyScalar(0.5),i1.copy(e).sub(t).normalize(),s1.copy(this.origin).sub(vs);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(i1),a=s1.dot(this.direction),o=-s1.dot(i1),l=s1.lengthSq(),c=Math.abs(1-r*r),u,d,h,m;if(c>0)if(u=r*o-a,d=r*a-o,m=s*c,u>=0)if(d>=-m)if(d<=m){let g=1/c;u*=g,d*=g,h=u*(u+r*d+2*a)+d*(r*u+d+2*o)+l}else d=s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else d=-s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;else if(d<=-m)u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else if(d<=m)u=0,d=Math.min(Math.max(-s,-o),s),h=d*(d+2*o)+l;else u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),h=-u*u+d*(d+2*o)+l;else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),h=-u*u+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(vs).addScaledVector(i1,d);return h}intersectSphere(t,e){if(t.radius<0)return null;Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(t.min.z-d.z)*u,o=(t.max.z-d.z)*u;else a=(t.max.z-d.z)*u,o=(t.min.z-d.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,u=t.x-r.x,d=t.y-r.y,h=t.z-r.z,m=e.x-r.x,g=e.y-r.y,v=e.z-r.z,p=n.x-r.x,f=n.y-r.y,E=n.z-r.z,C=Math.abs(o),x=Math.abs(l),y=Math.abs(c),b,A,_,S,L,R,P,G,I,O,W,z;if(C>=x&&C>=y)if(_=o,R=u,I=m,z=p,o>=0)b=l,A=c,S=d,L=h,P=g,G=v,O=f,W=E;else b=c,A=l,S=h,L=d,P=v,G=g,O=E,W=f;else if(x>=y)if(_=l,R=d,I=g,z=f,l>=0)b=c,A=o,S=h,L=u,P=v,G=m,O=E,W=p;else b=o,A=c,S=u,L=h,P=m,G=v,O=p,W=E;else if(_=c,R=h,I=v,z=E,c>=0)b=o,A=l,S=u,L=d,P=m,G=g,O=p,W=f;else b=l,A=o,S=d,L=u,P=g,G=m,O=f,W=p;if(_===0)return null;let nt=b/_,X=A/_,tt=1/_,Z=S-nt*R,at=L-X*R,rt=P-nt*I,Lt=G-X*I,Tt=O-nt*z,Y=W-X*z,B=Tt*Lt-Y*rt,q=Z*Y-at*Tt,ot=rt*at-Lt*Z;if(i){if(B<0||q<0||ot<0)return null}else if((B<0||q<0||ot<0)&&(B>0||q>0||ot>0))return null;let ht=B+q+ot;if(ht===0)return null;let ft=tt*(B*R+q*I+ot*z);if(ht>0?ft<0:ft>0)return null;return this.at(ft/ht,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class L1 extends gi{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var $2=new _e,ai=new P0,r1=new C0,K2=new k,a1=new k,o1=new k,l1=new k,Ms=new k,c1=new k,Q2=new k,h1=new k;class Ke extends Ce{constructor(t=new rn,e=new L1){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){c1.set(0,0,0);for(let o=0,l=s.length;o<l;o++){let c=a[o],u=s[o];if(c===0)continue;if(Ms.fromBufferAttribute(u,t),r)c1.addScaledVector(Ms,c);else c1.addScaledVector(Ms.sub(e),c)}e.add(c1)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(r1.copy(n.boundingSphere),r1.applyMatrix4(s),ai.copy(t.ray).recast(t.near),r1.containsPoint(ai.origin)===!1){if(ai.intersectSphere(r1,K2)===null)return;if(ai.origin.distanceToSquared(K2)>(t.far-t.near)**2)return}if($2.copy(s).invert(),ai.copy(t.ray).applyMatrix4($2),n.boundingBox!==null){if(ai.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,ai)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,u=s.attributes.normal,{groups:d,drawRange:h}=s;if(a!==null)if(Array.isArray(r))for(let m=0,g=d.length;m<g;m++){let v=d[m],p=r[v.materialIndex],f=Math.max(v.start,h.start),E=Math.min(a.count,Math.min(v.start+v.count,h.start+h.count));for(let C=f,x=E;C<x;C+=3){let y=a.getX(C),b=a.getX(C+1),A=a.getX(C+2);if(i=u1(this,p,t,n,l,c,u,y,b,A),i)i.faceIndex=Math.floor(C/3),i.face.materialIndex=v.materialIndex,e.push(i)}}else{let m=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let v=m,p=g;v<p;v+=3){let f=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);if(i=u1(this,r,t,n,l,c,u,f,E,C),i)i.faceIndex=Math.floor(v/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=d.length;m<g;m++){let v=d[m],p=r[v.materialIndex],f=Math.max(v.start,h.start),E=Math.min(o.count,Math.min(v.start+v.count,h.start+h.count));for(let C=f,x=E;C<x;C+=3){let y=C,b=C+1,A=C+2;if(i=u1(this,p,t,n,l,c,u,y,b,A),i)i.faceIndex=Math.floor(C/3),i.face.materialIndex=v.materialIndex,e.push(i)}}else{let m=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let v=m,p=g;v<p;v+=3){let f=v,E=v+1,C=v+2;if(i=u1(this,r,t,n,l,c,u,f,E,C),i)i.faceIndex=Math.floor(v/3),e.push(i)}}}}function I4(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;h1.copy(o),h1.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(h1);if(c<n.near||c>n.far)return null;return{distance:c,point:h1.clone(),object:t}}function u1(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,a1),t.getVertexPosition(l,o1),t.getVertexPosition(c,l1);let u=I4(t,e,n,i,a1,o1,l1,Q2);if(u){let d=new k;if(nn.getBarycoord(Q2,a1,o1,l1,d),s)u.uv=nn.getInterpolatedAttribute(s,o,l,c,d,new Ot);if(r)u.uv1=nn.getInterpolatedAttribute(r,o,l,c,d,new Ot);if(a){if(u.normal=nn.getInterpolatedAttribute(a,o,l,c,d,new k),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let h={a:o,b:l,c,normal:new k,materialIndex:0};nn.getNormal(a1,o1,l1,h.normal),u.face=h,u.barycoord=d}return u}class Cr extends Ue{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,u,d){super(null,r,a,o,l,c,i,s,u,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var oi=new C0,L4=new Ot(0.5,0.5),d1=new k;class I0{constructor(t=new We,e=new We,n=new We,i=new We,s=new We,r=new We){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],m=s[8],g=s[9],v=s[10],p=s[11],f=s[12],E=s[13],C=s[14],x=s[15];if(i[0].setComponents(l-r,h-c,p-m,x-f).normalize(),i[1].setComponents(l+r,h+c,p+m,x+f).normalize(),i[2].setComponents(l+a,h+u,p+g,x+E).normalize(),i[3].setComponents(l-a,h-u,p-g,x-E).normalize(),n)i[4].setComponents(o,d,v,C).normalize(),i[5].setComponents(l-o,h-d,p-v,x-C).normalize();else if(i[4].setComponents(l-o,h-d,p-v,x-C).normalize(),e===2000)i[5].setComponents(l+o,h+d,p+v,x+C).normalize();else if(e===2001)i[5].setComponents(o,d,v,C).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(t){oi.center.set(0,0,0);let e=L4.distanceTo(t.center);return oi.radius=0.7071067811865476+e,oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(d1.x=i.normal.x>0?t.max.x:t.min.x,d1.y=i.normal.y>0?t.max.y:t.min.y,d1.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(d1)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class D1 extends Ue{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _i extends Ue{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new T0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Pr extends _i{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l);this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class N1 extends Ue{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Qi extends rn{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],u=[],d=0,h=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new fn(l,3)),this.setAttribute("normal",new fn(c,3)),this.setAttribute("uv",new fn(u,2));function m(g,v,p,f,E,C,x,y,b,A,_){let S=C/b,L=x/A,R=C/2,P=x/2,G=y/2,I=b+1,O=A+1,W=0,z=0,nt=new k;for(let X=0;X<O;X++){let tt=X*L-P;for(let Z=0;Z<I;Z++){let at=Z*S-R;nt[g]=at*f,nt[v]=tt*E,nt[p]=G,l.push(nt.x,nt.y,nt.z),nt[g]=0,nt[v]=0,nt[p]=y>0?1:-1,c.push(nt.x,nt.y,nt.z),u.push(Z/b),u.push(1-X/A),W+=1}}for(let X=0;X<A;X++)for(let tt=0;tt<b;tt++){let Z=d+tt+I*X,at=d+tt+I*(X+1),rt=d+(tt+1)+I*(X+1),Lt=d+(tt+1)+I*X;o.push(Z,at,Lt),o.push(at,rt,Lt),z+=6}a.addGroup(h,z,_),h+=z,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class L0 extends rn{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,u=t/a,d=e/o,h=[],m=[],g=[],v=[];for(let p=0;p<c;p++){let f=p*d-r;for(let E=0;E<l;E++){let C=E*u-s;m.push(C,-f,0),g.push(0,0,1),v.push(E/a),v.push(1-p/o)}}for(let p=0;p<o;p++)for(let f=0;f<a;f++){let E=f+l*p,C=f+l*(p+1),x=f+1+l*(p+1),y=f+1+l*p;h.push(E,C,y),h.push(C,x,y)}this.setIndex(h),this.setAttribute("position",new fn(m,3)),this.setAttribute("normal",new fn(g,3)),this.setAttribute("uv",new fn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new L0(t.width,t.height,t.widthSegments,t.heightSegments)}}function xi(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(ta(s))if(s.isRenderTargetTexture)Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(ta(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Oe(t){let e={};for(let n=0;n<t.length;n++){let i=xi(t[n]);for(let s in i)e[s]=i[s]}return e}function ta(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function D4(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ir(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return Jt.workingColorSpace}var co={clone:xi,merge:Oe},N4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends gi{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N4,this.fragmentShader=U4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xi(t.uniforms),this.uniformsGroups=D4(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new k().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new _e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Lr extends an{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class He extends gi{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class D0 extends He{constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+0.4*e)/(1-0.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){if(this._retroreflectivity>0!==t>0)this.version++;this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Dr extends gi{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Nr extends gi{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ki(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function bs(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class yi{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ur extends yi{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-e)/(i-e),g=m*m,v=g*m,p=-d*v+2*d*g-d*m,f=(1+d)*v+(-1.5-2*d)*g+(-0.5+d)*m+1,E=(-1-h)*v+(1.5+h)*g+0.5*m,C=h*v-h*g;for(let x=0;x!==a;++x)s[x]=p*r[c+x]+f*r[l+x]+E*r[o+x]+C*r[u+x];return s}}class Fr extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),u=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*u+r[o+d]*c;return s}}class Or extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Br extends yi{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(n-e)/(i-e),g=1-m;for(let v=0;v!==a;++v)s[v]=r[l+v]*g+r[o+v]*m;return s}let d=a*2,h=t-1;for(let m=0;m!==a;++m){let g=r[l+m],v=r[o+m],p=h*d+m*2,f=u[p],E=u[p+1],C=t*d+m*2,x=c[C],y=c[C+1],b=O4(n,e,f,x,i);s[m]=ho(b,g,E,y,v)}return s}}function ho(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function F4(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function O4(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=ho(r,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=F4(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class on{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ki(e,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ki(t.times,Array),values:ki(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(bs(t.settings))n.settings={inTangents:ki(t.settings.inTangents,Array),outTangents:ki(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Or(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ur(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Br(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(bs(this.settings))ea(this.settings.inTangents,t),ea(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Ft("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ft("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Ft("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){Ft("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(K3(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let u=a*n,d=u-n,h=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[d+m]||g!==e[h+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let u=a*n,d=r*n;for(let h=0;h!==n;++h)e[d+h]=e[u+h]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,bs(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function ea(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=2301;class vi extends on{constructor(t,e,n){super(t,e,n)}}vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=2300;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;class zr extends on{constructor(t,e,n,i){super(t,e,n,i)}}zr.prototype.ValueTypeName="color";class kr extends on{constructor(t,e,n,i){super(t,e,n,i)}}kr.prototype.ValueTypeName="number";class Gr extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)sn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class U1 extends on{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Gr(this.times,this.values,this.getValueSize(),t)}}U1.prototype.ValueTypeName="quaternion";U1.prototype.InterpolantFactoryMethodSmooth=void 0;class Mi extends on{constructor(t,e,n){super(t,e,n)}}Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=2300;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;class Hr extends on{constructor(t,e,n,i){super(t,e,n,i)}}Hr.prototype.ValueTypeName="vector";class Vr{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);if(u!==-1)l.splice(u,2);return this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],m=l[u+1];if(h.global)h.lastIndex=0;if(h.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var uo=new Vr;class Wr{constructor(t){if(this.manager=t!==void 0?t:uo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Wr.DEFAULT_MATERIAL_NAME="__DEFAULT";class F1 extends Ce{constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class O1 extends F1{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var Ss=new _e,na=new k,ia=new k;class Xr{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new I0,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;na.setFromMatrixPosition(t.matrixWorld),e.position.copy(na),ia.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ia),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ss.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ss,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Ss)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var f1=new k,p1=new sn,xn=new k;class B1 extends Ce{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(f1,p1,xn),xn.x===1&&xn.y===1&&xn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(f1,p1,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){if(super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(f1,p1,xn),xn.x===1&&xn.y===1&&xn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(f1,p1,xn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var jn=new k,sa=new Ot,ra=new Ot;class Ge extends B1{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(x0*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(x0*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){jn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,sa,ra),e.subVectors(ra,sa)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(x0*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class N0 extends B1{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class fo extends Xr{constructor(){super(new N0(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class t0 extends F1{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new fo}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var Gi=-90,Hi=1;class qr extends Ce{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ge(Gi,Hi,t,e);i.layers=this.layers,this.add(i);let s=new Ge(Gi,Hi,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Gi,Hi,t,e);r.layers=this.layers,this.add(r);let a=new Ge(Gi,Hi,t,e);a.layers=this.layers,this.add(a);let o=new Ge(Gi,Hi,t,e);o.layers=this.layers,this.add(o);let l=new Ge(Gi,Hi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;if(t.isWebGLRenderer===!0)v=t.state.buffers.depth.getReversed();else v=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),v&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),v&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(u,d,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Yr extends Ge{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}var Zr="\\[\\]\\.:\\/",B4=new RegExp("["+Zr+"]","g"),Jr="[^"+Zr+"]",z4="[^"+Zr.replace("\\.","")+"]",k4=/((?:WC+[\/:])*)/.source.replace("WC",Jr),G4=/(WCOD+)?/.source.replace("WCOD",z4),H4=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jr),V4=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jr),W4=new RegExp("^"+k4+G4+H4+V4+"$"),X4=["material","materials","bones","map"];class po{constructor(t,e,n){let i=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ne{constructor(t,e,n){this.path=e,this.parsedPath=n||ne.parseTrackName(e),this.node=ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new ne(t,e,n);else return new ne.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B4,"")}static parseTrackName(t){let e=W4.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(X4.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=ne.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ne.Composite=po;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kl=new Float32Array(1);class U0{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,0.000001,Math.PI-0.000001),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){if(this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class jr{static{jr.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}class z1 extends bn{constructor(t,e=null){super();this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(this.domElement!==null)this.disconnect();this.domElement=t}disconnect(){}dispose(){}update(){}}function $r(t,e,n,i){let s=q4(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function q4(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));if(typeof window<"u")if(window.__THREE__)Ut("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="186";function Fo(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Y4(t){let e=new WeakMap;function n(o,l){let{array:c,usage:u}=o,d=c.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=t.HALF_FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=t.HALF_FLOAT;else m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let{array:u,updateRanges:d}=l;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<d.length;m++){let g=d[h],v=d[m];if(v.start<=g.start+g.count+1)g.count=Math.max(g.count,v.start+v.count-g.start);else++h,d[h]=v}d.length=h+1;for(let m=0,g=d.length;m<g;m++){let v=d[m];t.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let l=e.get(o);if(l)t.deleteBuffer(l.buffer),e.delete(o)}function a(o,l){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let u=e.get(o);if(!u||u.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Z4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J4=`#ifdef USE_ALPHAHASH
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
#endif`,j4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t5=`#ifdef USE_AOMAP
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
#endif`,e5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n5=`#ifdef USE_BATCHING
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
#endif`,i5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o5=`#ifdef USE_IRIDESCENCE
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
#endif`,l5=`#ifdef USE_BUMPMAP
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
#endif`,c5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_5=`#define PI 3.141592653589793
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
} // validated`,x5=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y5=`vec3 transformedNormal = objectNormal;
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
#endif`,v5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w5="gl_FragColor = linearToOutputTexel( gl_FragColor );",E5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A5=`#ifdef USE_ENVMAP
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
#endif`,T5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,R5=`#ifdef USE_ENVMAP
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
#endif`,C5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,P5=`#ifdef USE_ENVMAP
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
#endif`,I5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U5=`#ifdef USE_GRADIENTMAP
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
}`,F5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z5=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k5=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X5=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,q5=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Y5=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Z5=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,J5=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j5=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,$5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t6=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e6=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n6=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i6=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s6=`#if defined( USE_POINTS_UV )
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
#endif`,r6=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a6=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o6=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l6=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c6=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h6=`#ifdef USE_MORPHTARGETS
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
#endif`,u6=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d6=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f6=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g6=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_6=`#ifdef USE_NORMALMAP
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
#endif`,x6=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y6=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v6=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M6=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b6=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S6=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w6=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E6=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A6=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T6=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R6=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C6=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,I6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L6=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D6=`float getShadowMask() {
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
}`,N6=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U6=`#ifdef USE_SKINNING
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
#endif`,F6=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O6=`#ifdef USE_SKINNING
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
#endif`,B6=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z6=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k6=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G6=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H6=`#ifdef USE_TRANSMISSION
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
#endif`,V6=`#ifdef USE_TRANSMISSION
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
#endif`,W6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Y6=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z6=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J6=`uniform sampler2D t2D;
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
}`,j6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$6=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q6=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t7=`#include <common>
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
}`,e7=`#if DEPTH_PACKING == 3200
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
}`,n7=`#define DISTANCE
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
}`,i7=`#define DISTANCE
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
}`,s7=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r7=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a7=`uniform float scale;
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
}`,o7=`uniform vec3 diffuse;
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
}`,l7=`#include <common>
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
}`,c7=`uniform vec3 diffuse;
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
}`,h7=`#define LAMBERT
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
}`,u7=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,d7=`#define MATCAP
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
}`,f7=`#define MATCAP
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
}`,p7=`#define NORMAL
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
}`,m7=`#define NORMAL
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
}`,g7=`#define PHONG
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
}`,_7=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,x7=`#define STANDARD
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
}`,y7=`#define STANDARD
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
}`,v7=`#define TOON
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
}`,M7=`#define TOON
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
}`,b7=`uniform float size;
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
}`,S7=`uniform vec3 diffuse;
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
}`,w7=`#include <common>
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
}`,E7=`uniform vec3 color;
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
}`,A7=`uniform float rotation;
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
}`,T7=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Z4,alphahash_pars_fragment:J4,alphamap_fragment:j4,alphamap_pars_fragment:$4,alphatest_fragment:K4,alphatest_pars_fragment:Q4,aomap_fragment:t5,aomap_pars_fragment:e5,batching_pars_vertex:n5,batching_vertex:i5,begin_vertex:s5,beginnormal_vertex:r5,bsdfs:a5,iridescence_fragment:o5,bumpmap_pars_fragment:l5,clipping_planes_fragment:c5,clipping_planes_pars_fragment:h5,clipping_planes_pars_vertex:u5,clipping_planes_vertex:d5,color_fragment:f5,color_pars_fragment:p5,color_pars_vertex:m5,color_vertex:g5,common:_5,cube_uv_reflection_fragment:x5,defaultnormal_vertex:y5,displacementmap_pars_vertex:v5,displacementmap_vertex:M5,emissivemap_fragment:b5,emissivemap_pars_fragment:S5,colorspace_fragment:w5,colorspace_pars_fragment:E5,envmap_fragment:A5,envmap_common_pars_fragment:T5,envmap_pars_fragment:R5,envmap_pars_vertex:C5,envmap_physical_pars_fragment:k5,envmap_vertex:P5,fog_vertex:I5,fog_pars_vertex:L5,fog_fragment:D5,fog_pars_fragment:N5,gradientmap_pars_fragment:U5,lightmap_pars_fragment:F5,lights_lambert_fragment:O5,lights_lambert_pars_fragment:B5,lights_pars_begin:z5,lights_toon_fragment:G5,lights_toon_pars_fragment:H5,lights_phong_fragment:V5,lights_phong_pars_fragment:W5,lights_physical_fragment:X5,lights_physical_pars_fragment:q5,lights_fragment_begin:Y5,lights_fragment_maps:Z5,lights_fragment_end:J5,lightprobes_pars_fragment:j5,logdepthbuf_fragment:$5,logdepthbuf_pars_fragment:K5,logdepthbuf_pars_vertex:Q5,logdepthbuf_vertex:t6,map_fragment:e6,map_pars_fragment:n6,map_particle_fragment:i6,map_particle_pars_fragment:s6,metalnessmap_fragment:r6,metalnessmap_pars_fragment:a6,morphinstance_vertex:o6,morphcolor_vertex:l6,morphnormal_vertex:c6,morphtarget_pars_vertex:h6,morphtarget_vertex:u6,normal_fragment_begin:d6,normal_fragment_maps:f6,normal_pars_fragment:p6,normal_pars_vertex:m6,normal_vertex:g6,normalmap_pars_fragment:_6,clearcoat_normal_fragment_begin:x6,clearcoat_normal_fragment_maps:y6,clearcoat_pars_fragment:v6,iridescence_pars_fragment:M6,opaque_fragment:b6,packing:S6,premultiplied_alpha_fragment:w6,project_vertex:E6,dithering_fragment:A6,dithering_pars_fragment:T6,roughnessmap_fragment:R6,roughnessmap_pars_fragment:C6,shadowmap_pars_fragment:P6,shadowmap_pars_vertex:I6,shadowmap_vertex:L6,shadowmask_pars_fragment:D6,skinbase_vertex:N6,skinning_pars_vertex:U6,skinning_vertex:F6,skinnormal_vertex:O6,specularmap_fragment:B6,specularmap_pars_fragment:z6,tonemapping_fragment:k6,tonemapping_pars_fragment:G6,transmission_fragment:H6,transmission_pars_fragment:V6,uv_pars_fragment:W6,uv_pars_vertex:X6,uv_vertex:q6,worldpos_vertex:Y6,background_vert:Z6,background_frag:J6,backgroundCube_vert:j6,backgroundCube_frag:$6,cube_vert:K6,cube_frag:Q6,depth_vert:t7,depth_frag:e7,distance_vert:n7,distance_frag:i7,equirect_vert:s7,equirect_frag:r7,linedashed_vert:a7,linedashed_frag:o7,meshbasic_vert:l7,meshbasic_frag:c7,meshlambert_vert:h7,meshlambert_frag:u7,meshmatcap_vert:d7,meshmatcap_frag:f7,meshnormal_vert:p7,meshnormal_frag:m7,meshphong_vert:g7,meshphong_frag:_7,meshphysical_vert:x7,meshphysical_frag:y7,meshtoon_vert:v7,meshtoon_frag:M7,points_vert:b7,points_frag:S7,shadow_vert:w7,shadow_frag:E7,sprite_vert:A7,sprite_frag:T7},gt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Ot(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},wn={basic:{uniforms:Oe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Oe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Oe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Oe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Oe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Oe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Oe([gt.points,gt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Oe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Oe([gt.common,gt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Oe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Oe([gt.sprite,gt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Oe([gt.common,gt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Oe([gt.lights,gt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};wn.physical={uniforms:Oe([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var k1={r:0,b:0,g:0},R7=new _e,Oo=new zt;Oo.set(-1,0,0,0,1,0,0,0,1);function C7(t,e,n,i,s,r){let a=new Vt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function m(E){let C=E.isScene===!0?E.background:null;if(C&&C.isTexture){let x=E.backgroundBlurriness>0;C=e.get(C,x)}return C}function g(E){let C=!1,x=m(E);if(x===null)p(a,o);else if(x&&x.isColor)p(x,1),C=!0;let y=t.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||C)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function v(E,C){let x=m(C);if(x&&(x.isCubeTexture||x.mapping===w0)){if(c===void 0)c=new Ke(new Qi(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:xi(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(R7.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Oo);if(c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==he,u!==x||d!==x.version||h!==t.toneMapping)c.material.needsUpdate=!0,u=x,d=x.version,h=t.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new Ke(new L0(2,2),new an({name:"BackgroundMaterial",uniforms:xi(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(x.colorSpace)!==he,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),u!==x||d!==x.version||h!==t.toneMapping)l.material.needsUpdate=!0,u=x,d=x.version,h=t.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function p(E,C){E.getRGB(k1,Ir(t)),n.buffers.color.setClear(k1.r,k1.g,k1.b,C,r)}function f(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return a},setClearColor:function(E,C=1){a.set(E),o=C,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,p(a,o)},render:g,addToRenderList:v,dispose:f}}function P7(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(R,P,G,I,O){let W=!1,z=d(R,I,G,P);if(r!==z)r=z,c(r.object);if(W=m(R,I,G,O),W)g(R,I,G,O);if(O!==null)e.update(O,t.ELEMENT_ARRAY_BUFFER);if(W||a){if(a=!1,x(R,P,G,I),O!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(O).buffer)}}function l(){return t.createVertexArray()}function c(R){return t.bindVertexArray(R)}function u(R){return t.deleteVertexArray(R)}function d(R,P,G,I){let O=I.wireframe===!0,W=i[P.id];if(W===void 0)W={},i[P.id]=W;let z=R.isInstancedMesh===!0?R.id:0,nt=W[z];if(nt===void 0)nt={},W[z]=nt;let X=nt[G.id];if(X===void 0)X={},nt[G.id]=X;let tt=X[O];if(tt===void 0)tt=h(l()),X[O]=tt;return tt}function h(R){let P=[],G=[],I=[];for(let O=0;O<n;O++)P[O]=0,G[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:I,object:R,attributes:{},index:null}}function m(R,P,G,I){let O=r.attributes,W=P.attributes,z=0,nt=G.getAttributes();for(let X in nt)if(nt[X].location>=0){let Z=O[X],at=W[X];if(at===void 0){if(X==="instanceMatrix"&&R.instanceMatrix)at=R.instanceMatrix;if(X==="instanceColor"&&R.instanceColor)at=R.instanceColor}if(Z===void 0)return!0;if(Z.attribute!==at)return!0;if(at&&Z.data!==at.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==I)return!0;return!1}function g(R,P,G,I){let O={},W=P.attributes,z=0,nt=G.getAttributes();for(let X in nt)if(nt[X].location>=0){let Z=W[X];if(Z===void 0){if(X==="instanceMatrix"&&R.instanceMatrix)Z=R.instanceMatrix;if(X==="instanceColor"&&R.instanceColor)Z=R.instanceColor}let at={};if(at.attribute=Z,Z&&Z.data)at.data=Z.data;O[X]=at,z++}r.attributes=O,r.attributesNum=z,r.index=I}function v(){let R=r.newAttributes;for(let P=0,G=R.length;P<G;P++)R[P]=0}function p(R){f(R,0)}function f(R,P){let G=r.newAttributes,I=r.enabledAttributes,O=r.attributeDivisors;if(G[R]=1,I[R]===0)t.enableVertexAttribArray(R),I[R]=1;if(O[R]!==P)t.vertexAttribDivisor(R,P),O[R]=P}function E(){let R=r.newAttributes,P=r.enabledAttributes;for(let G=0,I=P.length;G<I;G++)if(P[G]!==R[G])t.disableVertexAttribArray(G),P[G]=0}function C(R,P,G,I,O,W,z){if(z===!0)t.vertexAttribIPointer(R,P,G,O,W);else t.vertexAttribPointer(R,P,G,I,O,W)}function x(R,P,G,I){v();let O=I.attributes,W=G.getAttributes(),z=P.defaultAttributeValues;for(let nt in W){let X=W[nt];if(X.location>=0){let tt=O[nt];if(tt===void 0){if(nt==="instanceMatrix"&&R.instanceMatrix)tt=R.instanceMatrix;if(nt==="instanceColor"&&R.instanceColor)tt=R.instanceColor}if(tt!==void 0){let Z=tt.normalized,at=tt.itemSize,rt=e.get(tt);if(rt===void 0)continue;let{buffer:Lt,type:Tt,bytesPerElement:Y}=rt,B=Tt===t.INT||Tt===t.UNSIGNED_INT||tt.gpuType===Us;if(tt.isInterleavedBufferAttribute){let q=tt.data,ot=q.stride,ht=tt.offset;if(q.isInstancedInterleavedBuffer){for(let ft=0;ft<X.locationSize;ft++)f(X.location+ft,q.meshPerAttribute);if(R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=q.meshPerAttribute*q.count}else for(let ft=0;ft<X.locationSize;ft++)p(X.location+ft);t.bindBuffer(t.ARRAY_BUFFER,Lt);for(let ft=0;ft<X.locationSize;ft++)C(X.location+ft,at/X.locationSize,Tt,Z,ot*Y,(ht+at/X.locationSize*ft)*Y,B)}else{if(tt.isInstancedBufferAttribute){for(let q=0;q<X.locationSize;q++)f(X.location+q,tt.meshPerAttribute);if(R.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=tt.meshPerAttribute*tt.count}else for(let q=0;q<X.locationSize;q++)p(X.location+q);t.bindBuffer(t.ARRAY_BUFFER,Lt);for(let q=0;q<X.locationSize;q++)C(X.location+q,at/X.locationSize,Tt,Z,at*Y,at/X.locationSize*q*Y,B)}}else if(z!==void 0){let Z=z[nt];if(Z!==void 0)switch(Z.length){case 2:t.vertexAttrib2fv(X.location,Z);break;case 3:t.vertexAttrib3fv(X.location,Z);break;case 4:t.vertexAttrib4fv(X.location,Z);break;default:t.vertexAttrib1fv(X.location,Z)}}}}E()}function y(){S();for(let R in i){let P=i[R];for(let G in P){let I=P[G];for(let O in I){let W=I[O];for(let z in W)u(W[z].object),delete W[z];delete I[O]}}delete i[R]}}function b(R){if(i[R.id]===void 0)return;let P=i[R.id];for(let G in P){let I=P[G];for(let O in I){let W=I[O];for(let z in W)u(W[z].object),delete W[z];delete I[O]}}delete i[R.id]}function A(R){for(let P in i){let G=i[P];for(let I in G){let O=G[I];if(O[R.id]===void 0)continue;let W=O[R.id];for(let z in W)u(W[z].object),delete W[z];delete O[R.id]}}}function _(R){for(let P in i){let G=i[P],I=R.isInstancedMesh===!0?R.id:0,O=G[I];if(O===void 0)continue;for(let W in O){let z=O[W];for(let nt in z)u(z[nt].object),delete z[nt];delete O[W]}if(delete G[I],Object.keys(G).length===0)delete i[P]}}function S(){if(L(),a=!0,r===s)return;r=s,c(r.object)}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:L,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:E}}function I7(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,u){if(u===0)return;t.drawArraysInstanced(i,l,c,u),n.update(c,i,u)}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function L7(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){if(A!==Mn&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(A){let _=A===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(A!==mn&&A!==Un&&!_&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}if(A==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",u=l(c);if(u!==c)Ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u;let d=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");if(n.reversedDepthBuffer===!0&&h===!1)Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),E=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),C=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),y=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:E,maxVaryings:C,maxFragmentUniforms:x,maxSamples:y,samples:b}}function D7(t){let e=this,n=null,i=0,s=!1,r=!1,a=new We,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||i!==0||s;return s=h,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=u(d,h,0)},this.setState=function(d,h,m){let{clippingPlanes:g,clipIntersection:v,clipShadows:p}=d,f=t.get(d);if(!s||g===null||g.length===0||r&&!p)if(r)u(null);else c();else{let E=r?0:i,C=E*4,x=f.clippingState||null;l.value=x,x=u(g,h,C,m);for(let y=0;y!==C;++y)x[y]=n[y];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function u(d,h,m,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let f=m+v*4,E=h.matrixWorldInverse;if(o.getNormalMatrix(E),p===null||p.length<f)p=new Float32Array(f);for(let C=0,x=m;C!==v;++C,x+=4)a.copy(d[C]).applyMatrix4(E,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var n0=4,N7=6,U7=20,F7=256,F0=new N0,mo=new Vt,Kr=null,Qr=0,t2=0,e2=!1,O7=new k,bi=new k;class s2{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=O7}=s;Kr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),t2=this._renderer.getActiveMipmapLevel(),e2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o,a),e>0)this._blur(o,0,0,e);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=xo(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=_o(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._backgroundBox!==null)this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Kr,Qr,t2),this._renderer.xr.enabled=e2,t.scissorTest=!1,e0(t,0,0,t.width,t.height)}_fromTexture(t,e){if(t.mapping===ji||t.mapping===ci)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);Kr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),t2=this._renderer.getActiveMipmapLevel(),e2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:vn,format:Mn,colorSpace:xr,depthBuffer:!1},i=go(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=go(t,e,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=B7(s)),this._blurMaterial=k7(s,t,e),this._ggxMaterial=z7(s,t,e)}return i}_compileMaterial(t){let e=new Ke(new rn,t);this._renderer.compile(e,F0)}_sceneToCubeUV(t,e,n,i,s){let o=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,{autoClear:d,toneMapping:h}=u;if(u.getClearColor(mo),u.toneMapping=pn,u.autoClear=!1,u.state.buffers.depth.getReversed())u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null);if(this._backgroundBox===null)this._backgroundBox=new Ke(new Qi,new L1({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}));let g=this._backgroundBox,v=g.material,p=!1,f=t.background;if(f){if(f.isColor)v.color.copy(f),t.background=null,p=!0}else v.color.copy(mo),p=!0;for(let E=0;E<6;E++){let C=E%3;if(C===0)o.up.set(0,l[E],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+c[E],s.y,s.z);else if(C===1)o.up.set(0,0,l[E]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+c[E],s.z);else o.up.set(0,l[E],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+c[E]);let x=this._cubeSize;if(e0(i,C*x,E>2?x:0,x,x),u.setRenderTarget(i),p)u.render(g,o);u.render(t,o)}u.toneMapping=h,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ji||t.mapping===ci;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=xo();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=_o();let s=i?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;let a=s.uniforms;a.envMap.value=t;let o=this._cubeSize;e0(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(r,F0)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,a=this._lodMeshes[n];a.material=r;let o=r.uniforms,l=n/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-c*c),d=l*1.25,h=u*d,{_lodMax:m}=this,g=this._sizeLods[n],v=3*g*(n>m-n0?n-m+n0:0),p=4*(this._cubeSize-g);o.envMap.value=t.texture,o.roughness.value=h,o.mipInt.value=m-e,e0(s,v,p,3*g,2*g),i.setRenderTarget(s),i.render(a,F0),o.envMap.value=s.texture,o.roughness.value=0,o.mipInt.value=m-n,e0(t,v,p,3*g,2*g),i.setRenderTarget(t),i.render(a,F0)}_blur(t,e,n,i){let s=this._pingPongRenderTarget,r=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,n,r),this._blurPass(s,t,n,n,r)}_blurPass(t,e,n,i,s){let r=this._renderer,a=this._blurMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms;l.envMap.value=t.texture,l.sigma.value=s,l.mipInt.value=this._lodMax-n;let c=this._sizeLods[i],u=3*c*(i>this._lodMax-n0?i-this._lodMax+n0:0),d=4*(this._cubeSize-c);e0(e,u,d,3*c,2*c),r.setRenderTarget(e),r.render(o,F0)}}function B7(t){let e=[],n=[],i=t,s=t-n0+1+N7;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,m=3,g=new Float32Array(m*h*d),v=new Float32Array(m*h*d);for(let f=0;f<d;f++){let E=f%3*2/3-1,C=f>2?0:-1,x=[E,C,0,E+0.6666666666666666,C,0,E+0.6666666666666666,C+1,0,E,C,0,E+0.6666666666666666,C+1,0,E,C+1,0];g.set(x,m*h*f);for(let y=0;y<h;y++){let b=u[y*2]*2-1,A=u[y*2+1]*2-1;if(f===0)bi.set(1,A,b);else if(f===1)bi.set(-b,1,-A);else if(f===2)bi.set(-b,A,1);else if(f===3)bi.set(-1,A,-b);else if(f===4)bi.set(-b,-1,A);else bi.set(b,A,-1);bi.toArray(v,(f*h+y)*m)}}let p=new rn;if(p.setAttribute("position",new Fe(g,m)),p.setAttribute("outputDirection",new Fe(v,m)),n.push(new Ke(p,null)),i>n0)i--}return{lodMeshes:n,sizeLods:e}}function go(t,e,n){let i=new $e(t,e,n);return i.texture.mapping=w0,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function e0(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function z7(t,e,n){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:F7,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:H1(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function k7(t,e,n){return new an({name:"SphericalGaussianBlur",defines:{SAMPLES:U7,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:H1(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function _o(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:H1(),fragmentShader:`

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
		`,blending:yn,depthTest:!1,depthWrite:!1})}function xo(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:H1(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yn,depthTest:!1,depthWrite:!1})}function H1(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class o2 extends $e{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new D1(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qi(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:yn});s.uniforms.tEquirect.value=e;let r=new Ke(i,s),a=e.minFilter;if(e.minFilter===hi)e.minFilter=qe;return new qr(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}function G7(t){let e=new WeakMap,n=new WeakMap,i=null;function s(h,m=!1){if(h===null||h===void 0)return null;if(m)return a(h);return r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===m1||m===g1)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new o2(g.height);return v.fromEquirectangularTexture(t,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let m=h.mapping,g=m===m1||m===g1,v=m===ji||m===ci;if(g||v){let p=n.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f){if(i===null)i=new s2(t);return p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),p.texture}else if(p!==void 0)return p.texture;else{let E=h.image;if(g&&E&&E.height>0||v&&E&&l(E)){if(i===null)i=new s2(t);return p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,n.set(h,p),h.addEventListener("dispose",u),p.texture}else return null}}}return h}function o(h,m){if(m===m1)h.mapping=ji;else if(m===g1)h.mapping=ci;return h}function l(h){let m=0,g=6;for(let v=0;v<g;v++)if(h[v]!==void 0)m++;return m===g}function c(h){let m=h.target;m.removeEventListener("dispose",c);let g=e.get(m);if(g!==void 0)e.delete(m),g.dispose()}function u(h){let m=h.target;m.removeEventListener("dispose",u);let g=n.get(m);if(g!==void 0)n.delete(m),g.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function H7(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)li("WebGLRenderer: "+i+" extension not supported.");return s}}}function V7(t,e,n,i){let s={},r=new WeakMap;function a(d){let h=d.target;if(h.index!==null)e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let m=r.get(h);if(m)e.remove(m),r.delete(h);if(i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0)delete h._maxInstanceCount;n.memory.geometries--}function o(d,h){if(s[h.id]===!0)return h;return h.addEventListener("dispose",a),s[h.id]=!0,n.memory.geometries++,h}function l(d){let h=d.attributes;for(let m in h)e.update(h[m],t.ARRAY_BUFFER)}function c(d){let h=[],m=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(m!==null){let E=m.array;v=m.version;for(let C=0,x=E.length;C<x;C+=3){let y=E[C+0],b=E[C+1],A=E[C+2];h.push(y,b,b,A,A,y)}}else{let E=g.array;v=g.version;for(let C=0,x=E.length/3-1;C<x;C+=3){let y=C+0,b=C+1,A=C+2;h.push(y,b,b,A,A,y)}}let p=new(g.count>=65535?I1:P1)(h,1);p.version=v;let f=r.get(d);if(f)e.remove(f);r.set(d,p)}function u(d){let h=r.get(d);if(h){let m=d.index;if(m!==null){if(h.version<m.version)c(d)}}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function W7(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){t.drawElements(i,h,r,d*a),n.update(h,i,1)}function c(d,h,m){if(m===0)return;t.drawElementsInstanced(i,h,r,d*a,m),n.update(h,i,m)}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,m);let v=0;for(let p=0;p<m;p++)v+=h[p];n.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function X7(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function q7(t,e,n){let i=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};if(h!==void 0)h.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],C=0;if(m===!0)C=1;if(g===!0)C=2;if(v===!0)C=3;let x=o.attributes.position.count*C,y=1;if(x>e.maxTextureSize)y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize;let b=new Float32Array(x*y*4*d),A=new T1(b,x,y,d);A.type=Un,A.needsUpdate=!0;let _=C*4;for(let L=0;L<d;L++){let R=p[L],P=f[L],G=E[L],I=x*y*4*L;for(let O=0;O<R.count;O++){let W=O*_;if(m===!0)s.fromBufferAttribute(R,O),b[I+W+0]=s.x,b[I+W+1]=s.y,b[I+W+2]=s.z,b[I+W+3]=0;if(g===!0)s.fromBufferAttribute(P,O),b[I+W+4]=s.x,b[I+W+5]=s.y,b[I+W+6]=s.z,b[I+W+7]=0;if(v===!0)s.fromBufferAttribute(G,O),b[I+W+8]=s.x,b[I+W+9]=s.y,b[I+W+10]=s.z,b[I+W+11]=G.itemSize===4?s.w:1}}h={count:d,texture:A,size:new Ot(x,y)},i.set(o,h),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:r}}function Y7(t,e,n,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u)e.update(h),r.set(h,u);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==u){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,u)}}if(c.isSkinnedMesh){let m=c.skeleton;if(r.get(m)!==u)m.update(),r.set(m,u)}return h}function o(){r=new WeakMap}function l(c){let u=c.target;if(u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null)n.remove(u.instanceColor)}return{update:a,dispose:o}}var Z7={[Cs]:"LINEAR_TONE_MAPPING",[Ps]:"REINHARD_TONE_MAPPING",[Is]:"CINEON_TONE_MAPPING",[S0]:"ACES_FILMIC_TONE_MAPPING",[Ds]:"AGX_TONE_MAPPING",[Ns]:"NEUTRAL_TONE_MAPPING",[Ls]:"CUSTOM_TONE_MAPPING"};function J7(t,e,n,i,s,r){let a=new $e(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new rn;c.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new fn([0,2,0,0,2,0],2));let u=new Lr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(c,u),h=new N0(-1,1,1,-1,0,1),m=null,g=null,v=!1,p,f=null,E=[],C=!1;this.setSize=function(x,y){if(a.setSize(x,y),o!==null)o.setSize(x,y);if(l!==null)l.setSize(x,y);for(let b=0;b<E.length;b++){let A=E[b];if(A.setSize)A.setSize(x,y)}},this.setEffects=function(x){E=x,C=E.length>0&&E[0].isRenderPass===!0;let{width:y,height:b}=a;if(E.length>0&&o===null)o=new $e(y,b,{type:vn,depthBuffer:!1,stencilBuffer:!1}),l=new $e(y,b,{type:vn,depthBuffer:!1,stencilBuffer:!1});for(let A=0;A<E.length;A++){let _=E[A];if(_.setSize)_.setSize(y,b)}},this.begin=function(x,y){if(v)return!1;if(x.toneMapping===pn&&E.length===0)return!1;if(f=y,y!==null){let{width:b,height:A}=y;if(a.width!==b||a.height!==A)this.setSize(b,A)}if(C===!1)x.setRenderTarget(a);return p=x.toneMapping,x.toneMapping=pn,!0},this.hasRenderPass=function(){return C},this.end=function(x,y){x.toneMapping=p,v=!0;let b=a,A=o;for(let _=0;_<E.length;_++){let S=E[_];if(S.enabled===!1)continue;if(S.render(x,A,b,y),S.needsSwap!==!1)b=A,A=A===o?l:o}if(m!==x.outputColorSpace||g!==x.toneMapping){if(m=x.outputColorSpace,g=x.toneMapping,u.defines={},Jt.getTransfer(m)===he)u.defines.SRGB_TRANSFER="";let _=Z7[g];if(_)u.defines[_]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,x.setRenderTarget(f),x.render(d,h),f=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();c.dispose(),u.dispose()}}var Bo=new Ue,r2=new _i(1,1),zo=new T1,ko=new Rr,Go=new D1,yo=[],vo=[],Mo=new Float32Array(16),bo=new Float32Array(9),So=new Float32Array(4);function i0(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=yo[s];if(r===void 0)r=new Float32Array(s),yo[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Ee(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ae(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function V1(t,e){let n=vo[e];if(n===void 0)n=new Int32Array(e),vo[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function j7(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function $7(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ee(n,e))return;t.uniform2fv(this.addr,e),Ae(n,e)}}function K7(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Ee(n,e))return;t.uniform3fv(this.addr,e),Ae(n,e)}}function Q7(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ee(n,e))return;t.uniform4fv(this.addr,e),Ae(n,e)}}function t8(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ee(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ae(n,e)}else{if(Ee(n,i))return;So.set(i),t.uniformMatrix2fv(this.addr,!1,So),Ae(n,i)}}function e8(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ee(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ae(n,e)}else{if(Ee(n,i))return;bo.set(i),t.uniformMatrix3fv(this.addr,!1,bo),Ae(n,i)}}function n8(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ee(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ae(n,e)}else{if(Ee(n,i))return;Mo.set(i),t.uniformMatrix4fv(this.addr,!1,Mo),Ae(n,i)}}function i8(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function s8(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ee(n,e))return;t.uniform2iv(this.addr,e),Ae(n,e)}}function r8(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ee(n,e))return;t.uniform3iv(this.addr,e),Ae(n,e)}}function a8(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ee(n,e))return;t.uniform4iv(this.addr,e),Ae(n,e)}}function o8(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function l8(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ee(n,e))return;t.uniform2uiv(this.addr,e),Ae(n,e)}}function c8(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ee(n,e))return;t.uniform3uiv(this.addr,e),Ae(n,e)}}function h8(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ee(n,e))return;t.uniform4uiv(this.addr,e),Ae(n,e)}}function u8(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r2.compareFunction=n.isReversedDepthBuffer()?A1:E1,r=r2;else r=Bo;n.setTexture2D(e||r,s)}function d8(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||ko,s)}function f8(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(e||Go,s)}function p8(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||zo,s)}function m8(t){switch(t){case 5126:return j7;case 35664:return $7;case 35665:return K7;case 35666:return Q7;case 35674:return t8;case 35675:return e8;case 35676:return n8;case 5124:case 35670:return i8;case 35667:case 35671:return s8;case 35668:case 35672:return r8;case 35669:case 35673:return a8;case 5125:return o8;case 36294:return l8;case 36295:return c8;case 36296:return h8;case 35678:case 36198:case 36298:case 36306:case 35682:return u8;case 35679:case 36299:case 36307:return d8;case 35680:case 36300:case 36308:case 36293:return f8;case 36289:case 36303:case 36311:case 36292:return p8}}function g8(t,e){t.uniform1fv(this.addr,e)}function _8(t,e){let n=i0(e,this.size,2);t.uniform2fv(this.addr,n)}function x8(t,e){let n=i0(e,this.size,3);t.uniform3fv(this.addr,n)}function y8(t,e){let n=i0(e,this.size,4);t.uniform4fv(this.addr,n)}function v8(t,e){let n=i0(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function M8(t,e){let n=i0(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function b8(t,e){let n=i0(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function S8(t,e){t.uniform1iv(this.addr,e)}function w8(t,e){t.uniform2iv(this.addr,e)}function E8(t,e){t.uniform3iv(this.addr,e)}function A8(t,e){t.uniform4iv(this.addr,e)}function T8(t,e){t.uniform1uiv(this.addr,e)}function R8(t,e){t.uniform2uiv(this.addr,e)}function C8(t,e){t.uniform3uiv(this.addr,e)}function P8(t,e){t.uniform4uiv(this.addr,e)}function I8(t,e,n){let i=this.cache,s=e.length,r=V1(n,s);if(!Ee(i,r))t.uniform1iv(this.addr,r),Ae(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=r2;else a=Bo;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function L8(t,e,n){let i=this.cache,s=e.length,r=V1(n,s);if(!Ee(i,r))t.uniform1iv(this.addr,r),Ae(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||ko,r[a])}function D8(t,e,n){let i=this.cache,s=e.length,r=V1(n,s);if(!Ee(i,r))t.uniform1iv(this.addr,r),Ae(i,r);for(let a=0;a!==s;++a)n.setTextureCube(e[a]||Go,r[a])}function N8(t,e,n){let i=this.cache,s=e.length,r=V1(n,s);if(!Ee(i,r))t.uniform1iv(this.addr,r),Ae(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||zo,r[a])}function U8(t){switch(t){case 5126:return g8;case 35664:return _8;case 35665:return x8;case 35666:return y8;case 35674:return v8;case 35675:return M8;case 35676:return b8;case 5124:case 35670:return S8;case 35667:case 35671:return w8;case 35668:case 35672:return E8;case 35669:case 35673:return A8;case 5125:return T8;case 36294:return R8;case 36295:return C8;case 36296:return P8;case 35678:case 36198:case 36298:case 36306:case 35682:return I8;case 35679:case 36299:case 36307:return L8;case 35680:case 36300:case 36308:case 36293:return D8;case 36289:case 36303:case 36311:case 36292:return N8}}class Ho{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m8(e.type)}}class Vo{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U8(e.type)}}class Wo{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var n2=/(\w+)(\])?(\[|\.)?/g;function wo(t,e){t.seq.push(e),t.map[e.id]=e}function F8(t,e,n){let i=t.name,s=i.length;n2.lastIndex=0;while(!0){let r=n2.exec(i),a=n2.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){wo(n,c===void 0?new Ho(o,t,e):new Vo(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new Wo(o),wo(n,d);n=d}}}class z0{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);F8(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Eo(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var O8=37297,B8=0;function z8(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Ao=new zt;function k8(t){Jt._getMatrix(Ao,Jt.workingColorSpace,t);let e=`mat3( ${Ao.elements.map((n)=>n.toFixed(4))} )`;switch(Jt.getTransfer(t)){case yr:return[e,"LinearTransferOETF"];case he:return[e,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function To(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+z8(t.getShaderSource(e),o)}else return r}function G8(t,e){let n=k8(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}var H8={[Cs]:"Linear",[Ps]:"Reinhard",[Is]:"Cineon",[S0]:"ACESFilmic",[Ds]:"AgX",[Ns]:"Neutral",[Ls]:"Custom"};function V8(t,e){let n=H8[e];if(n===void 0)return Ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var G1=new k;function W8(){Jt.getLuminanceCoefficients(G1);let t=G1.x.toFixed(4),e=G1.y.toFixed(4),n=G1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function X8(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(B0).join(`
`)}function q8(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Y8(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function B0(t){return t!==""}function Ro(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Co(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z8=/^[ \t]*#include +<([\w\d./]+)>/gm;function a2(t){return t.replace(Z8,j8)}var J8=new Map;function j8(t,e){let n=qt[e];if(n===void 0){let i=J8.get(e);if(i!==void 0)n=qt[i],Ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return a2(n)}var $8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Po(t){return t.replace($8,K8)}function K8(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Io(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var Q8={[M0]:"SHADOWMAP_TYPE_PCF",[Yi]:"SHADOWMAP_TYPE_VSM"};function t9(t){return Q8[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e9={[ji]:"ENVMAP_TYPE_CUBE",[ci]:"ENVMAP_TYPE_CUBE",[w0]:"ENVMAP_TYPE_CUBE_UV"};function n9(t){if(t.envMap===!1)return"ENVMAP_TYPE_CUBE";return e9[t.envMapMode]||"ENVMAP_TYPE_CUBE"}var i9={[ci]:"ENVMAP_MODE_REFRACTION"};function s9(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return i9[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r9={[Oa]:"ENVMAP_BLENDING_MULTIPLY",[Ba]:"ENVMAP_BLENDING_MIX",[za]:"ENVMAP_BLENDING_ADD"};function a9(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return r9[t.combine]||"ENVMAP_BLENDING_NONE"}function o9(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function l9(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=t9(n),c=n9(n),u=s9(n),d=a9(n),h=o9(n),m=X8(n),g=q8(r),v=s.createProgram(),p,f,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(B0).join(`
`),p.length>0)p+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(B0).join(`
`),f.length>0)f+=`
`}else p=[Io(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(B0).join(`
`),f=[Io(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==pn?"#define TONE_MAPPING":"",n.toneMapping!==pn?qt.tonemapping_pars_fragment:"",n.toneMapping!==pn?V8("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,G8("linearToOutputTexel",n.outputColorSpace),W8(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(B0).join(`
`);if(a=a2(a),a=Ro(a,n),a=Co(a,n),o=a2(o),o=Ro(o,n),o=Co(o,n),a=Po(a),o=Po(o),n.isRawShaderMaterial!==!0)E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",n.glslVersion===Mr?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let C=E+p+a,x=E+f+o,y=Eo(s,s.VERTEX_SHADER,C),b=Eo(s,s.FRAGMENT_SHADER,x);if(s.attachShader(v,y),s.attachShader(v,b),n.index0AttributeName!==void 0)s.bindAttribLocation(v,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(v,0,"position");s.linkProgram(v);function A(R){if(t.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(b)||"",O=P.trim(),W=G.trim(),z=I.trim(),nt=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(nt=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,v,y,b);else{let tt=To(s,y,"vertex"),Z=To(s,b,"fragment");Ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+tt+`
`+Z)}else if(O!=="")Ut("WebGLProgram: Program Info Log:",O);else if(W===""||z==="")X=!1;if(X)R.diagnostics={runnable:nt,programLog:O,vertexShader:{log:W,prefix:p},fragmentShader:{log:z,prefix:f}}}s.deleteShader(y),s.deleteShader(b),_=new z0(s,v),S=Y8(s,v)}let _;this.getUniforms=function(){if(_===void 0)A(this);return _};let S;this.getAttributes=function(){if(S===void 0)A(this);return S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(L===!1)L=s.getProgramParameter(v,O8);return L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=B8++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=b,this}var c9=0;class Xo{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new qo(t),e.set(t,n);return n}}class qo{constructor(t){this.id=c9++,this.code=t,this.usedTimes=0}}function h9(t){return t===fi||t===S1||t===w1}function u9(t,e,n,i,s,r){let a=new R1,o=new Xo,l=new Set,c=[],u=new Map,{logarithmicDepthBuffer:d,precision:h}=i,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){if(l.add(_),_===0)return"uv";return`uv${_}`}function v(_,S,L,R,P,G){let I=R.fog,O=P.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,nt=e.get(_.envMap||W,z),X=!!nt&&nt.mapping===w0?nt.image.height:null,tt=m[_.type];if(_.precision!==null){if(h=i.getMaxPrecision(_.precision),h!==_.precision)Ut("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead.")}let Z=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,at=Z!==void 0?Z.length:0,rt=0;if(O.morphAttributes.position!==void 0)rt=1;if(O.morphAttributes.normal!==void 0)rt=2;if(O.morphAttributes.color!==void 0)rt=3;let Lt,Tt,Y,B;if(tt){let fe=wn[tt];Lt=fe.vertexShader,Tt=fe.fragmentShader}else{Lt=_.vertexShader,Tt=_.fragmentShader;let fe=o.getVertexShaderStage(_),te=o.getFragmentShaderStage(_);o.update(_,fe,te),Y=fe.id,B=te.id}let q=t.getRenderTarget(),ot=t.state.buffers.depth.getReversed(),ht=P.isInstancedMesh===!0,ft=P.isBatchedMesh===!0,Gt=!!_.map,Pt=!!_.matcap,Dt=!!nt,Wt=!!_.aoMap,Bt=!!_.lightMap,ge=!!_.bumpMap&&_.wireframe===!1,Qt=!!_.normalMap,be=!!_.displacementMap,ue=!!_.emissiveMap,se=!!_.metalnessMap,D=!!_.roughnessMap,de=_.anisotropy>0,$t=_.clearcoat>0,ye=_.dispersion>0,T=_.retroreflectivity>0,M=_.iridescence>0,N=_.sheen>0,J=_.transmission>0,st=de&&!!_.anisotropyMap,ct=$t&&!!_.clearcoatMap,pt=$t&&!!_.clearcoatNormalMap,K=$t&&!!_.clearcoatRoughnessMap,et=M&&!!_.iridescenceMap,vt=M&&!!_.iridescenceThicknessMap,Ct=N&&!!_.sheenColorMap,mt=N&&!!_.sheenRoughnessMap,lt=!!_.specularMap,It=!!_.specularColorMap,Nt=!!_.specularIntensityMap,Kt=J&&!!_.transmissionMap,F=J&&!!_.thicknessMap,ut=!!_.gradientMap,Q=!!_.alphaMap,dt=_.alphaTest>0,bt=!!_.alphaHash,it=!!_.extensions,_t=pn;if(_.toneMapped){if(q===null||q.isXRRenderTarget===!0)_t=t.toneMapping}let Ht={shaderID:tt,shaderType:_.type,shaderName:_.name,vertexShader:Lt,fragmentShader:Tt,defines:_.defines,customVertexShaderID:Y,customFragmentShaderID:B,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ft,batchingColor:ft&&P._colorsTexture!==null,instancing:ht,instancingColor:ht&&P.instanceColor!==null,instancingMorph:ht&&P.morphTexture!==null,outputColorSpace:q===null?t.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Gt,matcap:Pt,envMap:Dt,envMapMode:Dt&&nt.mapping,envMapCubeUVHeight:X,aoMap:Wt,lightMap:Bt,bumpMap:ge,normalMap:Qt,displacementMap:be,emissiveMap:ue,normalMapObjectSpace:Qt&&_.normalMapType===ja,normalMapTangentSpace:Qt&&_.normalMapType===_r,packedNormalMap:Qt&&_.normalMapType===_r&&h9(_.normalMap.format),metalnessMap:se,roughnessMap:D,anisotropy:de,anisotropyMap:st,clearcoat:$t,clearcoatMap:ct,clearcoatNormalMap:pt,clearcoatRoughnessMap:K,dispersion:ye,retroreflection:T,iridescence:M,iridescenceMap:et,iridescenceThicknessMap:vt,sheen:N,sheenColorMap:Ct,sheenRoughnessMap:mt,specularMap:lt,specularColorMap:It,specularIntensityMap:Nt,transmission:J,transmissionMap:Kt,thicknessMap:F,gradientMap:ut,opaque:_.transparent===!1&&_.blending===b0&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:dt,alphaHash:bt,combine:_.combine,mapUv:Gt&&g(_.map.channel),aoMapUv:Wt&&g(_.aoMap.channel),lightMapUv:Bt&&g(_.lightMap.channel),bumpMapUv:ge&&g(_.bumpMap.channel),normalMapUv:Qt&&g(_.normalMap.channel),displacementMapUv:be&&g(_.displacementMap.channel),emissiveMapUv:ue&&g(_.emissiveMap.channel),metalnessMapUv:se&&g(_.metalnessMap.channel),roughnessMapUv:D&&g(_.roughnessMap.channel),anisotropyMapUv:st&&g(_.anisotropyMap.channel),clearcoatMapUv:ct&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:pt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:mt&&g(_.sheenRoughnessMap.channel),specularMapUv:lt&&g(_.specularMap.channel),specularColorMapUv:It&&g(_.specularColorMap.channel),specularIntensityMapUv:Nt&&g(_.specularIntensityMap.channel),transmissionMapUv:Kt&&g(_.transmissionMap.channel),thicknessMapUv:F&&g(_.thicknessMap.channel),alphaMapUv:Q&&g(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Qt||de),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(Gt||Q),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&Qt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:_t,decodeVideoTexture:Gt&&_.map.isVideoTexture===!0&&Jt.getTransfer(_.map.colorSpace)===he,decodeVideoTextureEmissive:ue&&_.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(_.emissiveMap.colorSpace)===he,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ve,flipSided:_.side===Xe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function p(_){let S=[];if(_.shaderID)S.push(_.shaderID);else S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID);if(_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);if(_.isRawShaderMaterial===!1)f(S,_),E(S,_),S.push(t.outputColorSpace);return S.push(_.customProgramCacheKey),S.join()}function f(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function E(_,S){if(a.disableAll(),S.instancing)a.enable(0);if(S.instancingColor)a.enable(1);if(S.instancingMorph)a.enable(2);if(S.matcap)a.enable(3);if(S.envMap)a.enable(4);if(S.normalMapObjectSpace)a.enable(5);if(S.normalMapTangentSpace)a.enable(6);if(S.clearcoat)a.enable(7);if(S.iridescence)a.enable(8);if(S.alphaTest)a.enable(9);if(S.vertexColors)a.enable(10);if(S.vertexAlphas)a.enable(11);if(S.vertexUv1s)a.enable(12);if(S.vertexUv2s)a.enable(13);if(S.vertexUv3s)a.enable(14);if(S.vertexTangents)a.enable(15);if(S.anisotropy)a.enable(16);if(S.alphaHash)a.enable(17);if(S.batching)a.enable(18);if(S.dispersion)a.enable(19);if(S.retroreflection)a.enable(24);if(S.batchingColor)a.enable(20);if(S.gradientMap)a.enable(21);if(S.packedNormalMap)a.enable(22);if(S.vertexNormals)a.enable(23);if(_.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reversedDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);if(S.numLightProbeGrids>0)a.enable(22);if(S.hasPositionAttribute)a.enable(23);_.push(a.mask)}function C(_){let S=m[_.type],L;if(S){let R=wn[S];L=co.clone(R.uniforms)}else L=_.uniforms;return L}function x(_,S){let L=u.get(S);if(L!==void 0)++L.usedTimes;else L=new l9(t,S,_,s),c.push(L),u.set(S,L);return L}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function b(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:C,acquireProgram:x,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:A}}function d9(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function f9(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Lo(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Do(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(h){let m=0;if(h.isInstancedMesh)m+=2;if(h.isSkinnedMesh)m+=1;return m}function o(h,m,g,v,p,f){let E=t[e];if(E===void 0)E={id:h.id,object:h,geometry:m,material:g,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:f},t[e]=E;else E.id=h.id,E.object=h,E.geometry=m,E.material=g,E.materialVariant=a(h),E.groupOrder=v,E.renderOrder=h.renderOrder,E.z=p,E.group=f;return e++,E}function l(h,m,g,v,p,f,E){if(E.reversedDepth===!0)p=-p;let C=o(h,m,g,v,p,f);if(g.transmission>0)i.push(C);else if(g.transparent===!0)s.push(C);else n.push(C)}function c(h,m,g,v,p,f){let E=o(h,m,g,v,p,f);if(g.transmission>0)i.unshift(E);else if(g.transparent===!0)s.unshift(E);else n.unshift(E)}function u(h,m){if(n.length>1)n.sort(h||f9);if(i.length>1)i.sort(m||Lo);if(s.length>1)s.sort(m||Lo)}function d(){for(let h=e,m=t.length;h<m;h++){let g=t[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function p9(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new Do,t.set(i,[a]);else if(s>=r.length)a=new Do,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function m9(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new Vt};break;case"SpotLight":n={position:new k,direction:new k,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":n={color:new Vt,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function g9(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var _9=0;function x9(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function y9(t){let e=new m9,n=g9(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new _e,a=new _e;function o(c){let u=0,d=0,h=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,E=0,C=0,x=0,y=0,b=0,A=0,_=0,S=0,L=0;c.sort(x9);for(let P=0,G=c.length;P<G;P++){let I=c[P],{color:O,intensity:W,distance:z}=I,nt=null;if(I.shadow&&I.shadow.map)if(I.shadow.map.texture.format===fi)nt=I.shadow.map.texture;else nt=I.shadow.map.depthTexture||I.shadow.map.texture;if(I.isAmbientLight)u+=O.r*W,d+=O.g*W,h+=O.b*W;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],W);L++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,Z=n.get(I);Z.shadowIntensity=tt.intensity,Z.shadowBias=tt.bias,Z.shadowNormalBias=tt.normalBias,Z.shadowRadius=tt.radius,Z.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=nt;let at=tt.getViewportCount();for(let rt=0;rt<at;rt++)i.sunShadowMatrix[v+rt]=tt.getMatrix(rt),i.sunShadowCascade[v+rt]=tt._cascadeData[rt];v+=at,g++}i.sun[m]=X,m++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let tt=I.shadow,Z=n.get(I);Z.shadowIntensity=tt.intensity,Z.shadowBias=tt.bias,Z.shadowNormalBias=tt.normalBias,Z.shadowRadius=tt.radius,Z.shadowMapSize=tt.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=nt,i.directionalShadowMatrix[p]=I.shadow.matrix,y++}i.directional[p]=X,p++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(O).multiplyScalar(W),X.distance=z,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[E]=X;let tt=I.shadow;if(I.map){if(i.spotLightMap[_]=I.map,_++,tt.updateMatrices(I),I.castShadow)S++}if(i.spotLightMatrix[E]=tt.matrix,I.castShadow){let Z=n.get(I);Z.shadowIntensity=tt.intensity,Z.shadowBias=tt.bias,Z.shadowNormalBias=tt.normalBias,Z.shadowRadius=tt.radius,Z.shadowMapSize=tt.mapSize,i.spotShadow[E]=Z,i.spotShadowMap[E]=nt,A++}E++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(O).multiplyScalar(W),X.halfWidth.set(I.width*0.5,0,0),X.halfHeight.set(0,I.height*0.5,0),i.rectArea[C]=X,C++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let tt=I.shadow,Z=n.get(I);Z.shadowIntensity=tt.intensity,Z.shadowBias=tt.bias,Z.shadowNormalBias=tt.normalBias,Z.shadowRadius=tt.radius,Z.shadowMapSize=tt.mapSize,Z.shadowCameraNear=tt.camera.near,Z.shadowCameraFar=tt.camera.far,i.pointShadow[f]=Z,i.pointShadowMap[f]=nt,i.pointShadowMatrix[f]=I.shadow.matrix,b++}i.point[f]=X,f++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(W),X.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[x]=X,x++}}if(C>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2;else i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;if(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==f||R.spotLength!==E||R.rectAreaLength!==C||R.hemiLength!==x||R.numSunShadows!==g||R.numDirectionalShadows!==y||R.numPointShadows!==b||R.numSpotShadows!==A||R.numSpotMaps!==_||R.numLightProbes!==L)i.sun.length=m,i.directional.length=p,i.spot.length=E,i.rectArea.length=C,i.point.length=f,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.directionalShadowMatrix.length=y,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=L,R.sunLength=m,R.directionalLength=p,R.pointLength=f,R.spotLength=E,R.rectAreaLength=C,R.hemiLength=x,R.numSunShadows=g,R.numDirectionalShadows=y,R.numPointShadows=b,R.numSpotShadows=A,R.numSpotMaps=_,R.numLightProbes=L,i.version=_9++}function l(c,u){let d=0,h=0,m=0,g=0,v=0,p=0,f=u.matrixWorldInverse;for(let E=0,C=c.length;E<C;E++){let x=c[E];if(x.isSunLight){let y=i.sun[d];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(f),d++}else if(x.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),h++}else if(x.isSpotLight){let y=i.spot[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),g++}else if(x.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),a.identity(),r.copy(x.matrixWorld),r.premultiply(f),a.extractRotation(r),y.halfWidth.set(x.width*0.5,0,0),y.halfHeight.set(0,x.height*0.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){let y=i.point[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(f),m++}else if(x.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function No(t){let e=new y9(t),n=[],i=[],s=[];function r(h){d.camera=h,n.length=0,i.length=0,s.length=0}function a(h){n.push(h)}function o(h){i.push(h)}function l(h){s.push(h)}function c(){e.setup(n)}function u(h){e.setupView(n,h)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function v9(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new No(t),e.set(s,[o]);else if(r>=a.length)o=new No(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var M9=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b9=`uniform sampler2D shadow_pass;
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
}`,S9=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],w9=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Uo=new _e,O0=new k,i2=new k;function E9(t,e,n){let i=new I0,s=new Ot,r=new Ot,a=new xe,o=new Dr,l=new Nr,c={},u=n.maxTextureSize,d={[Zi]:Xe,[Xe]:Zi,[ve]:ve},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:M9,fragmentShader:b9}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new rn;g.setAttribute("position",new Fe(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let v=new Ke(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=M0;let f=this.type;this.render=function(b,A,_){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(b.length===0)return;if(this.type===ca)Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=M0;let S=t.getRenderTarget(),L=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),P=t.state;if(P.setBlending(yn),P.buffers.depth.getReversed()===!0)P.buffers.color.setClear(0,0,0,0);else P.buffers.color.setClear(1,1,1,1);P.buffers.depth.setTest(!0),P.setScissorTest(!1);let G=f!==this.type;if(G)A.traverse(function(I){if(I.material)if(Array.isArray(I.material))I.material.forEach((O)=>O.needsUpdate=!0);else I.material.needsUpdate=!0});for(let I=0,O=b.length;I<O;I++){let W=b[I],z=W.shadow;if(z===void 0){Ut("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let nt=z.getFrameExtents();if(s.multiply(nt),r.copy(z.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,z.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,z.mapSize.y=r.y}let X=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||G===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===Yi){if(W.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new $e(s.x,s.y,{format:fi,type:vn,minFilter:qe,magFilter:qe,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new _i(s.x,s.y,Un),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=ui,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ti,z.map.depthTexture.magFilter=ti}else{if(W.isPointLight)z.map=new o2(s.x),z.map.depthTexture=new Pr(s.x,ei);else z.map=new $e(s.x,s.y),z.map.depthTexture=new _i(s.x,s.y,ei);if(z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=ui,this.type===M0)z.map.depthTexture.compareFunction=X?A1:E1,z.map.depthTexture.minFilter=qe,z.map.depthTexture.magFilter=qe;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ti,z.map.depthTexture.magFilter=ti}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(W.isPointLight!==!0)z.updateMatrices(W,_);for(let Z=0;Z<tt;Z++){let at=z.getCamera(Z);if(W.isPointLight){let{camera:rt,matrix:Lt}=z,Tt=W.distance||rt.far;if(Tt!==rt.far)rt.far=Tt,rt.updateProjectionMatrix();O0.setFromMatrixPosition(W.matrixWorld),rt.position.copy(O0),i2.copy(rt.position),i2.add(S9[Z]),rt.up.copy(w9[Z]),rt.lookAt(i2),rt.updateMatrixWorld(),Lt.makeTranslation(-O0.x,-O0.y,-O0.z),Uo.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Uo,rt.coordinateSystem,rt.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,Z),t.clear();else{if(Z===0)t.setRenderTarget(z.map),t.clear();let rt=z.getViewport(Z);a.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),P.viewport(a)}i=z.getFrustum(Z),x(A,_,at,W,this.type)}if(z.isPointLightShadow!==!0&&this.type===Yi)E(z,_);z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,t.setRenderTarget(S,L,R)};function E(b,A){let _=e.update(v);if(h.defines.VSM_SAMPLES!==b.blurSamples)h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0;if(b.mapPass===null)b.mapPass=new $e(s.x,s.y,{format:fi,type:vn});else if(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)b.mapPass.setSize(b.map.width,b.map.height);h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(A,null,_,h,v,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(A,null,_,m,v,null)}function C(b,A,_,S){let L=null,R=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)L=R;else if(L=_.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=L.uuid,G=A.uuid,I=c[P];if(I===void 0)I={},c[P]=I;let O=I[G];if(O===void 0)O=L.clone(),I[G]=O,A.addEventListener("dispose",y);L=O}if(L.visible=A.visible,L.wireframe=A.wireframe,S===Yi)L.side=A.shadowSide!==null?A.shadowSide:A.side;else L.side=A.shadowSide!==null?A.shadowSide:d[A.side];if(L.alphaMap=A.alphaMap,L.alphaTest=A.alphaToCoverage===!0?0.5:A.alphaTest,L.map=A.map,L.clipShadows=A.clipShadows,L.clippingPlanes=A.clippingPlanes,L.clipIntersection=A.clipIntersection,L.displacementMap=A.displacementMap,L.displacementScale=A.displacementScale,L.displacementBias=A.displacementBias,L.wireframeLinewidth=A.wireframeLinewidth,L.linewidth=A.linewidth,_.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let P=t.properties.get(L);P.light=_}return L}function x(b,A,_,S,L){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)){if((b.castShadow||b.receiveShadow&&L===Yi)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let G=e.update(b),I=b.material;if(Array.isArray(I)){let O=G.groups;for(let W=0,z=O.length;W<z;W++){let nt=O[W],X=I[nt.materialIndex];if(X&&X.visible){let tt=C(b,X,S,L);b.onBeforeShadow(t,b,A,_,G,tt,nt),t.renderBufferDirect(_,null,G,tt,b,nt),b.onAfterShadow(t,b,A,_,G,tt,nt)}}}else if(I.visible){let O=C(b,I,S,L);b.onBeforeShadow(t,b,A,_,G,O,null),t.renderBufferDirect(_,null,G,O,b,null),b.onAfterShadow(t,b,A,_,G,O,null)}}}let P=b.children;for(let G=0,I=P.length;G<I;G++)x(P[G],A,_,S,L)}function y(b){b.target.removeEventListener("dispose",y);for(let _ in c){let S=c[_],L=b.target.uuid;if(L in S)S[L].dispose(),delete S[L]}}}function A9(t,e){function n(){let F=!1,ut=new xe,Q=null,dt=new xe(0,0,0,0);return{setMask:function(bt){if(Q!==bt&&!F)t.colorMask(bt,bt,bt,bt),Q=bt},setLocked:function(bt){F=bt},setClear:function(bt,it,_t,Ht,fe){if(fe===!0)bt*=Ht,it*=Ht,_t*=Ht;if(ut.set(bt,it,_t,Ht),dt.equals(ut)===!1)t.clearColor(bt,it,_t,Ht),dt.copy(ut)},reset:function(){F=!1,Q=null,dt.set(-1,0,0,0)}}}function i(){let F=!1,ut=!1,Q=null,dt=null,bt=null;return{setReversed:function(it){if(ut!==it){let _t=e.get("EXT_clip_control");if(it)_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT);else _t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT);ut=it;let Ht=bt;bt=null,this.setClear(Ht)}},getReversed:function(){return ut},setTest:function(it){if(it)q(t.DEPTH_TEST);else ot(t.DEPTH_TEST)},setMask:function(it){if(Q!==it&&!F)t.depthMask(it),Q=it},setFunc:function(it){if(ut)it=oo[it];if(dt!==it){switch(it){case Pa:t.depthFunc(t.NEVER);break;case Ia:t.depthFunc(t.ALWAYS);break;case La:t.depthFunc(t.LESS);break;case Rs:t.depthFunc(t.LEQUAL);break;case Da:t.depthFunc(t.EQUAL);break;case Na:t.depthFunc(t.GEQUAL);break;case Ua:t.depthFunc(t.GREATER);break;case Fa:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}dt=it}},setLocked:function(it){F=it},setClear:function(it){if(bt!==it){if(bt=it,ut)it=1-it;t.clearDepth(it)}},reset:function(){F=!1,Q=null,dt=null,bt=null,ut=!1}}}function s(){let F=!1,ut=null,Q=null,dt=null,bt=null,it=null,_t=null,Ht=null,fe=null;return{setTest:function(te){if(!F)if(te)q(t.STENCIL_TEST);else ot(t.STENCIL_TEST)},setMask:function(te){if(ut!==te&&!F)t.stencilMask(te),ut=te},setFunc:function(te,gn,Tn){if(Q!==te||dt!==gn||bt!==Tn)t.stencilFunc(te,gn,Tn),Q=te,dt=gn,bt=Tn},setOp:function(te,gn,Tn){if(it!==te||_t!==gn||Ht!==Tn)t.stencilOp(te,gn,Tn),it=te,_t=gn,Ht=Tn},setLocked:function(te){F=te},setClear:function(te){if(fe!==te)t.clearStencil(te),fe=te},reset:function(){F=!1,ut=null,Q=null,dt=null,bt=null,it=null,_t=null,Ht=null,fe=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h={},m=new WeakMap,g=[],v=null,p=!1,f=null,E=null,C=null,x=null,y=null,b=null,A=null,_=new Vt(0,0,0),S=0,L=!1,R=null,P=null,G=null,I=null,O=null,W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,nt=0,X=t.getParameter(t.VERSION);if(X.indexOf("WebGL")!==-1)nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=nt>=1;else if(X.indexOf("OpenGL ES")!==-1)nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=nt>=2;let tt=null,Z={},at=t.getParameter(t.SCISSOR_BOX),rt=t.getParameter(t.VIEWPORT),Lt=new xe().fromArray(at),Tt=new xe().fromArray(rt);function Y(F,ut,Q,dt){let bt=new Uint8Array(4),it=t.createTexture();t.bindTexture(F,it),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let _t=0;_t<Q;_t++)if(F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY)t.texImage3D(ut,0,t.RGBA,1,1,dt,0,t.RGBA,t.UNSIGNED_BYTE,bt);else t.texImage2D(ut+_t,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,bt);return it}let B={};B[t.TEXTURE_2D]=Y(t.TEXTURE_2D,t.TEXTURE_2D,1),B[t.TEXTURE_CUBE_MAP]=Y(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[t.TEXTURE_2D_ARRAY]=Y(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),B[t.TEXTURE_3D]=Y(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(t.DEPTH_TEST),a.setFunc(Rs),ge(!1),Qt(ws),q(t.CULL_FACE),Wt(yn);function q(F){if(u[F]!==!0)t.enable(F),u[F]=!0}function ot(F){if(u[F]!==!1)t.disable(F),u[F]=!1}function ht(F,ut){if(h[F]!==ut){if(t.bindFramebuffer(F,ut),h[F]=ut,F===t.DRAW_FRAMEBUFFER)h[t.FRAMEBUFFER]=ut;if(F===t.FRAMEBUFFER)h[t.DRAW_FRAMEBUFFER]=ut;return!0}return!1}function ft(F,ut){let Q=g,dt=!1;if(F){if(Q=m.get(ut),Q===void 0)Q=[],m.set(ut,Q);let bt=F.textures;if(Q.length!==bt.length||Q[0]!==t.COLOR_ATTACHMENT0){for(let it=0,_t=bt.length;it<_t;it++)Q[it]=t.COLOR_ATTACHMENT0+it;Q.length=bt.length,dt=!0}}else if(Q[0]!==t.BACK)Q[0]=t.BACK,dt=!0;if(dt)t.drawBuffers(Q)}function Gt(F){if(v!==F)return t.useProgram(F),v=F,!0;return!1}let Pt={[Ji]:t.FUNC_ADD,[ua]:t.FUNC_SUBTRACT,[da]:t.FUNC_REVERSE_SUBTRACT};Pt[fa]=t.MIN,Pt[pa]=t.MAX;let Dt={[ma]:t.ZERO,[ga]:t.ONE,[_a]:t.SRC_COLOR,[ya]:t.SRC_ALPHA,[Ea]:t.SRC_ALPHA_SATURATE,[Sa]:t.DST_COLOR,[Ma]:t.DST_ALPHA,[xa]:t.ONE_MINUS_SRC_COLOR,[va]:t.ONE_MINUS_SRC_ALPHA,[wa]:t.ONE_MINUS_DST_COLOR,[ba]:t.ONE_MINUS_DST_ALPHA,[Aa]:t.CONSTANT_COLOR,[Ta]:t.ONE_MINUS_CONSTANT_COLOR,[Ra]:t.CONSTANT_ALPHA,[Ca]:t.ONE_MINUS_CONSTANT_ALPHA};function Wt(F,ut,Q,dt,bt,it,_t,Ht,fe,te){if(F===yn){if(p===!0)ot(t.BLEND),p=!1;return}if(p===!1)q(t.BLEND),p=!0;if(F!==ha){if(F!==f||te!==L){if(E!==Ji||y!==Ji)t.blendEquation(t.FUNC_ADD),E=Ji,y=Ji;if(te)switch(F){case b0:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Es:t.blendFunc(t.ONE,t.ONE);break;case As:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ts:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ft("WebGLState: Invalid blending: ",F);break}else switch(F){case b0:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Es:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case As:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ts:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",F);break}C=null,x=null,b=null,A=null,_.set(0,0,0),S=0,f=F,L=te}return}if(bt=bt||ut,it=it||Q,_t=_t||dt,ut!==E||bt!==y)t.blendEquationSeparate(Pt[ut],Pt[bt]),E=ut,y=bt;if(Q!==C||dt!==x||it!==b||_t!==A)t.blendFuncSeparate(Dt[Q],Dt[dt],Dt[it],Dt[_t]),C=Q,x=dt,b=it,A=_t;if(Ht.equals(_)===!1||fe!==S)t.blendColor(Ht.r,Ht.g,Ht.b,fe),_.copy(Ht),S=fe;f=F,L=!1}function Bt(F,ut){F.side===ve?ot(t.CULL_FACE):q(t.CULL_FACE);let Q=F.side===Xe;if(ut)Q=!Q;ge(Q),F.blending===b0&&F.transparent===!1?Wt(yn):Wt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let dt=F.stencilWrite;if(o.setTest(dt),dt)o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass);ue(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?q(t.SAMPLE_ALPHA_TO_COVERAGE):ot(t.SAMPLE_ALPHA_TO_COVERAGE)}function ge(F){if(R!==F){if(F)t.frontFace(t.CW);else t.frontFace(t.CCW);R=F}}function Qt(F){if(F!==oa){if(q(t.CULL_FACE),F!==P)if(F===ws)t.cullFace(t.BACK);else if(F===la)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else ot(t.CULL_FACE);P=F}function be(F){if(F!==G){if(z)t.lineWidth(F);G=F}}function ue(F,ut,Q){if(F){if(q(t.POLYGON_OFFSET_FILL),I!==ut||O!==Q){if(I=ut,O=Q,a.getReversed())ut=-ut;t.polygonOffset(ut,Q)}}else ot(t.POLYGON_OFFSET_FILL)}function se(F){if(F)q(t.SCISSOR_TEST);else ot(t.SCISSOR_TEST)}function D(F){if(F===void 0)F=t.TEXTURE0+W-1;if(tt!==F)t.activeTexture(F),tt=F}function de(F,ut,Q){if(Q===void 0)if(tt===null)Q=t.TEXTURE0+W-1;else Q=tt;let dt=Z[Q];if(dt===void 0)dt={type:void 0,texture:void 0},Z[Q]=dt;if(dt.type!==F||dt.texture!==ut){if(tt!==Q)t.activeTexture(Q),tt=Q;t.bindTexture(F,ut||B[F]),dt.type=F,dt.texture=ut}}function $t(){let F=Z[tt];if(F!==void 0&&F.type!==void 0)t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0}function ye(){try{t.compressedTexImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function T(){try{t.compressedTexImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function M(){try{t.texSubImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function N(){try{t.texSubImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function J(){try{t.compressedTexSubImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function st(){try{t.compressedTexSubImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function ct(){try{t.texStorage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function pt(){try{t.texStorage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function K(){try{t.texImage2D(...arguments)}catch(F){Ft("WebGLState:",F)}}function et(){try{t.texImage3D(...arguments)}catch(F){Ft("WebGLState:",F)}}function vt(F){if(d[F]!==void 0)return d[F];else return t.getParameter(F)}function Ct(F,ut){if(d[F]!==ut)t.pixelStorei(F,ut),d[F]=ut}function mt(F){if(Lt.equals(F)===!1)t.scissor(F.x,F.y,F.z,F.w),Lt.copy(F)}function lt(F){if(Tt.equals(F)===!1)t.viewport(F.x,F.y,F.z,F.w),Tt.copy(F)}function It(F,ut){let Q=c.get(ut);if(Q===void 0)Q=new WeakMap,c.set(ut,Q);let dt=Q.get(F);if(dt===void 0)dt=t.getUniformBlockIndex(ut,F.name),Q.set(F,dt)}function Nt(F,ut){let dt=c.get(ut).get(F);if(l.get(ut)!==dt)t.uniformBlockBinding(ut,dt,F.__bindingPointIndex),l.set(ut,dt)}function Kt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},d={},tt=null,Z={},h={},m=new WeakMap,g=[],v=null,p=!1,f=null,E=null,C=null,x=null,y=null,b=null,A=null,_=new Vt(0,0,0),S=0,L=!1,R=null,P=null,G=null,I=null,O=null,Lt.set(0,0,t.canvas.width,t.canvas.height),Tt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:ot,bindFramebuffer:ht,drawBuffers:ft,useProgram:Gt,setBlending:Wt,setMaterial:Bt,setFlipSided:ge,setCullFace:Qt,setLineWidth:be,setPolygonOffset:ue,setScissorTest:se,activeTexture:D,bindTexture:de,unbindTexture:$t,compressedTexImage2D:ye,compressedTexImage3D:T,texImage2D:K,texImage3D:et,pixelStorei:Ct,getParameter:vt,updateUBOMapping:It,uniformBlockBinding:Nt,texStorage2D:ct,texStorage3D:pt,texSubImage2D:M,texSubImage3D:N,compressedTexSubImage2D:J,compressedTexSubImage3D:st,scissor:mt,viewport:lt,reset:Kt}}function T9(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,u=new WeakMap,d=new Set,h,m=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function v(T,M){return g?new OffscreenCanvas(T,M):v0("canvas")}function p(T,M,N){let J=1,st=ye(T);if(st.width>N||st.height>N)J=N/Math.max(st.width,st.height);if(J<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ct=Math.floor(J*st.width),pt=Math.floor(J*st.height);if(h===void 0)h=v(ct,pt);let K=M?v(ct,pt):h;return K.width=ct,K.height=pt,K.getContext("2d").drawImage(T,0,0,ct,pt),Ut("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+ct+"x"+pt+")."),K}else{if("data"in T)Ut("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+").");return T}return T}function f(T){return T.generateMipmaps}function E(T){t.generateMipmap(T)}function C(T){if(T.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function x(T,M,N,J,st,ct=!1){if(T!==null){if(t[T]!==void 0)return t[T];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let pt;if(J){if(pt=e.get("EXT_texture_norm16"),!pt)Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let K=M;if(M===t.RED){if(N===t.FLOAT)K=t.R32F;if(N===t.HALF_FLOAT)K=t.R16F;if(N===t.UNSIGNED_BYTE)K=t.R8;if(N===t.UNSIGNED_SHORT&&pt)K=pt.R16_EXT;if(N===t.SHORT&&pt)K=pt.R16_SNORM_EXT}if(M===t.RED_INTEGER){if(N===t.UNSIGNED_BYTE)K=t.R8UI;if(N===t.UNSIGNED_SHORT)K=t.R16UI;if(N===t.UNSIGNED_INT)K=t.R32UI;if(N===t.BYTE)K=t.R8I;if(N===t.SHORT)K=t.R16I;if(N===t.INT)K=t.R32I}if(M===t.RG){if(N===t.FLOAT)K=t.RG32F;if(N===t.HALF_FLOAT)K=t.RG16F;if(N===t.UNSIGNED_BYTE)K=t.RG8;if(N===t.UNSIGNED_SHORT&&pt)K=pt.RG16_EXT;if(N===t.SHORT&&pt)K=pt.RG16_SNORM_EXT}if(M===t.RG_INTEGER){if(N===t.UNSIGNED_BYTE)K=t.RG8UI;if(N===t.UNSIGNED_SHORT)K=t.RG16UI;if(N===t.UNSIGNED_INT)K=t.RG32UI;if(N===t.BYTE)K=t.RG8I;if(N===t.SHORT)K=t.RG16I;if(N===t.INT)K=t.RG32I}if(M===t.RGB_INTEGER){if(N===t.UNSIGNED_BYTE)K=t.RGB8UI;if(N===t.UNSIGNED_SHORT)K=t.RGB16UI;if(N===t.UNSIGNED_INT)K=t.RGB32UI;if(N===t.BYTE)K=t.RGB8I;if(N===t.SHORT)K=t.RGB16I;if(N===t.INT)K=t.RGB32I}if(M===t.RGBA_INTEGER){if(N===t.UNSIGNED_BYTE)K=t.RGBA8UI;if(N===t.UNSIGNED_SHORT)K=t.RGBA16UI;if(N===t.UNSIGNED_INT)K=t.RGBA32UI;if(N===t.BYTE)K=t.RGBA8I;if(N===t.SHORT)K=t.RGBA16I;if(N===t.INT)K=t.RGBA32I}if(M===t.RGB){if(N===t.UNSIGNED_SHORT&&pt)K=pt.RGB16_EXT;if(N===t.SHORT&&pt)K=pt.RGB16_SNORM_EXT;if(N===t.UNSIGNED_INT_5_9_9_9_REV)K=t.RGB9_E5;if(N===t.UNSIGNED_INT_10F_11F_11F_REV)K=t.R11F_G11F_B10F}if(M===t.RGBA){let et=ct?yr:Jt.getTransfer(st);if(N===t.FLOAT)K=t.RGBA32F;if(N===t.HALF_FLOAT)K=t.RGBA16F;if(N===t.UNSIGNED_BYTE)K=et===he?t.SRGB8_ALPHA8:t.RGBA8;if(N===t.UNSIGNED_SHORT&&pt)K=pt.RGBA16_EXT;if(N===t.SHORT&&pt)K=pt.RGBA16_SNORM_EXT;if(N===t.UNSIGNED_SHORT_4_4_4_4)K=t.RGBA4;if(N===t.UNSIGNED_SHORT_5_5_5_1)K=t.RGB5_A1}if(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)e.get("EXT_color_buffer_float");return K}function y(T,M){let N;if(T){if(M===null||M===ei||M===$i)N=t.DEPTH24_STENCIL8;else if(M===Un)N=t.DEPTH32F_STENCIL8;else if(M===A0)N=t.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===ei||M===$i)N=t.DEPTH_COMPONENT24;else if(M===Un)N=t.DEPTH_COMPONENT32F;else if(M===A0)N=t.DEPTH_COMPONENT16;return N}function b(T,M){if(f(T)===!0||T.isFramebufferTexture&&T.minFilter!==ti&&T.minFilter!==qe)return Math.log2(Math.max(M.width,M.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return M.mipmaps.length;else return 1}function A(T){let M=T.target;if(M.removeEventListener("dispose",A),S(M),M.isVideoTexture)u.delete(M);if(M.isHTMLTexture)d.delete(M)}function _(T){let M=T.target;M.removeEventListener("dispose",_),R(M)}function S(T){let M=i.get(T);if(M.__webglInit===void 0)return;let N=T.source,J=m.get(N);if(J){let st=J[M.__cacheKey];if(st.usedTimes--,st.usedTimes===0)L(T);if(Object.keys(J).length===0)m.delete(N)}i.remove(T)}function L(T){let M=i.get(T);t.deleteTexture(M.__webglTexture);let N=T.source,J=m.get(N);delete J[M.__cacheKey],a.memory.textures--}function R(T){let M=i.get(T);if(T.depthTexture)T.depthTexture.dispose(),i.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let st=0;st<M.__webglFramebuffer[J].length;st++)t.deleteFramebuffer(M.__webglFramebuffer[J][st]);else t.deleteFramebuffer(M.__webglFramebuffer[J]);if(M.__webglDepthbuffer)t.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)t.deleteFramebuffer(M.__webglFramebuffer[J]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)t.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)t.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let J=0;J<M.__webglColorRenderbuffer.length;J++)if(M.__webglColorRenderbuffer[J])t.deleteRenderbuffer(M.__webglColorRenderbuffer[J])}if(M.__webglDepthRenderbuffer)t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let N=T.textures;for(let J=0,st=N.length;J<st;J++){let ct=i.get(N[J]);if(ct.__webglTexture)t.deleteTexture(ct.__webglTexture),a.memory.textures--;i.remove(N[J])}i.remove(T)}let P=0;function G(){P=0}function I(){return P}function O(T){P=T}function W(){let T=P;if(T>=s.maxTextures)Ut("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return P+=1,T}function z(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function nt(T,M){let N=i.get(T);if(T.isVideoTexture)de(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&N.__version!==T.version){let J=T.image;if(J===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(N,T,M);return}}else if(T.isExternalTexture)N.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,N.__webglTexture,t.TEXTURE0+M)}function X(T,M){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){ot(N,T,M);return}else if(T.isExternalTexture)N.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,N.__webglTexture,t.TEXTURE0+M)}function tt(T,M){let N=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&N.__version!==T.version){ot(N,T,M);return}n.bindTexture(t.TEXTURE_3D,N.__webglTexture,t.TEXTURE0+M)}function Z(T,M){let N=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&N.__version!==T.version){ht(N,T,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+M)}let at={[ka]:t.REPEAT,[_1]:t.CLAMP_TO_EDGE,[Ga]:t.MIRRORED_REPEAT},rt={[ti]:t.NEAREST,[Ha]:t.NEAREST_MIPMAP_NEAREST,[E0]:t.NEAREST_MIPMAP_LINEAR,[qe]:t.LINEAR,[x1]:t.LINEAR_MIPMAP_NEAREST,[hi]:t.LINEAR_MIPMAP_LINEAR},Lt={[Ka]:t.NEVER,[io]:t.ALWAYS,[Qa]:t.LESS,[E1]:t.LEQUAL,[to]:t.EQUAL,[A1]:t.GEQUAL,[eo]:t.GREATER,[no]:t.NOTEQUAL};function Tt(T,M){if(M.type===Un&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===qe||M.magFilter===x1||M.magFilter===E0||M.magFilter===hi||M.minFilter===qe||M.minFilter===x1||M.minFilter===E0||M.minFilter===hi))Ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(T,t.TEXTURE_WRAP_S,at[M.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,at[M.wrapT]),T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)t.texParameteri(T,t.TEXTURE_WRAP_R,at[M.wrapR]);if(t.texParameteri(T,t.TEXTURE_MAG_FILTER,rt[M.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,rt[M.minFilter]),M.compareFunction)t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Lt[M.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ti)return;if(M.minFilter!==E0&&M.minFilter!==hi)return;if(M.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Y(T,M){let N=!1;if(T.__webglInit===void 0)T.__webglInit=!0,M.addEventListener("dispose",A);let J=M.source,st=m.get(J);if(st===void 0)st={},m.set(J,st);let ct=z(M);if(ct!==T.__cacheKey){if(st[ct]===void 0)st[ct]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,N=!0;st[ct].usedTimes++;let pt=st[T.__cacheKey];if(pt!==void 0){if(st[T.__cacheKey].usedTimes--,pt.usedTimes===0)L(M)}T.__cacheKey=ct,T.__webglTexture=st[ct].texture}return N}function B(T,M,N){return Math.floor(Math.floor(T/N)/M)}function q(T,M,N,J){let ct=T.updateRanges;if(ct.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,N,J,M.data);else{ct.sort((Ct,mt)=>Ct.start-mt.start);let pt=0;for(let Ct=1;Ct<ct.length;Ct++){let mt=ct[pt],lt=ct[Ct],It=mt.start+mt.count,Nt=B(lt.start,M.width,4),Kt=B(mt.start,M.width,4);if(lt.start<=It+1&&Nt===Kt&&B(lt.start+lt.count-1,M.width,4)===Nt)mt.count=Math.max(mt.count,lt.start+lt.count-mt.start);else++pt,ct[pt]=lt}ct.length=pt+1;let K=n.getParameter(t.UNPACK_ROW_LENGTH),et=n.getParameter(t.UNPACK_SKIP_PIXELS),vt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let Ct=0,mt=ct.length;Ct<mt;Ct++){let lt=ct[Ct],It=Math.floor(lt.start/4),Nt=Math.ceil(lt.count/4),Kt=It%M.width,F=Math.floor(It/M.width),ut=Nt,Q=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(t.UNPACK_SKIP_ROWS,F),n.texSubImage2D(t.TEXTURE_2D,0,Kt,F,ut,1,N,J,M.data)}T.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,et),n.pixelStorei(t.UNPACK_SKIP_ROWS,vt)}}function ot(T,M,N){let J=t.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)J=t.TEXTURE_2D_ARRAY;if(M.isData3DTexture)J=t.TEXTURE_3D;let st=Y(T,M),ct=M.source;n.bindTexture(J,T.__webglTexture,t.TEXTURE0+N);let pt=i.get(ct);if(ct.version!==pt.__version||st===!0){if(n.activeTexture(t.TEXTURE0+N),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Q=Jt.getPrimaries(Jt.workingColorSpace),dt=M.colorSpace===pi?null:Jt.getPrimaries(M.colorSpace),bt=M.colorSpace===pi||Q===dt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}n.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment);let et=p(M.image,!1,s.maxTextureSize);et=$t(M,et);let vt=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type),mt=x(M.internalFormat,vt,Ct,M.normalized,M.colorSpace,M.isVideoTexture);Tt(J,M);let lt,It=M.mipmaps,Nt=M.isVideoTexture!==!0,Kt=pt.__version===void 0||st===!0,F=ct.dataReady,ut=b(M,et);if(M.isDepthTexture){if(mt=y(M.format===di,M.type),Kt)if(Nt)n.texStorage2D(t.TEXTURE_2D,1,mt,et.width,et.height);else n.texImage2D(t.TEXTURE_2D,0,mt,et.width,et.height,0,vt,Ct,null)}else if(M.isDataTexture)if(It.length>0){if(Nt&&Kt)n.texStorage2D(t.TEXTURE_2D,ut,mt,It[0].width,It[0].height);for(let Q=0,dt=It.length;Q<dt;Q++)if(lt=It[Q],Nt){if(F)n.texSubImage2D(t.TEXTURE_2D,Q,0,0,lt.width,lt.height,vt,Ct,lt.data)}else n.texImage2D(t.TEXTURE_2D,Q,mt,lt.width,lt.height,0,vt,Ct,lt.data);M.generateMipmaps=!1}else if(Nt){if(Kt)n.texStorage2D(t.TEXTURE_2D,ut,mt,et.width,et.height);if(F)q(M,et,vt,Ct)}else n.texImage2D(t.TEXTURE_2D,0,mt,et.width,et.height,0,vt,Ct,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(Nt&&Kt)n.texStorage3D(t.TEXTURE_2D_ARRAY,ut,mt,It[0].width,It[0].height,et.depth);for(let Q=0,dt=It.length;Q<dt;Q++)if(lt=It[Q],M.format!==Mn)if(vt!==null)if(Nt){if(F)if(M.layerUpdates.size>0){let bt=$r(lt.width,lt.height,M.format,M.type);for(let it of M.layerUpdates){let _t=lt.data.subarray(it*bt/lt.data.BYTES_PER_ELEMENT,(it+1)*bt/lt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,it,lt.width,lt.height,1,vt,_t)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,et.depth,vt,lt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Q,mt,lt.width,lt.height,et.depth,0,lt.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Nt){if(F)n.texSubImage3D(t.TEXTURE_2D_ARRAY,Q,0,0,0,lt.width,lt.height,et.depth,vt,Ct,lt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,Q,mt,lt.width,lt.height,et.depth,0,vt,Ct,lt.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(Nt&&Kt)n.texStorage2D(t.TEXTURE_2D,ut,mt,It[0].width,It[0].height);for(let Q=0,dt=It.length;Q<dt;Q++)if(lt=It[Q],M.format!==Mn)if(vt!==null)if(Nt){if(F)n.compressedTexSubImage2D(t.TEXTURE_2D,Q,0,0,lt.width,lt.height,vt,lt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,Q,mt,lt.width,lt.height,0,lt.data);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Nt){if(F)n.texSubImage2D(t.TEXTURE_2D,Q,0,0,lt.width,lt.height,vt,Ct,lt.data)}else n.texImage2D(t.TEXTURE_2D,Q,mt,lt.width,lt.height,0,vt,Ct,lt.data)}else if(M.isDataArrayTexture)if(Nt){if(Kt)n.texStorage3D(t.TEXTURE_2D_ARRAY,ut,mt,et.width,et.height,et.depth);if(F)if(M.layerUpdates.size>0){let Q=$r(et.width,et.height,M.format,M.type);for(let dt of M.layerUpdates){let bt=et.data.subarray(dt*Q/et.data.BYTES_PER_ELEMENT,(dt+1)*Q/et.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,dt,et.width,et.height,1,vt,Ct,bt)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,Ct,et.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,mt,et.width,et.height,et.depth,0,vt,Ct,et.data);else if(M.isData3DTexture)if(Nt){if(Kt)n.texStorage3D(t.TEXTURE_3D,ut,mt,et.width,et.height,et.depth);if(F)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,Ct,et.data)}else n.texImage3D(t.TEXTURE_3D,0,mt,et.width,et.height,et.depth,0,vt,Ct,et.data);else if(M.isFramebufferTexture){if(Kt)if(Nt)n.texStorage2D(t.TEXTURE_2D,ut,mt,et.width,et.height);else{let Q=et.width,dt=et.height;for(let bt=0;bt<ut;bt++)n.texImage2D(t.TEXTURE_2D,bt,mt,Q,dt,0,vt,Ct,null),Q>>=1,dt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in t){let Q=t.canvas;if(!Q.hasAttribute("layoutsubtree"))Q.setAttribute("layoutsubtree","true");if(et.parentNode!==Q){Q.appendChild(et),d.add(M),Q.onpaint=(dt)=>{let bt=dt.changedElements;for(let it of d)if(bt.includes(it.image))it.needsUpdate=!0},Q.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,et);else{let{RGBA:bt,RGBA:it,UNSIGNED_BYTE:_t}=t;t.texElementImage2D(t.TEXTURE_2D,0,bt,it,_t,et)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(It.length>0){if(Nt&&Kt){let Q=ye(It[0]);n.texStorage2D(t.TEXTURE_2D,ut,mt,Q.width,Q.height)}for(let Q=0,dt=It.length;Q<dt;Q++)if(lt=It[Q],Nt){if(F)n.texSubImage2D(t.TEXTURE_2D,Q,0,0,vt,Ct,lt)}else n.texImage2D(t.TEXTURE_2D,Q,mt,vt,Ct,lt);M.generateMipmaps=!1}else if(Nt){if(Kt){let Q=ye(et);n.texStorage2D(t.TEXTURE_2D,ut,mt,Q.width,Q.height)}if(F)n.texSubImage2D(t.TEXTURE_2D,0,0,0,vt,Ct,et)}else n.texImage2D(t.TEXTURE_2D,0,mt,vt,Ct,et);if(f(M))E(J);if(pt.__version=ct.version,M.onUpdate)M.onUpdate(M)}T.__version=M.version}function ht(T,M,N){if(M.image.length!==6)return;let J=Y(T,M),st=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+N);let ct=i.get(st);if(st.version!==ct.__version||J===!0){n.activeTexture(t.TEXTURE0+N);let pt=Jt.getPrimaries(Jt.workingColorSpace),K=M.colorSpace===pi?null:Jt.getPrimaries(M.colorSpace),et=M.colorSpace===pi||pt===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let vt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ct=M.image[0]&&M.image[0].isDataTexture,mt=[];for(let it=0;it<6;it++){if(!vt&&!Ct)mt[it]=p(M.image[it],!0,s.maxCubemapSize);else mt[it]=Ct?M.image[it].image:M.image[it];mt[it]=$t(M,mt[it])}let lt=mt[0],It=r.convert(M.format,M.colorSpace),Nt=r.convert(M.type),Kt=x(M.internalFormat,It,Nt,M.normalized,M.colorSpace),F=M.isVideoTexture!==!0,ut=ct.__version===void 0||J===!0,Q=st.dataReady,dt=b(M,lt);Tt(t.TEXTURE_CUBE_MAP,M);let bt;if(vt){if(F&&ut)n.texStorage2D(t.TEXTURE_CUBE_MAP,dt,Kt,lt.width,lt.height);for(let it=0;it<6;it++){bt=mt[it].mipmaps;for(let _t=0;_t<bt.length;_t++){let Ht=bt[_t];if(M.format!==Mn)if(It!==null)if(F){if(Q)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,Ht.width,Ht.height,It,Ht.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Kt,Ht.width,Ht.height,0,Ht.data);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(F){if(Q)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,Ht.width,Ht.height,It,Nt,Ht.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Kt,Ht.width,Ht.height,0,It,Nt,Ht.data)}}}else{if(bt=M.mipmaps,F&&ut){if(bt.length>0)dt++;let it=ye(mt[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,dt,Kt,it.width,it.height)}for(let it=0;it<6;it++)if(Ct){if(F){if(Q)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,mt[it].width,mt[it].height,It,Nt,mt[it].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,mt[it].width,mt[it].height,0,It,Nt,mt[it].data);for(let _t=0;_t<bt.length;_t++){let fe=bt[_t].image[it].image;if(F){if(Q)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,fe.width,fe.height,It,Nt,fe.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Kt,fe.width,fe.height,0,It,Nt,fe.data)}}else{if(F){if(Q)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,It,Nt,mt[it])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,It,Nt,mt[it]);for(let _t=0;_t<bt.length;_t++){let Ht=bt[_t];if(F){if(Q)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,It,Nt,Ht.image[it])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Kt,It,Nt,Ht.image[it])}}}if(f(M))E(t.TEXTURE_CUBE_MAP);if(ct.__version=st.version,M.onUpdate)M.onUpdate(M)}T.__version=M.version}function ft(T,M,N,J,st,ct){let pt=r.convert(N.format,N.colorSpace),K=r.convert(N.type),et=x(N.internalFormat,pt,K,N.normalized,N.colorSpace),vt=i.get(M),Ct=i.get(N);if(Ct.__renderTarget=M,!vt.__hasExternalTextures){let mt=Math.max(1,M.width>>ct),lt=Math.max(1,M.height>>ct);if(st===t.TEXTURE_3D||st===t.TEXTURE_2D_ARRAY)n.texImage3D(st,ct,et,mt,lt,M.depth,0,pt,K,null);else n.texImage2D(st,ct,et,mt,lt,0,pt,K,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,T),D(M))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,J,st,Ct.__webglTexture,0,se(M));else if(st===t.TEXTURE_2D||st>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,J,st,Ct.__webglTexture,ct);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Gt(T,M,N){if(t.bindRenderbuffer(t.RENDERBUFFER,T),M.depthBuffer){let J=M.depthTexture,st=J&&J.isDepthTexture?J.type:null,ct=y(M.stencilBuffer,st),pt=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(D(M))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,se(M),ct,M.width,M.height);else if(N)t.renderbufferStorageMultisample(t.RENDERBUFFER,se(M),ct,M.width,M.height);else t.renderbufferStorage(t.RENDERBUFFER,ct,M.width,M.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,pt,t.RENDERBUFFER,T)}else{let J=M.textures;for(let st=0;st<J.length;st++){let ct=J[st],pt=r.convert(ct.format,ct.colorSpace),K=r.convert(ct.type),et=x(ct.internalFormat,pt,K,ct.normalized,ct.colorSpace);if(D(M))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,se(M),et,M.width,M.height);else if(N)t.renderbufferStorageMultisample(t.RENDERBUFFER,se(M),et,M.width,M.height);else t.renderbufferStorage(t.RENDERBUFFER,et,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Pt(T,M,N){let J=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(M.depthTexture);if(st.__renderTarget=M,!st.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0;if(J){if(st.__webglInit===void 0)st.__webglInit=!0,M.depthTexture.addEventListener("dispose",A);if(st.__webglTexture===void 0){st.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,st.__webglTexture),Tt(t.TEXTURE_CUBE_MAP,M.depthTexture);let vt=r.convert(M.depthTexture.format),Ct=r.convert(M.depthTexture.type),mt;if(M.depthTexture.format===ui)mt=t.DEPTH_COMPONENT24;else if(M.depthTexture.format===di)mt=t.DEPTH24_STENCIL8;for(let lt=0;lt<6;lt++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,mt,M.width,M.height,0,vt,Ct,null)}}else nt(M.depthTexture,0);let ct=st.__webglTexture,pt=se(M),K=J?t.TEXTURE_CUBE_MAP_POSITIVE_X+N:t.TEXTURE_2D,et=M.depthTexture.format===di?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(M.depthTexture.format===ui)if(D(M))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,et,K,ct,0,pt);else t.framebufferTexture2D(t.FRAMEBUFFER,et,K,ct,0);else if(M.depthTexture.format===di)if(D(M))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,et,K,ct,0,pt);else t.framebufferTexture2D(t.FRAMEBUFFER,et,K,ct,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(T){let M=i.get(T),N=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(J){let st=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",st)};J.addEventListener("dispose",st),M.__depthDisposeCallback=st}M.__boundDepthTexture=J}if(T.depthTexture&&!M.__autoAllocateDepthBuffer)if(N)for(let J=0;J<6;J++)Pt(M.__webglFramebuffer[J],T,J);else{let J=T.texture.mipmaps;if(J&&J.length>0)Pt(M.__webglFramebuffer[0],T,0);else Pt(M.__webglFramebuffer,T,0)}else if(N){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=t.createRenderbuffer(),Gt(M.__webglDepthbuffer[J],T,!1);else{let st=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer[J];t.bindRenderbuffer(t.RENDERBUFFER,ct),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,ct)}}else{let J=T.texture.mipmaps;if(J&&J.length>0)n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),Gt(M.__webglDepthbuffer,T,!1);else{let st=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ct),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,ct)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Wt(T,M,N){let J=i.get(T);if(M!==void 0)ft(J.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(N!==void 0)Dt(T)}function Bt(T){let M=T.texture,N=i.get(T),J=i.get(M);T.addEventListener("dispose",_);let st=T.textures,ct=T.isWebGLCubeRenderTarget===!0,pt=st.length>1;if(!pt){if(J.__webglTexture===void 0)J.__webglTexture=t.createTexture();J.__version=M.version,a.memory.textures++}if(ct){N.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[K]=[];for(let et=0;et<M.mipmaps.length;et++)N.__webglFramebuffer[K][et]=t.createFramebuffer()}else N.__webglFramebuffer[K]=t.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)N.__webglFramebuffer[K]=t.createFramebuffer()}else N.__webglFramebuffer=t.createFramebuffer();if(pt)for(let K=0,et=st.length;K<et;K++){let vt=i.get(st[K]);if(vt.__webglTexture===void 0)vt.__webglTexture=t.createTexture(),a.memory.textures++}if(T.samples>0&&D(T)===!1){N.__webglMultisampledFramebuffer=t.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let K=0;K<st.length;K++){let et=st[K];N.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,N.__webglColorRenderbuffer[K]);let vt=r.convert(et.format,et.colorSpace),Ct=r.convert(et.type),mt=x(et.internalFormat,vt,Ct,et.normalized,et.colorSpace,T.isXRRenderTarget===!0),lt=se(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,lt,mt,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,N.__webglColorRenderbuffer[K])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer)N.__webglDepthRenderbuffer=t.createRenderbuffer(),Gt(N.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ct){n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture),Tt(t.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps&&M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)ft(N.__webglFramebuffer[K][et],T,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,et);else ft(N.__webglFramebuffer[K],T,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);if(f(M))E(t.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(pt){for(let K=0,et=st.length;K<et;K++){let vt=st[K],Ct=i.get(vt),mt=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)mt=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(mt,Ct.__webglTexture),Tt(mt,vt),ft(N.__webglFramebuffer,T,vt,t.COLOR_ATTACHMENT0+K,mt,0),f(vt))E(mt)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)K=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(K,J.__webglTexture),Tt(K,M),M.mipmaps&&M.mipmaps.length>0)for(let et=0;et<M.mipmaps.length;et++)ft(N.__webglFramebuffer[et],T,M,t.COLOR_ATTACHMENT0,K,et);else ft(N.__webglFramebuffer,T,M,t.COLOR_ATTACHMENT0,K,0);if(f(M))E(K);n.unbindTexture()}if(T.depthBuffer)Dt(T)}function ge(T){let M=T.textures;for(let N=0,J=M.length;N<J;N++){let st=M[N];if(f(st)){let ct=C(T),pt=i.get(st).__webglTexture;n.bindTexture(ct,pt),E(ct),n.unbindTexture()}}}let Qt=[],be=[];function ue(T){if(T.samples>0){if(D(T)===!1){let{textures:M,width:N,height:J}=T,st=t.COLOR_BUFFER_BIT,ct=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pt=i.get(T),K=M.length>1;if(K)for(let vt=0;vt<M.length;vt++)n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer);let et=T.texture.mipmaps;if(et&&et.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(T.resolveDepthBuffer){if(T.depthBuffer)st|=t.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)st|=t.STENCIL_BUFFER_BIT}if(K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pt.__webglColorRenderbuffer[vt]);let Ct=i.get(M[vt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ct,0)}if(t.blitFramebuffer(0,0,N,J,0,0,N,J,st,t.NEAREST),l===!0){if(Qt.length=0,be.length=0,Qt.push(t.COLOR_ATTACHMENT0+vt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)Qt.push(ct),be.push(ct),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,be);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Qt)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let vt=0;vt<M.length;vt++){n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.RENDERBUFFER,pt.__webglColorRenderbuffer[vt]);let Ct=i.get(M[vt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+vt,t.TEXTURE_2D,Ct,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let M=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function se(T){return Math.min(s.maxSamples,T.samples)}function D(T){let M=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function de(T){let M=a.render.frame;if(u.get(T)!==M)u.set(T,M),T.update()}function $t(T,M){let{colorSpace:N,format:J,type:st}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return M;if(N!==xr&&N!==pi)if(Jt.getTransfer(N)===he){if(J!==Mn||st!==mn)Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ft("WebGLTextures: Unsupported texture color space:",N);return M}function ye(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=W,this.resetTextureUnits=G,this.getTextureUnits=I,this.setTextureUnits=O,this.setTexture2D=nt,this.setTexture2DArray=X,this.setTexture3D=tt,this.setTextureCube=Z,this.rebindTextures=Wt,this.setupRenderTarget=Bt,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=D,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function R9(t,e){function n(i,s=pi){let r,a=Jt.getTransfer(s);if(i===mn)return t.UNSIGNED_BYTE;if(i===Fs)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Os)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Xa)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===qa)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Va)return t.BYTE;if(i===Wa)return t.SHORT;if(i===A0)return t.UNSIGNED_SHORT;if(i===Us)return t.INT;if(i===ei)return t.UNSIGNED_INT;if(i===Un)return t.FLOAT;if(i===vn)return t.HALF_FLOAT;if(i===Ya)return t.ALPHA;if(i===Za)return t.RGB;if(i===Mn)return t.RGBA;if(i===ui)return t.DEPTH_COMPONENT;if(i===di)return t.DEPTH_STENCIL;if(i===Ja)return t.RED;if(i===Bs)return t.RED_INTEGER;if(i===fi)return t.RG;if(i===zs)return t.RG_INTEGER;if(i===ks)return t.RGBA_INTEGER;if(i===y1||i===v1||i===M1||i===b1)if(a===he)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===y1)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===v1)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===M1)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===b1)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===y1)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===v1)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===M1)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===b1)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gs||i===Hs||i===Vs||i===Ws)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hs)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ws)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xs||i===qs||i===Ys||i===Zs||i===Js||i===S1||i===js)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xs||i===qs)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ys)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zs)return r.COMPRESSED_R11_EAC;if(i===Js)return r.COMPRESSED_SIGNED_R11_EAC;if(i===S1)return r.COMPRESSED_RG11_EAC;if(i===js)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$s||i===Ks||i===Qs||i===tr||i===er||i===nr||i===ir||i===sr||i===rr||i===ar||i===or||i===lr||i===cr||i===hr)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$s)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ks)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qs)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tr)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===er)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nr)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ir)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sr)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rr)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ar)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===or)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lr)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cr)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hr)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ur||i===dr||i===fr)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ur)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dr)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pr||i===mr||i===w1||i===gr)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===w1)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gr)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===$i)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var C9=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P9=`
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

}`;class Yo{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new N1(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:C9,fragmentShader:P9,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new L0(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zo extends bn{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,u=null,d=null,h=null,m=null,g=typeof XRWebGLBinding<"u",v=new Yo,p={},f=e.getContextAttributes(),E=null,C=null,x=[],y=[],b=new Ot,A=null,_=null,S=new Ge;S.viewport=new xe;let L=new Ge;L.viewport=new xe;let R=[S,L],P=new Yr,G=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let B=x[Y];if(B===void 0)B=new R0,x[Y]=B;return B.getTargetRaySpace()},this.getControllerGrip=function(Y){let B=x[Y];if(B===void 0)B=new R0,x[Y]=B;return B.getGripSpace()},this.getHand=function(Y){let B=x[Y];if(B===void 0)B=new R0,x[Y]=B;return B.getHandSpace()};function O(Y){let B=y.indexOf(Y.inputSource);if(B===-1)return;let q=x[B];if(q!==void 0)q.update(Y.inputSource,Y.frame,l||r),q.dispatchEvent({type:Y.type,data:Y.inputSource})}function W(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",z);for(let Y=0;Y<x.length;Y++){let B=y[Y];if(B===null)continue;y[Y]=null,x[Y].disconnect(B)}G=null,I=null,v.reset();for(let Y in p)delete p[Y];if(t.setRenderTarget(E),h=null,d=null,u=null,i=null,C=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(b.width,b.height,!1),_!==null){let Y=_.camera;Y.fov=_.fov,Y.zoom=_.zoom,Y.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){if(s=Y,n.isPresenting===!0)Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){if(a=Y,n.isPresenting===!0)Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){if(u===null&&g)u=new XRWebGLBinding(i,e);return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",W),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await e.makeXRCompatible();if(A=t.getPixelRatio(),t.getSize(b),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let q={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,e,q),i.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),C=new $e(h.framebufferWidth,h.framebufferHeight,{format:Mn,type:mn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let q=null,ot=null,ht=null;if(f.depth)ht=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=f.stencil?di:ui,ot=f.stencil?$i:ei;let ft={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),C=new $e(d.textureWidth,d.textureHeight,{format:Mn,type:mn,depthTexture:new _i(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Tt.setContext(i),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(Y){for(let B=0;B<Y.removed.length;B++){let q=Y.removed[B],ot=y.indexOf(q);if(ot>=0)y[ot]=null,x[ot].disconnect(q)}for(let B=0;B<Y.added.length;B++){let q=Y.added[B],ot=y.indexOf(q);if(ot===-1){for(let ft=0;ft<x.length;ft++)if(ft>=y.length){y.push(q),ot=ft;break}else if(y[ft]===null){y[ft]=q,ot=ft;break}if(ot===-1)break}let ht=x[ot];if(ht)ht.connect(q)}}let nt=new k,X=new k;function tt(Y,B,q){nt.setFromMatrixPosition(B.matrixWorld),X.setFromMatrixPosition(q.matrixWorld);let ot=nt.distanceTo(X),ht=B.projectionMatrix.elements,ft=q.projectionMatrix.elements,Gt=ht[14]/(ht[10]-1),Pt=ht[14]/(ht[10]+1),Dt=(ht[9]+1)/ht[5],Wt=(ht[9]-1)/ht[5],Bt=(ht[8]-1)/ht[0],ge=(ft[8]+1)/ft[0],Qt=Gt*Bt,be=Gt*ge,ue=ot/(-Bt+ge),se=ue*-Bt;if(B.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(se),Y.translateZ(ue),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ht[10]===-1)Y.projectionMatrix.copy(B.projectionMatrix),Y.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{let D=Gt+ue,de=Pt+ue,$t=Qt-se,ye=be+(ot-se),T=Dt*Pt/de*D,M=Wt*Pt/de*D;Y.projectionMatrix.makePerspective($t,ye,T,M,D,de),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Z(Y,B){if(B===null)Y.matrixWorld.copy(Y.matrix);else Y.matrixWorld.multiplyMatrices(B.matrixWorld,Y.matrix);Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let{near:B,far:q}=Y;if(v.texture!==null){if(v.depthNear>0)B=v.depthNear;if(v.depthFar>0)q=v.depthFar}if(P.near=L.near=S.near=B,P.far=L.far=S.far=q,G!==P.near||I!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),G=P.near,I=P.far;P.layers.mask=Y.layers.mask|6,S.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let ot=Y.parent,ht=P.cameras;Z(P,ot);for(let ft=0;ft<ht.length;ft++)Z(ht[ft],ot);if(ht.length===2)tt(P,S,L);else P.projectionMatrix.copy(S.projectionMatrix);if(_===null&&Y.isPerspectiveCamera)_={camera:Y,fov:Y.fov,zoom:Y.zoom};at(Y,P,ot)};function at(Y,B,q){if(q===null)Y.matrix.copy(B.matrixWorld);else Y.matrix.copy(q.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(B.matrixWorld);if(Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(B.projectionMatrix),Y.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y.isPerspectiveCamera)Y.fov=qi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(d===null&&h===null)return;return o},this.setFoveation=function(Y){if(o=Y,d!==null)d.fixedFoveation=Y;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=Y},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let rt=null;function Lt(Y,B){if(c=B.getViewerPose(l||r),m=B,c!==null){let q=c.views;if(h!==null)t.setRenderTargetFramebuffer(C,h.framebuffer),t.setRenderTarget(C);let ot=!1;if(q.length!==P.cameras.length)P.cameras.length=0,ot=!0;for(let Pt=0;Pt<q.length;Pt++){let Dt=q[Pt],Wt=null;if(h!==null)Wt=h.getViewport(Dt);else{let ge=u.getViewSubImage(d,Dt);if(Wt=ge.viewport,Pt===0)t.setRenderTargetTextures(C,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(C)}let Bt=R[Pt];if(Bt===void 0)Bt=new Ge,Bt.layers.enable(Pt),Bt.viewport=new xe,R[Pt]=Bt;if(Bt.matrix.fromArray(Dt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Dt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Pt===0)P.matrix.copy(Bt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(ot===!0)P.cameras.push(Bt)}let ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Pt=u.getDepthInformation(q[0]);if(Pt&&Pt.isValid&&Pt.texture)v.init(Pt,i.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<q.length;Pt++){let Dt=q[Pt].camera;if(Dt){let Wt=p[Dt];if(!Wt)Wt=new N1,p[Dt]=Wt;let Bt=u.getCameraImage(Dt);Wt.sourceTexture=Bt}}}}for(let q=0;q<x.length;q++){let ot=y[q],ht=x[q];if(ot!==null&&ht!==void 0)ht.update(ot,B,l||r)}if(rt)rt(Y,B);if(B.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:B});m=null}let Tt=new Fo;Tt.setAnimationLoop(Lt),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}}var I9=new _e,Jo=new zt;Jo.set(-1,0,0,0,1,0,0,0,1);function L9(t,e){function n(p,f){if(p.matrixAutoUpdate===!0)p.updateMatrix();f.value.copy(p.matrix)}function i(p,f){if(f.color.getRGB(p.fogColor.value,Ir(t)),f.isFog)p.fogNear.value=f.near,p.fogFar.value=f.far;else if(f.isFogExp2)p.fogDensity.value=f.density}function s(p,f,E,C,x){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(p,f);else if(f.isMeshLambertMaterial){if(r(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(p,f),d(p,f);else if(f.isMeshPhongMaterial){if(r(p,f),u(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(p,f),h(p,f),f.isMeshPhysicalMaterial)m(p,f,x)}else if(f.isMeshMatcapMaterial)r(p,f),g(p,f);else if(f.isMeshDepthMaterial)r(p,f);else if(f.isMeshDistanceMaterial)r(p,f),v(p,f);else if(f.isMeshNormalMaterial)r(p,f);else if(f.isLineBasicMaterial){if(a(p,f),f.isLineDashedMaterial)o(p,f)}else if(f.isPointsMaterial)l(p,f,E,C);else if(f.isSpriteMaterial)c(p,f);else if(f.isShadowMaterial)p.color.value.copy(f.color),p.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(p,f){if(p.opacity.value=f.opacity,f.color)p.diffuse.value.copy(f.color);if(f.emissive)p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.bumpMap){if(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Xe)p.bumpScale.value*=-1}if(f.normalMap){if(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Xe)p.normalScale.value.negate()}if(f.displacementMap)p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias;if(f.emissiveMap)p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform);if(f.specularMap)p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest;let E=e.get(f),{envMap:C,envMapRotation:x}=E;if(C){if(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(I9.makeRotationFromEuler(x)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(Jo);p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio}if(f.lightMap)p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,p.lightMapTransform);if(f.aoMap)p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform)}function a(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map)p.map.value=f.map,n(f.map,p.mapTransform)}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,E,C){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=C*0.5,f.map)p.map.value=f.map,n(f.map,p.uvTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function c(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,0.0001)}function d(p,f){if(f.gradientMap)p.gradientMap.value=f.gradientMap}function h(p,f){if(p.metalness.value=f.metalness,f.metalnessMap)p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=f.roughness,f.roughnessMap)p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform);if(f.envMap)p.envMapIntensity.value=f.envMapIntensity}function m(p,f,E){if(p.ior.value=f.ior,f.sheen>0){if(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform);if(f.sheenRoughnessMap)p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform);if(f.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xe)p.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)p.dispersion.value=f.dispersion;if(f.retroreflectivity>0)p.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap)p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform);if(f.iridescenceThicknessMap)p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(f.transmission>0){if(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap)p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=f.thickness,f.thicknessMap)p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap)p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform);if(f.specularIntensityMap)p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform)}function g(p,f){if(f.matcap)p.matcap.value=f.matcap}function v(p,f){let E=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function D9(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){let b=y.program;i.uniformBlockBinding(x,b)}function c(x,y){let b=s[x.id];if(b===void 0)p(x),b=u(x),s[x.id]=b,x.addEventListener("dispose",E);let A=y.program;i.updateUBOMapping(x,A);let _=e.render.frame;if(r[x.id]!==_)h(x),r[x.id]=_}function u(x){let y=d();x.__bindingPointIndex=y;let b=t.createBuffer(),{__size:A,usage:_}=x;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,A,_),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,b),b}function d(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return Ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){let y=s[x.id],{uniforms:b,__cache:A}=x;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let _=0,S=b.length;_<S;_++){let L=b[_];if(Array.isArray(L))for(let R=0,P=L.length;R<P;R++)m(L[R],_,R,A);else m(L,_,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(x,y,b,A){if(v(x,y,b,A)===!0){let{__offset:_,value:S}=x;if(Array.isArray(S)){let L=0;for(let R=0;R<S.length;R++){let P=S[R],G=f(P);if(g(P,x.__data,L),typeof P!=="number"&&typeof P!=="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P))L+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,_,x.__data)}}function g(x,y,b){if(typeof x==="number"||typeof x==="boolean")y[0]=x;else if(x.isMatrix3)y[0]=x.elements[0],y[1]=x.elements[1],y[2]=x.elements[2],y[3]=0,y[4]=x.elements[3],y[5]=x.elements[4],y[6]=x.elements[5],y[7]=0,y[8]=x.elements[6],y[9]=x.elements[7],y[10]=x.elements[8],y[11]=0;else if(ArrayBuffer.isView(x))y.set(new x.constructor(x.buffer,x.byteOffset,y.length));else x.toArray(y,b)}function v(x,y,b,A){let _=x.value,S=y+"_"+b;if(A[S]===void 0){if(typeof _==="number"||typeof _==="boolean")A[S]=_;else if(ArrayBuffer.isView(_))A[S]=_.slice();else A[S]=_.clone();return!0}else{let L=A[S];if(typeof _==="number"||typeof _==="boolean"){if(L!==_)return A[S]=_,!0}else if(ArrayBuffer.isView(_))return!0;else if(L.equals(_)===!1)return L.copy(_),!0}return!1}function p(x){let y=x.uniforms,b=0,A=16;for(let S=0,L=y.length;S<L;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let P=0,G=R.length;P<G;P++){let I=R[P],O=Array.isArray(I.value)?I.value:[I.value];for(let W=0,z=O.length;W<z;W++){let nt=O[W],X=f(nt),tt=b%A,Z=tt%X.boundary,at=tt+Z;if(b+=Z,at!==0&&A-at<X.storage)b+=A-at;I.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=b,b+=X.storage}}}let _=b%A;if(_>0)b+=A-_;return x.__size=b,x.__cache={},this}function f(x){let y={boundary:0,storage:0};if(typeof x==="number"||typeof x==="boolean")y.boundary=4,y.storage=4;else if(x.isVector2)y.boundary=8,y.storage=8;else if(x.isVector3||x.isColor)y.boundary=16,y.storage=12;else if(x.isVector4)y.boundary=16,y.storage=16;else if(x.isMatrix3)y.boundary=48,y.storage=48;else if(x.isMatrix4)y.boundary=64,y.storage=64;else if(x.isTexture)Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(x))y.boundary=16,y.storage=x.byteLength;else Ut("WebGLRenderer: Unsupported uniform value type.",x);return y}function E(x){let y=x.target;y.removeEventListener("dispose",E);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function C(){for(let x in s)t.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:C}}var N9=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function U9(){if(Sn===null)Sn=new Cr(N9,16,16,fi,vn),Sn.name="DFG_LUT",Sn.minFilter=qe,Sn.magFilter=qe,Sn.wrapS=_1,Sn.wrapT=_1,Sn.generateMipmaps=!1,Sn.needsUpdate=!0;return Sn}class l2{constructor(t={}){let{canvas:e=so(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=mn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;let g=h,v=new Set([ks,zs,Bs]),p=new Set([mn,ei,A0,$i,Fs,Os]),f=new Uint32Array(4),E=new Int32Array(4),C=new k,x=null,y=null,b=[],A=[],_=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1,R=null,P=null,G=null,I=null;this._outputColorSpace=$a;let O=0,W=0,z=null,nt=-1,X=null,tt=new xe,Z=new xe,at=null,rt=new Vt(0),Lt=0,{width:Tt,height:Y}=e,B=1,q=null,ot=null,ht=new xe(0,0,Tt,Y),ft=new xe(0,0,Tt,Y),Gt=!1,Pt=new I0,Dt=!1,Wt=!1,Bt=new _e,ge=new k,Qt=new xe,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function se(){return z===null?B:1}let D=n;function de(w,U){return e.getContext(w,U)}let $t,ye,T,M,N,J,st,ct,pt,K,et,vt,Ct,mt,lt,It,Nt,Kt,F,ut,Q,dt,bt;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${aa}`);if(e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",te,!1),D===null){if(D=de("webgl2",w),D===null)if(de("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(w){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",te,!1),Ft("WebGLRenderer: "+w.message),w}function it(){if($t=new H7(D),$t.init(),Q=new R9(D,$t),ye=new L7(D,$t,t,Q),T=new A9(D,$t),ye.reversedDepthBuffer&&d)T.buffers.depth.setReversed(!0);P=D.createFramebuffer(),G=D.createFramebuffer(),I=D.createFramebuffer(),M=new X7(D),N=new d9,J=new T9(D,$t,T,N,ye,Q,M),st=new G7(S),ct=new Y4(D),dt=new P7(D,ct),pt=new V7(D,ct,M,dt),K=new Y7(D,pt,ct,dt,M),Kt=new q7(D,ye,J),lt=new D7(N),et=new u9(S,st,$t,ye,dt,lt),vt=new L9(S,N),Ct=new p9,mt=new v9($t),Nt=new C7(S,st,T,K,m,o),It=new E9(S,K,ye),bt=new D9(D,M,ye,T),F=new I7(D,$t,M),ut=new W7(D,$t,M),M.programs=et.programs,S.capabilities=ye,S.extensions=$t,S.properties=N,S.renderLists=Ct,S.shadowMap=It,S.state=T,S.info=M}if(g!==mn)_=new J7(g,e.width,e.height,a,i,s);let _t=new Zo(S,D);this.xr=_t,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=$t.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=$t.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){if(w===void 0)return;B=w,this.setSize(Tt,Y,!1)},this.getSize=function(w){return w.set(Tt,Y)},this.setSize=function(w,U,j=!0){if(_t.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Tt=w,Y=U,e.width=Math.floor(w*B),e.height=Math.floor(U*B),j===!0)e.style.width=w+"px",e.style.height=U+"px";if(_!==null)_.setSize(e.width,e.height);this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Tt*B,Y*B).floor()},this.setDrawingBufferSize=function(w,U,j){Tt=w,Y=U,B=j,e.width=Math.floor(w*j),e.height=Math.floor(U*j),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(g===mn){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(tt)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,U,j,H){if(w.isVector4)ht.set(w.x,w.y,w.z,w.w);else ht.set(w,U,j,H);T.viewport(tt.copy(ht).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(ft)},this.setScissor=function(w,U,j,H){if(w.isVector4)ft.set(w.x,w.y,w.z,w.w);else ft.set(w,U,j,H);T.scissor(Z.copy(ft).multiplyScalar(B).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){T.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){q=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,j=!0){let H=0;if(w){let V=!1;if(z!==null){let yt=z.texture.format;V=v.has(yt)}if(V){let yt=z.texture.type,wt=p.has(yt),xt=Nt.getClearColor(),Et=Nt.getClearAlpha(),{r:Rt,g:Xt,b:Zt}=xt;if(wt)f[0]=Rt,f[1]=Xt,f[2]=Zt,f[3]=Et,D.clearBufferuiv(D.COLOR,0,f);else E[0]=Rt,E[1]=Xt,E[2]=Zt,E[3]=Et,D.clearBufferiv(D.COLOR,0,E)}else H|=D.COLOR_BUFFER_BIT}if(U)H|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(j)H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),R=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",te,!1),Nt.dispose(),Ct.dispose(),mt.dispose(),N.dispose(),st.dispose(),K.dispose(),dt.dispose(),bt.dispose(),et.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",C2),_t.removeEventListener("sessionend",P2),ii.stop()};function Ht(w){w.preventDefault(),Sr("WebGLRenderer: Context Lost."),L=!0}function fe(){Sr("WebGLRenderer: Context Restored."),L=!1;let w=M.autoReset,U=It.enabled,j=It.autoUpdate,H=It.needsUpdate,V=It.type;it(),M.autoReset=w,It.enabled=U,It.autoUpdate=j,It.needsUpdate=H,It.type=V}function te(w){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gn(w){let U=w.target;U.removeEventListener("dispose",gn),Tn(U)}function Tn(w){X3(w),N.remove(w)}function X3(w){let U=N.get(w).programs;if(U!==void 0){if(U.forEach(function(j){et.releaseProgram(j)}),w.isShaderMaterial)et.releaseShaderCache(w)}}this.renderBufferDirect=function(w,U,j,H,V,yt){if(U===null)U=be;let wt=V.isMesh&&V.matrixWorld.determinantAffine()<0,xt=Z3(w,U,j,H,V);T.setMaterial(H,wt);let Et=j.index,Rt=1;if(H.wireframe===!0){if(Et=pt.getWireframeAttribute(j),Et===void 0)return;Rt=2}let Xt=j.drawRange,Zt=j.attributes.position,At=Xt.start*Rt,ee=(Xt.start+Xt.count)*Rt;if(yt!==null)At=Math.max(At,yt.start*Rt),ee=Math.min(ee,(yt.start+yt.count)*Rt);if(Et!==null)At=Math.max(At,0),ee=Math.min(ee,Et.count);else if(Zt!==void 0&&Zt!==null)At=Math.max(At,0),ee=Math.min(ee,Zt.count);let Se=ee-At;if(Se<0||Se===1/0)return;dt.setup(V,H,xt,j,Et);let me,ce=F;if(Et!==null)me=ct.get(Et),ce=ut,ce.setIndex(me);if(V.isMesh)if(H.wireframe===!0)T.setLineWidth(H.wireframeLinewidth*se()),ce.setMode(D.LINES);else ce.setMode(D.TRIANGLES);else if(V.isLine){let Le=H.linewidth;if(Le===void 0)Le=1;if(T.setLineWidth(Le*se()),V.isLineSegments)ce.setMode(D.LINES);else if(V.isLineLoop)ce.setMode(D.LINE_LOOP);else ce.setMode(D.LINE_STRIP)}else if(V.isPoints)ce.setMode(D.POINTS);else if(V.isSprite)ce.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(!$t.get("WEBGL_multi_draw")){let{_multiDrawStarts:Le,_multiDrawCounts:St,_multiDrawCount:ze}=V,jt=Et?ct.get(Et).bytesPerElement:1,tn=N.get(H).currentProgram.getUniforms();for(let _n=0;_n<ze;_n++)tn.setValue(D,"_gl_DrawID",_n),ce.render(Le[_n]/jt,St[_n])}else ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)ce.renderInstances(At,Se,V.count);else if(j.isInstancedBufferGeometry){let Le=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,St=Math.min(j.instanceCount,Le);ce.renderInstances(At,Se,St)}else ce.render(At,Se)};function R2(w,U,j,H){if(R!==null&&w.isNodeMaterial)R.setObject(H,w);if(Dt===!0)lt.setState(w,j,!1);if(w.transparent===!0&&w.side===ve&&w.forceSinglePass===!1)w.side=Xe,w.needsUpdate=!0,J0(w,U,H),w.side=Zi,w.needsUpdate=!0,J0(w,U,H),w.side=ve;else J0(w,U,H)}this.compile=function(w,U,j=null){if(j===null)j=w;if(R!==null)R.renderStart(w,U,j);if(y=mt.get(j),y.init(U),A.push(y),j.traverseVisible(function(V){if(V.isLight&&V.layers.test(U.layers)){if(y.pushLight(V),V.castShadow)y.pushShadow(V)}}),w!==j)w.traverseVisible(function(V){if(V.isLight&&V.layers.test(U.layers)){if(y.pushLight(V),V.castShadow)y.pushShadow(V)}});if(y.setupLights(),R!==null)R.updateLights(y.state.lightsArray);if(Wt=this.localClippingEnabled,Dt=lt.init(this.clippingPlanes,Wt),Dt===!0)lt.setGlobalState(this.clippingPlanes,U);if(R!==null)It.render(y.state.shadowsArray,j,U);let H=new Set;if(w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let yt=V.material;if(yt)if(Array.isArray(yt))for(let wt=0;wt<yt.length;wt++){let xt=yt[wt];R2(xt,j,U,V),H.add(xt)}else R2(yt,j,U,V),H.add(yt)}),y=A.pop(),R!==null)R.renderEnd();return H},this.compileAsync=function(w,U,j=null){let H=this.compile(w,U,j);return new Promise((V)=>{function yt(){if(H.forEach(function(wt){let Et=N.get(wt).currentProgram;if(Et===void 0||Et.isReady())H.delete(wt)}),H.size===0){V(w);return}setTimeout(yt,10)}if($t.get("KHR_parallel_shader_compile")!==null)yt();else setTimeout(yt,10)})};let es=null;function q3(w){if(es)es(w)}function C2(){ii.stop()}function P2(){ii.start()}let ii=new Fo;if(ii.setAnimationLoop(q3),typeof self<"u")ii.setContext(self);this.setAnimationLoop=function(w){es=w,_t.setAnimationLoop(w),w===null?ii.stop():ii.start()},_t.addEventListener("sessionstart",C2),_t.addEventListener("sessionend",P2),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(R!==null)R.renderStart(w,U);let j=_t.enabled===!0&&_t.isPresenting===!0,H=_!==null&&(z===null||j)&&_.begin(S,z);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(_t.enabled===!0&&_t.isPresenting===!0&&(_===null||_.isCompositing()===!1)){if(_t.cameraAutoUpdate===!0)_t.updateCamera(U);U=_t.getCamera()}if(w.isScene===!0)w.onBeforeRender(S,w,U,z);if(y=mt.get(w,A.length),y.init(U),y.state.textureUnits=J.getTextureUnits(),A.push(y),Bt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Pt.setFromProjectionMatrix(Bt,br,U.reversedDepth),Wt=this.localClippingEnabled,Dt=lt.init(this.clippingPlanes,Wt),x=Ct.get(w,b.length),x.init(),b.push(x),_t.enabled===!0&&_t.isPresenting===!0){let wt=S.xr.getDepthSensingMesh();if(wt!==null)ns(wt,U,-1/0,S.sortObjects)}if(ns(w,U,0,S.sortObjects),x.finish(),R!==null)R.updateLights(y.state.lightsArray);if(S.sortObjects===!0)x.sort(q,ot);if(ue=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,ue)Nt.addToRenderList(x,w);if(this.info.render.frame++,this.info.autoReset===!0)this.info.reset();if(Dt===!0)lt.beginShadows();let V=y.state.shadowsArray;if(It.render(V,w,U),Dt===!0)lt.endShadows();if((H&&_.hasRenderPass())===!1){let wt=x.opaque,xt=x.transmissive;if(y.setupLights(),U.isArrayCamera){let Et=U.cameras;if(xt.length>0)for(let Rt=0,Xt=Et.length;Rt<Xt;Rt++){let Zt=Et[Rt];L2(wt,xt,w,Zt)}if(ue)Nt.render(w);for(let Rt=0,Xt=Et.length;Rt<Xt;Rt++){let Zt=Et[Rt];I2(x,w,Zt,Zt.viewport)}}else{if(xt.length>0)L2(wt,xt,w,U);if(ue)Nt.render(w);I2(x,w,U)}}if(z!==null&&W===0)J.updateMultisampleRenderTarget(z),J.updateRenderTargetMipmap(z);if(H)_.end(S);if(w.isScene===!0)w.onAfterRender(S,w,U);if(dt.resetDefaultState(),nt=-1,X=null,A.pop(),A.length>0){if(y=A[A.length-1],J.setTextureUnits(y.state.textureUnits),Dt===!0)lt.setGlobalState(S.clippingPlanes,y.state.camera)}else y=null;if(b.pop(),b.length>0)x=b[b.length-1];else x=null;if(R!==null)R.renderEnd()};function ns(w,U,j,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(U)}else if(w.isLightProbeGrid)y.pushLightProbeGrid(w);else if(w.isLight){if(y.pushLight(w),w.castShadow)y.pushShadow(w)}else if(w.isSprite){if(!w.frustumCulled||w.intersectsFrustum(Pt)){if(H)Qt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Bt);let wt=K.update(w),xt=w.material;if(xt.visible)x.push(w,wt,xt,j,Qt.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){if(!w.frustumCulled||w.intersectsFrustum(Pt)){let wt=K.update(w),xt=w.material;if(H){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Qt.copy(w.boundingSphere.center)}else{if(wt.boundingSphere===null)wt.computeBoundingSphere();Qt.copy(wt.boundingSphere.center)}Qt.applyMatrix4(w.matrixWorld).applyMatrix4(Bt)}if(Array.isArray(xt)){let Et=wt.groups;for(let Rt=0,Xt=Et.length;Rt<Xt;Rt++){let Zt=Et[Rt],At=xt[Zt.materialIndex];if(At&&At.visible)x.push(w,wt,At,j,Qt.z,Zt,U)}}else if(xt.visible)x.push(w,wt,xt,j,Qt.z,null,U)}}}let yt=w.children;for(let wt=0,xt=yt.length;wt<xt;wt++)ns(yt[wt],U,j,H)}function I2(w,U,j,H){let{opaque:V,transmissive:yt,transparent:wt}=w;if(y.setupLightsView(j),Dt===!0)lt.setGlobalState(S.clippingPlanes,j);if(H)T.viewport(tt.copy(H));if(V.length>0)Z0(V,U,j);if(yt.length>0)Z0(yt,U,j);if(wt.length>0)Z0(wt,U,j);T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function L2(w,U,j,H){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[H.id]===void 0){let At=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[H.id]=new $e(1,1,{generateMipmaps:!0,type:At?vn:mn,minFilter:hi,samples:Math.max(4,ye.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let yt=y.state.transmissionRenderTarget[H.id],wt=H.viewport||tt;yt.setSize(wt.z*S.transmissionResolutionScale,wt.w*S.transmissionResolutionScale);let xt=S.getRenderTarget(),Et=S.getActiveCubeFace(),Rt=S.getActiveMipmapLevel();if(S.setRenderTarget(yt),S.getClearColor(rt),Lt=S.getClearAlpha(),Lt<1)S.setClearColor(16777215,0.5);if(S.clear(),ue)Nt.render(j);let Xt=S.toneMapping;S.toneMapping=pn;let Zt=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(y.setupLightsView(H),Dt===!0)lt.setGlobalState(S.clippingPlanes,H);if(Z0(w,j,H),J.updateMultisampleRenderTarget(yt),J.updateRenderTargetMipmap(yt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let ee=0,Se=U.length;ee<Se;ee++){let me=U[ee],{object:ce,geometry:Le,material:St,group:ze}=me;if(St.side===ve&&ce.layers.test(H.layers)){let jt=St.side;St.side=Xe,St.needsUpdate=!0,D2(ce,j,H,Le,St,ze),St.side=jt,St.needsUpdate=!0,At=!0}}if(At===!0)J.updateMultisampleRenderTarget(yt),J.updateRenderTargetMipmap(yt)}if(S.setRenderTarget(xt,Et,Rt),S.setClearColor(rt,Lt),Zt!==void 0)H.viewport=Zt;S.toneMapping=Xt}function Z0(w,U,j){let H=U.isScene===!0?U.overrideMaterial:null;for(let V=0,yt=w.length;V<yt;V++){let wt=w[V],{object:xt,geometry:Et,group:Rt}=wt,Xt=wt.material;if(Xt.allowOverride===!0&&H!==null)Xt=H;if(xt.layers.test(j.layers))D2(xt,U,j,Et,Xt,Rt)}}function D2(w,U,j,H,V,yt){if(R!==null&&V.isNodeMaterial)R.setObject(w,V);if(w.onBeforeRender(S,U,j,H,V,yt),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(S,U,j,H,w,yt),V.transparent===!0&&V.side===ve&&V.forceSinglePass===!1)V.side=Xe,V.needsUpdate=!0,S.renderBufferDirect(j,U,H,V,w,yt),V.side=Zi,V.needsUpdate=!0,S.renderBufferDirect(j,U,H,V,w,yt),V.side=ve;else S.renderBufferDirect(j,U,H,V,w,yt);w.onAfterRender(S,U,j,H,V,yt)}function J0(w,U,j){if(U.isScene!==!0)U=be;let H=N.get(w),V=y.state.lights,yt=y.state.shadowsArray,wt=V.state.version,xt=et.getParameters(w,V.state,yt,U,j,y.state.lightProbeGridArray),Et=et.getProgramCacheKey(xt),Rt=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Xt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(H.envMap=st.get(w.envMap||H.environment,Xt),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Rt===void 0)w.addEventListener("dispose",gn),Rt=new Map,H.programs=Rt;let Zt=Rt.get(Et);if(Zt!==void 0){if(H.currentProgram===Zt&&H.lightsStateVersion===wt)return U2(w,xt),Zt}else{if(xt.uniforms=et.getUniforms(w),R!==null&&w.isNodeMaterial)R.build(w,j,xt);w.onBeforeCompile(xt,S),Zt=et.acquireProgram(xt,Et),Rt.set(Et,Zt),H.uniforms=xt.uniforms}let At=H.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)At.clippingPlanes=lt.uniform;if(U2(w,xt),H.needsLights=j3(w),H.lightsStateVersion=wt,H.needsLights)At.ambientLightColor.value=V.state.ambient,At.lightProbe.value=V.state.probe,At.sunLights.value=V.state.sun,At.sunLightShadows.value=V.state.sunShadow,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.sunShadowMatrix.value=V.state.sunShadowMatrix,At.sunShadowCascade.value=V.state.sunShadowCascade,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix;return H.lightProbeGrid=y.state.lightProbeGridArray.length>0,H.currentProgram=Zt,H.uniformsList=null,Zt}function N2(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=z0.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function U2(w,U){let j=N.get(w);j.outputColorSpace=U.outputColorSpace,j.batching=U.batching,j.batchingColor=U.batchingColor,j.instancing=U.instancing,j.instancingColor=U.instancingColor,j.instancingMorph=U.instancingMorph,j.skinning=U.skinning,j.morphTargets=U.morphTargets,j.morphNormals=U.morphNormals,j.morphColors=U.morphColors,j.morphTargetsCount=U.morphTargetsCount,j.numClippingPlanes=U.numClippingPlanes,j.numIntersection=U.numClipIntersection,j.vertexAlphas=U.vertexAlphas,j.vertexTangents=U.vertexTangents,j.toneMapping=U.toneMapping}function Y3(w,U){if(w.length===0)return null;if(w.length===1)return w[0].texture!==null?w[0]:null;C.setFromMatrixPosition(U.matrixWorld);for(let j=0,H=w.length;j<H;j++){let V=w[j];if(V.texture!==null&&V.boundingBox.containsPoint(C))return V}return null}function Z3(w,U,j,H,V){if(U.isScene!==!0)U=be;J.resetTextureUnits();let yt=U.fog,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,xt=z===null?S.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Jt.workingColorSpace,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Rt=st.get(H.envMap||wt,Et),Xt=H.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Zt=!!j.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!j.morphAttributes.position,ee=!!j.morphAttributes.normal,Se=!!j.morphAttributes.color,me=pn;if(H.toneMapped){if(z===null||z.isXRRenderTarget===!0)me=S.toneMapping}let ce=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Le=ce!==void 0?ce.length:0,St=N.get(H),ze=y.state.lights;if(Dt===!0){if(Wt===!0||w!==X){let pe=w===X&&H.id===nt;lt.setState(H,w,pe)}}let jt=!1;if(H.version===St.__version){if(St.needsLights&&St.lightsStateVersion!==ze.state.version)jt=!0;else if(St.outputColorSpace!==xt)jt=!0;else if(V.isBatchedMesh&&St.batching===!1)jt=!0;else if(!V.isBatchedMesh&&St.batching===!0)jt=!0;else if(V.isBatchedMesh&&St.batchingColor===!0&&V._colorsTexture===null)jt=!0;else if(V.isBatchedMesh&&St.batchingColor===!1&&V._colorsTexture!==null)jt=!0;else if(V.isInstancedMesh&&St.instancing===!1)jt=!0;else if(!V.isInstancedMesh&&St.instancing===!0)jt=!0;else if(V.isSkinnedMesh&&St.skinning===!1)jt=!0;else if(!V.isSkinnedMesh&&St.skinning===!0)jt=!0;else if(V.isInstancedMesh&&St.instancingColor===!0&&V.instanceColor===null)jt=!0;else if(V.isInstancedMesh&&St.instancingColor===!1&&V.instanceColor!==null)jt=!0;else if(V.isInstancedMesh&&St.instancingMorph===!0&&V.morphTexture===null)jt=!0;else if(V.isInstancedMesh&&St.instancingMorph===!1&&V.morphTexture!==null)jt=!0;else if(St.envMap!==Rt)jt=!0;else if(H.fog===!0&&St.fog!==yt)jt=!0;else if(St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==lt.numPlanes||St.numIntersection!==lt.numIntersection))jt=!0;else if(St.vertexAlphas!==Xt)jt=!0;else if(St.vertexTangents!==Zt)jt=!0;else if(St.morphTargets!==At)jt=!0;else if(St.morphNormals!==ee)jt=!0;else if(St.morphColors!==Se)jt=!0;else if(St.toneMapping!==me)jt=!0;else if(St.morphTargetsCount!==Le)jt=!0;else if(!!St.lightProbeGrid!==y.state.lightProbeGridArray.length>0)jt=!0}else jt=!0,St.__version=H.version;let tn=St.currentProgram;if(jt===!0){if(tn=J0(H,U,V),R&&H.isNodeMaterial)R.onUpdateProgram(H,tn,St)}let _n=!1,Vn=!1,Ri=!1,re=tn.getUniforms(),Me=St.uniforms;if(T.useProgram(tn.program))_n=!0,Vn=!0,Ri=!0;if(H.id!==nt)nt=H.id,Vn=!0;if(St.needsLights){let pe=Y3(y.state.lightProbeGridArray,V);if(St.lightProbeGrid!==pe)St.lightProbeGrid=pe,Vn=!0}if(_n||X!==w){if(T.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();re.setValue(D,"projectionMatrix",w.projectionMatrix),re.setValue(D,"viewMatrix",w.matrixWorldInverse);let Xn=re.map.cameraPosition;if(Xn!==void 0)Xn.setValue(D,ge.setFromMatrixPosition(w.matrixWorld));if(ye.logarithmicDepthBuffer)re.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)re.setValue(D,"isOrthographic",w.isOrthographicCamera===!0);if(X!==w)X=w,Vn=!0,Ri=!0}if(St.needsLights){if(ze.state.sunShadowMap.length>0)re.setValue(D,"sunShadowMap",ze.state.sunShadowMap,J);if(ze.state.directionalShadowMap.length>0)re.setValue(D,"directionalShadowMap",ze.state.directionalShadowMap,J);if(ze.state.spotShadowMap.length>0)re.setValue(D,"spotShadowMap",ze.state.spotShadowMap,J);if(ze.state.pointShadowMap.length>0)re.setValue(D,"pointShadowMap",ze.state.pointShadowMap,J)}if(V.isSkinnedMesh){re.setOptional(D,V,"bindMatrix"),re.setOptional(D,V,"bindMatrixInverse");let pe=V.skeleton;if(pe){if(pe.boneTexture===null)pe.computeBoneTexture();re.setValue(D,"boneTexture",pe.boneTexture,J)}}if(V.isBatchedMesh){if(re.setOptional(D,V,"batchingTexture"),re.setValue(D,"batchingTexture",V._matricesTexture,J),re.setOptional(D,V,"batchingIdTexture"),re.setValue(D,"batchingIdTexture",V._indirectTexture,J),re.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null)re.setValue(D,"batchingColorTexture",V._colorsTexture,J)}let Wn=j.morphAttributes;if(Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)Kt.update(V,j,tn);if(Vn||St.receiveShadow!==V.receiveShadow)St.receiveShadow=V.receiveShadow,re.setValue(D,"receiveShadow",V.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null)Me.envMapIntensity.value=U.environmentIntensity;if(Me.dfgLUT!==void 0)Me.dfgLUT.value=U9();if(Vn){if(re.setValue(D,"toneMappingExposure",S.toneMappingExposure),St.needsLights)J3(Me,Ri);if(yt&&H.fog===!0)vt.refreshFogUniforms(Me,yt);if(vt.refreshMaterialUniforms(Me,H,B,Y,y.state.transmissionRenderTarget[w.id]),St.needsLights&&St.lightProbeGrid){let pe=St.lightProbeGrid;Me.probesSH.value=pe.texture,Me.probesMin.value.copy(pe.boundingBox.min),Me.probesMax.value.copy(pe.boundingBox.max),Me.probesResolution.value.copy(pe.resolution)}z0.upload(D,N2(St),Me,J)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)z0.upload(D,N2(St),Me,J),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)re.setValue(D,"center",V.center);if(re.setValue(D,"modelViewMatrix",V.modelViewMatrix),re.setValue(D,"normalMatrix",V.normalMatrix),re.setValue(D,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let pe=H.uniformsGroups;for(let Xn=0,Ci=pe.length;Xn<Ci;Xn++){let O2=pe[Xn];bt.update(O2,tn),bt.bind(O2,tn)}}return tn}function J3(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function j3(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(w,U,j){let H=N.get(w);if(H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;N.get(w.texture).__webglTexture=U,N.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:j,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let j=N.get(w);j.__webglFramebuffer=U,j.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,j=0){z=w,O=U,W=j;let H=null,V=!1,yt=!1;if(w){let xt=N.get(w);if(xt.__useDefaultFramebuffer!==void 0){T.bindFramebuffer(D.FRAMEBUFFER,xt.__webglFramebuffer),tt.copy(w.viewport),Z.copy(w.scissor),at=w.scissorTest,T.viewport(tt),T.scissor(Z),T.setScissorTest(at),nt=-1;return}else if(xt.__webglFramebuffer===void 0)J.setupRenderTarget(w);else if(xt.__hasExternalTextures)J.rebindTextures(w,N.get(w.texture).__webglTexture,N.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xt=w.depthTexture;if(xt.__boundDepthTexture!==Xt){if(Xt!==null&&N.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(w)}}let Et=w.texture;if(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)yt=!0;let Rt=N.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Rt[U]))H=Rt[U][j];else H=Rt[U];V=!0}else if(w.samples>0&&J.useMultisampledRTT(w)===!1)H=N.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Rt))H=Rt[j];else H=Rt;tt.copy(w.viewport),Z.copy(w.scissor),at=w.scissorTest}else tt.copy(ht).multiplyScalar(B).floor(),Z.copy(ft).multiplyScalar(B).floor(),at=Gt;if(j!==0)H=P;if(T.bindFramebuffer(D.FRAMEBUFFER,H))T.drawBuffers(w,H);if(T.viewport(tt),T.scissor(Z),T.setScissorTest(at),V){let xt=N.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,j)}else if(yt){let xt=U;for(let Et=0;Et<w.textures.length;Et++){let Rt=N.get(w.textures[Et]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Et,Rt.__webglTexture,j,xt)}}else if(w!==null&&j!==0){let xt=N.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xt.__webglTexture,j)}nt=-1};function F2(w){let U=N.get(w);if(U.__readFormat!==w.format||U.__readType!==w.type)U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=ye.textureFormatReadable(w.format),U.__typeReadable=ye.textureTypeReadable(w.type);return U}if(this.readRenderTargetPixels=function(w,U,j,H,V,yt,wt,xt=0){if(!(w&&w.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=N.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0)Et=Et[wt];if(Et){T.bindFramebuffer(D.FRAMEBUFFER,Et);try{let Rt=w.textures[xt],{format:Xt,type:Zt}=Rt;if(w.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+xt);let At=F2(Rt);if(At.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=w.width-H&&(j>=0&&j<=w.height-V))D.readPixels(U,j,H,V,Q.convert(Xt),Q.convert(Zt),yt)}finally{let Rt=z!==null?N.get(z).__webglFramebuffer:null;T.bindFramebuffer(D.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(w,U,j,H,V,yt,wt,xt=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=N.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&wt!==void 0)Et=Et[wt];if(Et)if(U>=0&&U<=w.width-H&&(j>=0&&j<=w.height-V)){T.bindFramebuffer(D.FRAMEBUFFER,Et);let Rt=w.textures[xt],{format:Xt,type:Zt}=Rt;if(w.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+xt);let At=F2(Rt);if(At.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.bufferData(D.PIXEL_PACK_BUFFER,yt.byteLength,D.STREAM_READ),D.readPixels(U,j,H,V,Q.convert(Xt),Q.convert(Zt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Se=z!==null?N.get(z).__webglFramebuffer:null;T.bindFramebuffer(D.FRAMEBUFFER,Se);let me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ao(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ee),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,yt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ee),D.deleteSync(me),yt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,j=0){let H=Math.pow(2,-j),V=Math.floor(w.image.width*H),yt=Math.floor(w.image.height*H),wt=U!==null?U.x:0,xt=U!==null?U.y:0;J.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,wt,xt,V,yt),T.unbindTexture()},this.copyTextureToTexture=function(w,U,j=null,H=null,V=0,yt=0){let wt,xt,Et,Rt,Xt,Zt,At,ee,Se,me=w.isCompressedTexture?w.mipmaps[yt]:w.image;if(j!==null)wt=j.max.x-j.min.x,xt=j.max.y-j.min.y,Et=j.isBox3?j.max.z-j.min.z:1,Rt=j.min.x,Xt=j.min.y,Zt=j.isBox3?j.min.z:0;else{let Me=Math.pow(2,-V);if(wt=Math.floor(me.width*Me),xt=Math.floor(me.height*Me),w.isDataArrayTexture)Et=me.depth;else if(w.isData3DTexture)Et=Math.floor(me.depth*Me);else Et=1;Rt=0,Xt=0,Zt=0}if(H!==null)At=H.x,ee=H.y,Se=H.z;else At=0,ee=0,Se=0;let ce=Q.convert(U.format),Le=Q.convert(U.type),St;if(U.isData3DTexture)J.setTexture3D(U,0),St=D.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)J.setTexture2DArray(U,0),St=D.TEXTURE_2D_ARRAY;else J.setTexture2D(U,0),St=D.TEXTURE_2D;T.activeTexture(D.TEXTURE0),T.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let ze=T.getParameter(D.UNPACK_ROW_LENGTH),jt=T.getParameter(D.UNPACK_IMAGE_HEIGHT),tn=T.getParameter(D.UNPACK_SKIP_PIXELS),_n=T.getParameter(D.UNPACK_SKIP_ROWS),Vn=T.getParameter(D.UNPACK_SKIP_IMAGES);T.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),T.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),T.pixelStorei(D.UNPACK_SKIP_PIXELS,Rt),T.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),T.pixelStorei(D.UNPACK_SKIP_IMAGES,Zt);let Ri=w.isDataArrayTexture||w.isData3DTexture,re=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Me=N.get(w),Wn=N.get(U),pe=N.get(Me.__renderTarget),Xn=N.get(Wn.__renderTarget);T.bindFramebuffer(D.READ_FRAMEBUFFER,pe.__webglFramebuffer),T.bindFramebuffer(D.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let Ci=0;Ci<Et;Ci++){if(Ri)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,N.get(w).__webglTexture,V,Zt+Ci),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,N.get(U).__webglTexture,yt,Se+Ci);D.blitFramebuffer(Rt,Xt,wt,xt,At,ee,wt,xt,D.DEPTH_BUFFER_BIT,D.NEAREST)}T.bindFramebuffer(D.READ_FRAMEBUFFER,null),T.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||N.has(w)){let Me=N.get(w),Wn=N.get(U);T.bindFramebuffer(D.READ_FRAMEBUFFER,G),T.bindFramebuffer(D.DRAW_FRAMEBUFFER,I);for(let pe=0;pe<Et;pe++){if(Ri)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.__webglTexture,V,Zt+pe);else D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,V);if(re)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wn.__webglTexture,yt,Se+pe);else D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wn.__webglTexture,yt);if(V!==0)D.blitFramebuffer(Rt,Xt,wt,xt,At,ee,wt,xt,D.COLOR_BUFFER_BIT,D.NEAREST);else if(re)D.copyTexSubImage3D(St,yt,At,ee,Se+pe,Rt,Xt,wt,xt);else D.copyTexSubImage2D(St,yt,At,ee,Rt,Xt,wt,xt)}T.bindFramebuffer(D.READ_FRAMEBUFFER,null),T.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(re)if(w.isDataTexture||w.isData3DTexture)D.texSubImage3D(St,yt,At,ee,Se,wt,xt,Et,ce,Le,me.data);else if(U.isCompressedArrayTexture)D.compressedTexSubImage3D(St,yt,At,ee,Se,wt,xt,Et,ce,me.data);else D.texSubImage3D(St,yt,At,ee,Se,wt,xt,Et,ce,Le,me);else if(w.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,yt,At,ee,wt,xt,ce,Le,me.data);else if(w.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,yt,At,ee,me.width,me.height,ce,me.data);else D.texSubImage2D(D.TEXTURE_2D,yt,At,ee,wt,xt,ce,Le,me);if(T.pixelStorei(D.UNPACK_ROW_LENGTH,ze),T.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jt),T.pixelStorei(D.UNPACK_SKIP_PIXELS,tn),T.pixelStorei(D.UNPACK_SKIP_ROWS,_n),T.pixelStorei(D.UNPACK_SKIP_IMAGES,Vn),yt===0&&U.generateMipmaps)D.generateMipmap(St);T.unbindTexture()},this.initRenderTarget=function(w){if(N.get(w).__webglFramebuffer===void 0)J.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)J.setTextureCube(w,0);else if(w.isData3DTexture)J.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)J.setTexture2DArray(w,0);else J.setTexture2D(w,0);T.unbindTexture()},this.resetState=function(){O=0,W=0,z=null,T.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return br}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}var jo={type:"change"},h2={type:"start"},Ko={type:"end"},W1=new P0,$o=new We,O9=Math.cos(70*Er.DEG2RAD),Te=new k,Ye=2*Math.PI,ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c2=0.000001;class u2 extends z1{constructor(t,e=null){super(t,e);if(this.state=ie.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Kn.ROTATE,MIDDLE:Kn.DOLLY,RIGHT:Kn.PAN},this.touches={ONE:Qn.ROTATE,TWO:Qn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new sn,this._lastTargetPosition=new k,this._quat=new sn().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new U0,this._sphericalDelta=new U0,this._scale=1,this._panOffset=new k,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new k,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=z9.bind(this),this._onPointerDown=B9.bind(this),this._onPointerUp=k9.bind(this),this._onContextMenu=Y9.bind(this),this._onMouseWheel=V9.bind(this),this._onKeyDown=W9.bind(this),this._onTouchStart=X9.bind(this),this._onTouchMove=q9.bind(this),this._onMouseDown=G9.bind(this),this._onMouseMove=H9.bind(this),this._interceptControlDown=Z9.bind(this),this._interceptControlUp=J9.bind(this),this.domElement!==null)this.connect(this.domElement);this.update()}set cursorStyle(t){if(this._cursorStyle=t,t==="grab")this.domElement.style.cursor="grab";else this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents();let t=this.domElement.getRootNode();t.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),t.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jo),this.update(),this.state=ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;if(Te.copy(e).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===ie.NONE)this._rotateLeft(this._getAutoRotationAngle(t));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;if(isFinite(n)&&isFinite(i)){if(n<-Math.PI)n+=Ye;else if(n>Math.PI)n-=Ye;if(i<-Math.PI)i+=Ye;else if(i>Math.PI)i-=Ye;if(n<=i)this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),e.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){let a=Te.length();r=this._clampDistance(a*this._scale);let o=a-r;this.object.position.addScaledVector(this._dollyDirection,o),this.object.updateMatrixWorld(),s=!!o}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=o!==this.object.zoom;let l=new k(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(r!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position);else if(W1.origin.copy(this.object.position),W1.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(W1.direction))<O9)this.object.lookAt(this.target);else $o.setFromNormalAndCoplanarPoint(this.object.up,this.target),W1.intersectPlane($o,this.target)}else if(this.object.isOrthographicCamera){let r=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom)this.object.updateProjectionMatrix(),s=!0}if(this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>c2||8*(1-this._lastQuaternion.dot(this.object.quaternion))>c2||this._lastTargetPosition.distanceToSquared(this.target)>c2)return this.dispatchEvent(jo),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle(t){if(t!==null)return Ye/60*this.autoRotateSpeed*t;else return Ye/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*0.01);return Math.pow(0.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Te.setFromMatrixColumn(e,0),Te.multiplyScalar(-t),this._panOffset.add(Te)}_panUp(t,e){if(this.screenSpacePanning===!0)Te.setFromMatrixColumn(e,1);else Te.setFromMatrixColumn(e,0),Te.crossVectors(this.object.up,Te);Te.multiplyScalar(t),this._panOffset.add(Te)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;Te.copy(i).sub(this.target);let s=Te.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn(t){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=t;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=t-n.left,s=e-n.top,{width:r,height:a}=n;this._mouse.x=i/r*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){if(this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){if(this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0)this._dollyIn(this._getZoomScale(t.deltaY));else if(t.deltaY>0)this._dollyOut(this._getZoomScale(t.deltaY));this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(Ye*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,this.keyPanSpeed);e=!0;break;case this.keys.BOTTOM:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateUp(-Ye*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(0,-this.keyPanSpeed);e=!0;break;case this.keys.LEFT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(Ye*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(this.keyPanSpeed,0);e=!0;break;case this.keys.RIGHT:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate)this._rotateLeft(-Ye*this.keyRotateSpeed/this.domElement.clientHeight)}else if(this.enablePan)this._pan(-this.keyPanSpeed,0);e=!0;break}if(e)t.preventDefault(),this.update()}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panStart.set(n,i)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enablePan)this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){if(this.enableZoom)this._handleTouchStartDolly(t);if(this.enableRotate)this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=0.5*(t.pageX+n.x),s=0.5*(t.pageY+n.y);this._rotateEnd.set(i,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Ye*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ye*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=0.5*(t.pageX+e.x),i=0.5*(t.pageY+e.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,i=t.pageY-e.y,s=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let r=(t.pageX+e.x)*0.5,a=(t.pageY+e.y)*0.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enablePan)this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){if(this.enableZoom)this._handleTouchMoveDolly(t);if(this.enableRotate)this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];if(e===void 0)e=new Ot,this._pointerPositions[t.pointerId]=e;e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}if(t.ctrlKey&&!this._controlActive)n.deltaY*=10;return n}}function B9(t){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer(t))return;if(this._addPointer(t),t.pointerType==="touch")this._onTouchStart(t);else this._onMouseDown(t);if(this._cursorStyle==="grab")this.domElement.style.cursor="grabbing"}function z9(t){if(this.enabled===!1)return;if(t.pointerType==="touch")this._onTouchMove(t);else this._onMouseMove(t)}function k9(t){switch(this._removePointer(t),this._pointers.length){case 0:if(this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ko),this.state=ie.NONE,this._cursorStyle==="grab")this.domElement.style.cursor="grab";break;case 1:let e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function G9(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Kn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=ie.DOLLY;break;case Kn.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ie.ROTATE}break;case Kn.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=ie.PAN}break;default:this.state=ie.NONE}if(this.state!==ie.NONE)this.dispatchEvent(h2)}function H9(t){switch(this.state){case ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function V9(t){if(this.enabled===!1||this.enableZoom===!1||this.state!==ie.NONE)return;t.preventDefault(),this.dispatchEvent(h2),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Ko)}function W9(t){if(this.enabled===!1)return;this._handleKeyDown(t)}function X9(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case Qn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(t),this.state=ie.TOUCH_ROTATE;break;case Qn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(t),this.state=ie.TOUCH_PAN;break;default:this.state=ie.NONE}break;case 2:switch(this.touches.TWO){case Qn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=ie.TOUCH_DOLLY_PAN;break;case Qn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=ie.TOUCH_DOLLY_ROTATE;break;default:this.state=ie.NONE}break;default:this.state=ie.NONE}if(this.state!==ie.NONE)this.dispatchEvent(h2)}function q9(t){switch(this._trackPointer(t),this.state){case ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=ie.NONE}}function Y9(t){if(this.enabled===!1)return;t.preventDefault()}function Z9(t){if(t.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function J9(t){if(t.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function d2(t){let e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),i=t.byteOffset+4+e,s=t.buffer,r=new Map;for(let[a,o,l,c]of n){let u=Float32Array.from(new Int16Array(s,i,o*3),(m)=>m*0.01);i+=o*6;let d=new Uint16Array(s,i,l);i+=2*l;let h=c?new Uint16Array(s,i,o):void 0;if(c)i+=2*o;r.set(a,a==="skin"?{xyz:u,tri:d,visibility:h}:{xyz:u,tri:d,station:h})}if(i!==t.byteOffset+t.length)throw Error("Incomplete head geometry");return r}function e3(t){let e=atob(document.getElementById(t).textContent.trim()),n=new Uint8Array(e.length);for(let i=0;i<e.length;i++)n[i]=e.charCodeAt(i);return n}var kt=(t,e,n)=>Math.min(n,Math.max(e,t));function Mt(t,e,n){let i=kt((n-t)/(e-t),0,1);return i*i*(3-2*i)}var G0=(t,e)=>[t[0]-e[0],t[1]-e[1],t[2]-e[2]],ae=(t,e)=>[t[0]+e[0],t[1]+e[1],t[2]+e[2]],Ze=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],oe=(t,e,n)=>ae(Ze(t,1-n),Ze(e,n)),s0=(t)=>Ze(t,1/(Math.hypot(...t)||1)),k0=(t,e)=>[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]],Qo=new Map;function n3(t,e){let n=Qo.get(t);if(!n)n=new Uint16Array(e()),Qo.set(t,n);return n}function Si(t,e,n,i){let s=(o,l,c)=>(o*e+l)*n+c,r=new Float32Array(t*e*n*3);for(let o=0;o<t;o++)for(let l=0;l<e;l++)for(let c=0;c<n;c++)r.set(i(o,l,c),3*s(o,l,c));let a=n3([t,e,n].join(":"),()=>{let o=[],l=[t,e,n];for(let c=0;c<3;c++){let u=(c+1)%3,d=(c+2)%3;for(let h=0;h<2;h++){let m=(g,v)=>{let p=[0,0,0];return p[c]=h*(l[c]-1),p[u]=g,p[d]=v,s(p[0],p[1],p[2])};for(let g=0;g<l[u]-1;g++)for(let v=0;v<l[d]-1;v++){let p=m(g,v),f=m(g+1,v),E=m(g+1,v+1),C=m(g,v+1);if(h)o.push(p,f,E,p,E,C);else o.push(p,C,E,p,E,f)}}}return o});return{xyz:r,tri:a}}function Fn(t,e,n){let i=new Float32Array(3*(t*e+2));for(let r=0;r<t;r++)for(let a=0;a<e;a++){let o=n(r,a*2*Math.PI/e);if(i.set(o,3*(r*e+a)),r===0||r===t-1){let l=3*(t*e+(r===0?0:1));for(let c=0;c<3;c++)i[l+c]+=o[c]/e}}let s=n3("tube"+t+":"+e,()=>{let r=[];for(let a=0;a<t;a++)for(let o=0;o<e;o++){let l=a*e+o,c=a*e+(o+1)%e;if(a===0)r.push(c,l,t*e);if(a===t-1)r.push(l,c,t*e+1);else r.push(l,c,c+e,l,c+e,l+e)}return r});return{xyz:i,tri:s}}function Qe(t,e,n=1,i=9){let s=t.map((o,l)=>s0(G0(t[Math.min(l+1,t.length-1)],t[Math.max(l-1,0)]))),r=Math.abs(s[0][2])>0.9?[0,1,0]:[0,0,1],a=s.map((o)=>{let l=s0(k0(r,o));return r=s0(k0(o,l)),[l,r]});return Fn(t.length,i,(o,l)=>ae(t[o],ae(Ze(a[o][0],e[o]*Math.cos(l)),Ze(a[o][1],n*e[o]*Math.sin(l)))))}function H0(t,e,n=14){return Fn(12,n,(i,s)=>{let r=(i/11-0.5)*(Math.PI-0.02);return[t[0]+e[0]*Math.cos(r)*Math.cos(s),t[1]+e[1]*Math.sin(r),t[2]-e[2]*Math.cos(r)*Math.sin(s)]})}var t3=new WeakMap;function X1(t){let e=t3.get(t.tri);if(!e){e=t.tri.slice();for(let n=0;n<e.length;n+=3){let i=e[n];e[n]=e[n+1],e[n+1]=i}t3.set(t.tri,e)}return{...t,tri:e}}function Pe(t,e){let n=new Float32Array(t.xyz.length);for(let i=0;i<n.length;i+=3)n.set(e(t.xyz[i],t.xyz[i+1],t.xyz[i+2],i/3),i);return{xyz:n,tri:t.tri}}var Y1=["Masseter","Temporalis","Digastric","Geniohyoid","Suprahyoid","Stylohyoid","Infrahyoid","Thyrohyoid","Sternothyroid"],i3=95+5*Y1.length,f2=32,s3=i3+7*f2,j9=s3+405,a0=j9+2560,V0=a0+12,o0=40,p2=512,r3=V0+p2*o0,m2=r3+378,$9=m2+14,K9=$9+6,Q9=K9+5,wi=Q9+2,On=wi+44,a3=On+1,g2=a3+45,_2=g2+18,tl=_2+2,Bn=tl+3*(f2+14+1),r0=Bn+13;function Z1(t){if((t.length-r0)%5!==4||t[t.length-4]!==1)return;return{clearance:t[t.length-3],nodes:t[t.length-2],load:t[t.length-1]}}function x2(t,e){let n=a3+e*3;return{x:t[n],y:t[n+1],r:t[n+2]}}function ln(t,e,n=3,i=0){let s=r3+((7*e+n)*2+i)*3;return[t[s],t[s+1],t[s+2]]}function W0(t,e,n){return t[i3+e*7+n]}var q1=3+11*f2;function o3(t){let e=t.length-(t.length-r0)%5-q1;if(e<r0||t[e]!==-157)return;return{detail:t[e+1],limited:t[e+2],section(n){let i=e+3+11*n;return{span:t[i],share:t.subarray(i+1,i+6),extraPa:t.subarray(i+6,i+11)}}}}function el(t){let e=t.length-(t.length-r0)%5;return e>=r0+q1&&t[e-q1]===-157?e-q1:e}function l3(t){let e=el(t);if(e<r0+5||t[e-5]!==-158)return{nasalWidth:1,right:0,left:0,bulk:1};return{nasalWidth:t[e-4],right:t[e-3],left:t[e-2],bulk:t[e-1]}}function l0(t,e,n,i){let s=s3+((e*3+n)*5+i)*3;return[t[s],t[s+1],t[s+2]]}function c3(t,e=0){let n=Fn(15,32,(i,s)=>{let{x:r,y:a,r:o}=x2(t,i),l=i===14?0.5*t[18]+1.375*t[On]*Math.min(1,1.4*Math.abs(Math.sin(s))):0,c=o+e;return[r+c*Math.cos(s),a-l,-c*Math.sin(s)]});return n.xyz[n.xyz.length-2]=x2(t,14).y-0.5*t[18],n}var v2=42,h0=17,c0=v2,y2=new Float32Array(3*(h0*c0+2));for(let t=0;t<y2.length/3;t++){let e=t>=h0*c0?0:Math.floor(t/c0)/(h0-1),n=2*Math.PI*(t%c0)/c0,i=0.08*Math.sin(11*n+0.8*e)+0.04*Math.sin(17*n-0.4*e)+0.035*Math.cos(5*n),s=0.5*Math.pow(Math.abs(2*e-1),4);y2.set(oe([0.42+i,0.068+0.37*i,0.052+0.32*i],[0.62,0.4,0.29],s),3*t)}var nl=(t,e)=>t[0]*e[0]+t[1]*e[1]+t[2]*e[2];function h3(t,e,n){let i=e[0],s=e.at(-1),r=G0(s,i),a=s0(r),o=t==="PCA"||t==="CT",l=t==="PCA"?[1,0,0]:t==="CT"?[0.75,0,Math.sign(s[2])]:t==="IA"?[1,0,0]:[0,0,1],c=s0(k0(l,a)),u=k0(a,c),d=Array.from({length:h0},(h,m)=>{let g=m/(h0-1),v=oe(i,e[1],g),p=oe(e[1],e[2],g),f=e.length===3?oe(v,p,g):oe(oe(v,p,g),oe(p,oe(e[2],s,g),g),g),E=G0(f,oe(i,s,g)),C=ae(oe(i,s,g),G0(E,Ze(a,nl(a,E)))),x=Math.sin(Math.PI*g)**0.63,y=t==="PCA"?1-g:t==="CT"?g:0,b=n*(o?0.24+0.62*x+0.8*y:0.28+0.72*x),A=n*(o?0.17+0.39*x:0.24+0.51*x);return{at:C,u:Ze(c,b),v:Ze(u,A)}});return{...Fn(h0,c0,(h,m)=>{let{at:g,u:v,v:p}=d[h];return ae(g,ae(Ze(v,Math.cos(m)),Ze(p,Math.sin(m))))}),paint:y2}}var Be=321,u0=(Be-1)/2,Ei=4,u3=new WeakMap;function d3(t,e,n){let{xyz:i,tri:s}=t,r=u3.get(t)??new Map,a=r.get(e+10*n);if(a)return a;let o=new Float32Array(Be*Be).fill(-80),l=(h)=>u0+Ei*(e*i[h+2]-n*i[h]),c=(h)=>u0+Ei*i[h+1],u=(h)=>e*i[h]+n*i[h+2];for(let h=0;h<s.length;h+=3){let m=3*s[h],g=3*s[h+1],v=3*s[h+2];if(e<0&&n!==0&&Math.min(n*i[m+2],n*i[g+2],n*i[v+2])>0)continue;let p=l(m),f=c(m),E=l(g)-p,C=c(g)-f,x=l(v)-p,y=c(v)-f,b=E*y-C*x;if(Math.abs(b)<0.000000001)continue;let A=Math.ceil(p+Math.min(0,E,x)),_=Math.floor(p+Math.max(0,E,x)),S=Math.ceil(f+Math.min(0,C,y)),L=Math.floor(f+Math.max(0,C,y)),R=u(m),P=u(g)-R,G=u(v)-R;for(let I=S;I<=L;I++)for(let O=A;O<=_;O++){let W=((O-p)*y-(I-f)*x)/b,z=((I-f)*E-(O-p)*C)/b;if(W>=0&&z>=0&&W+z<=1){let nt=Be*I+O;o[nt]=Math.max(o[nt],R+W*P+z*G)}}}let d=1.8/Ei;for(let h of[1,Be])for(let m=0;m<Be;m++){let g=h===1?m*Be:m,v=g+(Be-1)*h;for(let p=g+h;p<=v;p+=h)o[p]=Math.max(o[p],o[p-h]-d);for(let p=v-h;p>=g;p-=h)o[p]=Math.max(o[p],o[p+h]-d)}return r.set(e+10*n,o),u3.set(t,r),o}function X0(t,e,n,i,s,r,a=0,o=0){let l=d3(e,s,r),{xyz:c}=t,u=Math.cos(o),d=Math.sin(o),h=c.length,m=c[h-3]-c[h-6],g=c[h-2]-c[h-5],v=c[h-1]-c[h-4],p=m*s*u-g*s*d+v*r,f=p/(m*m+g*g+v*v),E=s*u-f*m,C=-s*d-f*g,x=r-f*v,y=1/Math.max(0.3,1-f*p),b=3*v2,A=(h-6)/b,_=new Float32Array(A);for(let S=1;S<A-1;S++){let L=0;for(let R=b*S;R<b*(S+1);R+=3){let P=(c[R]-n[0])/i-a,G=(c[R+1]-n[1])/i,I=u*P-d*G,O=d*P+u*G,W=(c[R+2]-n[2])/i,z=u0+Ei*(s*W-r*I),nt=u0+Ei*O;if(z<0||z>=Be-1||nt<0||nt>=Be-1)continue;let X=Math.floor(z),tt=Math.floor(nt),Z=z-X,at=nt-tt,rt=Be*tt+X,Lt=(1-at)*((1-Z)*l[rt]+Z*l[rt+1])+at*((1-Z)*l[rt+Be]+Z*l[rt+Be+1]);L=Math.max(L,Lt+0.15-s*I-r*W)}_[S]=Math.min(4.8,L*y)*i}for(let S=1;S<A-1;S++){let L=(_[S-1]+2*_[S]+_[S+1])*0.25;for(let R=S*b;R<(S+1)*b;R+=3)c[R]+=L*E,c[R+1]+=L*C,c[R+2]+=L*x}}function f3(t,e,n,i,s){let r=Math.cos(s),a=Math.sin(s);return(o,l,c)=>{let u=(o[0]-e[0])/n-i;if(u<-11)return o;let d=(o[1]-e[1])/n,h=r*u-a*d,m=a*u+r*d,g=-0.6,v=-0.8*c,p=d3(t,g,v),f=c*(o[2]-e[2])/n,E=f;for(let C=0;C<3;C++){let x=c*E,y=u0+Ei*(g*x-v*h),b=u0+Ei*m,A=Math.floor(y),_=Math.floor(b),S=_*Be+A,L=y-A,R=b-_,G=(1-R)*((1-L)*p[S]+L*p[S+1])+R*((1-L)*p[S+Be]+L*p[S+Be+1])+0.1-g*h-v*x;if(G<0.01)break;E-=G}return o[2]=e[2]+c*n*Math.min(f,Math.max(E,c*l/n+0.8)),o}}var M2=new WeakMap;function p3(t,e){if(!M2.has(t))M2.set(t,new Map);let n=M2.get(t),i=e.join("/"),s=n.get(i);if(s!==void 0)return s;let r=1/0,a=0;for(let o=0;o<t.xyz.length;o+=3){let l=(t.xyz[o]-e[0])**2+(t.xyz[o+1]-e[1])**2+(t.xyz[o+2]-e[2])**2;if(l<r)r=l,a=o}return n.set(i,a),a}function m3(t,e,n,i,s){let r=s?"larynx2/":"larynx1/";if(!t.has(r+"cricoid"))return null;let a=e[On],o=e[15]/(2*a),l=e[17]/a,c=Math.PI/180,u=e[53]*c,d=e[54]*c,h=[];function m(Z,at,rt){let Lt=t.get(r+at),Tt=Pe(Lt,(Y,B,q)=>ae(n,Ze(rt(Y,B,q),a)));return h.push([Z,Tt]),(Y,B,q)=>{let ot=p3(Lt,[Y,B,q]);return[Tt.xyz[ot],Tt.xyz[ot+1],Tt.xyz[ot+2]]}}let g=(Z,at)=>{let rt=Math.cos(Z),Lt=Math.sin(Z);return(Tt,Y,B)=>ae(at,[Tt*rt-Y*Lt,Tt*Lt+Y*rt,B])},v=g(-u,[o,0,0]),p=m("Thyroid cartilage","thyroid",v),f=m("Cricoid","cricoid",(Z,at,rt)=>[Z,at,rt]),E=v(-2,2.65,0),C=(i[0]-n[0])/a-8-E[0],x=(i[1]-n[1])/a+4-E[1],y=s?0.44+0.12*Mt(13,16,2*o):0.58,b=m("Epiglottis","epiglottic",g(kt(Math.atan2(-C,x),0.1,y),E)),A=1.25+l/2,_=d-0.18;if(_<0){let Z=Math.cos(_),at=Math.sin(_);for(let rt of["L","R"]){let Lt=rt==="L"?1:-1;for(let Tt of["arytenoid_","corniculate_"]){let Y=t.get(r+Tt+rt).xyz;for(let B=0;B<Y.length;B+=3){let q=Y[B],ot=Lt*Y[B+2];if(ot*Z-q*at+A>=0.04)continue;_=Math.max(_,-Math.asin(Math.min(1,(A-0.04)/Math.hypot(q,ot)))-Math.atan2(ot,-q))}}}}let S=kt((2*o-15)/4.5,0,1),L=s&&!!Z1(e),R=(L?0.17:0.27)+S*(0.3*kt((i[0]-n[0]-7)/7,0,1)-0.05),P=s?L?0.755:0.846:1,G=g(-R,ae(i,L?[6.5,1.5,-0.85]:[0,3,0])),I=t.get("hyoid"),O=I&&Pe(I,(Z,at,rt)=>G(Z*P,at*P,rt*P)),W=I&&O?(Z,at,rt)=>{let Lt=p3(I,[Z,at,rt]);return[O.xyz[Lt],O.xyz[Lt+1],O.xyz[Lt+2]]}:null;function z(Z){let at=Z===1?"L":"R",rt=Math.cos(_),Lt=Z*Math.sin(_),Tt=s?0.17+0.61*Mt(0,3,l)*Mt(13,17,2*o):0.54;function Y(se,D,de){return[-o+se*rt+de*Lt,D+Tt,Z*A-se*Lt+de*rt]}let B=m("Arytenoid "+at,"arytenoid_"+at,Y);m("Corniculate cartilage "+at,"corniculate_"+at,(se,D,de)=>Y(se,D+0.16,de));let q=B(-4.9,0.5,Z*8.4),ot=(se,D,de,$t)=>ae(se,Ze([D,de,$t*Z],a)),ht=f(s?18:15,s?-22:-19,Z*5.5),ft=p(-5,s?-12:-13,Z*18),Gt=p(0,0,Z*2),Pt=B(-1,0,Z*2),Dt=f(0.5,-4,Z*(s?13.5:11.5)),Wt=f(s?-26:-21,-12,Z*6),Bt=B(s?1:-2,11,Z*5),ge=b(-3,19,Z*12),Qt=e[56]/a,be=p(-8,-1,Z*19),ue=W?.(-4,-2,Z*11);return{ct:[ht,ot(oe(ht,ft,0.48),s?7.4:4.6,-0.3,s?5.6:3.6),ft],ta:[Gt,ot(oe(Gt,Pt,0.33),0,0.85,4.8-0.55*Qt),ot(oe(Gt,Pt,0.67),0,0.4,5-0.55*Qt),Pt],lca:[Dt,ot(oe(Dt,q,0.56),0,5.2,-2),q],pca:[Wt,ot(oe(Wt,q,0.5),s?-11:-7,1,3.25),q],ia:B(-7,4,Z*4),strap:ue&&[be,ot(oe(be,ue,0.5),5,0,5.5),ue],lateral:W&&[p(-23,24,Z*21),W(-27,6,Z*18.6)],ae:[Bt,ot(oe(Bt,ge,0.47),1,-2.3,4.9-3.1*e[42]),ge]}}let nt=W?{"Median thyrohyoid ligament":[p(3,9,0),W(0.5,-4,0)],"Hyoepiglottic ligament":[b(4,10,0),W(-2,-3.7,0.3)],"Median cricothyroid ligament":[f(12,-11,0),p(2,-10,0)],"Thyroepiglottic ligament":[p(-1,3,0),b(2.8,0.1,-0.13)]}:null;function X(Z,at,rt){let Lt=Z.endsWith(" L")?1:-1;if(at==="Thyrohyoid")for(let Tt=0;Tt<2;Tt++)X0(rt,t.get(r+"thyroid"),n,a,0.8,0.6*Lt,o,u);if(at==="CT")X0(rt,t.get(r+"cricoid"),n,a,0.8,0.6*Lt);if(at==="PCA")X0(rt,t.get(r+"cricoid"),n,a,-1,0);if(at==="LCA"||at==="TA")X0(rt,t.get(r+"thyroid"),n,a,-0.6,-0.8*Lt,o,u)}return{fitFold:f3(t.get(r+"thyroid"),n,a,o,u),fit:X,pieces:h,sides:[z(1),z(-1)],bone:O,bands:nt,limited:_>d-0.18+0.000001}}class b2{adjacent;label;via;queue;search;constructor(t){this.adjacent=t;let e=t.length/6;this.label=new Uint32Array(e),this.queue=new Uint32Array(e),this.via=new Uint32Array(e),this.search=new Uint32Array(e)}fit(t,e,n,i){let{label:s,queue:r,adjacent:a}=this;s.fill(0);let o=0,l=0,c=0,u=[];for(let d=1;d<t.length;d++){if(t[d]>=0||s[d])continue;let h=o;r[o++]=d,s[d]=d;let m=!1;for(let g=h;g<o;g++){let v=r[g];if(n[v]>0.05||i[v]>0.05)m=!0;for(let p=6*v;p<6*v+6;p++){let f=a[p];if(!f||s[f]||t[f]>=0)continue;s[f]=d,r[o++]=f}}if(u.push({start:d,first:h,last:o,cap:m}),o-h>c)l=d,c=o-h}for(let d of u){if(d.start===l)continue;if(!d.cap&&d.last-d.first<4)for(let h=d.first;h<d.last;h++)t[r[h]]=0.01,s[r[h]]=0}for(let d of u){if(!s[d.start]||s[d.start]===l)continue;this.route(d.first,d.last,l,t,e)}}route(t,e,n,i,s){let{label:r,queue:a,search:o,via:l,adjacent:c}=this;l.fill(0);let u=0;for(let d=t;d<e;d++){let h=a[d];l[h]=h,o[u++]=h}for(let d=0;d<u;d++){let h=o[d];for(let m=6*h;m<6*h+6;m++){let g=c[m];if(!g||l[g])continue;if(r[g]===n){for(let v=h;l[v]!==v;v=l[v])i[v]=Math.min(i[v],-Math.min(0.85,s[v]*2.5)),r[v]=n;for(let v=t;v<e;v++)r[a[v]]=n;return}if(s[g]<0.05||i[g]>1.45)continue;l[g]=h,o[u++]=g}}}}function il(t){let e=new Int8Array(24).fill(-1);function n(s,r){return 3*(s&r)+Math.log2(s^r)}for(let s=0;s<3;s++){let r=1<<(s+1)%3,a=1<<(s+2)%3,o=1<<s;for(let l of[[0,a,r|a,r],[o,o|r,o|r|a,o|a]])for(let c=0;c<4;c++){let u=l[c],d=l[(c+1)%4];if(t>>u&1||!(t>>d&1))continue;let h=c+1;while(t>>l[(h+1)%4]&1)h++;e[n(u,d)]=n(l[h%4],l[(h+1)%4])}}let i=[];for(let s=0;s<e.length;s++){if(e[s]<0)continue;let r=[],a=s;do{r.push(a);let o=e[a];e[a]=-1,a=o}while(a!==s);i.push(r)}return i}var sl=Array.from({length:256},(t,e)=>il(e)),d0=65535;class S2{cells;edges;keys=new Uint16Array(12);xyz=new Float32Array(3*d0);tri=new Uint16Array(7*d0);station=new Uint16Array(d0);inlet=new Float32Array(d0);outlet=new Float32Array(d0);neighbors;vertices=0;used=0;constructor(t,e){let[n,i,s]=e,r=new Uint32Array(n*i*s);for(let a=0;a<t.length;a++)r[t[a]]=a+1;this.cells=new Uint32Array(8*(t.length+1)),this.edges=new Uint32Array(3*(t.length+1)),this.neighbors=new Int32Array(6*(t.length+1));for(let a=1;a<=t.length;a++){let o=t[a-1];for(let l=0;l<8;l++)this.cells[8*a+l]=r[o+(l&1)*i*s+(l>>1&1)*s+(l>>2)];for(let l=0;l<3;l++){let c=this.cells[8*a+(1<<l)];if(this.neighbors[6*a+2*l]=c,c)this.neighbors[6*c+2*l+1]=a}}}add(t,e,n,i,s,r){let a=this.vertices++;if(a>=d0)throw Error("Too many airway vertices");return this.xyz[a*3]=t,this.xyz[a*3+1]=e,this.xyz[a*3+2]=n,this.station[a]=kt(Math.round(i),0,65535),this.inlet[a]=s,this.outlet[a]=r,a}face(t,e,n){this.tri[this.used++]=t,this.tri[this.used++]=e,this.tri[this.used++]=n}polygon(t){let e=this.keys;if(t===3){this.face(e[0],e[1],e[2]);return}if(t===4){this.face(e[0],e[1],e[2]),this.face(e[2],e[3],e[0]);return}let n=0,i=0,s=0,r=0,a=0,o=0;for(let c=0;c<t;c++){let u=e[c];n+=this.xyz[3*u],i+=this.xyz[3*u+1],s+=this.xyz[3*u+2],r+=this.station[u],a+=this.inlet[u],o+=this.outlet[u]}let l=this.add(n/t,i/t,s/t,r/t,a/t,o/t);for(let c=0;c<t;c++)this.face(e[c],e[(c+1)%t],l)}cut(t,e,n,i,s){this.vertices=this.used=0,this.edges.fill(0);let r=this.cells;for(let a=8;a<r.length;a+=8){let o=+(t[r[a]]<0)|+(t[r[a+1]]<0)<<1|+(t[r[a+2]]<0)<<2|+(t[r[a+3]]<0)<<3|+(t[r[a+4]]<0)<<4|+(t[r[a+5]]<0)<<5|+(t[r[a+6]]<0)<<6|+(t[r[a+7]]<0)<<7;if(!o||o===255)continue;for(let l of sl[o]){for(let c=0;c<l.length;c++){let u=l[c],d=u%3,h=u/3|0,m=r[a+h],g=3*m+d,v=this.edges[g];if(!v){let p=r[a+h+(1<<d)];if(!m||!p)throw Error("Airway crossed the material grid boundary");let f=kt(t[m]/(t[m]-t[p]),0.005,0.995),E=1-f;v=1+this.add(e[3*m]*E+e[3*p]*f,e[3*m+1]*E+e[3*p+1]*f,e[3*m+2]*E+e[3*p+2]*f,n[m]*E+n[p]*f,i[m]*E+i[p]*f,s[m]*E+s[p]*f),this.edges[g]=v}this.keys[c]=v-1}this.polygon(l.length)}}if(!this.used||this.used>this.tri.length)throw Error("Invalid airway contour");return{wall:{xyz:this.xyz.slice(0,3*this.vertices),tri:this.tri.slice(0,this.used),station:this.station.slice(0,this.vertices)},inlet:this.inlet.slice(0,this.vertices),outlet:this.outlet.slice(0,this.vertices)}}}var zn=[{subject:1,index:22,ipa:"ə",length:196.609,volume:65.461,glottal:42.356,lips:479.778,area:[116.849,126.087,143.682,167.489,231.784,555.122,886.634,530.335,411.869,369.311,433.755,933.998,726.942,538.785,446.718,396.731,297.233,307.409,358.267,283.837,216.01,171.227,157.562,168.016,185.199,212.216,195.606,164.977,167.438,227.731,204.855,320.815],center:[[0.559,4.22,0.038],[-0.725,8.257,0.683],[-1.806,13.947,1.422],[-3.079,19.612,2.361],[-5.855,23.932,2.885],[-10.205,26.441,3.777],[-13.127,30.201,6.497],[-13.236,36.912,7.259],[-12.464,44.003,6.476],[-11.365,50.108,5.957],[-8.368,54.382,5.729],[-4.186,57.564,5.886],[-2.914,63.216,6.349],[-3.541,70.249,6.52],[-3.335,76.784,6.381],[-1.442,82.503,6.457],[1.927,87.475,6.991],[5.154,92.672,7.644],[8.562,97.572,8.153],[13.371,100.979,8.56],[19.021,103.365,8.736],[24.848,105.399,8.45],[30.764,106.985,7.574],[36.756,107.903,6.518],[42.819,108.1,5.971],[48.72,107.219,5.824],[54.154,104.827,5.777],[59.067,101.212,5.654],[63.649,97.127,5.415],[68.215,93.369,5.473],[73.156,90.541,5.99],[77.404,89.069,6.38]],width:[12.905,13.936,17.378,21.122,25.294,30.971,36.781,35.439,31.998,31.263,33.993,34.757,30.866,26.47,22.715,21.024,22.081,23.439,24.538,25.58,26.31,26.225,27.113,29.351,29.048,27.213,25.515,25.337,28.924,34.699,40.036,41.268],lateral:[[0.143201,0.279129,0.277572,0.183383,0.116715],[0.102095,0.243797,0.271895,0.242689,0.139524],[0.164826,0.236725,0.235362,0.234657,0.12843],[0.148153,0.232502,0.232382,0.249022,0.137941],[0.109134,0.217484,0.251559,0.238353,0.18347],[0.259219,0.259366,0.223723,0.174184,0.083508],[0.125731,0.168216,0.207857,0.244836,0.25336],[0.134049,0.229147,0.265613,0.217825,0.153366],[0.12754,0.244129,0.284921,0.217417,0.125993],[0.125458,0.228109,0.297502,0.221974,0.126957],[0.168319,0.203515,0.257196,0.218828,0.152142],[0.175626,0.226674,0.198776,0.260098,0.138826],[0.124504,0.234177,0.275274,0.217049,0.148996],[0.131814,0.229057,0.262949,0.231337,0.144843],[0.134277,0.232104,0.273603,0.240485,0.119531],[0.131573,0.241935,0.287897,0.237333,0.101262],[0.142108,0.221518,0.269664,0.234434,0.132276],[0.130276,0.227754,0.26527,0.240498,0.136202],[0.127301,0.230492,0.284084,0.230297,0.127826],[0.124545,0.23044,0.279212,0.229044,0.136759],[0.126222,0.229022,0.273315,0.225308,0.146133],[0.121105,0.228569,0.273788,0.234003,0.142535],[0.12574,0.222157,0.274445,0.246259,0.131399],[0.157917,0.214585,0.263723,0.238583,0.125192],[0.139202,0.222154,0.271226,0.24107,0.126348],[0.136481,0.220641,0.276281,0.238824,0.127773],[0.136607,0.224095,0.265105,0.23886,0.135333],[0.118358,0.236861,0.272132,0.242602,0.130047],[0.138072,0.237274,0.271842,0.217599,0.135213],[0.149795,0.242664,0.254742,0.215779,0.13702],[0.160754,0.215499,0.221601,0.234609,0.167537],[0.140243,0.204303,0.275654,0.240564,0.139236]],measured:[337,1571,2259,3105,3512],fem:[329,1561,2223,3065,3452]},{subject:1,index:1,ipa:"a",length:185.211,volume:55.539,glottal:39.782,lips:608.391,area:[110.383,111.373,101.125,117.884,196.611,581.254,363.359,163.838,111.863,98.621,99.49,112.807,125.786,145.343,128.453,74.449,75.293,151.978,220.087,244.357,285.413,353.863,429.052,509.704,665.035,746.28,759.098,647.494,582.55,552.884,312.492,417.516],center:[[1.193,3.862,-0.315],[-0.505,7.224,0.282],[-2.927,11.993,1.464],[-5.639,16.686,2.755],[-9.237,19.76,3.354],[-13.504,21.554,3.545],[-15.971,25.802,3.982],[-16.172,32.106,3.884],[-16.112,38.321,3.746],[-16.174,44.216,4.057],[-15.74,50.012,4.25],[-14.738,55.706,4.12],[-13.422,61.302,4.256],[-11.53,66.552,4.626],[-8.382,70.705,4.933],[-4.181,74.053,4.956],[-0.6,78.095,5.237],[1.993,82.667,6.189],[5.22,86.86,6.886],[9.705,90.12,7.018],[14.817,92.484,6.721],[20.179,94.208,6.132],[25.7,95.302,5.533],[30.826,95.312,4.234],[35.335,93.983,2.499],[39.911,91.952,4.067],[44.627,89.609,8.441],[50.059,87.115,9.518],[55.597,84.504,8.412],[61.033,82.386,7.841],[66.49,81.325,7.657],[70.665,80.891,7.05]],width:[12.717,16.195,20.546,26.121,33.822,37.647,26.883,19.532,16.862,15.476,15.443,16.377,15.125,13.627,14.132,15.802,15.793,16.925,19.775,24.009,29.933,35.547,38.273,42.721,53,53,53,53,49.324,45.521,47.17,50.255],lateral:[[0.109775,0.28831,0.300078,0.206335,0.095502],[0.166516,0.219298,0.242635,0.265128,0.106423],[0.156169,0.219542,0.241198,0.261952,0.121139],[0.126807,0.232777,0.243296,0.240605,0.156515],[0.134467,0.222632,0.254595,0.22046,0.167846],[0.241675,0.21754,0.138964,0.19346,0.208361],[0.080309,0.236684,0.288325,0.259536,0.135146],[0.126272,0.257599,0.278325,0.220239,0.117565],[0.142885,0.258086,0.262489,0.211061,0.125479],[0.125282,0.243331,0.268172,0.220717,0.142498],[0.09857,0.239472,0.272887,0.235348,0.153723],[0.159667,0.229267,0.26894,0.21498,0.127146],[0.126048,0.236288,0.284198,0.22317,0.130296],[0.121548,0.241601,0.296119,0.221725,0.119007],[0.110992,0.228656,0.279069,0.241026,0.140257],[0.168773,0.214829,0.222437,0.234279,0.159682],[0.164747,0.280395,0.252952,0.1923,0.109606],[0.104691,0.227445,0.273738,0.239437,0.154689],[0.112746,0.224412,0.281877,0.246949,0.134016],[0.117452,0.230713,0.282441,0.242788,0.126606],[0.120438,0.218851,0.287504,0.240314,0.132893],[0.144051,0.217722,0.27012,0.239999,0.128108],[0.129633,0.222443,0.27444,0.240033,0.133451],[0.098228,0.214979,0.297305,0.262735,0.126753],[0.187713,0.164492,0.295677,0.256527,0.095591],[0.211831,0.177911,0.29237,0.22532,0.092568],[0.113455,0.214359,0.254643,0.150021,0.267522],[0.130673,0.245852,0.277499,0.167788,0.178188],[0.133928,0.245917,0.267703,0.211314,0.141138],[0.121974,0.255173,0.282005,0.224891,0.115957],[0.128409,0.213582,0.253776,0.255819,0.148414],[0.158118,0.224515,0.265048,0.217756,0.134563]],measured:[517,1114,2315,3264,3849],fem:[515,1105,2304,3257,3525]},{subject:1,index:2,ipa:"e",length:197.606,volume:63.885,glottal:35.614,lips:556.253,area:[129.187,147.218,170.777,215.038,294.87,675.327,952.692,553.53,458.031,449.05,574.592,1113.794,675.363,496.637,422.826,284.882,210.618,260.566,223.512,141.686,95.795,67.647,57.148,62.372,87.926,116.227,124.092,149.269,204.198,305.908,250.453,374.142],center:[[1.831,3.927,-0.689],[1.184,7.99,-0.581],[-0.344,13.517,0.303],[-2.621,18.773,1.82],[-6.091,22.5,2.361],[-10.708,24.491,2.587],[-13.662,28.359,4.801],[-14.039,35.526,5.215],[-13.704,42.841,4.285],[-12.793,48.952,4.056],[-9.732,53.196,4.251],[-6.073,56.696,4.247],[-6.027,62.948,4.045],[-7.279,70.178,3.824],[-6.811,76.47,3.611],[-4.053,81.589,3.682],[-0.66,86.614,4.277],[2.434,91.818,4.848],[6.632,95.73,5.111],[12.047,98.273,5.249],[17.683,100.515,5.303],[23.381,102.659,5.413],[29.381,104.404,5.713],[35.505,105.375,5.697],[41.375,105.138,5.028],[46.802,103.356,4.707],[51.621,99.933,4.835],[55.75,95.384,4.884],[59.497,90.569,5.174],[63.335,86.544,6.152],[67.758,84.085,7.283],[71.864,83.047,7.7]],width:[12.773,14.63,18.95,23.938,27.843,31.308,36.326,35.524,33.156,33.551,37.115,35.852,30.18,23.929,19.639,18.497,18.681,18.671,18.785,17.994,16.092,14.882,15.5,18.815,22.481,23.505,23.122,23.958,27.263,33.593,42.577,44.561],lateral:[[0.109256,0.268001,0.269916,0.208385,0.144442],[0.150591,0.260442,0.267081,0.222953,0.098933],[0.167728,0.239155,0.246694,0.233406,0.113017],[0.142453,0.220904,0.242036,0.239686,0.154921],[0.105345,0.204204,0.247202,0.228218,0.215031],[0.272447,0.268129,0.221769,0.159168,0.078487],[0.126661,0.15017,0.20457,0.271343,0.247256],[0.129004,0.234866,0.271949,0.219598,0.144583],[0.134527,0.244852,0.29216,0.20657,0.121891],[0.129355,0.23382,0.2979,0.21378,0.125145],[0.167044,0.201544,0.237847,0.222293,0.171272],[0.156138,0.220968,0.222348,0.265299,0.135247],[0.139232,0.238512,0.256522,0.2238,0.141934],[0.132475,0.227376,0.269436,0.237784,0.132929],[0.130332,0.2259,0.283954,0.245096,0.114718],[0.157672,0.23919,0.265226,0.228371,0.109541],[0.137939,0.213578,0.271784,0.238253,0.138446],[0.120425,0.211979,0.295136,0.243016,0.129444],[0.126553,0.229227,0.294603,0.218194,0.131423],[0.127361,0.221801,0.288896,0.222095,0.139847],[0.130183,0.234283,0.270848,0.237954,0.126732],[0.140462,0.236246,0.262872,0.239236,0.121184],[0.122807,0.235656,0.270507,0.24952,0.12151],[0.111071,0.207776,0.243255,0.260257,0.177641],[0.177497,0.214863,0.231309,0.242443,0.133888],[0.152423,0.229439,0.253996,0.228226,0.135916],[0.122539,0.238064,0.263317,0.226194,0.149886],[0.130827,0.245531,0.265214,0.231273,0.127155],[0.142997,0.240601,0.272053,0.225062,0.119287],[0.132336,0.230277,0.281977,0.240631,0.114779],[0.17338,0.1882,0.194498,0.266138,0.177784],[0.146106,0.214332,0.259982,0.239173,0.140407]],measured:[253,1793,2360,2969,3548],fem:[256,1794,2313,2947,3516]},{subject:1,index:3,ipa:"i",length:204.091,volume:86.615,glottal:41.102,lips:850.098,area:[151.938,188.945,214.398,269.277,324.865,444.376,1352.246,825.88,667.778,671.193,846.069,1551.163,997.306,809.788,665.911,524.936,379.249,416.431,334.277,220.438,132.503,72.376,49.299,44.615,47.515,55.881,69.889,93.718,158.762,291.321,263.662,444.578],center:[[0.692,4,-0.01],[-0.008,8.032,0.383],[-0.97,13.808,1.098],[-2.456,19.693,2.33],[-4.743,24.871,3.447],[-8.643,27.569,3.982],[-12.719,29.36,4.646],[-13.803,35.722,5.034],[-13.137,43.822,4.548],[-11.659,50.418,4.287],[-7.984,54.807,4.568],[-4.244,58.719,4.912],[-4.745,65.604,5.183],[-5.908,73.035,4.942],[-5.272,79.487,4.612],[-2.719,85.082,4.868],[0.975,90.211,5.587],[4.618,95.346,6.128],[9.243,99.269,6.261],[14.793,101.924,6.135],[20.342,104.079,6.034],[25.801,105.874,6.066],[31.648,107.252,6.175],[38.092,107.988,6.451],[44.461,107.511,6.776],[50.022,105.277,6.818],[54.593,101.442,6.396],[58.369,96.666,5.843],[61.873,91.848,5.435],[65.598,87.954,5.889],[69.883,85.536,6.843],[73.706,84.355,6.887]],width:[16.347,17.091,20.407,25.294,27.047,29.553,41.256,42.038,37.018,36.533,39.951,44.886,39.512,34.153,27.861,24.148,23.104,22.786,22.854,21.783,19.469,16.863,15.138,15.2,16.835,18.185,19.28,20.907,25.73,33.524,43.965,51.122],lateral:[[0.097824,0.296907,0.288964,0.192187,0.124118],[0.112589,0.255085,0.272915,0.239786,0.119625],[0.156575,0.244624,0.244772,0.247226,0.106803],[0.160768,0.223677,0.225299,0.237123,0.153133],[0.131998,0.215649,0.250203,0.224346,0.177804],[0.093582,0.258102,0.335426,0.233153,0.079737],[0.184728,0.222261,0.18136,0.23505,0.176601],[0.130949,0.223786,0.24712,0.215927,0.182218],[0.132844,0.245625,0.282296,0.215429,0.123806],[0.139565,0.237115,0.276014,0.221388,0.125918],[0.159196,0.217099,0.226638,0.238159,0.158908],[0.119379,0.254217,0.255202,0.2679,0.103302],[0.133003,0.224931,0.255875,0.223134,0.163057],[0.14078,0.223283,0.264407,0.235211,0.136319],[0.140562,0.233672,0.273006,0.240905,0.111855],[0.139169,0.236471,0.280813,0.23453,0.109017],[0.128726,0.224746,0.272941,0.235336,0.138251],[0.117286,0.223166,0.295724,0.235476,0.128348],[0.126806,0.221177,0.291203,0.219749,0.141065],[0.137234,0.226079,0.279538,0.217231,0.139918],[0.140101,0.238759,0.263711,0.224079,0.13335],[0.132923,0.234394,0.261903,0.231655,0.139125],[0.143029,0.235999,0.259842,0.235507,0.125623],[0.134997,0.241936,0.247618,0.23857,0.136879],[0.144905,0.240945,0.240285,0.214045,0.15982],[0.11905,0.235886,0.251557,0.223125,0.170382],[0.148195,0.235748,0.255918,0.216826,0.143313],[0.112053,0.250535,0.273501,0.232063,0.131848],[0.143155,0.246844,0.268648,0.225682,0.115671],[0.150907,0.23576,0.272606,0.235222,0.105505],[0.140494,0.204166,0.224134,0.252571,0.178635],[0.17269,0.212383,0.225391,0.239944,0.149592]],measured:[187,1803,2616,3183,4128],fem:[192,1794,2612,3161,4176]},{subject:1,index:4,ipa:"o",length:230.42,volume:110.171,glottal:46.564,lips:402.017,area:[183.865,201.144,235.417,421.133,800.607,885.533,712.128,580.622,598.075,1035.959,654.232,496.254,318.566,199.905,149.471,137.708,121.502,127.906,151.031,143.764,172.283,281.529,476.306,709.91,898.503,1094.947,1555.544,1039.794,464.758,189.396,107.136,155.229],center:[[0.895,4.944,-0.486],[0.39,9.435,-0.449],[-1.642,15.301,-0.257],[-5.719,20.194,0.585],[-9.986,24.884,2.781],[-12.402,31.038,4.697],[-13.222,38.294,4.92],[-13.02,45.477,4.344],[-10.724,51.631,3.858],[-8.166,57.307,3.535],[-9.59,64.47,3.34],[-12.077,71.855,3.259],[-13.146,78.732,3.136],[-13.068,85.625,2.82],[-12.094,92.692,2.545],[-10.018,99.498,2.622],[-6.388,105.556,2.99],[-1.578,110.822,3.317],[4.144,114.523,3.527],[10.897,116.114,3.478],[18.05,116.358,3.299],[24.984,115.781,2.917],[31.577,114.313,1.804],[37.737,111.599,0.858],[42.974,107.062,1.265],[46.753,100.412,2.549],[50.609,94.251,3.4],[56.902,93.082,3.814],[64.063,94.949,4.109],[70.682,95.296,4.302],[76.927,93.896,4.582],[81.517,92.827,4.922]],width:[17.709,17.454,22.394,31.843,39.062,41.175,39.779,37.783,36.328,36.231,38.542,36.825,28.998,20.876,15.97,13.742,13.9,15.93,17.873,20.401,25.19,31.916,38.082,43.596,49.804,53,45.907,36.29,27.813,20.546,19.499,26.567],lateral:[[0.137798,0.248968,0.244114,0.214622,0.154498],[0.111584,0.272035,0.279659,0.229263,0.107459],[0.118179,0.250835,0.258801,0.247974,0.124211],[0.192464,0.266444,0.203255,0.203757,0.13408],[0.146712,0.257824,0.196671,0.224779,0.174014],[0.132211,0.201471,0.242679,0.244862,0.178777],[0.137523,0.223944,0.261105,0.227099,0.150329],[0.134914,0.236023,0.27361,0.214594,0.140859],[0.137439,0.24064,0.251775,0.227678,0.142468],[0.144594,0.219995,0.247833,0.268229,0.119349],[0.161471,0.22063,0.238309,0.223749,0.155841],[0.163097,0.222724,0.2376,0.212483,0.164096],[0.131916,0.238529,0.256645,0.224746,0.148164],[0.125099,0.240075,0.274826,0.237147,0.122853],[0.131652,0.245157,0.275551,0.233501,0.114139],[0.131828,0.240528,0.281502,0.244142,0.102],[0.117314,0.225312,0.272446,0.255324,0.129604],[0.14408,0.225558,0.257723,0.237483,0.135156],[0.128064,0.22218,0.263785,0.243268,0.142703],[0.127358,0.226231,0.274947,0.242876,0.128588],[0.136789,0.241147,0.268977,0.224774,0.128313],[0.124212,0.225056,0.248888,0.240425,0.161419],[0.146492,0.230485,0.251143,0.233265,0.138615],[0.161181,0.228997,0.261552,0.227627,0.120643],[0.15846,0.22813,0.257038,0.226874,0.129498],[0.16632,0.220019,0.216292,0.208366,0.189003],[0.138825,0.251211,0.221333,0.24291,0.145721],[0.128789,0.238283,0.268802,0.237484,0.126642],[0.127298,0.238501,0.263136,0.234134,0.136931],[0.119192,0.245592,0.280608,0.243328,0.11128],[0.098151,0.240366,0.322444,0.269462,0.069577],[0.159979,0.213428,0.237837,0.213852,0.174904]],measured:[263,683,2106,2746,3661],fem:[261,676,2101,2741,3635]},{subject:1,index:5,ipa:"u",length:241.13,volume:111.198,glottal:44.686,lips:339.952,area:[181.357,178.237,236.366,358.016,606.703,1290.931,912.354,741.104,680.862,1052.568,1162.674,801.263,549.164,351.673,261.042,183.296,117.143,138.477,110.341,77.481,74.362,104.523,223.805,410.141,637.389,887.759,1071.293,804.731,268.47,96.068,74.459,112.877],center:[[1.816,3.959,-0.177],[0.389,8.926,0.412],[-0.835,15.782,1.383],[-3.109,21.686,3.542],[-7.618,25.533,5.782],[-12.303,29.711,5.685],[-14.063,37.107,5.082],[-13.811,45.417,5.11],[-11.547,52.532,5.409],[-7.476,58.651,5.477],[-6.503,65.412,4.812],[-9.408,72.911,4.417],[-11.894,80.269,4.443],[-12.548,87.548,4.532],[-11.773,94.814,4.64],[-9.137,101.349,5.027],[-4.821,107.037,5.733],[0.012,112.133,6.234],[5.864,115.618,6.367],[12.911,117.687,6.569],[20.539,118.891,6.748],[27.846,118.877,6.668],[34.392,117.462,5.96],[39.794,114.494,4.393],[43.631,109.58,3.463],[47.361,103.356,5.035],[52.303,97.753,6.172],[58.612,95.905,6.587],[65.544,97.004,6.975],[72.125,96.669,7.147],[78.529,95.057,7.213],[83.288,94.213,7.289]],width:[17.468,16.21,19.425,26.452,34.796,44.214,43.776,40.049,38.252,38.783,40.457,40.815,34.391,25.669,19.962,17.812,18.026,17.851,16.304,15.279,17.442,23.156,30.31,39.09,53,53,47.589,32.438,23.624,16.195,14.715,21.42],lateral:[[0.13949,0.275321,0.247523,0.207407,0.130259],[0.081204,0.276858,0.291257,0.232335,0.118346],[0.15792,0.256802,0.26267,0.231794,0.090814],[0.187526,0.2167,0.241603,0.250406,0.103765],[0.095825,0.177967,0.228807,0.301118,0.196283],[0.179903,0.232546,0.194159,0.228549,0.164843],[0.148094,0.237084,0.256696,0.217005,0.141121],[0.134234,0.235858,0.27132,0.218495,0.140093],[0.143393,0.231284,0.26494,0.227006,0.133377],[0.141668,0.201243,0.215654,0.292821,0.148614],[0.146849,0.254217,0.258802,0.204007,0.136125],[0.162163,0.2287,0.239813,0.205828,0.163496],[0.147047,0.226671,0.255503,0.227796,0.142983],[0.128444,0.230578,0.271686,0.240772,0.12852],[0.134051,0.229084,0.282072,0.242009,0.112784],[0.128439,0.230211,0.304669,0.237123,0.099558],[0.124541,0.242712,0.274684,0.203975,0.154088],[0.127558,0.214067,0.259541,0.238742,0.160092],[0.147766,0.23354,0.271328,0.226225,0.121141],[0.106875,0.24202,0.279713,0.240295,0.131097],[0.122232,0.243266,0.275233,0.238146,0.121123],[0.122468,0.222948,0.265028,0.239488,0.150068],[0.137376,0.221729,0.253953,0.237755,0.149187],[0.105093,0.214664,0.29142,0.265838,0.122985],[0.206255,0.19126,0.273044,0.239024,0.090417],[0.210633,0.179461,0.181947,0.170657,0.257302],[0.11666,0.283077,0.224192,0.255134,0.120937],[0.117376,0.242097,0.276822,0.249213,0.114492],[0.129325,0.237444,0.254394,0.233777,0.14506],[0.106235,0.24515,0.292748,0.246456,0.109411],[0.075663,0.247889,0.341195,0.284529,0.050724],[0.167773,0.213868,0.221655,0.224514,0.17219]],measured:[194,655,1927,2701,3359],fem:[197,660,1917,2696,3334]},{subject:1,index:11,ipa:"s",length:203.69,volume:75.699,glottal:42.244,lips:419.532,area:[90.106,96.109,129.454,239.733,785.71,936.118,749.419,617.018,557.383,669.386,1282.311,735.072,569.55,493.928,380.934,322.664,399.695,341.645,300.514,295.089,304.304,306.787,294.789,273.847,190.49,71.717,38.823,32.15,33.411,44.336,96.99,212.972],center:[[0.315,4.89,-0.066],[-0.788,9.077,0.72],[-3.281,14.326,1.917],[-7.349,17.885,3.427],[-11.795,20.027,5.641],[-13.553,24.718,6.833],[-13.47,31.74,5.158],[-13.196,38.734,3.714],[-12.148,44.886,3.77],[-8.706,49.323,4.168],[-5.151,53.244,4.33],[-6.174,59.913,4.285],[-8.357,67.294,4.24],[-8.453,73.81,4.381],[-6.267,79.508,4.828],[-3.049,84.932,5.714],[0.574,89.966,6.553],[5.599,93.427,6.979],[11.598,95.619,6.714],[17.71,97.412,5.683],[23.836,98.951,4.575],[30.048,100.096,4.123],[36.301,100.757,4.437],[42.398,100.671,5.072],[47.932,99.621,5.519],[52.565,97.926,5.624],[56.639,95.642,5.686],[61.133,92.543,5.879],[65.917,89.096,5.659],[69.696,86.592,5.78],[72.996,85.863,7.708],[75.736,85.793,9.332]],width:[11.312,13.895,16.327,21.183,32.003,44.365,47.415,42.971,39.789,40.285,37.107,33.532,29.464,25.925,26.289,28.353,29.428,31.937,34.486,35.358,35.09,33.37,30.68,27.959,24.837,20.27,14.427,10.679,15.349,22.896,28.046,33.639],lateral:[[0.13634,0.287763,0.270421,0.207079,0.098397],[0.175184,0.201375,0.247431,0.253509,0.122501],[0.133524,0.209802,0.273422,0.262939,0.120313],[0.132152,0.248184,0.289188,0.246249,0.084227],[0.14423,0.244129,0.22838,0.269403,0.113858],[0.132285,0.18083,0.190407,0.265521,0.230957],[0.183306,0.219332,0.242638,0.210329,0.144395],[0.155023,0.22748,0.276926,0.215936,0.124635],[0.129897,0.234877,0.279749,0.221574,0.133903],[0.177179,0.206955,0.214224,0.22797,0.173672],[0.130076,0.237803,0.25831,0.25259,0.121221],[0.140536,0.236456,0.26016,0.211976,0.150872],[0.143861,0.237503,0.259019,0.222766,0.136851],[0.125429,0.232329,0.278201,0.248888,0.115153],[0.140985,0.25085,0.273411,0.211892,0.122862],[0.132811,0.247401,0.237218,0.230942,0.151628],[0.116253,0.226901,0.297069,0.236047,0.12373],[0.121563,0.224447,0.294365,0.218484,0.141141],[0.127843,0.218751,0.277073,0.222644,0.153689],[0.141529,0.225589,0.265182,0.227368,0.140332],[0.156011,0.219945,0.258231,0.235346,0.130467],[0.159325,0.217846,0.25963,0.237318,0.125881],[0.14542,0.21658,0.269173,0.239437,0.12939],[0.13785,0.209522,0.270454,0.245055,0.137119],[0.137126,0.211209,0.261166,0.24221,0.148289],[0.14445,0.227269,0.25311,0.227358,0.147813],[0.139861,0.248865,0.261809,0.227893,0.121572],[0.035785,0.240051,0.376181,0.279264,0.068719],[0.093459,0.191599,0.326055,0.254592,0.134295],[0.263345,0.19701,0.215764,0.261501,0.06238],[0.129568,0.189715,0.237153,0.301863,0.141701],[0.150217,0.195933,0.23025,0.232778,0.190822]],measured:[189,1325,2375,3331,4178],fem:[189,1322,2371,3326,4117]},{subject:1,index:12,ipa:"ʃ",length:223.151,volume:87.855,glottal:42.597,lips:627.299,area:[88.236,100.627,118.228,196.677,679.551,1112.24,770.907,652.781,641.074,933.048,1368.835,887.055,766.836,670.566,542.144,495.652,321.269,190.324,117.827,84.936,68.703,49.878,33.946,29.004,27.427,30.912,43.702,182.245,472.325,207.061,302.85,411.549],center:[[-1.814,4.659,-0.78],[-3.969,8.937,-0.278],[-6.706,14.826,0.643],[-10.523,19.384,1.624],[-15.046,21.837,3.425],[-17.271,26.01,6],[-17.645,33.615,5.567],[-17.428,41.531,4.103],[-15.759,47.936,3.827],[-11.713,52.461,3.99],[-8.504,57.343,4.066],[-9.39,65.07,4.297],[-10.477,73.064,4.566],[-9.158,79.913,4.881],[-6.071,86.087,5.286],[-2.061,91.583,5.647],[3.206,95.678,5.91],[9.268,98.754,6.075],[15.569,101.377,6.079],[22.048,103.503,5.804],[28.473,104.981,5.275],[34.318,105.743,5.097],[39.477,105.572,5.74],[44.811,103.79,6.642],[50.269,100.138,6.722],[53.951,95.923,6.27],[55.525,91.943,5.843],[56.419,88.238,5.349],[59.353,86.153,5.212],[65.33,86.757,5.971],[71.802,87.985,6.72],[76.4,88.18,6.799]],width:[11.959,12.609,14.925,19.516,29.675,42.237,44.473,40.38,38.855,41.512,39.61,36.782,34.547,33.021,32.648,31.267,30.394,29.781,28.581,26.302,24.157,21.94,19.097,13.552,9.097,10.906,16.692,25.339,34.714,35.221,30.97,33.775],lateral:[[0.124255,0.281281,0.275922,0.195551,0.122991],[0.153046,0.212818,0.263954,0.280421,0.089761],[0.154731,0.207883,0.258386,0.265151,0.113849],[0.109315,0.214507,0.279483,0.270679,0.126016],[0.218133,0.243835,0.246372,0.241527,0.050133],[0.143802,0.138164,0.159827,0.326712,0.231495],[0.163164,0.214593,0.246076,0.228265,0.147902],[0.149029,0.235076,0.27778,0.2178,0.120315],[0.131296,0.23226,0.277626,0.235437,0.123381],[0.186316,0.195728,0.187982,0.272671,0.157303],[0.120742,0.258879,0.278082,0.223217,0.11908],[0.139593,0.232447,0.255138,0.225833,0.146989],[0.136578,0.230138,0.269458,0.235975,0.127851],[0.132281,0.227963,0.284337,0.230062,0.125357],[0.134683,0.237815,0.258086,0.223736,0.14568],[0.124145,0.227154,0.293431,0.228435,0.126835],[0.126217,0.229502,0.295181,0.21632,0.13278],[0.131568,0.226041,0.27956,0.22565,0.137181],[0.135545,0.216701,0.272424,0.235569,0.139761],[0.130366,0.204441,0.277127,0.257408,0.130658],[0.149503,0.211203,0.268524,0.251744,0.119026],[0.161064,0.223961,0.262724,0.237042,0.115209],[0.170576,0.219964,0.256586,0.211074,0.1418],[0.078903,0.216559,0.286342,0.245342,0.172854],[0.052609,0.248424,0.342829,0.284838,0.0713],[0.125545,0.239351,0.289195,0.246414,0.099495],[0.11969,0.240376,0.268462,0.23865,0.132822],[0.115092,0.253719,0.288503,0.204504,0.138182],[0.197006,0.233124,0.19931,0.210526,0.160034],[0.155392,0.262565,0.191943,0.199602,0.190498],[0.094198,0.235349,0.282634,0.273141,0.114678],[0.159432,0.200095,0.259544,0.24347,0.137459]],measured:[1823,2726,3520,3901,4478],fem:[150,1799,2674,3462,4226]},{subject:1,index:6,ipa:"ɛː",length:190.141,volume:52.241,glottal:42.267,lips:882.189,area:[85.574,78.99,69.711,76.736,125.164,433.272,590.272,274.595,215.681,210.718,366.936,753.561,383.398,326.407,292.454,194.311,195.927,271.715,286.857,233.55,188.468,159.924,155.263,174.63,216.736,252.502,265.011,285.044,343.766,406.875,353.932,524.073],center:[[-0.478,4.041,-0.524],[-2.599,7.64,0.258],[-4.875,12.846,1.295],[-7.222,18.071,2.219],[-10.52,21.638,2.415],[-14.257,23.148,3.604],[-16.285,26.665,6.544],[-16.831,33.775,6.16],[-16.877,40.849,4.498],[-15.924,46.162,3.833],[-12.91,48.904,3.844],[-9.995,51.585,4.117],[-10.215,58.627,4.089],[-10.758,66.286,3.976],[-9.245,72.086,4.006],[-5.918,76.669,4.29],[-3.033,81.633,5.043],[-0.756,86.956,5.848],[2.698,91.382,6.223],[7.582,94.509,6.441],[13.082,96.781,6.674],[18.817,98.456,6.615],[24.683,99.471,6.051],[30.579,99.695,5.342],[36.4,98.988,5.076],[41.923,97.118,5.065],[46.937,94.057,4.781],[51.493,90.22,4.268],[55.89,86.33,4.482],[60.469,83.118,6.204],[65.271,80.811,8.029],[68.913,79.358,8.534]],width:[10.851,12.296,14.659,17.419,20.825,27.754,30.672,26.053,22.232,24.429,30.232,26.844,21.271,17.512,15.959,17.399,19.475,21.231,23.17,24.921,25.949,26.346,27.29,29.14,29.869,29.616,29.252,30.38,33.646,36.59,41.184,48.168],lateral:[[0.153497,0.269301,0.283985,0.202681,0.090536],[0.144906,0.181115,0.271393,0.296634,0.105952],[0.163339,0.197186,0.244984,0.287196,0.107295],[0.133525,0.20793,0.247932,0.251338,0.159275],[0.095265,0.228133,0.276824,0.25423,0.145548],[0.305228,0.225376,0.207239,0.191598,0.070559],[0.103861,0.141807,0.158769,0.227055,0.368508],[0.14987,0.266236,0.270116,0.191814,0.121964],[0.122535,0.263833,0.298182,0.20817,0.10728],[0.118456,0.238532,0.31688,0.221967,0.104165],[0.230284,0.17659,0.197214,0.196262,0.19965],[0.140453,0.210491,0.229503,0.277406,0.142147],[0.131765,0.240257,0.265444,0.234946,0.127588],[0.126128,0.238438,0.276872,0.241414,0.117148],[0.112692,0.244108,0.291902,0.245818,0.10548],[0.157431,0.244923,0.25523,0.22078,0.121636],[0.139861,0.244107,0.253934,0.22397,0.138128],[0.115784,0.226814,0.277158,0.236256,0.143988],[0.131757,0.227664,0.276523,0.234505,0.129551],[0.138247,0.228697,0.271694,0.230983,0.130379],[0.132116,0.228521,0.266323,0.229369,0.143671],[0.128596,0.227283,0.269521,0.230737,0.143863],[0.12661,0.232553,0.269776,0.235402,0.135659],[0.152261,0.219209,0.27139,0.233129,0.124011],[0.146804,0.217656,0.26851,0.239943,0.127087],[0.134215,0.218976,0.268689,0.237305,0.140815],[0.128883,0.229216,0.269375,0.233959,0.138567],[0.136364,0.235628,0.274608,0.228867,0.124533],[0.176763,0.230744,0.262473,0.213684,0.116336],[0.138905,0.231911,0.262477,0.229953,0.136754],[0.113236,0.209662,0.25692,0.268982,0.1512],[0.162405,0.201771,0.240389,0.243782,0.151653]],measured:[435,1596,2240,2933,4240],fem:[435,1587,2214,2906,3190]},{subject:1,index:7,ipa:"ø",length:220.976,volume:108.104,glottal:33.483,lips:306.985,area:[140.572,162.904,191.32,262.507,407.407,1064.269,1308.522,874.572,729.142,666.399,740.938,1316.013,1016.007,867.64,755.338,700.482,524.938,459.975,491.157,330.071,242.375,187.327,162.678,177.125,231.322,274.968,317.396,362.739,339.293,134.583,90.663,124.18],center:[[1.051,4.489,-0.768],[-0.095,8.818,-0.135],[-0.995,15.066,0.807],[-2.513,21.005,2.564],[-5.951,24.897,4.833],[-11.263,27.055,5.856],[-15.148,31.817,5.147],[-16.069,39.588,4.819],[-15.952,47.414,4.86],[-15.063,54.337,4.872],[-11.788,59.699,4.863],[-7.921,64.429,4.625],[-7.824,71.543,4.485],[-8.563,79.232,4.866],[-7.753,86.263,5.332],[-5.434,92.674,5.734],[-1.453,98.127,6.317],[2.733,103.59,6.796],[7.058,108.616,6.685],[12.847,111.853,6.371],[19.319,114.299,6.222],[25.909,116.385,6.247],[32.75,117.587,6.492],[39.675,117.524,6.8],[46.143,115.77,6.719],[51.601,112.039,6.124],[56.171,107.001,5.663],[60.552,101.881,5.881],[65.335,97.972,6.516],[70.863,95.726,6.933],[76.83,94.037,7.127],[81.36,92.962,7.189]],width:[15.053,14.436,17.425,24.23,35.366,47.095,46.877,41.578,38.666,38.193,38.697,39.348,41.533,38.341,32.7,28.631,27.197,26.225,26.177,27.528,28.243,27.909,27.72,27.242,27.056,28.129,29.39,28.889,24.457,18.012,14.894,18.733],lateral:[[0.15931,0.263904,0.245992,0.203416,0.127378],[0.094918,0.258357,0.283215,0.235369,0.128141],[0.162194,0.244948,0.25947,0.239961,0.093427],[0.156038,0.225494,0.245263,0.278094,0.095111],[0.141643,0.206677,0.22287,0.31423,0.11458],[0.185699,0.164937,0.125684,0.348694,0.174986],[0.156789,0.26488,0.234948,0.205446,0.137937],[0.12439,0.240437,0.269011,0.225542,0.14062],[0.130763,0.239546,0.27412,0.21799,0.137581],[0.139131,0.231519,0.267051,0.223148,0.139151],[0.151778,0.217211,0.242501,0.236021,0.152489],[0.136643,0.226562,0.247774,0.276196,0.112825],[0.172735,0.223086,0.242114,0.212917,0.149148],[0.144363,0.227927,0.250603,0.227756,0.149351],[0.138215,0.227146,0.261957,0.236885,0.135797],[0.135217,0.227192,0.280822,0.238386,0.118383],[0.144399,0.223054,0.26034,0.242976,0.129231],[0.118985,0.216035,0.270239,0.251342,0.143399],[0.1211,0.233995,0.297301,0.223626,0.123978],[0.139105,0.229781,0.274053,0.223452,0.133609],[0.139986,0.233527,0.262572,0.226323,0.137592],[0.138264,0.240737,0.266055,0.228085,0.126859],[0.142301,0.232572,0.261874,0.227278,0.135975],[0.131664,0.230602,0.257212,0.237135,0.143387],[0.119645,0.229482,0.265895,0.240046,0.144932],[0.141747,0.234327,0.254887,0.233589,0.13545],[0.157694,0.237626,0.246266,0.221553,0.136861],[0.164847,0.241352,0.232172,0.207393,0.154236],[0.134091,0.230631,0.246691,0.231465,0.157122],[0.12544,0.247255,0.260352,0.239164,0.127789],[0.075883,0.248826,0.319312,0.282153,0.073826],[0.167293,0.218057,0.232997,0.211658,0.169995]],measured:[236,1282,1809,2780,3341],fem:[236,1275,1800,2767,3314]},{subject:1,index:8,ipa:"y",length:227.833,volume:117.149,glottal:49.583,lips:293.676,area:[160.154,189.819,257.638,386.415,745.131,1560.229,1209.457,976.698,912.299,1000.633,1545.094,1227.564,1053.462,898.137,785.664,612.967,543.247,508.133,341.217,210.523,127.737,87.841,76.883,83.882,104.912,147.048,212.497,207.408,91.571,57.382,56.41,75.902],center:[[0.826,4.923,-0.17],[0.564,9.563,0.68],[-0.312,15.796,2.32],[-2.76,20.877,5.234],[-7.708,23.658,7.736],[-12.938,26.949,6.61],[-14.699,34.02,4.624],[-14.258,42.405,4.468],[-12.911,49.836,4.878],[-9.404,55.768,5.076],[-5.711,61.234,4.955],[-6.094,68.523,4.907],[-7.32,76.251,5.092],[-6.963,83.481,5.059],[-5.196,90.29,5.135],[-1.836,96.412,5.66],[2.279,102.206,6.288],[7.084,107.153,6.438],[12.968,110.63,6.17],[19.245,113.417,5.947],[25.583,115.928,5.95],[32.291,117.813,6.097],[39.444,118.51,6.238],[46.302,117.296,6.034],[52.019,113.839,5.312],[56.624,108.905,4.407],[60.749,103.674,4.167],[64.801,99.244,5.093],[69.188,96.664,6.04],[74.546,95.487,6.435],[80.23,94.226,6.447],[83.852,93.483,6.145]],width:[15.194,16.57,21.978,29.676,37.601,45.149,45.986,42.468,40.826,41.323,44.711,43.666,40.929,35.473,30.376,28.043,27.155,27.697,27.548,24.814,21.935,20.13,19.12,19.414,21.834,25.262,27.706,23.902,17.197,12.663,14.869,21.771],lateral:[[0.12423,0.30989,0.272251,0.172304,0.121325],[0.121808,0.263435,0.274496,0.233435,0.106826],[0.171704,0.226551,0.250903,0.251426,0.099416],[0.184998,0.213629,0.23995,0.257644,0.103779],[0.09857,0.166063,0.193476,0.327339,0.214552],[0.171898,0.223105,0.198445,0.250695,0.155857],[0.176527,0.250233,0.236931,0.210482,0.125827],[0.124113,0.246506,0.261145,0.223231,0.145005],[0.136515,0.238362,0.264059,0.220757,0.140307],[0.150706,0.219605,0.232978,0.242895,0.153816],[0.116434,0.250674,0.25964,0.26784,0.105412],[0.16102,0.228461,0.244349,0.216858,0.149312],[0.132878,0.229904,0.253674,0.228914,0.15463],[0.14081,0.229834,0.261293,0.237994,0.130069],[0.13546,0.23048,0.278437,0.245031,0.110592],[0.139443,0.233071,0.266471,0.23289,0.128125],[0.118928,0.224568,0.273137,0.246543,0.136824],[0.120002,0.233017,0.287755,0.222136,0.13709],[0.139731,0.228857,0.276061,0.217423,0.137928],[0.14087,0.230974,0.264852,0.234224,0.12908],[0.138691,0.231178,0.258542,0.239975,0.131614],[0.144982,0.23354,0.243904,0.237877,0.139697],[0.125609,0.24125,0.255574,0.225238,0.152329],[0.11405,0.24413,0.259733,0.237702,0.144385],[0.132276,0.239995,0.25084,0.233079,0.14381],[0.14265,0.240752,0.252631,0.228834,0.135133],[0.199359,0.237898,0.225481,0.194369,0.142893],[0.125993,0.254539,0.238513,0.216427,0.164528],[0.116113,0.22798,0.261653,0.253487,0.140767],[0.095522,0.243698,0.311812,0.263185,0.085783],[0.086396,0.215052,0.305443,0.285997,0.107112],[0.186363,0.224515,0.20644,0.212716,0.169966]],measured:[154,1324,1774,2761,3571],fem:[159,1327,1766,2747,3526]},{subject:1,index:9,ipa:"l",length:208.209,volume:98.885,glottal:47.122,lips:713.715,area:[159.16,170.99,216.854,299.721,429.493,887.245,1438.342,944.754,815.664,768.125,871.172,1417.733,1022.496,773.269,629.876,556.026,391.502,369.935,366.301,276.468,210.28,169.557,163.5,167.232,182.031,177.53,121.955,107.707,122.822,178.793,277.953,513.356],center:[[1.42,3.364,-0.523],[0.11,7.771,0.099],[-0.436,13.904,0.792],[-1.397,19.769,2.344],[-4.451,24.062,5.034],[-9.7,26.634,6.93],[-13.784,30.782,6.217],[-14.241,38.006,5.298],[-13.202,45.542,5.25],[-11.428,52.002,5.548],[-7.434,56.903,5.747],[-3.183,61.32,5.673],[-3.243,67.905,5.602],[-4.794,75.151,5.51],[-4.975,81.96,5.308],[-3.251,88.132,5.214],[0.421,93.288,5.513],[4.539,98.269,6.28],[9.042,102.73,6.991],[14.526,105.945,7.12],[20.537,108.195,6.303],[26.691,109.791,4.67],[33.04,110.668,3.217],[39.572,110.809,2.531],[45.98,110.024,2.606],[51.334,107.637,2.876],[55.26,103.502,2.508],[58.783,98.646,2.865],[62.362,94.412,7.104],[66.695,91.02,10.954],[72.505,88.858,9.682],[77.263,87.915,7.52]],width:[16.054,15.128,17.393,22.686,29.508,37.72,44.193,42.111,38.809,38.205,39.085,41.025,36.881,32.532,27.66,24.526,24.56,25.723,26.534,26.716,27.667,28.793,29.424,29.006,28.707,33.402,44.394,53,53,46.049,42.323,45.211],lateral:[[0.133604,0.307536,0.259635,0.170122,0.129103],[0.069443,0.274568,0.279947,0.232861,0.143181],[0.162598,0.250081,0.258723,0.234174,0.094424],[0.173105,0.221646,0.245919,0.259224,0.100106],[0.15744,0.204212,0.251062,0.275375,0.111911],[0.117399,0.167018,0.193404,0.335924,0.186255],[0.178569,0.246446,0.203142,0.212567,0.159276],[0.143641,0.236207,0.258009,0.230329,0.131814],[0.134853,0.23634,0.275313,0.219363,0.134131],[0.135359,0.229902,0.269819,0.223712,0.141208],[0.158672,0.208088,0.233131,0.246457,0.153652],[0.121647,0.239806,0.270791,0.264175,0.103581],[0.146085,0.23591,0.253591,0.210394,0.15402],[0.136517,0.235305,0.25555,0.226555,0.146073],[0.141199,0.232154,0.259274,0.23198,0.135393],[0.131048,0.236448,0.278746,0.23612,0.117638],[0.146928,0.250171,0.25729,0.21504,0.130571],[0.135639,0.234011,0.25335,0.233415,0.143585],[0.124708,0.232258,0.271002,0.224758,0.147274],[0.115171,0.228115,0.284079,0.228542,0.144093],[0.11816,0.216837,0.275971,0.234203,0.154829],[0.150554,0.22713,0.267453,0.224396,0.130467],[0.151852,0.231646,0.263446,0.217583,0.135473],[0.155825,0.236306,0.255385,0.22487,0.127614],[0.13131,0.217808,0.288242,0.245125,0.117515],[0.117686,0.241177,0.244886,0.283045,0.113206],[0.142409,0.303998,0.029601,0.399333,0.124659],[0.236219,0.333129,0.001119,0.392184,0.037349],[0.296906,0.106919,0.010523,0.539088,0.046564],[0.162435,0.019339,0.119907,0.593633,0.104686],[0.175822,0.163764,0.294158,0.289269,0.076987],[0.164661,0.227295,0.274003,0.198662,0.135379]],measured:[239,1605,2273,3120,3486],fem:[244,1600,2267,3118,3493]},{subject:1,index:10,ipa:"f",length:200.234,volume:82.366,glottal:46.084,lips:565.197,area:[80.489,104.595,145.599,305.681,867.081,744.223,535.613,453.965,437.069,736.189,998.158,729.046,636.742,592.854,600.328,509.341,459.129,514.577,419.383,304.874,235.962,223.747,247.685,281.919,333.205,343.623,306.894,276.196,266.608,133.487,92.955,245.995],center:[[0.253,5.621,0.076],[-0.715,9.578,0.577],[-3.256,14.453,1.565],[-7.139,17.791,3.214],[-10.73,20.517,4.967],[-12.211,25.852,5.301],[-12.554,32.701,4.221],[-12.469,39.134,3.464],[-10.645,44.2,3.567],[-6.816,47.851,3.56],[-4.686,52.824,2.92],[-5.568,59.902,2.999],[-6.469,66.945,3.279],[-6.194,73.468,3.331],[-4.769,79.581,3.536],[-1.845,84.91,4.15],[1.478,90.152,5.09],[4.848,95.321,5.749],[9.481,99.162,5.921],[15.143,101.771,5.688],[21.095,103.822,5.145],[27.181,105.311,4.222],[33.373,106.025,3.225],[39.62,105.903,2.871],[45.708,104.806,3.272],[51.335,102.433,3.893],[56.458,98.951,4.437],[61.355,95.142,5.125],[66.092,92.048,6.769],[70.933,90.436,9.068],[76.249,90.013,9.496],[80.193,90.028,7.955]],width:[11.575,13.802,16.796,24.704,39.584,45.969,40.295,35.514,35.111,36.311,36.179,35.586,32.673,29.799,28.552,29.414,30.341,30.204,30.843,31.71,32.266,33.371,34.172,33.588,32.338,30.937,29.841,30.059,28.928,25.191,26.664,34.101],lateral:[[0.150935,0.223491,0.279086,0.254402,0.092086],[0.161795,0.207475,0.254373,0.259625,0.116732],[0.143016,0.229528,0.279668,0.257586,0.090202],[0.114871,0.245772,0.290428,0.280219,0.06871],[0.159013,0.204207,0.201873,0.262335,0.172572],[0.165606,0.190389,0.216639,0.223432,0.203934],[0.138517,0.244611,0.27765,0.212078,0.127144],[0.131993,0.241894,0.284814,0.219363,0.121936],[0.149517,0.219995,0.261568,0.237009,0.131911],[0.174105,0.140657,0.198125,0.350967,0.136146],[0.154681,0.266723,0.270009,0.188188,0.120399],[0.140694,0.234358,0.247528,0.215234,0.162186],[0.139126,0.230079,0.255571,0.232533,0.142691],[0.143543,0.227264,0.256929,0.244232,0.128032],[0.13945,0.22069,0.273672,0.255245,0.110943],[0.140778,0.244485,0.268635,0.213843,0.132259],[0.132545,0.232546,0.247402,0.234869,0.152638],[0.125433,0.220425,0.283257,0.240366,0.130519],[0.125615,0.219322,0.284225,0.234856,0.135982],[0.136453,0.213358,0.282589,0.23249,0.13511],[0.133703,0.213534,0.276223,0.23865,0.13789],[0.142242,0.22038,0.255034,0.241039,0.141305],[0.161,0.229434,0.24288,0.234502,0.132184],[0.156522,0.232359,0.257287,0.22591,0.127922],[0.139919,0.227409,0.267035,0.230696,0.134941],[0.13606,0.226518,0.269423,0.231927,0.136072],[0.132157,0.227752,0.275196,0.233448,0.131447],[0.154748,0.236692,0.268053,0.205693,0.134814],[0.166067,0.262199,0.246914,0.179317,0.145503],[0.082063,0.197205,0.301226,0.261722,0.157784],[0.070728,0.168988,0.279361,0.327736,0.153187],[0.189025,0.234421,0.23992,0.203067,0.133567]],measured:[300,1357,2031,2975,4168],fem:[306,1359,2034,2981,4166]},{subject:1,index:13,ipa:"ç",length:212.526,volume:70.435,glottal:79.709,lips:726.964,area:[140.845,116.332,119.686,173.005,531.27,882.797,616.523,491.76,445.92,487.666,936.596,1037.574,676.63,590.112,466.162,379.075,441.272,316.756,201.557,132.462,84.479,52.319,36.634,29.285,25.485,24.579,27.677,36.787,91.111,238.988,268.773,505.232],center:[[0.132,5.227,0.167],[-0.478,9.563,0.559],[-2.558,15.244,1.631],[-6.551,19.477,2.821],[-11.121,21.844,4.436],[-13.312,25.789,6.985],[-13.603,32.788,7.365],[-13.62,40.317,6.08],[-13.274,47.049,5.337],[-10.974,52.139,5.323],[-6.485,55.469,5.36],[-3.977,60.516,5.058],[-5.112,68.327,4.935],[-5.799,75.898,5.062],[-3.796,82.032,5.344],[-0.491,87.672,5.854],[3.165,92.993,6.306],[8.11,96.897,6.572],[13.872,99.88,6.613],[19.635,102.72,6.567],[25.313,105.3,6.718],[31.023,107.384,7.056],[36.82,108.687,6.69],[42.55,108.719,5.167],[48.272,106.955,3.539],[53.903,103.297,2.358],[58.715,98.722,1.606],[62.167,94.434,1.081],[64.313,90.538,1.142],[66.579,87.623,2.225],[70.849,86.939,3.72],[74.982,86.851,4.51]],width:[13.099,13.798,15.596,18.632,28.061,41.78,43.153,38.377,35.122,36.385,38.134,32.605,28.973,26.17,25.587,26.906,27.392,26.639,24.342,21.445,19.346,17.4,15.276,13.084,10.418,9.387,10.811,15.669,23.051,32.384,44.887,52.574],lateral:[[0.14301,0.242121,0.252994,0.225702,0.136173],[0.176797,0.218187,0.262951,0.250525,0.09154],[0.170231,0.185678,0.256605,0.272969,0.114517],[0.099266,0.203495,0.276165,0.286268,0.134806],[0.191396,0.268007,0.250411,0.245252,0.044934],[0.164175,0.153591,0.171461,0.295836,0.214937],[0.141236,0.216655,0.236898,0.235652,0.169559],[0.140999,0.243344,0.274713,0.212281,0.128663],[0.131893,0.240965,0.28462,0.217615,0.124907],[0.14485,0.225018,0.26127,0.231302,0.13756],[0.185866,0.194545,0.167396,0.293107,0.159086],[0.115878,0.262012,0.292086,0.213901,0.116123],[0.136514,0.229065,0.270601,0.229937,0.133883],[0.123194,0.227689,0.276423,0.262015,0.110679],[0.129562,0.236309,0.293712,0.228285,0.112132],[0.126,0.239035,0.264436,0.226012,0.144517],[0.126909,0.219188,0.294159,0.232135,0.127609],[0.126253,0.214059,0.300793,0.215978,0.142917],[0.130689,0.225768,0.287644,0.212995,0.142904],[0.1316,0.234493,0.277991,0.22223,0.133686],[0.152887,0.236779,0.247214,0.229357,0.133763],[0.135393,0.217163,0.234256,0.254099,0.159089],[0.109041,0.185134,0.228219,0.275008,0.202598],[0.174693,0.231621,0.242294,0.217663,0.133729],[0.135766,0.244345,0.276439,0.230267,0.113183],[0.164048,0.260222,0.258221,0.214714,0.102795],[0.105858,0.252081,0.277915,0.23381,0.130336],[0.13461,0.245951,0.281854,0.227035,0.11055],[0.161849,0.207248,0.289525,0.241808,0.09957],[0.152119,0.196931,0.281983,0.2788,0.090167],[0.149199,0.198874,0.23993,0.245023,0.166974],[0.166338,0.201942,0.219469,0.252212,0.160039]],measured:[151,1693,2636,3463,4866],fem:[158,1677,2599,3367,4824]},{subject:1,index:14,ipa:"x",length:188.069,volume:61.221,glottal:35.778,lips:986.826,area:[78.993,87.529,80.223,120.669,461.909,304.739,177.299,118.564,95.576,107.372,140.469,102.434,78.807,74.316,83.43,93.207,88.77,103.943,148.225,198.118,269.713,373.248,525.505,675.228,798.694,865.834,867.707,861.283,787.282,664.022,380,603.722],center:[[1.151,4.54,-0.663],[-0.59,7.745,0.67],[-3.413,12.212,2.296],[-6.728,15.947,3.886],[-9.777,18.99,4.828],[-11.337,23.983,3.932],[-12.068,29.948,3.108],[-12.579,35.732,3.339],[-12.569,41.242,4.223],[-12.074,46.339,4.392],[-11.958,51.503,3.496],[-12.189,57.162,3.899],[-12.165,63.03,4.494],[-11.529,68.908,4.306],[-10.033,74.524,3.927],[-7.349,79.474,3.755],[-3.665,83.97,3.994],[0.247,88.366,4.495],[4.468,92.088,4.518],[9.332,94.618,3.748],[14.692,96.144,2.821],[20.285,96.938,2.157],[25.967,97.284,2.026],[31.734,97.402,2.587],[37.535,97.034,3.488],[43.073,95.58,4.551],[48.06,92.729,5.565],[52.798,89.342,6.408],[57.905,86.596,7.08],[63.459,84.99,7.899],[69.364,84.639,8.742],[74.173,84.861,9.217]],width:[11.148,11.804,12.614,18.905,29.939,30.395,23.312,17.961,15.769,18.584,23.427,19.299,13.078,10.339,10.046,10.996,12.102,14.447,19.28,25.393,31.139,36.173,40.848,43.314,43.354,44.309,48.714,52.887,49.9,45.288,46.03,45.446],lateral:[[0.188857,0.231949,0.290968,0.226873,0.061353],[0.151047,0.189795,0.259214,0.280144,0.1198],[0.099003,0.214998,0.296089,0.290492,0.099418],[0.120905,0.247541,0.313199,0.244918,0.073437],[0.148752,0.172264,0.183927,0.231944,0.263113],[0.196738,0.218929,0.226437,0.209351,0.148545],[0.137162,0.24989,0.282815,0.214547,0.115586],[0.13853,0.252539,0.285081,0.210549,0.113301],[0.101176,0.266706,0.296703,0.212678,0.122737],[0.048737,0.210303,0.264011,0.244223,0.232726],[0.294749,0.167443,0.231512,0.180798,0.125498],[0.112823,0.203851,0.291123,0.231101,0.161102],[0.080515,0.236851,0.290711,0.26016,0.131763],[0.122577,0.239102,0.268848,0.252169,0.117304],[0.13743,0.220187,0.272359,0.263845,0.106179],[0.154472,0.213651,0.267526,0.252127,0.112224],[0.148402,0.225764,0.273738,0.250283,0.101813],[0.115561,0.203606,0.285198,0.274287,0.121348],[0.112501,0.197728,0.271614,0.272155,0.146002],[0.142004,0.20844,0.267865,0.254951,0.12674],[0.14741,0.216407,0.267439,0.233071,0.135673],[0.140352,0.246938,0.261312,0.212152,0.139246],[0.145983,0.269269,0.246948,0.197114,0.140686],[0.131753,0.265499,0.252304,0.204082,0.146362],[0.131207,0.256541,0.267573,0.212745,0.131934],[0.121326,0.245042,0.284219,0.223192,0.126221],[0.131989,0.238593,0.279811,0.216256,0.133351],[0.149075,0.229521,0.255481,0.197267,0.168656],[0.140302,0.245377,0.257097,0.212652,0.144572],[0.116794,0.242071,0.284672,0.241923,0.11454],[0.149874,0.217117,0.232939,0.254707,0.145363],[0.136563,0.223457,0.24978,0.254655,0.135545]],measured:[545,1113,2385,3340,4113],fem:[532,1081,2379,3331,4110]},{subject:1,index:15,ipa:"ă",length:195.652,volume:66.551,glottal:46.896,lips:722.551,area:[98.483,80.969,67.272,66.933,116.938,462.152,334.641,170.515,122.528,102.509,97.401,103.859,103.209,102.241,105.395,73.154,70.215,119.32,214.934,274.63,330.657,499.951,738.325,849.025,931.394,971.714,922.123,782.36,641.867,564.166,329.234,436.717],center:[[0.843,4.015,-1.287],[-0.747,7.902,-0.532],[-2.829,13.282,0.713],[-5.297,18.467,2.463],[-8.473,21.779,4.812],[-12.167,23.831,6.39],[-14.588,28.544,5.863],[-15.194,35.152,4.921],[-15.279,41.608,4.589],[-15.328,47.804,4.871],[-15.134,53.945,5.311],[-14.589,60.025,5.439],[-13.696,66.058,5.499],[-12.491,72.094,5.501],[-10.382,77.39,5.193],[-6.703,81.342,4.624],[-2.691,85.474,4.787],[0.713,90.047,6.029],[4.421,94.09,6.786],[9.148,96.797,6.706],[14.259,97.799,6.23],[19.188,97.334,4.94],[24.525,96.655,3.281],[30.652,96.592,3.137],[36.919,96.469,4.119],[42.935,95.664,5.114],[48.647,94.034,5.566],[54.1,91.817,5.831],[59.536,89.436,6.5],[65.234,87.471,7.129],[71.031,86.331,7.233],[75.344,85.781,7.006]],width:[12.457,12.947,14.61,17.232,25.333,35.083,28.65,21.156,18.11,17.234,17.224,17.566,15.982,13.455,12.541,15.3,17.713,18.536,22.459,29.6,40.862,53,53,53,53,53,53,53,47.604,43.021,44.754,50.422],lateral:[[0.162222,0.237965,0.274864,0.209777,0.115172],[0.158276,0.196498,0.260062,0.299055,0.086109],[0.175418,0.190186,0.235665,0.294934,0.103797],[0.150272,0.241461,0.272134,0.249619,0.086514],[0.12614,0.229098,0.272238,0.270726,0.101798],[0.2086,0.108455,0.139885,0.295993,0.247067],[0.15082,0.234514,0.258558,0.244358,0.11175],[0.129623,0.250026,0.274025,0.226539,0.119787],[0.145536,0.250248,0.267517,0.222289,0.11441],[0.141762,0.233829,0.2669,0.225903,0.131606],[0.110513,0.229541,0.276055,0.232453,0.151438],[0.144734,0.223005,0.275871,0.215787,0.140603],[0.132825,0.223751,0.270502,0.231182,0.14174],[0.122162,0.228823,0.272297,0.244243,0.132475],[0.082109,0.234297,0.298575,0.272082,0.112937],[0.142638,0.27095,0.24745,0.199084,0.139878],[0.19838,0.29884,0.210986,0.165741,0.126053],[0.082254,0.241903,0.278656,0.24237,0.154817],[0.110479,0.216631,0.289524,0.247679,0.135687],[0.125257,0.228207,0.284966,0.235321,0.126249],[0.121647,0.231043,0.277425,0.236565,0.13332],[0.178351,0.205216,0.211671,0.206998,0.197764],[0.279927,0.181385,0.15637,0.162631,0.219687],[0.223251,0.207792,0.178711,0.180671,0.209575],[0.191243,0.212639,0.208796,0.20036,0.186962],[0.1632,0.211203,0.238499,0.217791,0.169307],[0.157466,0.212852,0.252498,0.22112,0.156064],[0.152597,0.221478,0.265547,0.225275,0.135103],[0.127912,0.244299,0.260028,0.229962,0.137799],[0.11234,0.243083,0.276439,0.239681,0.128457],[0.1234,0.219922,0.279248,0.255596,0.121834],[0.161993,0.19529,0.269906,0.232744,0.140067]],measured:[523,974,2382,3013,3417],fem:[526,971,2374,2973,3413]},{subject:1,index:16,ipa:"ɛ",length:188.473,volume:51.672,glottal:48.282,lips:778.283,area:[115.935,75.055,65.713,77.419,145.388,572.149,522.359,298.901,249.833,254.387,507.749,677.489,330.017,264.999,228.32,134.803,135.23,215.123,226.69,201.69,177.781,172.573,192.899,230.641,277.423,311.019,310.143,283.203,308.618,411.908,316.577,481.162],center:[[2.528,2.434,-0.166],[-0.617,6.598,1.04],[-3.518,12.181,2.024],[-6.128,17.328,2.458],[-9.606,20.36,3.162],[-13.086,21.876,5.018],[-14.502,26.399,6.982],[-14.651,33.596,5.876],[-14.587,40.206,4.072],[-13.146,44.972,3.259],[-9.569,47.731,3.401],[-7.502,51.511,4.178],[-9.064,58.559,4.473],[-10.266,65.707,4.564],[-8.802,71.247,4.91],[-5.363,75.754,5.49],[-2.321,80.725,6.05],[0.259,85.812,6.583],[4.151,89.645,7.162],[9.197,92.403,7.643],[14.624,94.701,7.739],[20.23,96.602,7.375],[25.955,97.963,6.727],[31.758,98.676,6.098],[37.585,98.538,5.738],[43.209,97.189,5.463],[48.398,94.56,5.13],[53.189,91.1,4.963],[57.75,87.446,5.193],[62.384,84.415,6.197],[67.298,82.389,7.368],[71.097,81.225,7.611]],width:[10.642,11.719,13.607,16.197,21.274,32.167,33.754,27.281,23.977,26.684,30.492,24.105,18.749,15.55,14.55,15.473,15.813,17.194,20.794,24.104,25.897,26.743,27.994,29.667,30.141,30.156,30.258,30.684,34.491,40.283,44.765,50.113],lateral:[[0.184973,0.276512,0.274461,0.191883,0.072171],[0.126061,0.185136,0.270975,0.27449,0.143338],[0.12355,0.173093,0.258217,0.306962,0.138178],[0.1686,0.214838,0.256559,0.248842,0.111161],[0.102566,0.244731,0.312354,0.256773,0.083576],[0.233483,0.212361,0.197539,0.197497,0.15912],[0.103204,0.179534,0.202741,0.190772,0.323749],[0.139111,0.267786,0.286473,0.193093,0.113537],[0.12238,0.250652,0.306321,0.210743,0.109904],[0.143647,0.212095,0.310481,0.221914,0.111863],[0.219993,0.253747,0.145137,0.172649,0.208474],[0.097866,0.226109,0.260844,0.2733,0.141881],[0.14183,0.235791,0.262858,0.229909,0.129612],[0.130087,0.236916,0.274653,0.240563,0.117781],[0.133314,0.242165,0.276165,0.244561,0.103795],[0.148292,0.203367,0.256287,0.246574,0.14548],[0.131328,0.235414,0.266527,0.233327,0.133404],[0.119108,0.247815,0.280135,0.23296,0.119982],[0.131381,0.24261,0.265246,0.21841,0.142353],[0.131259,0.235272,0.251216,0.228319,0.153934],[0.132384,0.233438,0.25416,0.227011,0.153007],[0.132757,0.232313,0.263813,0.232377,0.13874],[0.131709,0.230226,0.27202,0.23153,0.134515],[0.14785,0.229394,0.260504,0.228608,0.133644],[0.137178,0.232443,0.26426,0.231714,0.134405],[0.130242,0.22818,0.270013,0.23639,0.135175],[0.141119,0.230568,0.267773,0.230347,0.130193],[0.125882,0.240086,0.27454,0.234589,0.124903],[0.142895,0.248456,0.261321,0.21911,0.128218],[0.1572,0.227873,0.252313,0.215947,0.146667],[0.118859,0.212358,0.261858,0.258021,0.148904],[0.159894,0.20395,0.2614,0.223426,0.15133]],measured:[433,1537,2247,2951,4492],fem:[434,1526,2233,2927,4503]},{subject:1,index:17,ipa:"ɪ",length:205.592,volume:81.018,glottal:47.84,lips:703.965,area:[164.598,190.764,208.62,258.775,348.938,736.605,1202.156,706.369,573.157,506.921,600.269,1242.685,701.006,501.971,351.944,279.245,160.239,144.392,189.264,166.002,128.403,119.56,145.334,209.382,292.348,372.123,381.724,356.475,353.43,354.199,262.198,401.105],center:[[0.29,4.106,-0.28],[-1.333,8.031,0.999],[-2.245,13.946,1.819],[-3.137,19.921,2.739],[-5.642,24.55,3.952],[-10.069,27.484,5.03],[-13.343,31.632,6.635],[-13.338,38.883,6.748],[-12.323,46.355,6.087],[-10.793,52.591,5.961],[-6.999,57.077,6.006],[-3.197,61.094,5.84],[-4.147,67.702,5.924],[-6.203,74.887,6.173],[-6.519,81.458,6.356],[-4.97,87.397,6.603],[-1.46,92.277,7.415],[2.265,97.265,8.608],[5.916,102.179,9.283],[10.817,105.632,9.576],[16.79,107.77,9.779],[23.144,109.175,9.751],[29.539,109.937,9.266],[35.829,110.053,8.212],[42.055,109.415,7.341],[48.066,107.671,7.058],[53.569,104.573,6.957],[58.63,100.609,6.912],[63.568,96.6,7.537],[68.721,93.203,9.145],[74.222,90.784,10.269],[78.398,89.484,10.453]],width:[16.065,16.068,18.224,23.102,29.707,37.711,42.183,39.198,35.77,34.684,36.054,35.96,33.151,27.412,20.996,17.889,18.427,18.342,18.813,20.255,21.723,23.676,25.815,28.559,30.614,31.797,32.865,34.593,37.284,37.309,37.542,43.311],lateral:[[0.165637,0.303456,0.259898,0.172179,0.09883],[0.075232,0.238315,0.268494,0.233566,0.184393],[0.135966,0.250562,0.259125,0.233984,0.120363],[0.171413,0.245265,0.238514,0.230084,0.114724],[0.11123,0.217892,0.242961,0.254644,0.173273],[0.213475,0.236168,0.210498,0.219128,0.120731],[0.134476,0.196011,0.199778,0.26511,0.204625],[0.13692,0.234148,0.266556,0.224238,0.138138],[0.138347,0.234597,0.284721,0.212773,0.129562],[0.138239,0.221881,0.289102,0.223163,0.127615],[0.162847,0.20075,0.232864,0.234266,0.169273],[0.148856,0.237226,0.242348,0.257976,0.113594],[0.147683,0.227804,0.263103,0.208218,0.153192],[0.142204,0.225094,0.267088,0.22437,0.141244],[0.125897,0.22806,0.279827,0.238181,0.128035],[0.13428,0.230388,0.293226,0.253503,0.088603],[0.18169,0.196598,0.257717,0.245842,0.118153],[0.112923,0.203157,0.285006,0.244045,0.154869],[0.1207,0.232744,0.292748,0.219962,0.133846],[0.134617,0.237105,0.269925,0.217469,0.140884],[0.125102,0.243272,0.255969,0.229503,0.146154],[0.134725,0.239797,0.253067,0.224369,0.148042],[0.115158,0.226969,0.273013,0.233831,0.151029],[0.146587,0.229841,0.256558,0.234782,0.132232],[0.154597,0.228984,0.256637,0.237396,0.122386],[0.136699,0.221824,0.269316,0.243217,0.128944],[0.13801,0.221056,0.26837,0.245343,0.127221],[0.135321,0.231871,0.271251,0.235111,0.126446],[0.174158,0.234921,0.252956,0.208487,0.129478],[0.128327,0.231515,0.249498,0.222429,0.168231],[0.104946,0.232952,0.282594,0.25406,0.125448],[0.161511,0.215483,0.245862,0.218228,0.158916]],measured:[296,1461,2055,2951,3362],fem:[297,1456,2050,2951,3353]},{subject:1,index:18,ipa:"ɔ",length:213.556,volume:94.083,glottal:44.047,lips:726.917,area:[136.642,170.079,211.866,327.804,605.367,867.492,591.23,383.234,319.125,336.648,309.231,218.282,157.75,122.324,120.105,137.637,127.021,162.651,256.064,303.272,405.333,649.411,844.184,1003.41,1099.462,1099.026,985.252,839.645,561.342,294.829,166.661,285.398],center:[[-0.639,4.919,0.295],[-1.378,9.179,0.719],[-2.528,15.035,1.208],[-5.116,20.266,1.789],[-8.912,24.333,4.048],[-11.882,28.76,7.695],[-13.083,34.974,8.546],[-12.978,41.813,7.257],[-11.776,47.976,7.084],[-10.508,53.426,9.122],[-10.72,59.378,10.634],[-12.017,65.954,10.168],[-12.687,72.466,8.636],[-12.199,78.911,7.108],[-10.644,85.308,6.086],[-7.805,91.006,5.313],[-3.694,95.927,4.501],[0.73,100.759,3.85],[5.57,104.691,3.248],[11.319,106.684,2.009],[17.416,106.927,-0.219],[23.422,106.245,-1.822],[29.471,105.664,-0.083],[35.6,105.156,3.468],[41.878,104.196,5.818],[48.012,102.215,6.801],[53.801,99.369,7.123],[59.509,96.76,6.9],[65.42,95.167,6.339],[71.541,94.115,6.15],[77.592,93.09,6.386],[81.954,92.287,6.614]],width:[14.278,15.549,20.149,28.152,36.46,40.029,37.048,32.629,30.279,28.057,27.39,26.702,21.694,16.204,14.028,15.41,18.603,21.511,26.56,33.575,43.271,53,53,53,53,53,48.526,42,34.191,27.888,27.22,34.325],lateral:[[0.13621,0.26681,0.26634,0.200687,0.129953],[0.120884,0.24556,0.274886,0.239299,0.119371],[0.124188,0.237298,0.251883,0.256945,0.129686],[0.154819,0.269846,0.215809,0.222668,0.136858],[0.211763,0.291264,0.182889,0.176109,0.137975],[0.119227,0.176853,0.203395,0.26449,0.236035],[0.128796,0.218485,0.25509,0.236211,0.161418],[0.128629,0.2622,0.276569,0.200744,0.131858],[0.215028,0.244668,0.254417,0.180751,0.105136],[0.124746,0.167166,0.246788,0.328062,0.133238],[0.123783,0.161587,0.24796,0.313141,0.153529],[0.141836,0.207881,0.242396,0.231729,0.176158],[0.132912,0.229034,0.2834,0.215262,0.139392],[0.138615,0.241147,0.297223,0.221401,0.101614],[0.120706,0.241037,0.294611,0.23448,0.109166],[0.11079,0.230158,0.290958,0.245245,0.122849],[0.141023,0.241123,0.26594,0.211365,0.140549],[0.126164,0.234587,0.297049,0.222583,0.119617],[0.121957,0.210308,0.290707,0.23994,0.137088],[0.121897,0.218406,0.276203,0.241215,0.142279],[0.13126,0.233728,0.257869,0.235055,0.142088],[0.214768,0.251785,0.212907,0.185338,0.135202],[0.205933,0.239993,0.199257,0.172943,0.181874],[0.176183,0.222857,0.209026,0.178853,0.213081],[0.15762,0.224169,0.242307,0.19381,0.182094],[0.142884,0.229337,0.257366,0.212528,0.157885],[0.137577,0.232308,0.252068,0.228029,0.150018],[0.13828,0.223612,0.245107,0.246783,0.146218],[0.142789,0.234906,0.261199,0.242713,0.118393],[0.133065,0.24278,0.267251,0.237943,0.118961],[0.104691,0.227039,0.313367,0.26086,0.094043],[0.151759,0.210803,0.262074,0.218817,0.156547]],measured:[360,774,2331,3028,3875],fem:[360,769,2341,3018,3864]},{subject:1,index:19,ipa:"ʊ",length:230.82,volume:123.383,glottal:48.347,lips:406.205,area:[192.53,227.435,274.734,502.26,967.29,1157.248,832.719,637.756,610.434,1147.57,754.353,528.645,341.585,205.276,137.985,124.63,113.16,114.604,157.566,166.267,209.081,392.683,737.057,907.518,1122.404,1198.925,1195.542,1102.56,534.437,217.936,122.29,170.828],center:[[1.678,4.646,-0.669],[0.704,9.31,-0.616],[-0.676,15.572,-0.609],[-3.776,20.69,0.138],[-7.657,25.037,3.328],[-9.592,30.933,6.556],[-9.665,38.399,6.429],[-8.824,45.863,4.989],[-5.621,52.32,4.457],[-1.741,58.039,4.963],[-2.674,64.586,6.549],[-5.653,71.504,7.974],[-7.337,78.27,7.973],[-7.826,85.03,6.849],[-7.369,91.916,5.44],[-5.678,98.669,4.414],[-2.362,104.822,4.153],[2.313,110.314,4.212],[7.722,114.461,3.697],[14.027,116.299,2.383],[20.691,116.274,0.163],[26.939,115.055,-3.052],[33.149,113.444,-4.999],[39.574,112.266,-2.416],[45.619,110.606,2.447],[51.522,107.537,5.161],[57.159,103.339,5.683],[62.965,100.62,5.451],[69.527,101.018,4.964],[76.2,101.326,4.762],[82.731,100.279,4.964],[87.574,99.188,5.199]],width:[17.913,18.259,22.098,32.439,42.708,46.089,44.165,39.545,36.072,35.275,37.501,36.444,30.112,22.431,16.927,14.725,15.271,17.682,20.599,24.581,31.816,42.438,51.937,53,53,53,47.147,36.968,29.997,23.309,20.401,23.891],lateral:[[0.128776,0.27054,0.249029,0.201474,0.150181],[0.118905,0.27287,0.266623,0.208899,0.132703],[0.092141,0.260281,0.279586,0.247071,0.120921],[0.201115,0.285405,0.20058,0.201972,0.110928],[0.177125,0.258341,0.16863,0.235844,0.16006],[0.118765,0.178664,0.228877,0.255213,0.218481],[0.145873,0.223304,0.250278,0.220804,0.159741],[0.147498,0.24376,0.275427,0.207891,0.125424],[0.140638,0.223356,0.283023,0.220716,0.132267],[0.161015,0.226598,0.264537,0.24946,0.09839],[0.162664,0.188281,0.24069,0.266907,0.141458],[0.142006,0.190117,0.237369,0.253267,0.177241],[0.13218,0.208226,0.257084,0.25071,0.1518],[0.130404,0.221745,0.272337,0.250413,0.125101],[0.133106,0.233376,0.281924,0.240149,0.111445],[0.150722,0.235963,0.282082,0.240945,0.090288],[0.143679,0.229301,0.27858,0.242942,0.105498],[0.120973,0.220085,0.255518,0.24517,0.158254],[0.121538,0.221356,0.272447,0.236436,0.148223],[0.120313,0.211744,0.284081,0.25247,0.131392],[0.108243,0.233466,0.275846,0.234799,0.147646],[0.132947,0.251286,0.254761,0.215335,0.145671],[0.223461,0.262332,0.211448,0.178548,0.124211],[0.17346,0.262993,0.223299,0.20246,0.137788],[0.155421,0.219627,0.223973,0.186086,0.214893],[0.155044,0.22556,0.228349,0.193203,0.197844],[0.13668,0.247002,0.230608,0.238734,0.146976],[0.122087,0.221036,0.274158,0.265147,0.117572],[0.148127,0.22942,0.259556,0.234876,0.128021],[0.132233,0.245709,0.275866,0.229029,0.117163],[0.104753,0.240079,0.292522,0.270272,0.092374],[0.156445,0.210853,0.238443,0.233627,0.160632]],measured:[252,660,2141,2826,3438],fem:[253,662,2133,2827,3435]},{subject:1,index:20,ipa:"ʏ",length:206.599,volume:88.452,glottal:43.128,lips:344.599,area:[114.898,137.801,207.336,324.164,640.499,977.974,704.867,591.383,528.641,576.675,1164.592,808.781,630.818,490.62,413.406,371.169,282.001,340.402,361.74,278.494,237.565,246.12,288.78,347.486,428.646,467.525,448.619,447.631,372.686,209.976,105.441,153.484],center:[[1.096,4.867,0.173],[0.669,9.074,0.89],[-0.668,14.643,1.766],[-3.426,19.48,2.478],[-7.913,22.902,3.717],[-11.802,26.904,5.847],[-12.854,33.313,6.365],[-12.588,40.378,5.802],[-11.763,46.755,5.552],[-8.654,51.688,5.574],[-4.797,55.993,5.511],[-5.207,62.413,5.635],[-7.236,69.505,5.868],[-7.898,76.133,5.876],[-7.198,82.574,5.843],[-4.851,88.427,6.114],[-1.22,93.689,6.628],[2.344,99.02,6.97],[6.688,103.358,6.951],[12.415,105.995,6.626],[18.693,107.72,5.995],[25.036,109.024,5.098],[31.433,109.809,4.311],[37.863,109.774,3.921],[44.043,108.384,3.728],[49.597,105.339,3.54],[54.709,101.417,3.742],[59.828,97.704,4.382],[65.006,94.726,4.988],[70.359,92.635,5.389],[76.115,91.594,5.559],[80.554,91.109,5.357]],width:[12.458,15.098,21.6,30.137,37.781,39.39,36.679,34.309,34.456,35.998,36.135,35.292,31.73,26.555,22.852,21.96,23.339,24.652,26.149,28.081,30.382,32.377,33.529,33.144,33.118,34.949,37.672,39.795,34.159,26.044,24.591,29.162],lateral:[[0.143935,0.27665,0.274338,0.201675,0.103402],[0.117267,0.232969,0.276409,0.269668,0.103687],[0.143028,0.238653,0.233646,0.255301,0.129372],[0.13468,0.243857,0.227539,0.235801,0.158123],[0.205295,0.278,0.182325,0.184155,0.150225],[0.117378,0.205857,0.220482,0.253647,0.202636],[0.130139,0.231607,0.272085,0.22534,0.140829],[0.130628,0.239349,0.284589,0.218158,0.127276],[0.139311,0.232223,0.2821,0.210435,0.135931],[0.158547,0.203478,0.248414,0.227641,0.16192],[0.154539,0.227169,0.235901,0.257741,0.12465],[0.14676,0.229368,0.268393,0.205803,0.149676],[0.140663,0.22328,0.263294,0.218623,0.15414],[0.139164,0.222636,0.26675,0.238563,0.132887],[0.139714,0.226711,0.273532,0.246551,0.113492],[0.131764,0.232689,0.277875,0.248257,0.109415],[0.135573,0.226659,0.255905,0.234795,0.147068],[0.125408,0.230067,0.266482,0.241884,0.136159],[0.128144,0.230607,0.268818,0.234229,0.138202],[0.129737,0.231323,0.266791,0.231124,0.141025],[0.135743,0.224515,0.257872,0.236467,0.145403],[0.143848,0.219381,0.258344,0.249283,0.129144],[0.152756,0.218514,0.255426,0.242783,0.130521],[0.139796,0.230835,0.263503,0.234448,0.131418],[0.124565,0.228264,0.276223,0.24116,0.129788],[0.143724,0.228678,0.268813,0.231294,0.127491],[0.136967,0.241494,0.269748,0.224569,0.127222],[0.157428,0.230083,0.240986,0.199598,0.171905],[0.138084,0.242074,0.244828,0.21853,0.156484],[0.114942,0.245453,0.286886,0.240818,0.111901],[0.105282,0.211922,0.292809,0.267444,0.122543],[0.170526,0.206787,0.245374,0.226651,0.150662]],measured:[303,1168,2052,2860,4073],fem:[306,1167,2050,2858,4064]},{subject:1,index:21,ipa:"œ",length:199.641,volume:84.181,glottal:35.218,lips:551.9,area:[139.038,152.252,168.265,203.803,316.906,777.693,756.303,478.238,349.803,291.265,311.78,401.405,490.623,519.678,547.121,550.226,494.863,573.211,626.265,539.346,469.913,436.915,430.272,444.149,477.244,480.902,455.347,460.957,448.974,274.975,158.117,267.4],center:[[1.713,3.544,-0.782],[0.524,7.529,-0.43],[-1.023,13.045,0.532],[-3.131,18.207,2.215],[-6.601,21.43,4.519],[-11.292,23.279,6.81],[-14.743,27.754,7.775],[-16.006,34.495,7.127],[-16.483,41.206,6.421],[-16.541,47.61,6.278],[-15.769,53.883,6.297],[-14.196,59.911,6.42],[-12.186,65.714,6.574],[-10.003,71.458,6.403],[-7.552,77.114,6.107],[-4.256,82.256,6.017],[-0.383,87.085,6.095],[3.05,92.244,5.836],[7,96.686,4.932],[12.196,99.779,4.037],[17.945,102.302,3.69],[23.847,104.527,3.651],[29.923,106.148,3.55],[36.154,106.825,3.409],[42.311,106.125,3.256],[48.002,103.712,2.93],[53.163,100.099,2.658],[58.172,96.315,2.93],[63.316,93.291,3.871],[68.774,91.466,4.716],[74.444,90.284,5.087],[78.631,89.468,5.253]],width:[15.194,14.923,18.311,24.684,34.589,42.711,39.634,35.085,32.098,30.327,30.665,32.15,31.842,29.116,26.687,26.693,28.525,30.582,34.793,39.241,40.812,40.001,37.996,35.158,32.958,32.26,31.908,32.169,29.876,25.589,25.032,30.568],lateral:[[0.112527,0.295846,0.255743,0.196994,0.13889],[0.127371,0.258904,0.282793,0.241229,0.089703],[0.164829,0.224673,0.236965,0.274017,0.099516],[0.15624,0.227738,0.235289,0.28289,0.097843],[0.164977,0.208179,0.224072,0.289559,0.113213],[0.215131,0.162317,0.126467,0.340104,0.155981],[0.115938,0.21675,0.244419,0.257906,0.164987],[0.140827,0.237024,0.264632,0.227007,0.13051],[0.134191,0.245868,0.273699,0.217217,0.129025],[0.124124,0.238469,0.270139,0.233655,0.133613],[0.133365,0.2329,0.265303,0.233814,0.134618],[0.150074,0.227273,0.254742,0.223988,0.143923],[0.140474,0.226839,0.245388,0.222076,0.165223],[0.135324,0.233355,0.258943,0.233649,0.138729],[0.126766,0.240231,0.280322,0.234747,0.117934],[0.127545,0.238891,0.288393,0.227844,0.117327],[0.13478,0.231793,0.257728,0.235613,0.140086],[0.114943,0.215361,0.281623,0.253249,0.134824],[0.136688,0.206157,0.295497,0.238236,0.123422],[0.156373,0.196509,0.28561,0.235932,0.125576],[0.150871,0.200784,0.278203,0.238059,0.132083],[0.144809,0.205682,0.269347,0.243952,0.13621],[0.143645,0.213871,0.265787,0.242108,0.134589],[0.138656,0.221924,0.273062,0.236956,0.129402],[0.126813,0.220635,0.277846,0.240665,0.134041],[0.140319,0.224206,0.261386,0.239729,0.13436],[0.139759,0.235254,0.266605,0.231069,0.127313],[0.167274,0.228165,0.252385,0.215886,0.13629],[0.139823,0.229892,0.251959,0.225174,0.153152],[0.117225,0.235998,0.264896,0.241651,0.14023],[0.108351,0.239905,0.296852,0.255871,0.099021],[0.155923,0.208085,0.252837,0.227016,0.156139]],measured:[393,1215,2074,3182,3625],fem:[394,1208,2063,3153,3572]},{subject:2,index:22,ipa:"ə",length:169.019,volume:38.934,glottal:39.646,lips:567.393,area:[52.828,31.517,30.182,45.225,103.274,528.107,597.183,291.952,204.309,180.619,198.172,210.613,200.856,212.542,259.276,250.36,298.294,293.654,259.205,233.076,228.895,234.296,235.595,242.863,263.191,259.32,250.497,284.237,256.617,191.259,151.764,291.515],center:[[0.516,3.018,0.233],[0.34,6.173,0.179],[-0.715,10.849,0.056],[-2.779,14.726,-0.132],[-5.924,16.335,-0.407],[-9.831,16.592,-0.477],[-12.775,19.64,0.06],[-13.998,25.349,0.382],[-14.428,31.144,0.176],[-14.338,36.399,-0.407],[-13.724,41.427,-0.887],[-13.31,46.657,-0.639],[-13.242,51.992,0.167],[-12.996,57.293,1.088],[-11.691,62.24,1.836],[-8.918,66.505,2.389],[-5.54,70.457,2.541],[-1.661,73.893,2.637],[2.866,76.529,2.89],[7.732,78.63,3.289],[12.693,80.478,3.809],[17.703,82.14,4.269],[22.81,83.549,4.452],[28.049,84.524,4.437],[33.316,84.593,4.668],[38.26,83.179,5.496],[42.422,80.283,7.168],[46.168,76.945,8.234],[50.445,74.418,6.795],[55.163,72.92,5.322],[60.209,72.64,4.969],[64.002,72.703,5.076]],width:[8.832,7.074,8.622,14.705,26.791,43.479,43.916,33.281,27.413,26.358,25.585,23.511,21.767,21.153,22.312,26.314,29.337,28.631,27.472,27.479,28.388,28.866,28.162,26.829,25.589,26.035,30.35,35.909,35.454,36.07,38.71,43.536],lateral:[[0.163487,0.205783,0.245874,0.226434,0.158422],[0.08513,0.242659,0.3166,0.270673,0.084938],[0.086726,0.25301,0.310791,0.250629,0.098844],[0.106554,0.275062,0.255866,0.237422,0.125096],[0.084918,0.283787,0.254894,0.266607,0.109794],[0.210668,0.258825,0.111678,0.242868,0.175961],[0.162807,0.234628,0.189012,0.230581,0.182972],[0.117832,0.243253,0.270245,0.2408,0.12787],[0.119473,0.234238,0.276787,0.234529,0.134973],[0.145376,0.228323,0.253553,0.225312,0.147436],[0.148014,0.296517,0.20496,0.202739,0.14777],[0.144869,0.242285,0.245602,0.229403,0.137841],[0.148538,0.227416,0.252898,0.236052,0.135096],[0.130894,0.225412,0.251416,0.241567,0.150711],[0.130962,0.241491,0.268465,0.23634,0.122742],[0.141483,0.201884,0.242986,0.260393,0.153254],[0.162025,0.212526,0.236853,0.246153,0.142443],[0.13653,0.227509,0.273733,0.233007,0.129221],[0.130841,0.232863,0.285076,0.22278,0.12844],[0.129349,0.235976,0.287506,0.216629,0.13054],[0.133418,0.231761,0.27357,0.221064,0.140187],[0.133107,0.230944,0.261937,0.230486,0.143526],[0.131098,0.230164,0.265254,0.235251,0.138233],[0.140939,0.234101,0.26718,0.231761,0.126019],[0.139255,0.235377,0.275587,0.231526,0.118255],[0.132415,0.238601,0.291276,0.232383,0.105325],[0.13883,0.237146,0.282057,0.222801,0.119166],[0.121723,0.181639,0.215895,0.218659,0.262084],[0.163577,0.226059,0.260908,0.24737,0.102086],[0.160597,0.233649,0.235393,0.23771,0.132651],[0.151753,0.203502,0.279684,0.251798,0.113263],[0.155285,0.219523,0.235121,0.234839,0.155232]],measured:[510,1503,2576,3353,4040],fem:[512,1500,2574,3414,4041]},{subject:2,index:1,ipa:"a",length:151.827,volume:45.669,glottal:33.137,lips:743.008,area:[38.259,33.017,32.901,41.702,128.898,356.033,179.09,117.958,89.684,98.329,115.194,102.9,101.652,67.21,52.949,74.14,109.895,126.468,160.33,224.411,316.738,415.373,526.207,663.277,769.523,788.934,774.495,742.051,679.776,628.213,490.533,579.314],center:[[-1.14,2.989,-0.307],[-3.173,5.427,-0.467],[-6.187,8.835,-0.43],[-9.498,10.937,0.349],[-12.16,11.033,1.046],[-13.694,12.38,-0.141],[-15.278,17.001,-1.669],[-16.775,22.305,-2.113],[-17.619,27.165,-1.955],[-17.713,31.87,-1.51],[-17.68,36.406,-0.757],[-18.143,40.994,0.01],[-18.569,45.513,0.684],[-17.707,49.416,1.466],[-15.265,52.86,2.066],[-12.626,56.436,2.063],[-9.826,59.828,2.085],[-6.237,62.626,2.273],[-2.124,64.904,2.34],[2.135,66.85,2.305],[6.475,68.508,2.242],[10.947,69.747,2.066],[15.515,70.436,1.491],[20.122,70.528,0.496],[24.786,69.994,-0.011],[29.369,68.793,0.724],[33.678,67.015,2.435],[37.827,64.936,4.217],[42.092,62.789,5.072],[46.566,61.194,5.022],[51.036,61.04,4.441],[54.243,61.529,3.719]],width:[6.948,7.086,8.99,12.068,20.816,32.613,28.799,22.386,19.078,18.071,17.015,15.66,15.111,17.419,21.024,21.578,21.617,23.083,25.516,28.542,31.589,34.315,37.833,42.375,44.674,43.995,43.403,42.809,40.685,39.399,42.732,48.221],lateral:[[0.133738,0.227577,0.249044,0.230623,0.159018],[0.114207,0.265089,0.280355,0.234887,0.105462],[0.168521,0.254779,0.258617,0.205638,0.112445],[0.162863,0.264104,0.285103,0.220978,0.066952],[0.059553,0.178407,0.264319,0.291692,0.206029],[0.238689,0.209041,0.136915,0.148509,0.266846],[0.160465,0.271014,0.233636,0.203577,0.131308],[0.138701,0.246545,0.255825,0.23306,0.125869],[0.134289,0.236461,0.269948,0.23281,0.126492],[0.147274,0.259533,0.248093,0.20142,0.14368],[0.140215,0.228039,0.249909,0.237406,0.144431],[0.133424,0.232567,0.253145,0.233805,0.147059],[0.12981,0.234402,0.288389,0.228265,0.119134],[0.161349,0.215082,0.197078,0.329949,0.096542],[0.215072,0.128326,0.065515,0.476715,0.114372],[0.16391,0.230357,0.217733,0.265607,0.122393],[0.134109,0.231739,0.276729,0.230155,0.127268],[0.128818,0.22924,0.272882,0.229595,0.139465],[0.134046,0.23413,0.265146,0.226989,0.139689],[0.13198,0.24127,0.262255,0.223294,0.141201],[0.134488,0.240683,0.258761,0.224612,0.141456],[0.130542,0.235202,0.266003,0.227644,0.140609],[0.125943,0.226368,0.268369,0.24057,0.13875],[0.14682,0.216131,0.269547,0.239211,0.128291],[0.163219,0.205245,0.273117,0.240369,0.11805],[0.149818,0.211412,0.280954,0.237931,0.119885],[0.143968,0.217703,0.27839,0.227576,0.132363],[0.130083,0.21984,0.262284,0.228534,0.159259],[0.132056,0.220206,0.257053,0.245062,0.145623],[0.122902,0.227397,0.270606,0.255602,0.123493],[0.128198,0.220293,0.271478,0.250993,0.129038],[0.166835,0.220493,0.242535,0.22616,0.143977]],measured:[752,1414,3153,4008,5617],fem:[758,1393,3149,4434,5612]},{subject:2,index:2,ipa:"e",length:153.205,volume:29.367,glottal:36.849,lips:441.802,area:[50.633,34.629,39.227,62.755,201.217,482.997,257.905,238.245,266.468,327.188,446.516,520.376,463.591,383.112,373.908,289.728,203.698,139.63,91.977,58.287,39.215,32.397,33.254,41.476,52.705,57.826,70.01,120.295,164.743,163.308,149.844,276.812],center:[[-0.243,3.013,-0.067],[-1.67,5.895,0.081],[-4.29,9.561,0.153],[-7.661,12.159,0.28],[-10.753,13.04,0.677],[-12.23,14.948,1.08],[-13.206,20.276,1.243],[-13.915,26.102,1.144],[-13.939,30.932,0.679],[-12.785,34.839,0.226],[-10.683,38.299,0.602],[-9.315,42.646,1.101],[-8.734,47.612,1.325],[-7.853,52.422,1.655],[-6.302,56.847,2.265],[-3.579,60.563,2.811],[-0.126,63.768,3.003],[3.463,66.797,3.064],[7.137,69.645,3.277],[10.983,72.197,3.663],[15.108,74.41,4.054],[19.56,76.331,4.021],[24.19,77.806,3.308],[28.738,78.521,2.126],[33.132,78.128,1.003],[37.271,76.365,0.46],[40.763,73.428,0.841],[43.613,70.048,1.979],[46.664,66.87,2.262],[50.329,64.587,1.081],[54.233,64.083,0.043],[57.3,64.539,-0.554]],width:[8.298,7.88,10.179,13.272,20.701,32.905,31.129,28.196,29.236,28.775,26.278,24.819,24.529,24.214,23.541,22.662,20.905,19.011,17.44,16.023,14.586,13.412,13.521,14.878,15.356,15.565,18.712,26.161,29.511,28.146,34.193,38.803],lateral:[[0.151342,0.233401,0.261302,0.221934,0.132021],[0.075608,0.258604,0.3031,0.261317,0.101371],[0.139136,0.233594,0.251343,0.232659,0.143268],[0.143669,0.238312,0.27503,0.235883,0.107106],[0.082737,0.272527,0.282447,0.280107,0.082182],[0.237305,0.181551,0.132095,0.222656,0.226393],[0.135377,0.230164,0.258228,0.236087,0.140144],[0.121936,0.234418,0.277828,0.233797,0.132021],[0.146802,0.216301,0.2541,0.219785,0.163012],[0.181282,0.260366,0.213525,0.205849,0.138978],[0.112712,0.279151,0.209649,0.25201,0.146478],[0.121335,0.23413,0.271037,0.236606,0.136892],[0.132679,0.236559,0.261774,0.240238,0.12875],[0.143061,0.239858,0.248669,0.242959,0.125453],[0.137836,0.211525,0.275516,0.244736,0.130387],[0.131744,0.198714,0.282163,0.245568,0.141811],[0.133238,0.214185,0.283943,0.235895,0.132739],[0.136878,0.236058,0.272821,0.221924,0.132319],[0.13315,0.252288,0.261354,0.210677,0.142531],[0.139931,0.245105,0.25474,0.216434,0.14379],[0.130947,0.217304,0.252387,0.241203,0.158159],[0.121597,0.207777,0.249546,0.266806,0.154274],[0.117078,0.224982,0.258742,0.255315,0.143883],[0.143668,0.235465,0.255634,0.212617,0.152616],[0.156009,0.242214,0.272807,0.200696,0.128274],[0.15018,0.235608,0.274924,0.232488,0.1068],[0.144235,0.247903,0.290645,0.244916,0.072301],[0.140417,0.217471,0.248662,0.226973,0.166477],[0.126162,0.20818,0.24101,0.20542,0.219228],[0.115326,0.271664,0.299502,0.237581,0.075927],[0.157644,0.22871,0.219363,0.232063,0.16222],[0.160383,0.232313,0.237176,0.228092,0.142036]],measured:[319,2487,2972,4318,5475],fem:[326,2482,4253,4606,5436]},{subject:2,index:3,ipa:"i",length:160.041,volume:33.294,glottal:37.198,lips:516.946,area:[55.849,39.953,45.315,67.614,157.012,621.697,351.626,325.577,346.065,406.894,494.454,643.454,587.85,457.764,406.865,305.895,208.848,141.381,88.144,49.571,31.364,25.351,22.945,21.985,21.809,22.787,26.753,37.686,71.487,129.386,161.758,281.923],center:[[0.349,3.463,0.123],[-0.906,6.618,0.043],[-3.293,10.735,-0.116],[-6.374,14.074,-0.39],[-9.697,15.469,-0.383],[-12.091,16.86,-0.334],[-13.266,21.847,-0.796],[-13.658,27.911,-1.269],[-13.56,33.149,-1.782],[-12.656,37.641,-2.474],[-10.68,41.433,-2.642],[-9.044,45.62,-2.231],[-8.686,50.866,-2.179],[-7.725,55.92,-2.118],[-5.762,60.393,-1.612],[-2.797,64.162,-0.926],[0.781,67.467,-0.417],[4.38,70.688,0.037],[7.987,73.716,0.575],[11.797,76.35,0.975],[15.962,78.61,0.982],[20.536,80.492,0.705],[25.397,81.857,0.461],[30.356,82.423,0.318],[35.236,81.737,0.176],[39.709,79.576,0.206],[43.536,76.442,0.535],[46.838,73.155,0.818],[49.815,70.038,0.914],[52.858,67.672,0.856],[56.427,66.996,-0.059],[59.512,67.039,-0.692]],width:[8.301,7.999,10.317,13.181,19.738,33.122,33.382,30.032,30.124,30.972,29.488,27.828,26.815,26.038,24.396,22.654,20.837,18.947,16.682,14.267,12.595,11.992,11.699,11.433,11.225,11.545,12.465,15.707,21.017,26.04,33.711,39.429],lateral:[[0.136389,0.236179,0.249353,0.225124,0.152955],[0.097546,0.274887,0.293495,0.241753,0.092319],[0.115414,0.235997,0.255525,0.230348,0.162716],[0.147751,0.250093,0.262811,0.211799,0.127546],[0.073598,0.284292,0.326733,0.24866,0.066717],[0.204315,0.204121,0.139896,0.211705,0.239963],[0.156199,0.243331,0.230091,0.224756,0.145623],[0.129213,0.234051,0.271738,0.231937,0.133061],[0.135478,0.225069,0.261947,0.228405,0.149101],[0.165612,0.236458,0.233437,0.210233,0.15426],[0.131345,0.312107,0.225821,0.186486,0.144241],[0.12089,0.221779,0.25273,0.249263,0.155338],[0.140355,0.231339,0.268708,0.23885,0.120748],[0.156032,0.228878,0.23728,0.257679,0.120131],[0.146225,0.222532,0.258191,0.249655,0.123397],[0.131262,0.201839,0.289536,0.241899,0.135464],[0.132798,0.214668,0.291234,0.230741,0.130559],[0.140112,0.228663,0.271723,0.224913,0.134589],[0.131724,0.239024,0.260951,0.219463,0.148838],[0.120323,0.235784,0.259787,0.230745,0.153361],[0.12722,0.230408,0.249519,0.246087,0.146766],[0.157559,0.21346,0.24563,0.245615,0.137736],[0.165764,0.203151,0.240634,0.263804,0.126647],[0.154691,0.197604,0.230929,0.274044,0.142732],[0.158375,0.217364,0.251958,0.250137,0.122166],[0.171346,0.211624,0.244784,0.246495,0.125751],[0.141572,0.226087,0.263442,0.254298,0.114601],[0.104425,0.217958,0.275487,0.260125,0.142005],[0.174066,0.218476,0.260738,0.22734,0.11938],[0.082666,0.226564,0.263758,0.261259,0.165753],[0.161263,0.251019,0.239998,0.20512,0.1426],[0.158446,0.236528,0.230573,0.220353,0.1541]],measured:[217,2502,3506,4184,5076],fem:[225,2501,4172,5106]},{subject:2,index:4,ipa:"o",length:168.654,volume:41.441,glottal:39.086,lips:568.964,area:[63.755,53.959,65.782,102.54,421.07,550.368,294.867,239.132,238.622,215.481,165.824,115.775,89.588,51.698,48.819,49.338,48.831,57.177,82.035,133.896,221.344,337.849,476.359,654.208,738.383,627.908,539.341,456.679,289.802,133.441,72.717,226.221],center:[[-2.163,3.622,-0.503],[-3.757,6.814,-1.007],[-6.383,10.84,-1.712],[-9.752,13.229,-2.646],[-13.133,13.716,-2.47],[-15.434,16.352,-0.271],[-17.059,22.406,-0.258],[-17.937,28.481,-1.612],[-18.194,33.7,-2.527],[-18.83,38.857,-2.542],[-19.886,43.94,-2.033],[-20.824,48.976,-1.471],[-20.803,53.783,-0.901],[-19.3,58.134,-0.205],[-16.897,62.392,0.467],[-13.837,66.312,1.119],[-9.848,69.56,1.426],[-5.215,72.072,1.313],[-0.391,73.979,1.079],[4.473,75.379,0.924],[9.399,76.25,0.882],[14.368,76.486,0.874],[19.118,75.728,0.62],[23.463,73.853,1.138],[27.925,71.838,3.251],[32.835,70.291,3.968],[37.75,68.69,3.304],[42.543,67.192,2.78],[47.378,66.646,2.653],[52.279,66.685,2.606],[57.01,66.676,2.543],[60.228,66.869,2.621]],width:[10.084,9.993,13.085,18.31,27.719,34.069,32.672,30.039,28.361,25.762,22.427,19.413,18.53,19.981,17.765,14.782,13.512,14.723,17.972,22.502,27.562,32.391,39.071,49.313,51.12,42.367,35.756,31.051,27.109,23.976,25.886,34.064],lateral:[[0.119224,0.224189,0.2559,0.229909,0.170778],[0.079561,0.271174,0.294155,0.245789,0.109321],[0.139355,0.246654,0.251291,0.222684,0.140016],[0.094808,0.214819,0.28093,0.271797,0.137646],[0.324041,0.220813,0.17104,0.205164,0.078942],[0.144221,0.148644,0.135705,0.28832,0.28311],[0.157448,0.222264,0.254272,0.227581,0.138435],[0.136323,0.228622,0.270201,0.222569,0.142285],[0.14901,0.298596,0.219422,0.192164,0.140808],[0.142603,0.250134,0.240078,0.221712,0.145473],[0.144461,0.235975,0.241809,0.235633,0.142122],[0.129395,0.243484,0.249146,0.234916,0.143059],[0.130924,0.255231,0.269993,0.230779,0.113073],[0.190422,0.232797,0.069205,0.350017,0.157559],[0.157386,0.229065,0.235249,0.250044,0.128256],[0.119534,0.224314,0.259344,0.250635,0.146173],[0.115035,0.228246,0.264209,0.254175,0.138335],[0.133825,0.222503,0.26275,0.24859,0.132332],[0.135212,0.240953,0.258001,0.234643,0.131191],[0.133076,0.241015,0.264574,0.224759,0.136576],[0.139381,0.234125,0.263192,0.223569,0.139733],[0.133014,0.23129,0.2618,0.235806,0.13809],[0.116518,0.234872,0.276343,0.244507,0.12776],[0.198348,0.20379,0.268857,0.223827,0.105178],[0.127733,0.202895,0.264138,0.207196,0.198038],[0.119156,0.23173,0.280552,0.231632,0.13693],[0.144901,0.230356,0.256338,0.239262,0.129143],[0.145559,0.232041,0.253155,0.247675,0.12157],[0.134576,0.238126,0.256307,0.235373,0.135618],[0.123044,0.229083,0.2753,0.248038,0.124535],[0.122385,0.242814,0.277169,0.266273,0.091359],[0.161194,0.20947,0.246634,0.222278,0.160424]],measured:[415,902,3171,4061,4815],fem:[419,901,3167,4056,4418]},{subject:2,index:5,ipa:"u",length:176.993,volume:44.857,glottal:35.484,lips:310.216,area:[70.752,66.535,83.538,131.053,622.124,664.641,385.396,344.514,434.521,334.486,258.057,177.79,139.601,132.623,96.715,96.446,71.82,53.349,50.74,66.857,125.755,233.636,363.639,497.51,682.464,597.525,512.209,378.462,200.852,84.701,50.462,101.336],center:[[-1.305,4.066,-1.107],[-2.914,7.494,-1.531],[-5.601,11.766,-1.459],[-9.272,14.005,-0.202],[-13.134,14.328,0.263],[-15.437,17.623,-2.018],[-16.157,24.236,-2.594],[-15.685,30.45,-2.063],[-14.914,35.652,-2.306],[-15.834,41.034,-2.807],[-17.413,46.456,-2.805],[-18.63,51.794,-2.242],[-19.239,57.227,-1.711],[-18.517,62.458,-1.329],[-16.103,67.108,-0.798],[-12.866,71.22,-0.066],[-8.95,74.668,0.437],[-4.276,77.504,0.516],[0.88,79.822,0.321],[6.136,81.442,-0.027],[11.297,82.239,-0.167],[16.414,82.276,0.022],[21.43,81.414,0.332],[25.861,79.255,1.605],[29.947,76.352,3.654],[34.826,74.068,3.62],[39.966,72.236,2.508],[44.931,70.786,2.046],[49.889,70.095,2.138],[54.917,70.032,2.349],[59.745,70.098,2.56],[63.005,70.185,2.692]],width:[11.699,12.297,14.468,18.34,27.714,34.436,33.184,30.851,30.033,28.666,26.362,22.932,19.93,18.465,18.781,17.443,14.506,12.53,13.578,17.589,23.191,28.76,33.977,41.719,50.174,45.372,37.747,31.492,26.359,22.058,22.771,32.071],lateral:[[0.104184,0.236276,0.258325,0.231972,0.169243],[0.140157,0.259724,0.269942,0.229281,0.100896],[0.177544,0.23209,0.248171,0.228665,0.11353],[0.151892,0.262313,0.299708,0.22366,0.062427],[0.076699,0.171771,0.178267,0.25171,0.321553],[0.2894,0.259304,0.157358,0.153301,0.140637],[0.139979,0.23575,0.244921,0.222965,0.156385],[0.12492,0.227472,0.258514,0.234266,0.154828],[0.140786,0.250368,0.210371,0.248714,0.149761],[0.149728,0.245317,0.240335,0.22822,0.1364],[0.165046,0.231894,0.236934,0.231452,0.134674],[0.136661,0.232574,0.239349,0.243027,0.148389],[0.137327,0.231779,0.245947,0.24305,0.141897],[0.132414,0.239808,0.264741,0.238927,0.12411],[0.169418,0.23143,0.220189,0.233408,0.145555],[0.145384,0.215969,0.245607,0.237139,0.155901],[0.12643,0.216018,0.254235,0.25967,0.143647],[0.124929,0.224557,0.26705,0.272382,0.111082],[0.116744,0.227092,0.267553,0.259993,0.128618],[0.141813,0.231894,0.262228,0.245388,0.118677],[0.148795,0.237729,0.256011,0.227067,0.130398],[0.139367,0.232831,0.250545,0.232887,0.14437],[0.138849,0.231752,0.262666,0.239719,0.127014],[0.152127,0.241168,0.289337,0.228959,0.088409],[0.12495,0.206096,0.257997,0.17736,0.233597],[0.135319,0.223174,0.27974,0.217155,0.144612],[0.160446,0.222792,0.254372,0.235573,0.126817],[0.148196,0.241624,0.244704,0.233289,0.132187],[0.140656,0.231576,0.252118,0.236332,0.139318],[0.13042,0.23772,0.267953,0.239214,0.124693],[0.081784,0.261922,0.287335,0.301944,0.067015],[0.162432,0.212717,0.227018,0.235297,0.162536]],measured:[335,870,2729,3945,4667],fem:[334,857,2728,3927,4504]},{subject:2,index:11,ipa:"s",length:162.285,volume:31.991,glottal:36.99,lips:598.708,area:[28.94,22.897,23.78,40.804,234.986,519.654,244.858,186.387,165.643,192.416,275.101,307.035,311.678,243.452,327.657,339.685,291.312,266.887,264.7,269.4,270.877,267.725,241.899,181.044,99.335,39.163,23.391,21.427,26.797,78.003,167.572,333.621],center:[[-0.236,2.917,-0.148],[-0.96,5.791,-0.177],[-2.917,9.644,-0.167],[-5.979,11.817,-0.078],[-9.052,11.975,0.139],[-10.998,13.823,0.594],[-12.545,19.192,0.875],[-13.764,25.064,0.744],[-14.224,30.254,0.485],[-13.655,35.001,0.35],[-12.8,39.657,0.527],[-12.705,44.926,1.009],[-11.833,49.821,1.467],[-9.468,53.836,1.757],[-7.266,58.039,2.211],[-4.574,62.005,3.082],[-0.611,65.053,3.746],[3.944,67.477,3.924],[8.604,69.598,3.969],[13.323,71.461,4.187],[18.095,73.109,4.532],[22.882,74.614,4.775],[27.667,75.859,4.909],[32.4,76.526,5.066],[36.871,76.36,5.192],[40.93,75.164,5.209],[44.861,72.936,5.186],[48.963,70.085,5.328],[52.669,67.705,5.623],[55.309,66.863,5.623],[57.72,67.029,5.271],[60.011,67.207,5.248]],width:[6.679,5.567,7.771,12.607,22.476,33.856,30.933,25.633,23.033,21.14,19.258,18.941,21.013,25.665,28.357,28.188,28.446,29.16,29.673,29.456,28.68,27.174,24.512,21.178,17.085,12.931,10.502,9.93,11.636,18.879,31.895,42.584],lateral:[[0.158745,0.213418,0.234484,0.230803,0.16255],[0.06195,0.262192,0.345011,0.276641,0.054206],[0.130548,0.249982,0.272881,0.236986,0.109603],[0.106446,0.247258,0.279852,0.25541,0.111034],[0.120038,0.280926,0.240323,0.253458,0.105255],[0.229982,0.197264,0.132342,0.216706,0.223706],[0.134097,0.231705,0.247758,0.236916,0.149524],[0.130839,0.237341,0.268598,0.231104,0.132118],[0.144241,0.227901,0.256058,0.232641,0.139159],[0.156825,0.231421,0.23597,0.232595,0.143189],[0.130472,0.268936,0.253312,0.217883,0.129397],[0.125584,0.237655,0.273366,0.228498,0.134897],[0.118854,0.244979,0.252219,0.260027,0.123921],[0.15901,0.234602,0.20068,0.25512,0.150588],[0.165734,0.234884,0.233947,0.227551,0.137884],[0.125138,0.214462,0.286772,0.237661,0.135967],[0.127085,0.219234,0.278289,0.230626,0.144766],[0.1358,0.227833,0.266239,0.229279,0.140849],[0.142802,0.232037,0.258314,0.22887,0.137977],[0.139128,0.237168,0.260234,0.223601,0.139869],[0.133268,0.237528,0.261695,0.222824,0.144685],[0.134781,0.233017,0.265526,0.220256,0.14642],[0.139227,0.227718,0.270797,0.226427,0.135831],[0.141591,0.227004,0.258302,0.230826,0.142277],[0.137553,0.232808,0.252237,0.237121,0.140281],[0.118567,0.252769,0.260123,0.236301,0.13224],[0.139793,0.249233,0.251456,0.233132,0.126386],[0.155956,0.224246,0.252894,0.248635,0.118269],[0.103312,0.232023,0.291833,0.273079,0.099753],[0.088411,0.247475,0.249256,0.286019,0.128839],[0.159728,0.278739,0.179244,0.241332,0.140957],[0.161101,0.229374,0.212246,0.227337,0.169942]],measured:[297,1652,2979,4690],fem:[304,1646,2970,4310,4701]},{subject:2,index:12,ipa:"ʃ",length:158.577,volume:22.434,glottal:40.397,lips:282.413,area:[36.778,27.128,37.488,125.372,482.358,249.465,198.131,167.998,154.654,190.607,294.802,182.301,208.053,268.311,255.406,196.029,157.374,138.093,127.255,123.134,123.85,122.305,102.397,65.622,27.835,17.502,17.373,27.05,90.397,107.277,71.625,133.14],center:[[-1.086,3.45,-0.102],[-2.738,6.443,-0.165],[-5.591,9.693,-0.027],[-8.788,11.066,0.257],[-11.283,12.433,0.382],[-12.995,17.08,0.374],[-14.198,22.726,0.188],[-15.052,27.83,-0.12],[-15.561,32.87,-0.093],[-15.751,38.128,0.356],[-14.757,42.838,0.863],[-12.058,46.318,1.258],[-10.245,50.319,1.654],[-9.246,54.917,2.328],[-7.221,59.101,3.157],[-3.884,62.628,3.536],[0.056,65.705,3.479],[4.276,68.349,3.399],[8.724,70.535,3.6],[13.313,72.389,3.971],[17.975,74.005,4.129],[22.656,75.326,4.087],[27.294,76.054,4.178],[31.73,75.875,4.483],[35.862,74.84,4.851],[39.971,72.977,5.145],[43.813,70.283,5.192],[46.41,67.294,4.585],[48.356,65.295,4.477],[51.393,65.291,6.253],[55.745,66.255,7.022],[59.238,66.845,6.645]],width:[7.13,7.065,9.999,17.906,30.215,29.169,24.383,20.902,17.504,15.681,16.537,20.905,24.642,26.175,25.418,25.112,25.081,24.867,24.397,23.746,22.883,20.776,17.486,14.536,11.654,9.26,9.733,15.122,24.634,29.435,25.827,28.065],lateral:[[0.1355,0.228101,0.24734,0.240317,0.148742],[0.105033,0.269609,0.303309,0.2479,0.074149],[0.132404,0.247094,0.279269,0.236899,0.104334],[0.0779,0.2495,0.30695,0.283987,0.081663],[0.222902,0.199427,0.153385,0.207118,0.217168],[0.144459,0.227866,0.24717,0.233286,0.147219],[0.133026,0.224651,0.265623,0.237768,0.138932],[0.155481,0.226118,0.25344,0.23389,0.131071],[0.146981,0.238037,0.260114,0.235756,0.119112],[0.129538,0.238336,0.26096,0.23451,0.136656],[0.11096,0.248479,0.270107,0.254681,0.115773],[0.157042,0.238371,0.18898,0.267154,0.148453],[0.164083,0.232213,0.211225,0.250278,0.142201],[0.157441,0.236251,0.23781,0.225158,0.14334],[0.119303,0.212175,0.28982,0.240653,0.138049],[0.130924,0.211845,0.285028,0.236058,0.136145],[0.137858,0.214294,0.286326,0.226837,0.134685],[0.142938,0.225758,0.277432,0.220673,0.133199],[0.141144,0.242565,0.257245,0.220544,0.138502],[0.131258,0.233813,0.252467,0.234864,0.147598],[0.141745,0.223777,0.244578,0.242677,0.147223],[0.149918,0.228926,0.249097,0.233564,0.138495],[0.140076,0.234149,0.26507,0.232042,0.128663],[0.142828,0.233511,0.254241,0.22839,0.14103],[0.135119,0.23403,0.252771,0.233048,0.145032],[0.107433,0.240927,0.276284,0.255557,0.119799],[0.078477,0.237603,0.296595,0.266841,0.120484],[0.066569,0.236166,0.303507,0.24286,0.150898],[0.258249,0.233892,0.231,0.196831,0.080028],[0.156981,0.186027,0.160828,0.229329,0.266835],[0.090911,0.239341,0.295318,0.266545,0.107885],[0.157486,0.231759,0.238485,0.233031,0.139239]],measured:[299,1781,2994,3904,4758],fem:[308,1785,2994,3873,4773]},{subject:2,index:6,ipa:"ɛː",length:152.667,volume:42.98,glottal:44.052,lips:964.067,area:[32.389,33.77,40.638,62.045,180.97,427.205,216.449,182.884,175.844,193.927,303.122,328.366,308.709,298.139,274.941,310.777,305.13,293.312,280.903,265.449,251.204,253.689,278.249,303.046,322.651,330.416,351.904,402.81,441.672,489.796,415.509,653.054],center:[[-1.381,3.245,-0.252],[-3.333,6.077,-0.498],[-6.288,9.485,-0.85],[-9.683,11.82,-0.919],[-12.589,12.52,-0.699],[-14.074,14.193,-0.385],[-15.44,19.292,-0.3],[-16.614,24.981,-0.567],[-17.085,29.879,-0.846],[-16.477,34.03,-0.815],[-14.981,37.682,-0.445],[-14.485,42.216,0.255],[-15.029,47.343,0.839],[-14.613,52.093,1.24],[-12.705,56.375,1.669],[-10.271,60.444,2.098],[-7.268,64.129,2.386],[-3.618,67.248,2.416],[0.465,69.767,2.273],[4.841,71.711,2.209],[9.383,73.257,2.369],[14.004,74.613,2.619],[18.699,75.741,2.803],[23.486,76.301,2.937],[28.227,75.773,3.191],[32.62,73.932,3.606],[36.559,71.208,3.952],[40.192,68.019,4.015],[43.822,64.659,4.14],[47.885,62.448,4.516],[52.235,62.466,4.802],[55.428,63.038,4.804]],width:[7.066,8.643,11.513,14.215,22.025,34.119,31.335,26.894,26.235,26.155,24.156,21.692,20.752,21.427,24.218,26.067,26.363,26.448,26.848,27.588,28.48,29.081,28.972,28.024,27.708,29.68,33.009,35.329,34.535,34.73,40.429,46.219],lateral:[[0.10391,0.234908,0.272313,0.257678,0.131191],[0.097023,0.238358,0.278774,0.251551,0.134294],[0.171994,0.245269,0.234213,0.207478,0.141046],[0.124893,0.24529,0.283153,0.233869,0.112795],[0.099781,0.269415,0.270525,0.274377,0.085902],[0.249221,0.17743,0.12684,0.211671,0.234838],[0.13379,0.229982,0.253213,0.235284,0.147731],[0.13184,0.228453,0.276893,0.232735,0.130079],[0.152632,0.229218,0.26055,0.225437,0.132163],[0.157782,0.222604,0.239268,0.22386,0.156486],[0.151752,0.272624,0.194653,0.247,0.133971],[0.123132,0.233113,0.271701,0.229014,0.14304],[0.136715,0.228256,0.255913,0.236387,0.142729],[0.133837,0.242654,0.249281,0.250769,0.123459],[0.156886,0.221465,0.223913,0.255915,0.141821],[0.143544,0.224285,0.255282,0.235278,0.141611],[0.132791,0.228325,0.265062,0.234435,0.139387],[0.12993,0.240098,0.263225,0.22925,0.137497],[0.132541,0.246698,0.263299,0.219207,0.138255],[0.133813,0.2541,0.263017,0.210729,0.138341],[0.132254,0.251924,0.260393,0.217031,0.138398],[0.13444,0.236761,0.265146,0.223086,0.140567],[0.132124,0.23792,0.264921,0.230698,0.134337],[0.134271,0.237308,0.273548,0.227211,0.127662],[0.12364,0.240133,0.289122,0.225384,0.121721],[0.126016,0.240901,0.280791,0.220212,0.13208],[0.132871,0.226332,0.262518,0.227496,0.150783],[0.157541,0.211651,0.245392,0.241498,0.143918],[0.141305,0.224189,0.265465,0.24181,0.127231],[0.112874,0.24129,0.285608,0.242,0.118228],[0.135109,0.225525,0.255055,0.243376,0.140935],[0.155836,0.216115,0.246746,0.233491,0.147812]],measured:[679,1900,2844,4063,5128],fem:[678,1899,2825,4067,5225]},{subject:2,index:7,ipa:"ø",length:165.2,volume:42.526,glottal:38.831,lips:241.281,area:[41.526,45.354,59.743,107.194,601.376,387.567,258.961,218.993,235.476,326.018,390.364,429.706,494.636,381.663,384.9,429.905,397.633,338.605,291.834,248.997,215.445,194.16,181.336,178.053,180.556,196.333,248.105,280.34,244.954,101.26,54.621,91.819],center:[[-2.224,3.812,-0.709],[-4.134,6.886,-1.062],[-7.105,10.448,-1.196],[-10.532,11.948,-0.765],[-13.574,12.419,-0.354],[-15.588,16.399,-0.616],[-16.875,22.399,-0.808],[-17.57,27.981,-0.894],[-17.232,33.004,-1.171],[-15.963,37.677,-1.38],[-14.85,42.549,-1.346],[-14.411,47.831,-1.063],[-13.688,52.939,-0.579],[-11.618,57.314,0.04],[-9.608,61.883,0.698],[-7.698,66.597,1.364],[-4.656,70.62,1.9],[-0.623,73.874,2.204],[3.732,76.701,2.471],[8.26,79.156,2.866],[13.017,81.147,3.218],[17.981,82.568,3.259],[23.104,83.178,3.004],[28.241,82.707,2.838],[33.037,80.929,3.069],[37.142,77.895,3.583],[40.748,74.272,3.712],[44.388,70.858,3.188],[48.439,68.635,2.945],[53.027,68.229,2.986],[57.684,68.406,2.844],[60.994,68.455,2.662]],width:[8.981,10.505,13.097,19.201,32.679,36.433,32.018,28.885,28.653,27.932,26.603,25.766,25.789,27.837,28.563,27.586,26.746,26.578,26.368,25.876,25.183,24.281,23.5,22.58,22.591,25.867,29.392,27.875,24.21,21.92,22.426,28.478],lateral:[[0.089824,0.255973,0.279871,0.219714,0.154618],[0.140375,0.24428,0.266502,0.230817,0.118026],[0.161645,0.241004,0.25732,0.225307,0.114724],[0.0905,0.258454,0.323605,0.269488,0.057953],[0.173878,0.200593,0.180042,0.237418,0.208069],[0.195673,0.218596,0.197763,0.216421,0.171547],[0.138842,0.23416,0.256742,0.228872,0.141384],[0.123025,0.236797,0.273547,0.227523,0.139108],[0.156597,0.228185,0.247115,0.220876,0.147227],[0.142475,0.256601,0.223716,0.231972,0.145236],[0.14483,0.231171,0.25545,0.232885,0.135664],[0.144543,0.231089,0.255435,0.229675,0.139258],[0.127118,0.238824,0.281326,0.22911,0.123622],[0.153394,0.22711,0.208086,0.278287,0.133123],[0.159139,0.216952,0.224909,0.26663,0.13237],[0.136325,0.228526,0.252591,0.254503,0.128055],[0.128788,0.224459,0.270486,0.243395,0.132872],[0.133705,0.237478,0.260758,0.230469,0.13759],[0.13733,0.249937,0.25542,0.215242,0.142071],[0.132334,0.250669,0.253551,0.217598,0.145848],[0.130083,0.24367,0.252175,0.221044,0.153028],[0.129339,0.240601,0.249746,0.229926,0.150388],[0.136463,0.24541,0.254013,0.222042,0.142072],[0.139618,0.244467,0.262766,0.223349,0.1298],[0.126405,0.24512,0.286388,0.224144,0.117943],[0.130778,0.230211,0.270592,0.227676,0.140743],[0.148848,0.203401,0.229653,0.234329,0.183769],[0.164618,0.225722,0.24971,0.232665,0.127285],[0.131792,0.239319,0.26676,0.241679,0.12045],[0.128574,0.228042,0.259338,0.241292,0.142754],[0.100118,0.25133,0.299216,0.242704,0.106632],[0.160132,0.218285,0.245963,0.223108,0.152512]],measured:[387,1600,2324,3647,5172],fem:[388,1593,2317,3640,5031]},{subject:2,index:8,ipa:"y",length:167.263,volume:39.341,glottal:37.199,lips:217.635,area:[47.414,48.163,64.219,109.398,515.503,471.19,309.984,276.527,304.325,411.904,468.947,505.633,537.761,459.662,468.413,436.507,329.591,243.606,175.286,123.325,91.959,77.635,77.198,83.333,84.882,104.082,174.78,194.122,164.85,61.096,39.792,65.475],center:[[-1.139,4.141,-0.012],[-2.934,7.334,-0.433],[-5.767,11.139,-0.636],[-9.211,12.997,0.163],[-12.397,13.491,0.641],[-14.373,17.114,-0.775],[-15.584,23.341,-1.131],[-16.17,29.243,-0.746],[-15.64,34.208,-0.646],[-14.191,38.689,-0.67],[-13.034,43.612,-0.797],[-12.516,48.941,-0.727],[-11.973,54.188,-0.286],[-10.621,59.142,0.359],[-8.758,63.966,1.067],[-5.922,68.137,1.82],[-2.003,71.478,2.374],[2.218,74.515,2.698],[6.469,77.416,3.028],[10.874,80.062,3.464],[15.535,82.336,3.836],[20.475,84.078,3.864],[25.598,85.038,3.504],[30.69,84.806,3.064],[35.381,82.997,2.999],[39.21,79.813,3.727],[42.458,76.151,4.528],[46.034,72.859,4.121],[49.954,70.538,3.837],[54.337,69.751,4.045],[58.868,69.589,4.088],[61.963,69.502,3.936]],width:[8.765,10.212,13.126,18.372,30.216,36.372,33.037,30.245,30.446,29.774,28.174,27.584,26.857,26.624,26.37,25.979,25.083,23.675,22.398,21.063,19.674,18.785,18.279,17.491,17.524,21.826,29.051,28.773,23.234,18.421,18.168,24.148],lateral:[[0.083867,0.267871,0.265904,0.221643,0.160715],[0.116468,0.260356,0.272946,0.227276,0.122954],[0.179893,0.23501,0.257098,0.214906,0.113093],[0.133192,0.268763,0.306934,0.239607,0.051504],[0.117999,0.187714,0.167685,0.252043,0.274559],[0.274034,0.217349,0.170123,0.184281,0.154213],[0.136872,0.229882,0.253302,0.232204,0.14774],[0.128905,0.23327,0.266015,0.23454,0.13727],[0.157045,0.22426,0.241618,0.223404,0.153673],[0.141783,0.247671,0.202683,0.263636,0.144227],[0.140193,0.236165,0.257974,0.237752,0.127916],[0.146916,0.233024,0.257634,0.229043,0.133383],[0.131855,0.235494,0.272186,0.23599,0.124475],[0.141751,0.227392,0.233339,0.275571,0.121947],[0.149046,0.22367,0.247267,0.256096,0.123921],[0.13259,0.214691,0.27822,0.239912,0.134587],[0.125908,0.227458,0.28418,0.222485,0.139969],[0.128415,0.235332,0.284698,0.21697,0.134585],[0.132742,0.239399,0.274888,0.215771,0.1372],[0.132487,0.24247,0.25697,0.225348,0.142725],[0.129844,0.225453,0.253147,0.245886,0.14567],[0.13004,0.227815,0.252774,0.244646,0.144725],[0.137785,0.234956,0.253582,0.230126,0.143551],[0.141567,0.238861,0.27254,0.221124,0.125908],[0.13622,0.246925,0.282655,0.231395,0.102805],[0.146204,0.242,0.280775,0.24387,0.087151],[0.139229,0.193634,0.214002,0.21839,0.234745],[0.182977,0.223611,0.226598,0.228984,0.13783],[0.1394,0.245219,0.252485,0.234062,0.128834],[0.120574,0.230175,0.269169,0.252477,0.127605],[0.08253,0.255519,0.297105,0.262209,0.102637],[0.16826,0.22112,0.227203,0.216939,0.166478]],measured:[300,1711,2262,3801,4853],fem:[303,1700,2265,3807,4920]},{subject:2,index:9,ipa:"l",length:165.677,volume:44.18,glottal:49.013,lips:280.459,area:[68.79,52.073,61.882,86.983,165.418,770.273,395.326,303.61,288.035,341.535,467.404,469.571,485.775,523.006,396.97,467.265,438.124,364.676,313.12,280.326,253.837,229.879,213.705,195.27,161.714,70.934,40.888,39.251,58.858,136.982,182.54,209.218],center:[[-1.373,3.527,-0.48],[-2.472,6.869,-0.319],[-4.442,11.282,-0.208],[-7.228,14.945,0.037],[-10.464,16.327,0.465],[-13.066,17.148,0.548],[-14.704,21.934,0.283],[-15.499,28.257,0.351],[-15.396,33.657,0.359],[-14.066,37.973,0.09],[-12.312,42.008,0.019],[-11.658,47.269,0.08],[-11.585,52.987,0.297],[-10.763,58.179,0.572],[-8.543,62.629,1.01],[-6.026,67.009,1.706],[-2.649,70.695,2.515],[1.792,73.385,2.952],[6.57,75.584,3.078],[11.391,77.564,3.181],[16.258,79.34,3.277],[21.232,80.837,3.283],[26.368,81.923,3.277],[31.624,82.299,3.553],[36.409,81.467,4.296],[39.85,79.192,5.753],[42.684,75.967,7.014],[45.96,72.38,6.212],[48.968,68.91,4.112],[51.868,66.811,2.033],[55.638,66.774,0.731],[59.011,67.531,0.127]],width:[9.304,9.048,12.435,15.781,22.202,36.54,37.558,33.115,31.527,31.773,29.548,28.779,28.747,28.804,30.277,30.355,29.787,29.389,29.324,29.645,29.917,29.494,27.985,25.729,25.439,31.162,38.479,45.163,47.424,42.178,33.913,32.492],lateral:[[0.147484,0.24576,0.252397,0.210132,0.144227],[0.059224,0.265147,0.322055,0.254467,0.099107],[0.145977,0.242078,0.240966,0.226156,0.144823],[0.157371,0.224277,0.254123,0.235318,0.128911],[0.07482,0.247723,0.31389,0.299938,0.063629],[0.208082,0.202858,0.13065,0.248706,0.209704],[0.175329,0.238979,0.21384,0.221544,0.150308],[0.133839,0.228267,0.269147,0.225968,0.142779],[0.123931,0.232729,0.268567,0.226075,0.148698],[0.167246,0.247182,0.215488,0.210417,0.159667],[0.118272,0.251197,0.239746,0.268723,0.122062],[0.148691,0.226466,0.263861,0.230127,0.130855],[0.1383,0.225378,0.259852,0.235092,0.141378],[0.130764,0.241901,0.26525,0.243937,0.118148],[0.15382,0.239405,0.201655,0.274153,0.130967],[0.150586,0.238502,0.230908,0.256224,0.12378],[0.129011,0.20985,0.270637,0.260459,0.130043],[0.135386,0.21276,0.277068,0.247174,0.127612],[0.136916,0.224531,0.272146,0.238863,0.127544],[0.134414,0.23592,0.263943,0.228513,0.13721],[0.132958,0.237573,0.26444,0.228203,0.136826],[0.133445,0.229945,0.271777,0.2267,0.138133],[0.143344,0.228465,0.271661,0.228637,0.127893],[0.13459,0.228558,0.289221,0.224587,0.123044],[0.113085,0.246241,0.32596,0.214667,0.100047],[0.172299,0.226566,0.187269,0.300028,0.113838],[0.24194,0.0422,0.031391,0.674788,0.009681],[0.30541,0.042595,0.00151,0.650422,0.000063],[0.252004,0.148946,0.000232,0.592554,0.006264],[0.159914,0.323123,0.020273,0.414778,0.081912],[0.095699,0.311351,0.230261,0.253172,0.109517],[0.146812,0.208542,0.292408,0.228301,0.123937]],measured:[304,1773,2870,4079,4414],fem:[318,1772,2859,4010,5873]},{subject:2,index:10,ipa:"f",length:152.3,volume:22.289,glottal:45.56,lips:380.956,area:[24.822,24.162,37.818,156.329,473.21,229.724,180.006,152.809,141.521,162.367,204.433,225.566,100.693,127.773,186.77,169.385,135.286,109.289,92.153,81.805,78.708,93.823,123.294,148.267,166.631,180.282,191.922,187.256,169.685,76.651,59.255,191.421],center:[[-1.347,3.206,-0.406],[-3.264,5.877,-0.751],[-6.391,8.228,-0.934],[-9.634,8.699,-0.739],[-11.758,10.032,-0.098],[-13.286,14.745,0.427],[-14.525,20.207,0.309],[-15.33,25.097,-0.111],[-15.644,29.852,-0.359],[-15.63,34.644,-0.095],[-15.748,39.591,0.592],[-15.011,44.051,1.298],[-12.584,47.431,1.889],[-10.739,51.311,2.129],[-9.327,55.578,2.31],[-6.783,59.268,2.726],[-3.276,62.381,3.035],[0.567,65.19,3.083],[4.588,67.755,2.998],[8.797,70.027,2.904],[13.194,71.94,3.004],[17.744,73.395,3.328],[22.388,74.232,3.616],[27.047,74.126,3.827],[31.507,72.84,4.132],[35.581,70.601,4.764],[39.463,68.114,5.699],[43.46,65.835,6.183],[47.51,64.099,5.952],[51.636,63.841,5.568],[55.696,64.748,5.128],[58.517,65.29,4.604]],width:[6.618,7.661,10.888,18.998,31.081,29.389,24.249,20.964,18.171,15.694,14.613,15.381,19.119,21.763,22.324,21.785,21.104,20.644,20.425,19.71,19.048,19.399,19.902,19.967,20.534,23.055,27.16,28.007,25.882,23.081,23.685,30.714],lateral:[[0.084181,0.236022,0.271617,0.244576,0.163604],[0.12719,0.265667,0.287912,0.230837,0.088394],[0.120671,0.25114,0.275613,0.24138,0.111196],[0.092163,0.298687,0.294621,0.234124,0.080405],[0.23047,0.196958,0.140055,0.214409,0.218108],[0.132089,0.228489,0.237055,0.239772,0.162595],[0.132983,0.232051,0.265908,0.232701,0.136357],[0.143066,0.229978,0.261754,0.226262,0.13894],[0.157284,0.235293,0.249058,0.228693,0.129672],[0.14794,0.250052,0.25555,0.226452,0.120006],[0.12822,0.228154,0.26052,0.234774,0.148332],[0.12348,0.244333,0.272238,0.25934,0.100609],[0.174346,0.183205,0.173669,0.328448,0.140332],[0.166786,0.208202,0.209616,0.274122,0.141274],[0.1545,0.233348,0.252631,0.223168,0.136353],[0.125563,0.234157,0.276802,0.216775,0.146703],[0.125813,0.232806,0.274281,0.21891,0.14819],[0.130951,0.235859,0.271864,0.217051,0.144275],[0.13587,0.231647,0.272819,0.213273,0.146391],[0.142258,0.237013,0.263796,0.21701,0.139923],[0.142825,0.242068,0.258883,0.226808,0.129416],[0.136751,0.232654,0.252922,0.233711,0.143962],[0.140793,0.221929,0.259793,0.235074,0.142411],[0.138086,0.224914,0.271153,0.238294,0.127553],[0.132428,0.234277,0.276797,0.234245,0.122253],[0.137802,0.241302,0.279368,0.231494,0.110034],[0.138177,0.229211,0.254247,0.21185,0.166515],[0.12753,0.235285,0.250713,0.219831,0.166641],[0.136597,0.238052,0.266736,0.222187,0.136428],[0.133592,0.228982,0.275136,0.229518,0.132772],[0.080955,0.268113,0.289915,0.242352,0.118665],[0.174374,0.224154,0.23633,0.213376,0.151766]],measured:[484,1613,2561,4116,5304],fem:[488,1613,2559,4098,5299]},{subject:2,index:13,ipa:"ç",length:149.505,volume:27.179,glottal:37.438,lips:666.782,area:[65.065,45.395,46.501,140.995,402.371,249.282,230.818,239.824,260.131,319.549,520.23,368.215,346.989,376.144,365.013,270.634,188.153,120.817,77.522,63.358,62.313,59.477,53.394,49.346,47.38,45.007,42.15,41.219,52.7,100.228,172.426,394.687],center:[[-1.078,3.332,0.102],[-2.822,5.981,0.135],[-5.703,9.021,0.375],[-8.674,10.596,0.935],[-10.486,12.537,1.556],[-11.57,17.263,1.614],[-12.34,22.66,1.368],[-12.844,27.538,1.028],[-12.993,32.247,0.635],[-12.305,36.624,0.753],[-10.257,40.3,1.204],[-7.713,43.872,1.45],[-6.572,48.221,1.725],[-6.324,52.932,2.449],[-5.163,57.219,3.518],[-2.552,60.833,4.475],[0.696,64.026,5.248],[4.139,66.991,5.867],[7.785,69.834,6.041],[11.631,72.521,5.656],[15.639,74.877,4.999],[19.841,76.751,4.574],[24.275,77.985,4.644],[28.841,78.313,4.942],[33.309,77.457,5.148],[37.486,75.542,5.182],[41.38,72.961,5.123],[45.058,69.975,5.174],[48.587,67.059,5.302],[52.095,65.201,5.109],[55.642,64.81,4.936],[58.375,65.138,5.342]],width:[10.43,8.959,9.64,17.502,29.812,28.464,25.243,24.959,24.472,23.444,23.16,25.302,25.922,25.262,23.828,22.162,20.04,17.773,15.682,14.322,13.412,12.209,11.152,10.696,10.807,11.023,11.333,12.277,14.908,21.358,30.906,37.318],lateral:[[0.154633,0.228027,0.23599,0.223192,0.158158],[0.137109,0.246617,0.269755,0.236757,0.109762],[0.09222,0.271342,0.304778,0.253002,0.078658],[0.09225,0.28448,0.295254,0.259997,0.068019],[0.216141,0.181087,0.149955,0.220577,0.23224],[0.1377,0.228577,0.259528,0.237427,0.136768],[0.132202,0.228659,0.275768,0.237125,0.126246],[0.138581,0.215859,0.260864,0.23259,0.152106],[0.163654,0.221519,0.259041,0.23489,0.120896],[0.148236,0.229253,0.260928,0.231703,0.12988],[0.107513,0.237326,0.272233,0.260166,0.122762],[0.153413,0.233694,0.221697,0.249994,0.141202],[0.159904,0.229493,0.235376,0.248394,0.126833],[0.152067,0.240238,0.243948,0.227696,0.136051],[0.128942,0.233608,0.267879,0.225149,0.144422],[0.133336,0.232992,0.267676,0.217307,0.148689],[0.136856,0.238264,0.262744,0.220615,0.141521],[0.124025,0.234224,0.254719,0.233016,0.154016],[0.118403,0.232863,0.261176,0.232549,0.155009],[0.129468,0.237344,0.251422,0.230295,0.151471],[0.1533,0.243336,0.239505,0.219305,0.144554],[0.165648,0.247307,0.251396,0.206163,0.129486],[0.143329,0.241872,0.256133,0.22038,0.138286],[0.136,0.22867,0.250174,0.240235,0.144921],[0.143764,0.220777,0.248313,0.237942,0.149204],[0.143736,0.222818,0.247809,0.23313,0.152507],[0.144386,0.245285,0.243872,0.227067,0.13939],[0.13867,0.258544,0.253335,0.221786,0.127665],[0.106829,0.237407,0.274241,0.247324,0.134199],[0.113071,0.250045,0.250407,0.249501,0.136976],[0.186015,0.239487,0.217852,0.214119,0.142527],[0.15188,0.220692,0.227603,0.228733,0.171092]],measured:[326,2371,3128,4592,5167],fem:[333,2372,3122,4595,5197]},{subject:2,index:14,ipa:"x",length:151.494,volume:30.587,glottal:41.111,lips:584.133,area:[28.632,22.206,22.512,35.337,199.946,277.589,147.771,104.146,85.601,86.179,94.647,100.381,114.274,131.984,89.08,83.173,83.391,89.726,109.536,144.778,197.351,254.803,310.196,361.572,413.741,451.484,486.886,471.648,461.781,338.092,260.636,401.693],center:[[0.069,2.621,0.09],[-0.664,5.237,0.014],[-2.492,8.777,-0.169],[-5.073,10.649,-0.588],[-7.496,10.959,-0.007],[-9.195,13.16,2.088],[-10.881,17.973,2.102],[-12.4,23.045,1.156],[-13.303,27.788,0.885],[-13.635,32.516,0.998],[-13.848,37.226,1.307],[-14.325,41.963,1.669],[-14.88,46.799,1.989],[-14.429,51.318,2.19],[-12.063,55.07,2.288],[-9.102,58.717,2.482],[-5.968,62.232,2.874],[-2.307,65.146,3.361],[1.784,67.392,3.847],[6.078,69.177,4.239],[10.472,70.688,4.468],[14.964,71.979,4.553],[19.58,72.978,4.629],[24.301,73.467,4.823],[28.959,73.051,5.242],[33.256,71.442,5.786],[37.267,69.135,6.115],[41.468,67.066,6.091],[45.897,65.526,5.841],[50.531,65.024,5.664],[55.275,65.696,5.642],[58.738,66.396,5.466]],width:[6.872,5.55,7.042,12.54,21.901,28.271,25.428,20.39,16.837,14.67,13.741,13.548,13.15,12.626,13.977,15.582,16.885,18.744,21.583,24.887,27.993,29.979,30.571,30.428,31.339,35.653,41.57,42.122,40.284,39.181,39.16,41.769],lateral:[[0.156038,0.218602,0.237659,0.223964,0.163737],[0.074197,0.251119,0.32277,0.271909,0.080005],[0.088376,0.245876,0.300998,0.262235,0.102515],[0.083038,0.235269,0.287201,0.261713,0.132779],[0.287696,0.2376,0.202906,0.206376,0.065422],[0.14386,0.142249,0.15022,0.254411,0.30926],[0.160227,0.223598,0.249176,0.233009,0.13399],[0.15267,0.239074,0.261401,0.232626,0.114229],[0.139272,0.236782,0.261373,0.228809,0.133764],[0.142301,0.239205,0.257786,0.231578,0.12913],[0.13979,0.230953,0.254962,0.238838,0.135457],[0.143602,0.22819,0.249743,0.233679,0.144786],[0.136702,0.231814,0.246837,0.239529,0.145118],[0.097983,0.245181,0.286996,0.262668,0.107172],[0.143634,0.211791,0.270597,0.250264,0.123714],[0.149914,0.218508,0.260051,0.245136,0.126391],[0.137743,0.224887,0.270247,0.238314,0.128809],[0.132266,0.230602,0.278094,0.232263,0.126775],[0.128751,0.231642,0.281359,0.224465,0.133783],[0.128781,0.236181,0.277928,0.216546,0.140564],[0.133325,0.231017,0.270121,0.222313,0.143224],[0.137842,0.236618,0.262171,0.225181,0.138188],[0.137566,0.236068,0.266159,0.223787,0.13642],[0.135054,0.23706,0.268976,0.228304,0.130606],[0.122711,0.240717,0.290118,0.225478,0.120976],[0.115441,0.23363,0.300365,0.221115,0.129449],[0.136534,0.207501,0.280392,0.227072,0.148501],[0.138508,0.214263,0.269251,0.239436,0.138542],[0.13809,0.221812,0.266141,0.243272,0.130685],[0.144458,0.237032,0.243098,0.244543,0.130869],[0.118019,0.234361,0.260741,0.262087,0.124792],[0.150916,0.227183,0.248798,0.231094,0.142009]],measured:[731,1545,2860,4319,5805],fem:[733,1517,2843,4507,5823]},{subject:2,index:15,ipa:"ă",length:160.613,volume:48.116,glottal:44.356,lips:802.29,area:[52.251,36.878,34.531,44.168,96.437,490.364,194.877,105.156,73.528,69.389,63.628,52.708,54.106,72.145,83.499,100.93,142.598,173.338,208.902,269.909,362.129,492.514,638.749,741.782,792.459,802.877,732.313,660.966,631.122,452.453,333.136,526.523],center:[[-0.363,2.795,-0.514],[-1.795,5.62,-0.871],[-4.466,9.655,-1.424],[-7.751,12.777,-1.604],[-10.714,13.674,-1.408],[-12.689,14.412,-1.583],[-14.346,18.604,-2.291],[-15.729,24.087,-3.171],[-16.541,29.217,-3.667],[-16.867,34.224,-3.56],[-17.222,39.095,-3.024],[-17.836,44.034,-2.194],[-18.241,49.162,-1.291],[-17.711,53.975,-0.739],[-15.771,58.05,-0.503],[-12.894,61.762,0.069],[-9.485,65.003,1.052],[-5.439,67.48,2.061],[-0.915,69.217,3.044],[3.787,70.478,4.041],[8.484,71.475,5.085],[13.078,72.105,6.356],[17.696,72.237,7.634],[22.536,71.975,8.397],[27.523,71.388,8.532],[32.446,70.42,8.189],[37.165,68.926,7.891],[41.713,66.905,7.65],[46.28,65.042,7.338],[51.04,64.645,7.316],[55.83,65.667,7.74],[59.313,66.609,8.106]],width:[9.023,7.755,9.731,13.109,21.224,36.029,33.898,25.885,22.249,20.809,19.364,17.797,17.222,17.423,19.722,23.035,25.688,27.261,28.946,31.241,34.53,40.017,45.963,48.559,48.591,48.107,45.56,41.75,38.772,39.031,42.274,46.284],lateral:[[0.144942,0.218042,0.242071,0.219983,0.174962],[0.059824,0.251468,0.313862,0.268718,0.106128],[0.14845,0.24442,0.265074,0.230809,0.111247],[0.158586,0.232974,0.272115,0.23789,0.098435],[0.071897,0.23445,0.307483,0.322008,0.064162],[0.223349,0.211016,0.125184,0.201154,0.239297],[0.152513,0.246806,0.220095,0.209835,0.170751],[0.134898,0.236655,0.28783,0.224376,0.116241],[0.157287,0.235773,0.258678,0.229445,0.118817],[0.13055,0.290819,0.228269,0.198292,0.15207],[0.142606,0.270421,0.228781,0.204921,0.153271],[0.137934,0.260232,0.233994,0.232986,0.134854],[0.14039,0.225649,0.237656,0.236225,0.16008],[0.125606,0.212639,0.264667,0.259072,0.138016],[0.130791,0.300501,0.228095,0.19219,0.148423],[0.147336,0.268502,0.221626,0.213558,0.148978],[0.153209,0.206289,0.247199,0.248936,0.144367],[0.151052,0.197059,0.26485,0.258248,0.128791],[0.145226,0.206288,0.282016,0.234452,0.132018],[0.136673,0.222937,0.276513,0.22777,0.136107],[0.135127,0.233565,0.278376,0.227632,0.1253],[0.131822,0.240077,0.270984,0.224511,0.132606],[0.124596,0.239646,0.268738,0.212061,0.154959],[0.123377,0.237737,0.284587,0.201689,0.15261],[0.115606,0.23597,0.289283,0.206274,0.152867],[0.136332,0.216146,0.2952,0.211528,0.140794],[0.140221,0.209511,0.282104,0.231258,0.136906],[0.142119,0.21465,0.257136,0.249722,0.136373],[0.139335,0.226575,0.261291,0.254421,0.118378],[0.135313,0.23715,0.270389,0.234632,0.122516],[0.129286,0.229009,0.251715,0.265559,0.124431],[0.140674,0.219946,0.258192,0.237133,0.144055]],measured:[693,1208,2998,4329],fem:[688,1189,2977,3692]},{subject:2,index:16,ipa:"ɛ",length:158.361,volume:42.927,glottal:49.225,lips:552.056,area:[57.788,40.627,43.126,65.091,211.727,648.66,402.063,232.257,201.913,226.344,325.723,295.926,281.121,296.048,245.938,304.228,339.765,279.575,249.146,238.528,241.787,249.52,262.383,287.781,310.422,311.806,305.824,322.826,320.374,347.747,322.519,405.723],center:[[-0.75,2.873,0.377],[-2.286,5.832,0.299],[-4.831,9.74,-0.158],[-7.857,12.426,-1.423],[-11.128,12.768,-2.515],[-13.892,13.193,-0.389],[-15.356,17.35,2.767],[-16.167,23.598,2.493],[-16.349,29.093,1.066],[-15.267,33.23,0.402],[-13.858,36.965,0.577],[-14.089,41.992,1.126],[-15.049,47.438,1.802],[-14.945,52.371,2.65],[-13.216,56.723,3.628],[-10.998,60.988,4.227],[-8.236,64.855,4.372],[-4.329,67.77,4.37],[0.179,70.007,4.312],[4.77,72.003,4.234],[9.368,73.904,4.322],[14.01,75.638,4.716],[18.761,77.015,5.248],[23.657,77.863,5.685],[28.616,77.879,6.032],[33.37,76.618,6.414],[37.614,74.151,6.846],[41.498,71.165,6.936],[45.436,68.127,6.556],[49.562,65.777,6.272],[54.164,65.52,5.614],[57.962,66.148,4.519]],width:[8.366,7.815,10.75,16.279,26.508,37.668,36.291,30.081,28.43,29.108,26.426,23.816,22.383,22.315,25.22,29.105,29.453,28.618,28.931,29.955,30.46,30.199,29.861,29.275,27.923,27.908,31.121,35.962,35.838,35.928,39.683,40.264],lateral:[[0.144143,0.232255,0.253661,0.223867,0.146074],[0.052666,0.257821,0.310811,0.2703,0.108402],[0.105357,0.24428,0.259338,0.241416,0.149609],[0.067855,0.237019,0.275568,0.253059,0.166499],[0.21751,0.296425,0.213512,0.204376,0.068177],[0.244425,0.228082,0.140955,0.221731,0.164807],[0.104257,0.169164,0.186372,0.248169,0.292038],[0.14275,0.241001,0.276731,0.225024,0.114494],[0.142083,0.22901,0.270091,0.225959,0.132857],[0.203779,0.224875,0.212287,0.199526,0.159533],[0.131725,0.264951,0.214315,0.247549,0.14146],[0.144926,0.22991,0.252415,0.241223,0.131526],[0.14446,0.225455,0.251589,0.238573,0.139923],[0.140812,0.244513,0.254927,0.239109,0.120639],[0.141995,0.207963,0.22957,0.286248,0.134224],[0.162323,0.197763,0.220738,0.264319,0.154857],[0.134309,0.227475,0.27468,0.230352,0.133184],[0.127548,0.22491,0.289054,0.231879,0.126609],[0.132565,0.220759,0.285244,0.229736,0.131696],[0.140315,0.226882,0.276653,0.221885,0.134265],[0.145778,0.229981,0.272081,0.219315,0.132845],[0.135721,0.232373,0.270323,0.230703,0.13088],[0.129292,0.231316,0.271037,0.237416,0.130939],[0.132828,0.235578,0.266166,0.230948,0.13448],[0.124913,0.239784,0.281347,0.229205,0.124751],[0.120384,0.24208,0.291263,0.226452,0.119821],[0.119661,0.231676,0.290755,0.227114,0.130794],[0.141422,0.211194,0.25335,0.228588,0.165446],[0.15229,0.226357,0.255874,0.242768,0.122711],[0.123486,0.226335,0.277157,0.247893,0.125129],[0.150921,0.200463,0.232995,0.248669,0.166952],[0.159364,0.222874,0.269807,0.233075,0.11488]],measured:[578,1718,2704,3943],fem:[573,1695,2675,4176]},{subject:2,index:17,ipa:"ɪ",length:170.925,volume:50.56,glottal:36.209,lips:551.309,area:[67.208,46.32,50.084,80.796,232.731,767.078,665.049,403.346,365.914,389.023,460.551,580.68,561.015,509.404,495.575,388.974,411.034,325.976,234.79,168.578,121.786,98.043,92.016,100.474,119.117,134.436,149.643,213.239,259.688,331.826,265.125,376.126],center:[[-0.329,3.13,0.055],[-1.668,6.445,0.19],[-3.866,10.995,0.154],[-6.784,14.589,-0.519],[-10.523,15.844,-1.568],[-13.36,16.225,0.222],[-13.807,19.938,4.629],[-13.794,26.871,5.225],[-13.806,33.439,4.081],[-13.243,38.93,3.675],[-11.64,43.714,3.321],[-9.549,48.17,2.946],[-8.736,53.293,2.884],[-9.036,58.92,3.212],[-8.667,64.313,3.675],[-6.673,69.163,4.137],[-3.974,73.704,4.483],[-0.293,77.351,4.554],[4.242,80.093,4.338],[8.988,82.456,3.981],[13.837,84.583,3.626],[18.869,86.379,3.192],[24.076,87.663,2.538],[29.363,88.227,1.659],[34.56,87.746,0.791],[39.323,85.81,0.356],[43.184,82.398,0.77],[46.308,78.384,0.965],[49.438,74.543,-0.6],[53.016,71.34,-1.811],[57.682,70.34,-2.227],[61.711,70.563,-2.599]],width:[8.796,7.91,10.748,16.145,25.322,35.904,37.92,33.989,30.688,31.85,33.762,30.937,28.135,26.542,25.44,26.395,26.297,24.039,22.189,21.407,21.068,20.98,21.094,21.036,20.723,21.304,26.055,34.181,35.689,34.684,36.943,37.457],lateral:[[0.160296,0.23119,0.24317,0.22283,0.142514],[0.070777,0.25254,0.320661,0.266382,0.08964],[0.114168,0.230048,0.266284,0.248067,0.141433],[0.086982,0.222547,0.275497,0.257419,0.157555],[0.160704,0.268186,0.236732,0.237564,0.096814],[0.317904,0.235668,0.144025,0.187791,0.114612],[0.118221,0.133242,0.137226,0.290163,0.321148],[0.163461,0.22458,0.241483,0.240608,0.129868],[0.137545,0.249029,0.267316,0.233392,0.112718],[0.135022,0.230273,0.262547,0.22668,0.145478],[0.174963,0.214913,0.218238,0.225222,0.166664],[0.144069,0.234867,0.24044,0.256509,0.124115],[0.145394,0.232704,0.2622,0.230568,0.129134],[0.14021,0.22489,0.257215,0.23522,0.142465],[0.127916,0.23188,0.265356,0.250332,0.124516],[0.154277,0.212814,0.233354,0.258329,0.141226],[0.147125,0.213322,0.244924,0.24477,0.149859],[0.127516,0.214582,0.285951,0.239591,0.13236],[0.126048,0.222251,0.289819,0.231317,0.130565],[0.131459,0.236492,0.277563,0.222242,0.132244],[0.128049,0.239791,0.27532,0.215557,0.141283],[0.125849,0.243403,0.265356,0.222259,0.143133],[0.130621,0.238969,0.267499,0.216161,0.14675],[0.128457,0.24866,0.266317,0.213482,0.143084],[0.134066,0.257715,0.271009,0.209666,0.127544],[0.124149,0.266558,0.287137,0.210529,0.111627],[0.131407,0.268016,0.284193,0.209333,0.107051],[0.114743,0.210871,0.228408,0.214597,0.231381],[0.182528,0.237069,0.237509,0.216901,0.125993],[0.130177,0.257904,0.253932,0.235926,0.122061],[0.149381,0.219645,0.239241,0.237707,0.154026],[0.141789,0.237395,0.265592,0.225644,0.12958]],measured:[363,1980,2632,3739],fem:[368,1966,2566,3692]},{subject:2,index:18,ipa:"ɔ",length:173.184,volume:64.159,glottal:45.968,lips:916.197,area:[73.273,50.582,53.335,100.148,468.703,714.799,321.974,203.659,154.141,121.259,78.128,49.014,40.175,40.118,47.439,66.753,110.191,148.048,169.394,230.679,345.325,519.595,715.461,897.156,1002.259,1003.107,947.776,911.676,760.212,510.375,445.718,554.372],center:[[-0.032,2.963,0.285],[-0.981,6.064,0.392],[-3.175,10.142,0.423],[-6.414,11.985,0.662],[-10.161,11.797,0.984],[-13.323,14.13,0.419],[-15.117,19.796,0.12],[-16.229,25.72,-0.162],[-17.007,31.04,-1.078],[-17.62,36.105,-1.901],[-18.372,40.982,-2.07],[-19.229,45.891,-1.714],[-19.908,51.193,-0.944],[-20.032,56.676,0.073],[-18.95,61.44,1.166],[-16.365,65.148,2.046],[-13.093,68.468,2.335],[-9.174,71.453,2.146],[-4.449,73.75,2.165],[0.705,75.27,2.402],[5.936,76.153,2.748],[11.117,76.54,3.343],[16.261,76.383,4.068],[21.429,75.656,4.585],[26.621,74.443,4.881],[31.665,72.529,4.91],[36.487,69.838,4.671],[41.306,67.115,4.178],[46.331,66.063,3.558],[51.5,67.034,3.299],[56.642,68.039,3.543],[60.488,68.373,4.097]],width:[11.209,9.76,13.434,22.912,37.97,45.261,38.351,31.664,27.851,24.095,20.416,17.123,15.112,14.327,15.413,21.306,28.277,31.281,31.847,33.221,35.914,40.182,44.725,47.353,46.215,43.913,42.121,39.676,38.034,41.17,46.104,50.987],lateral:[[0.156922,0.237963,0.24025,0.210125,0.15474],[0.058653,0.276497,0.326285,0.263928,0.074637],[0.107935,0.236307,0.270521,0.270765,0.114472],[0.147483,0.263591,0.249516,0.265916,0.073494],[0.152425,0.212659,0.135446,0.323664,0.175806],[0.216108,0.225546,0.164661,0.208841,0.184844],[0.139692,0.230569,0.244878,0.240163,0.144698],[0.129266,0.218524,0.257997,0.240897,0.153316],[0.157432,0.235526,0.23471,0.226635,0.145697],[0.146748,0.280971,0.226005,0.20971,0.136566],[0.138515,0.265104,0.244231,0.207031,0.145119],[0.144864,0.267738,0.239957,0.219202,0.128239],[0.130261,0.27368,0.243339,0.205826,0.146894],[0.130786,0.276665,0.23679,0.207013,0.148746],[0.098674,0.257478,0.272579,0.259907,0.111362],[0.131506,0.225526,0.233976,0.263298,0.145694],[0.152285,0.212267,0.222495,0.230767,0.182186],[0.162732,0.211846,0.258276,0.233682,0.133464],[0.134192,0.211922,0.28658,0.242312,0.124994],[0.136875,0.206593,0.291434,0.242858,0.12224],[0.135072,0.218768,0.284334,0.240431,0.121395],[0.136309,0.224519,0.274583,0.235287,0.129302],[0.131868,0.218537,0.271933,0.237887,0.139775],[0.14126,0.209565,0.27383,0.235117,0.140228],[0.136424,0.208028,0.281506,0.235735,0.138307],[0.137916,0.203984,0.283547,0.23846,0.136093],[0.144327,0.207318,0.266285,0.244659,0.137411],[0.139549,0.214641,0.260715,0.243873,0.141222],[0.125539,0.251512,0.28184,0.223024,0.118085],[0.142255,0.248454,0.236188,0.226838,0.146265],[0.165436,0.208407,0.259109,0.241942,0.125106],[0.155047,0.198768,0.256463,0.237236,0.152486]],measured:[468,1075,3080,4045,4419],fem:[470,1063,3072,3851,4264]},{subject:2,index:19,ipa:"ʊ",length:178.66,volume:58.123,glottal:35.295,lips:606.28,area:[71.195,68.266,84.035,133.859,713.802,592.412,406.956,544.169,405.863,267.976,172.401,112.608,84.402,72.52,55.784,57.481,74.423,70.626,69.713,94.388,173.225,303.975,469.206,666.532,796.016,793.881,747.672,699.663,598.457,377.289,280.301,351.397],center:[[-0.658,4.16,-0.942],[-2.251,7.669,-1.365],[-4.95,11.979,-1.41],[-8.67,14.133,-0.726],[-12.507,14.751,-0.467],[-14.504,18.829,-1.386],[-14.124,25.464,-0.896],[-13.058,31.475,-0.048],[-14.29,36.592,-0.599],[-16.522,41.575,-1.526],[-18.156,46.735,-1.944],[-19.307,52.061,-1.643],[-20.02,57.511,-1.002],[-19.893,62.688,-0.437],[-18.284,67.21,0.14],[-15.446,71.467,0.83],[-12.105,75.244,1.544],[-7.877,78.161,2.071],[-2.713,80.161,2.294],[2.706,81.433,2.318],[7.985,82.225,2.322],[13.124,82.496,2.488],[17.923,81.795,3.452],[22.377,79.955,5.552],[27.178,77.658,6.879],[32.328,75.398,6.098],[37.246,72.847,4.638],[42.028,70.181,3.607],[47.05,68.536,2.911],[52.305,68.803,2.337],[57.522,69.711,2.223],[61.44,69.969,2.879]],width:[11.701,12.378,14.587,20.053,32.737,36.892,32.602,29.47,29.297,26.644,22.809,19.825,17.879,17.377,20.751,22.337,19.788,17.059,16.552,19.72,24.779,30.349,38.186,46.894,49.621,48.735,45.731,40.496,35.718,35.389,39.637,45.468],lateral:[[0.103254,0.243833,0.25671,0.227978,0.168225],[0.139005,0.256603,0.27338,0.229368,0.101644],[0.160554,0.232083,0.25858,0.232054,0.116729],[0.104845,0.263853,0.318334,0.251128,0.06184],[0.145435,0.192233,0.175977,0.24893,0.237425],[0.249318,0.224908,0.192879,0.194456,0.138439],[0.144915,0.213538,0.264141,0.240233,0.137173],[0.098424,0.21454,0.257524,0.270383,0.159129],[0.158604,0.23442,0.236131,0.216409,0.154436],[0.146945,0.246418,0.246112,0.221162,0.139363],[0.152748,0.25011,0.247931,0.22505,0.124161],[0.14051,0.250482,0.244449,0.229132,0.135427],[0.13373,0.238917,0.241004,0.231274,0.155075],[0.117811,0.2421,0.2883,0.240315,0.111474],[0.156336,0.304928,0.074652,0.333691,0.130393],[0.177044,0.254808,0.12427,0.28369,0.160188],[0.14628,0.211536,0.253686,0.250879,0.137619],[0.123973,0.227565,0.261275,0.252198,0.134989],[0.117209,0.22737,0.285084,0.247847,0.12249],[0.13314,0.224133,0.278807,0.237612,0.126308],[0.14036,0.229265,0.269086,0.225643,0.135646],[0.134154,0.247,0.263776,0.224986,0.130084],[0.151733,0.242908,0.272671,0.227572,0.105116],[0.128857,0.23124,0.27372,0.204044,0.162139],[0.11193,0.214627,0.270823,0.202761,0.199859],[0.147886,0.197443,0.270322,0.238293,0.146056],[0.167079,0.195303,0.247852,0.259586,0.13018],[0.155531,0.21447,0.242366,0.251783,0.13585],[0.130474,0.240661,0.261147,0.242142,0.125576],[0.123285,0.26123,0.240512,0.239433,0.13554],[0.157778,0.257485,0.243662,0.217216,0.123859],[0.147698,0.202629,0.2578,0.229618,0.162255]],measured:[379,1093,3005,3839,4484],fem:[386,1079,2982,3843,4436]},{subject:2,index:20,ipa:"ʏ",length:167.415,volume:44.706,glottal:37.176,lips:363.751,area:[44.921,48.016,63.448,108.558,547.19,445.332,353.65,329.477,351.469,474.682,466.111,432.585,406.958,415.547,368.717,406.216,325.935,246.985,195.21,165.793,148.346,142.346,155.086,181.66,199.169,221.988,270.074,271.244,273.132,186.925,113.276,185.199],center:[[-1.311,4.162,-0.307],[-3.032,7.419,-0.624],[-5.771,11.249,-0.829],[-9.156,13.121,-0.337],[-12.333,13.9,0.125],[-14.224,17.987,-0.473],[-15.098,24.183,-0.612],[-15.375,29.899,-0.232],[-14.586,34.75,-0.179],[-13.009,39.17,-0.69],[-12.493,44.221,-1.187],[-13.068,49.67,-1.128],[-13.775,55.082,-0.538],[-13.573,60.314,0.208],[-11.727,65.086,1.06],[-8.901,69.379,1.779],[-5.166,72.907,2.089],[-0.782,75.778,2.229],[3.748,78.43,2.496],[8.333,80.949,2.918],[13.095,83.102,3.363],[18.103,84.701,3.574],[23.302,85.6,3.515],[28.494,85.468,3.67],[33.317,83.879,4.448],[37.439,80.925,5.655],[41.19,77.545,5.93],[45.153,74.481,4.66],[49.398,72.128,3.974],[54.186,71.446,3.952],[59.125,71.461,3.547],[62.729,71.361,3.036]],width:[8.329,10.09,13.139,19.195,32.473,36.856,32.675,29.861,30.733,30.712,28.298,26.676,24.932,23.799,25.917,28.696,28.018,26.615,25.689,24.865,24.196,23.804,23.427,22.928,23.694,27.683,32.464,31.636,29.658,28.431,28.274,31.868],lateral:[[0.08862,0.254876,0.285216,0.222518,0.14877],[0.115951,0.248848,0.277309,0.229541,0.128351],[0.173147,0.237096,0.258073,0.214319,0.117365],[0.107735,0.262378,0.323026,0.25641,0.050451],[0.156547,0.19871,0.169005,0.252496,0.223242],[0.218084,0.215544,0.193854,0.214192,0.158326],[0.141316,0.234627,0.255924,0.229043,0.13909],[0.125309,0.23629,0.270967,0.232284,0.13515],[0.136677,0.226353,0.242156,0.225621,0.169193],[0.15589,0.2501,0.189489,0.260293,0.144228],[0.145052,0.229659,0.258365,0.245671,0.121253],[0.160907,0.222384,0.25415,0.233092,0.129467],[0.139795,0.225167,0.252642,0.239424,0.142972],[0.130293,0.23683,0.272533,0.243397,0.116947],[0.143109,0.216882,0.251822,0.25796,0.130227],[0.145162,0.211248,0.247727,0.236887,0.158976],[0.129684,0.225708,0.278571,0.234046,0.131991],[0.13155,0.23513,0.279039,0.224787,0.129494],[0.134464,0.240123,0.266737,0.222497,0.136179],[0.128739,0.250273,0.266063,0.213321,0.141604],[0.127272,0.240339,0.270081,0.223182,0.139126],[0.126125,0.231871,0.265621,0.238295,0.138088],[0.136456,0.244527,0.264564,0.230935,0.123518],[0.136237,0.245818,0.283893,0.21644,0.117612],[0.127705,0.243874,0.295005,0.225982,0.107434],[0.120293,0.231039,0.286514,0.222429,0.139725],[0.123457,0.199305,0.237484,0.225203,0.214551],[0.175805,0.229859,0.25343,0.236594,0.104312],[0.13473,0.255318,0.253059,0.232831,0.124062],[0.132812,0.228023,0.239616,0.245946,0.153603],[0.131,0.206519,0.302862,0.239576,0.120043],[0.163913,0.201981,0.272226,0.226643,0.135237]],measured:[415,1722,2452,3785,4737],fem:[416,1713,2455,3793,4873]},{subject:2,index:21,ipa:"œ",length:169.516,volume:47.192,glottal:39.411,lips:418.314,area:[61.311,42.628,45.54,75.853,202.287,817.144,462.717,284.442,223.926,207.628,230.063,250.248,229.779,237.955,230.063,263.567,287.82,227.541,196.247,192.886,207.869,234.459,276.956,336.965,380,415.485,463.688,464.167,467.128,355.023,251.779,285.455],center:[[-1.095,3.111,-0.115],[-2.48,6.171,-0.239],[-4.518,10.462,-0.541],[-7.249,13.805,-1.058],[-10.997,14.759,-1.372],[-14.968,15.252,-1.044],[-17.32,19.424,-0.344],[-18.185,25.449,-0.103],[-18.62,31.111,-0.002],[-18.628,36.49,0.105],[-18.064,41.737,-0.191],[-17.57,46.897,-0.396],[-17.689,52.114,0.256],[-17.536,57.299,1.295],[-16.071,62.19,2.136],[-13.561,66.726,2.546],[-10.184,70.54,2.655],[-5.809,73.349,2.796],[-0.943,75.573,2.88],[4.003,77.614,2.972],[8.973,79.528,3.286],[14.035,81.146,3.771],[19.259,82.18,4.239],[24.538,82.216,4.596],[29.513,80.707,4.857],[33.909,77.794,5.022],[37.936,74.345,4.859],[41.876,70.795,4.246],[46.137,68.122,3.588],[51.123,67.864,3.17],[56.27,68.593,2.912],[60.054,68.83,2.55]],width:[7.694,6.816,10.781,18.696,31.198,42.547,37.708,30.945,27.781,26.802,25.811,23.495,21.103,20.339,22.296,26.527,28.581,28.167,28.461,29.198,29.333,29.242,29.151,28.895,30.483,35.117,37.761,34.25,30.504,30.477,31.692,33.971],lateral:[[0.148736,0.230153,0.23602,0.222112,0.162979],[0.043549,0.2837,0.342662,0.279643,0.050446],[0.088593,0.252752,0.279167,0.244624,0.134864],[0.111643,0.286781,0.24967,0.224111,0.127795],[0.119354,0.301071,0.217634,0.217218,0.144723],[0.213855,0.251164,0.113472,0.212912,0.208597],[0.124465,0.239343,0.237885,0.238574,0.159733],[0.134308,0.244389,0.261776,0.224799,0.134728],[0.136634,0.239021,0.266148,0.223562,0.134635],[0.133031,0.228209,0.250738,0.226681,0.161341],[0.149275,0.228017,0.233941,0.232961,0.155806],[0.177628,0.225349,0.246906,0.237998,0.112119],[0.142861,0.23071,0.250723,0.241654,0.134052],[0.1283,0.235991,0.262581,0.236076,0.137052],[0.123674,0.228939,0.261966,0.249319,0.136102],[0.145958,0.213974,0.241113,0.243,0.155955],[0.146678,0.231187,0.262211,0.219803,0.140121],[0.123155,0.229723,0.285365,0.226949,0.134808],[0.129982,0.233386,0.277033,0.224853,0.134746],[0.14151,0.229667,0.271902,0.223372,0.133549],[0.135545,0.240771,0.267308,0.219932,0.136444],[0.131161,0.238564,0.268403,0.226127,0.135745],[0.134242,0.234909,0.26538,0.230872,0.134597],[0.124284,0.236868,0.28291,0.225102,0.130836],[0.118742,0.23436,0.294817,0.2295,0.122581],[0.131409,0.225288,0.269096,0.232575,0.141632],[0.148039,0.209277,0.242541,0.237856,0.162287],[0.141698,0.2253,0.257044,0.24355,0.132408],[0.125155,0.248641,0.260922,0.237239,0.128043],[0.149558,0.247117,0.231111,0.231316,0.140898],[0.141818,0.196931,0.265128,0.263109,0.133014],[0.162681,0.195624,0.267951,0.248122,0.125622]],measured:[534,1477,2423,4059,4966],fem:[532,1453,2404,3791,4945]}];var J1=22,al=new WeakMap;var g3=Float32Array.from({length:256},(t,e)=>6*(1-Math.exp(-(e-128)/60)));function _3(t){return kt(0.5-t/2.8,0,1)}var ol=Float32Array.from(g3,_3);class x3{bytes;cursor=0;view;constructor(t){this.bytes=t;this.view=new DataView(t.buffer,t.byteOffset,t.length)}int(){let t=this.view.getUint32(this.cursor,!0);return this.cursor+=4,t}float(){let t=this.view.getFloat32(this.cursor,!0);return this.cursor+=4,t}take(t){let e=this.bytes.subarray(this.cursor,this.cursor+t);if(this.cursor+=t,e.length!==t)throw Error("Truncated airway registration");return e}words(t){let e=this.take(4*t);return new Uint32Array(e.slice().buffer)}signed(t){let e=this.take(t);return new Int8Array(e.buffer,e.byteOffset,t)}}function ll(t,e,n,i,s,r){let a=(p,f,E,C)=>{let x=e+C;return(t[x+p]-t[x]+t[x+p+f]-t[x+f]+t[x+p+E]-t[x+E]+t[x+p+f+E]-t[x+f+E])/(4*r)},o=a(n,i,s,0)+1,l=a(i,s,n,0),c=a(s,n,i,0),u=a(n,i,s,1),d=a(i,s,n,1)+1,h=a(s,n,i,1),m=a(n,i,s,2),g=a(i,s,n,2),v=a(s,n,i,2)+1;return o*(d*v-h*g)+l*(h*m-u*v)+c*(u*g-d*m)}class w2{records=[];dims;jumps;offset;factor;step;fine;coarse;corners;coeff;mass;pos;lattice;continuity;phi;occupancy;station;inlet;outlet;constructor(t){let e=[t.int(),t.int(),t.int()],n=t.int();this.dims=e.map((c)=>(c-1)/n+1),this.offset=Float32Array.from([t.float(),t.float(),t.float()]);let i=this.step=t.float();this.factor=t.float();let s=t.int(),r=t.words(s);this.lattice=new S2(r,e),this.continuity=new b2(this.lattice.neighbors),this.occupancy=new Float32Array(s+1),this.phi=new Float32Array(s+1),this.inlet=new Float32Array(s+1),this.outlet=new Float32Array(s+1),this.station=new Float32Array(s+1);let[a,o,l]=this.dims;this.coarse=new Float32Array(3*a*o*l),this.mass=new Float32Array(a*o*l);for(let c=0;c<J1;c++)this.records.push({move:t.signed(this.coarse.length),distance:t.signed(s),station:t.take(s),caps:[t.words(t.int()),t.words(t.int())]});this.corners=new Uint32Array(s+1),this.coeff=new Float32Array(8*(s+1)),this.fine=new Float32Array(3*(s+1)),this.pos=new Float32Array(this.fine.length),this.jumps=Array.from({length:8},(c,u)=>3*((u&1)*o*l+(u>>1&1)*l+(u>>2)));for(let c=1;c<=s;c++){let u=r[c-1],d=Math.floor(u/(e[1]*e[2])),h=Math.floor(u/e[2])%e[1],m=u%e[2];this.fine[c*3]=this.offset[0]+d*i,this.fine[c*3+1]=this.offset[1]+h*i,this.fine[c*3+2]=this.offset[2]+m*i,this.corners[c]=(Math.floor(d/n)*o+Math.floor(h/n))*l+Math.floor(m/n);let g=d%n/n,v=h%n/n,p=m%n/n;for(let f=0;f<8;f++)this.coeff[8*c+f]=(f&1?g:1-g)*(f&2?v:1-v)*(f&4?p:1-p)}this.spacing=i*n}spacing;mix(t){this.occupancy.fill(0),this.coarse.fill(0),this.phi.fill(0),this.station.fill(0),this.inlet.fill(0),this.outlet.fill(0);let e=0;for(let{index:n,weight:i,scan:s}of t){let r=this.records[n%J1];e+=i*s.volume*1000;let a=i*this.factor;for(let o=0;o<r.move.length;o++)this.coarse[o]+=a*r.move[o];for(let o=0;o<r.distance.length;o++)this.occupancy[o+1]+=i*ol[128+r.distance[o]],this.phi[o+1]+=i*g3[128+r.distance[o]],this.station[o+1]+=i*257*r.station[o];for(let o of r.caps[0])this.inlet[1+(o>>>8)]+=i*(o&255)/96;for(let o of r.caps[1])this.outlet[1+(o>>>8)]+=i*(o&255)/96}return this.phi[0]=10,e}redistribute(){let{phi:t,corners:e,coeff:n,jumps:i,occupancy:s}=this,r=new Float32Array(this.mass.length),a=new Float32Array(this.mass.length);for(let o=1;o<t.length;o++){let l=_3(t[o]),c=s[o]-l,u=+(l>0&&l<1)/2.8;if(!c&&!u)continue;for(let d=0;d<8;d++){let h=e[o]+i[d]/3,m=n[8*o+d];r[h]+=m*c,a[h]+=m*u}}for(let o=0;o<r.length;o++)r[o]=kt(r[o]/(a[o]+1),-1.1,1.22);for(let o=1;o<t.length;o++){if(Math.abs(t[o])>3.5)continue;let l=0;for(let c=0;c<8;c++)l+=n[8*o+c]*r[e[o]+i[c]/3];t[o]-=l}}level(t){let[e,n,i]=this.dims;for(let l=0;l<e-1;l++)for(let c=0;c<n-1;c++)for(let u=0;u<i-1;u++){let d=(l*n+c)*i+u;this.mass[d]=ll(this.coarse,3*d,3*n*i,3*i,3,this.spacing)}let s=new Float64Array(72),r=t/this.step**3;for(let l=1;l<this.phi.length;l++){let c=(this.phi[l]+1.2)*24,u=this.mass[this.corners[l]];if(c<0)r-=u;else if(c<s.length)s[c|0]+=u}let a=0;while(a<s.length-1&&r>s[a])r-=s[a++];let o=kt((a+kt(r/Math.max(1,s[a]),0,1))/24-1.2,-0.65,1.45);for(let l=1;l<this.phi.length;l++)this.phi[l]-=o;return o}place(){let{coarse:t,corners:e,coeff:n,fine:i,jumps:s,pos:r}=this;for(let a=1;a<e.length;a++){let o=i[3*a],l=i[3*a+1],c=i[3*a+2];for(let u=0;u<8;u++){let d=e[a]*3+s[u],h=n[8*a+u];o+=h*t[d],l+=h*t[d+1],c+=h*t[d+2]}r[3*a]=o,r[3*a+1]=l,r[3*a+2]=c}}build(t){let e=this.mix(t);this.redistribute(),this.level(e),this.continuity.fit(this.phi,this.occupancy,this.inlet,this.outlet),this.place();let n=this.lattice.cut(this.phi,this.pos,this.station,this.inlet,this.outlet);return cl(n,t),n.wall}}function cl({wall:{tri:t,xyz:e},inlet:n,outlet:i},s){let r=new Float32Array(2*t.length/3),a=0,o=0;for(let u=0,d=0;u<t.length;u+=3,d+=2){let h=t[u],m=t[u+1],g=t[u+2],v=(n[h]+n[m]+n[g])/3,p=(i[h]+i[m]+i[g])/3;if(!v&&!p)continue;let f=h*3,E=m*3,C=g*3,x=e[E]-e[f],y=e[E+1]-e[f+1],b=e[E+2]-e[f+2],A=e[C]-e[f],_=e[C+1]-e[f+1],S=e[C+2]-e[f+2],L=0.5*Math.hypot(y*S-b*_,b*A-x*S,x*_-y*A);r[d]=v,r[d+1]=p,a+=v*L,o+=p*L}if(!(a>0&&o>0))throw Error("Lost a registered airway port");let l=s.reduce((u,d)=>u+d.weight*d.scan.glottal,0)/a,c=s.reduce((u,d)=>u+d.weight*d.scan.lips,0)/o;for(let u=0;u<r.length;u+=2)r[u]*=l,r[u+1]*=c;al.set(t,r)}function hl(t){let e=(s)=>t.reduce((r,a)=>r+a.weight*s(a.scan),0),n=e((s)=>s.length),i=t[0].scan;return{area:i.area.map((s,r)=>e((a)=>a.area[r]*a.length)/n),width:i.width.map((s,r)=>e((a)=>a.width[r])),lateral:i.lateral.map((s,r)=>s.map((a,o)=>e((l)=>l.lateral[r][o]))),center:i.center.map((s,r)=>s.map((a,o)=>e((l)=>l.center[r][o])))}}var E2;function A2(t){let e=new x3(t);if(e.int()!==827081047)throw Error("Unexpected airway registration");E2=[new w2(e),new w2(e)]}function y3(t){let e=[],n=0;for(let s=0;s<zn.length;s++){let r=t[wi+s];if(!(r>0))continue;e.push({index:s,weight:r,scan:zn[s]}),n+=r}if(e.length<2)return;let i=Math.floor(e[0].index/J1);for(let s of e){if(Math.floor(s.index/J1)!==i)throw Error("Cannot mix different heads");s.weight/=n}if(!E2)A2(e3("airway-morph"));return{wall:E2[i].build(e),scan:hl(e)}}var v3=new WeakMap;var ul=new WeakMap;function b3(t){let e=v3.get(t);if(e)return e;let n=[...t.xyz],i=[],s=[...t.station],r=[],a=0,o=new Map,l=(d,h)=>(n[3*d]-n[3*h])**2+(n[3*d+1]-n[3*h+1])**2+(n[3*d+2]-n[3*h+2])**2,c=(d,h,m)=>{let g=l(d,h),v=l(h,m),p=l(m,d);if(Math.max(g,v,p)<=16){i.push(d,h,m),r.push(a);return}if(p>g&&p>v)[d,h,m]=[m,d,h];else if(v>g)[d,h,m]=[h,m,d];let f=Math.min(d,h)*65536+Math.max(d,h),E=o.get(f);if(E==null){E=s.length;for(let C=0;C<3;C++)n.push(0.5*(n[d*3+C]+n[h*3+C]));s.push(0.5*(s[d]+s[h])),o.set(f,E)}c(d,E,m),c(E,h,m)},u=t.tri;for(let d=0;d<u.length;d+=3)a=d/3,c(u[d],u[d+1],u[d+2]);if(s.length>=65536)throw Error("Oral wall exceeds the 16-bit mesh index range");return e={xyz:Float32Array.from(n),tri:Uint16Array.from(i),station:Uint16Array.from(s,Math.round)},ul.set(e.tri,Uint16Array.from(r)),v3.set(t,e),e}var M3=new WeakMap;function dl(t,e){let n=M3.get(t);if(n)return n;let i=[],s=(r,a)=>(e[r]-e[a])**2+(e[r+1]-e[a+1])**2+(e[r+2]-e[a+2])**2;for(let r=0;r<t.length;r+=3){let a=3*t[r],o=3*t[r+1],l=3*t[r+2],c=s(a,o),u=s(a,l),d=s(o,l);if(u>=c&&u>=d)[o,l]=[l,o],[c,u]=[u,c];else if(d>=c)[a,l]=[l,a],[c,d]=[d,c];if(c<0.2)continue;let h=(u+c-d)/(2*c);if(u-c*h*h<=c*0.14)i.push({a,b:o,c:l,t:h,u:1-h})}return M3.set(t,i),i}function S3({xyz:t,tri:e},n,i){let s=[];for(let r of dl(e,n)){let{a,b:o,c:l,u:c,t:u}=r,[d,h,m]=i(n[a]*c+n[o]*u,n[a+1]*c+n[o+1]*u,n[a+2]*c+n[o+2]*u),g=t[l]-d,v=t[l+1]-h,p=t[l+2]-m,f=0.06*(g*g+v*v+p*p);if((d-t[a]*c-t[o]*u)**2+(h-t[a+1]*c-t[o+1]*u)**2+(m-t[a+2]*c-t[o+2]*u)**2>f*0.06)s.push({edge:r,x:g,y:v,z:p,bound:f})}for(let r=0;r<10;r++){let a=!1;for(let{edge:{a:o,b:l,c,t:u,u:d},x:h,y:m,z:g,bound:v}of s){let p=h-(t[c]-t[o]*d-t[l]*u),f=m-(t[c+1]-t[o+1]*d-t[l+1]*u),E=g-(t[c+2]-t[o+2]*d-t[l+2]*u),C=p*p+f*f+E*E;if(C<=v)continue;a=!0;let x=(1-Math.sqrt(v/C))/(1+u*u+d*d);for(let y=0;y<3;y++){let b=x*(y===0?p:y===1?f:E);t[c+y]+=b,t[o+y]-=d*b,t[l+y]-=u*b}}if(!a)break}}function w3(t,e,n){let i=o3(t);if(!i)return;let s=0,r=Array.from({length:32},(a,o)=>{let l=i.section(o),c=l.share.map((h,m)=>{let g=e.lateral[o][m];if(o<5||o>=31||Math.abs(h-g)<0.000001)return 0;return Math.log((h+0.025)/(g+0.025))}),u=c.reduce((h,m,g)=>h+m*e.lateral[o][g],0);for(let h=0;h<5;h++)c[h]-=u,s+=Math.abs(c[h]);let d=o>=5?Math.log(kt(l.span,0.45,1.8)):0;return s+=Math.abs(d),[e.center[o][2]-n,e.width[o],...c,d]});if(s<0.0001)return;return{motion:s/5,sample(a,o,l,c){let u=Array.from({length:8},()=>new Float64Array(c)),d=new Float64Array(c);for(let g=0;g<o.length;g++){let v=kt(32*a[g]/65535-0.5,0,30.999999),p=v|0,f=Math.round(o[g]);for(let E=0;E<8;E++)u[E][f]+=r[p][E]+(v-p)*(r[p+1][E]-r[p][E]);d[f]++}l(d,3.8);for(let g of u){l(g,3.8);for(let v=0;v<c;v++)g[v]/=Math.max(0.00000001,d[v])}let h=u[7].map((g)=>Math.exp(0.16*Math.tanh(g/0.22)));function m(g,v){let p=g|0,f=(L)=>u[L][p]+(g-p)*(u[L][p+1]-u[L][p]),E=kt(2+5*(v-f(0))/Math.max(4,f(1)),0,3.999999),C=E|0,x=E-C,y=f(Math.max(C+1,2)),b=f(C+2),A=f(C+3),_=f(Math.min(C+4,6)),S=((1-x)**3*y+(4-6*x*x+3*x**3)*b+(1+3*x+3*x*x-3*x**3)*A+x**3*_)/6;return 0.43*Math.tanh(S)}return{gap:m,width:h}}}}var j1=16,Ve=j1;function fl(t){let e=Float64Array.from(t.station,(r)=>r*Ve/65535),n=t.tri,i=new Uint8Array(n.length/3),s=Array.from({length:Ve},()=>[]);for(let r=0;r<n.length;r+=3){let a=n[r],o=n[r+1],l=n[r+2],c=Math.min(e[a],e[o],e[l]),u=Math.max(e[a],e[o],e[l]);i[r/3]=Math.min(Ve-1,Math.floor(u));for(let d=Math.floor(c)+1;d<=i[r/3];d++){let h=a,m=o,g=l;if(e[o]<d!==e[l]<d)if(e[a]<d===e[o]<d)h=l,m=a,g=o;else h=o,m=l,g=a;let v=e[h]<d?-1:1,p=(d-e[h])/(e[m]-e[h]),f=(d-e[h])/(e[g]-e[h]);s[d].push({i:r,a:3*h,b:3*m,c:3*g,t:p,v:f,sign:v,w:v===1?1-p*f:p*f})}}return{tags:i,seams:s}}var E3=new WeakMap;function pl(t){let e=E3.get(t.station);if(!e)e=fl(t),E3.set(t.station,e);let{tags:n,seams:i}=e,{xyz:s,tri:r}=t,a=Array.from({length:Ve},()=>new Float64Array(s.length/3)),o=(c,u,d)=>{let h=r[c]*3,m=r[c+1]*3,g=r[c+2]*3;d[r[c]]+=u*(s[m]*s[g+1]-s[m+1]*s[g]),d[r[c+1]]+=u*(s[g]*s[h+1]-s[g+1]*s[h]),d[r[c+2]]+=u*(s[h]*s[m+1]-s[h+1]*s[m])};for(let c=0;c<r.length;c+=3)o(c,1,a[n[c/3]]);let l=new Float64Array(s.length/3);for(let c=1;c<Ve;c++){let u=i[c],d=u.length;if(!d)continue;let h=0,m=0;for(let{a:f,b:E,c:C,t:x,v:y,i:b,w:A}of u)h+=(2-x-y)*s[f]+x*s[E]+y*s[C],m+=(2-x-y)*s[f+1]+x*s[E+1]+y*s[C+1],o(b,A,l);h/=2*d,m/=2*d;let g=0;for(let{a:f,b:E,c:C,t:x,v:y,sign:b}of u){let A=s[f]+x*(s[E]-s[f]),_=s[f+1]+x*(s[E+1]-s[f+1]),S=s[f]+y*(s[C]-s[f]),L=s[f+1]+y*(s[C+1]-s[f+1]),R=b*(S*m-L*h),P=b*(h*_-m*A);l[f/3]+=(1-x)*R+(1-y)*P,l[E/3]+=x*R,l[C/3]+=y*P,g+=b*(A*L-_*S)}g/=2*d;for(let{a:f,b:E,c:C,t:x,v:y}of u)l[f/3]+=(2-x-y)*g,l[E/3]+=x*g,l[C/3]+=y*g;let v=a[c-1],p=a[c];for(let f=0;f<l.length;f++){let E=l[f];v[f]+=E,p[f]-=E}l.fill(0)}return a}function ml(t,e,n){let i=t.map((r,a)=>Float64Array.from(t,(o,l)=>{let c=a===l?e:0;for(let u=0;u<r.length;u++)c+=r[u]*o[u];return c}));for(let r=0;r<Ve;r++){let a=1/i[r][r];for(let o=r;o<Ve;o++)i[r][o]*=a;n[r]*=a;for(let o=0;o<Ve;o++)if(o!==r){let l=i[o][r];for(let c=r;c<Ve;c++)i[o][c]-=l*i[r][c];n[o]-=l*n[r]}}let s=new Float64Array(t[0].length);for(let r=0;r<Ve;r++)for(let a=0;a<s.length;a++)s[a]+=t[r][a]*n[r];return s}function A3(t,e,n,i){let s=pl(t),r=t.xyz,a=26,o=8.25,l=0,c=Array.from({length:Ve},()=>new Float64Array(26)),u=new Float64Array(Ve),d=new Float64Array(4*n.length),h=new Uint8Array(n.length);for(let x=0;x<n.length;x++){let y=r[x*3+2]/6,b=kt((n[x]-0)/8.25,1,23.999),A=(b|0)-1;h[x]=A;let _=b-A-1,L=(1-_)**3/6,R=_**3/6,P=(3*_**3-6*_*_+4)/6,G=1-L-P-R;d[4*x]=L,d[4*x+1]=P,d[4*x+2]=G,d[4*x+3]=R;for(let I=0;I<Ve;I++){let O=s[I][x]*y;if(O===0)continue;u[I]+=O;let W=c[I];W[A]+=O*L,W[A+1]+=O*P,W[A+2]+=O*G,W[A+3]+=O*R}}let m=e.reduce((x,y)=>x+y,0),g=e.map((x,y)=>x-u[y]),v=0.14;for(let x=0;x<Ve;x+=2){let y=(g[x+1]-g[x])*v;g[x]+=y,g[x+1]-=y;let b=c[x],A=c[x+1];for(let _=0;_<26;_++){let S=(A[_]-b[_])*v;b[_]+=S,A[_]-=S}}let p=Math.max(1,(m/Ve*0.127)**2);function f(x){return x.map((y,b)=>y+0.235*((x[b-1]??y)+(x[b+1]??y)-2*y))}let E=f(ml(c.map(f),p,g)),C=(x)=>{let y=x>0?0.355:0.305;return 1+i*y*Math.tanh(x/y)};for(let x=0;x<n.length;x++){let y=h[x],b=4*x,A=E[y]*d[b]+E[y+1]*d[b+1]+E[y+2]*d[b+2]+E[y+3]*d[b+3];r[3*x+2]*=C(A)}return(x)=>{let y=kt((x-0)/8.25,1,23.999),b=(y|0)-1,A=y-b-1,S=(1-A)**3/6,L=A**3/6,R=(3*A**3-6*A*A+4)/6,P=E[b]*S+E[b+1]*R+E[b+2]*(1-S-R-L)+E[b+3]*L;return C(P)}}var Ie=224,En=72,kn=-9,Gn=-67,$1=(t,e)=>kt(130+45*Math.atan2(t-kn,e-Gn),0,Ie-1.001);function T3(t){if(t<=153)return t;let e=kt((t-153)/25,0,1);return 153+25*(e-e**3+0.5*e**4)}var Hn=()=>new Float64Array(Ie),An=(t,e)=>t[e|0]+(e-(e|0))*(t[(e|0)+1]-t[e|0]),R3=new Map;function cn(t,e){let n=t.slice(),i=Math.ceil(e*3),s=R3.get(e);if(!s)s=Array.from({length:2*i+1},(r,a)=>Math.exp(-0.5*((a-i)/e)**2)),R3.set(e,s);for(let r=0;r<Ie;r++){let a=0,o=0;for(let l=Math.max(-r,-i);l<=Math.min(i,Ie-1-r);l++)a+=s[l+i]*n[r+l],o+=s[l+i];t[r]=a/o}}function K1(t,e){for(let n=1;n<Ie;n++)t[n]=Math.max(t[n],t[n-1]-e);for(let n=Ie-2;n>=0;n--)t[n]=Math.max(t[n],t[n+1]-e)}function P3(t,e=!1){let n=new Float32Array(Ie*En),i=t.xyz,s=e?7:8,r=e?0.16:0.12;for(let a=0;a<i.length;a+=3){let o=i[a],l=i[a+1],c=i[a+2]+En*0.5,u=e?l+120:$1(o,l),d=e?-o:Math.hypot(o-kn,l-Gn);for(let h=Math.max(0,Math.ceil(u-s));h<=Math.min(Ie-1,u+s);h++){let m=d-(h-u)**2*r;for(let g=Math.max(0,Math.ceil(c-s)),v=Math.min(En-1,c+s);g<=v;g++){let p=h*En+g;n[p]=Math.max(n[p],m-(g-c)**2*r)}}}return(a,o)=>{let l=o+0.5*En;if(l<0||l>=En-1)return 0;let c=a|0,u=l|0,d=c*En+u,h=n[d]+(l-u)*(n[d+1]-n[d]),m=n[d+En]+(l-u)*(n[d+En+1]-n[d+En]);return h+(a-c)*(m-h)}}function gl(t,e,n,i){let s=P3(e,!0),r=Hn(),a=Hn();r.fill(25),a.fill(-85);for(let o=0;o<t.length;o+=3){let l=t[o],c=t[o+1],u=t[o+2],d=Math.round(c+120);if(l>-8||d<28||d>=104)continue;let h=-s(c+120,u);if(h>=0)continue;r[d]=Math.min(r[d],h-l-0.65),a[d]=Math.max(a[d],l)}for(let o=1;o<Ie-1;o++)if(a[o]<-83)r[o]=Math.min(r[o-1],r[o+1]);K1(a,1.55);for(let o=0;o<Ie;o++){let l=o-120;r[o]=Mt(i+8,i+25,l)*Mt(-9,-24,l)*kt(r[o],0,15)*n}for(let o=1;o<Ie;o++)r[o]=Math.min(r[o],r[o-1]+0.85);for(let o=Ie-2;o>=0;o--)r[o]=Math.min(r[o],r[o+1]+0.85);return cn(r,5.8),cn(a,7.2),(o,l,c)=>{let u=kt(l+120,0,Ie-1.01),d=(o-An(a,u))/24;return o+An(r,u)*Math.exp(-d*d-(c/26)**4)}}function C3({xyz:t,tri:e}){let n=0;for(let i=0;i<e.length;i+=3){let s=3*e[i],r=3*e[i+1],a=3*e[i+2];n+=t[s]*(t[r+1]*t[a+2]-t[r+2]*t[a+1])+t[s+1]*(t[r+2]*t[a]-t[r]*t[a+2])+t[s+2]*(t[r]*t[a+1]-t[r+1]*t[a])}return Math.abs(n)/6}function I3(t,e,n,i,s,r,a,o){let l=t.xyz,c=l.length/3,u=t.station,d=new Float64Array(j1),h=0,m=Math.abs(n[39])+Math.abs(n[41])+Math.abs(r-a),g=w3(n,i,s);if(g)m+=g.motion;let v=i.area.map((B,q)=>{let ot=W0(n,q,0);d[Math.floor(q*j1/32)]+=ot*n[19]/32,h+=ot;let ht=ot/Math.max(0.001,B);return m+=Math.abs(1-ht),kt(ht,0.012,5)});if(m<0.0001)return;h*=n[19]/32;let p=Mt(0,8,m),f=l.slice(),E=new Float64Array(c),C=new Float64Array(c),x=new Float64Array(c),y=Hn(),b=Hn(),A=Hn(),_=-1/0,S=1/0;for(let B=0,q=0;q<c;B+=3,q++){let ot=l[B],ht=l[B+1];_=Math.max(_,ot),S=Math.min(S,ht);let ft=kt(32*u[q]/65535-0.5,0,30.99999),Gt=ft|0,Pt=v[Gt]+(v[Gt+1]-v[Gt])*(ft-Gt);E[q]=$1(ot,ht),C[q]=T3(E[q]),x[q]=Math.hypot(ot-kn,ht-Gn);let Dt=Math.round(C[q]);y[Dt]++,b[Dt]+=Pt-1,A[Dt]=Math.max(A[Dt],x[q])}let L=g?.sample(u,C,cn,Ie);K1(A,2.8),cn(A,3.5),cn(y,4.8),cn(b,4.8);let R=Hn(),P=Hn();for(let B=0;B<Ie;B++){b[B]/=Math.max(0.00001,y[B]);let q=L?.width[B]??1;R[B]=Math.max(0.21,(1+b[B])**0.74/q),P[B]=kt(1+b[B],0.02,4)**0.2*q}let G=kt(v[31],0.42,1.98)**0.72,I=(B)=>Mt(11,Math.max(38,_-5),B),O=(B)=>a-r+(G-1)*(B-r),W=(B)=>n[41]*Mt(S+51,S+6,B),z=P3(e),nt=Hn(),X=Hn();for(let B of[!0,!1]){for(let q=0,ot=0;ot<c;q+=3,ot++){let ht=C[ot],ft=An(A,ht),Gt=x[ot],Pt=An(R,ht),Dt=kt(1+An(b,ht),0.012,5),Wt=(ft+(Gt-ft)*Pt)/Math.max(Gt,0.01),Bt=kn+(l[q]-kn)*Wt,ge=Gn+(l[q+1]-Gn)*Wt,Qt=I(Bt),be=Bt+Qt*n[39],ue=ge+Qt*O(ge)+W(ge),se=l[q+2]*Dt**0.31,D=z($1(be,ue),se)-Math.hypot(be-kn,ue-Gn),de=Math.round(ht);if(B){if(D>0.95&&ft>Gt)nt[de]=Math.max(nt[de],Math.min(Pt-0.21,(D-0.95)/Math.max(4,ft-Gt)))}else X[de]=Math.max(X[de],Math.min(D+0.39,4))}if(B){K1(nt,0.042),cn(nt,3.5);for(let q=0;q<Ie;q++)R[q]=Math.max(0.21,R[q]-p*nt[q]);cn(R,2.7)}}K1(X,0.37),cn(X,2.45);let tt=55;for(let B=0;B<Ie;B++)X[B]=X[B]*p+(1-R[B])*(A[B]-tt);cn(P,4.5),cn(X,3),cn(R,3);function Z(B,q,ot,ht,ft){let Gt=tt+An(R,ht)*(ft-tt)+An(X,ht);if(L){let Wt=6*Math.tanh((An(A,ht)-ft)*An(R,ht)/6),Bt=kt(Wt,0,6)*L.gap(ht,ot);Gt-=Bt>0?0.42*Math.tanh(Bt/0.42):Bt}let Pt=Gt/Math.max(ft,0.01);B=kn+(B-kn)*Pt,q=Gn+(q-Gn)*Pt;let Dt=I(B);return[B+Dt*n[39],q+Dt*O(q)+W(q),ot*An(P,ht)]}for(let B=0,q=0;q<c;B+=3,q++)l.set(Z(f[B],f[B+1],f[B+2],C[q],x[q]),B);let at=gl(l,e,p,o);for(let B=0;B<l.length;B+=3)l[B]=at(l[B],l[B+1],l[B+2]);let rt=A3(t,d,E,p),Lt=kt(h/C3(t),0.79,1.26),Tt=(B,q)=>(q*=Lt,q*Math.sqrt(Math.sqrt((1+(B/30)**4)/(1+(q/30)**4))));for(let B=2;B<l.length;B+=3)l[B]=Tt(f[B],l[B]);S3(t,f,(B,q,ot)=>{let ht=$1(B,q),[ft,Gt,Pt]=Z(B,q,ot,T3(ht),Math.hypot(B-kn,q-Gn));return[at(ft,Gt,Pt),Gt,Tt(ot,Pt*rt(ht))]});let Y=kt(h/C3(t),0.93,1.08);for(let B=2;B<l.length;B+=3)l[B]*=Y}function Q1(t){let e=new Map;for(let[n,i]of t)for(let[s,r]of n)e.set(s,(e.get(s)??0)+r*i);return e}var f0=(t)=>Q1(t.map((e)=>[e,1/t.length]));function L3(t,e){let n=t.map(()=>({faces:[],edges:[]})),i=new Map,s=(l,c)=>Math.min(l,c)*t.length+Math.max(l,c),r=e.map((l)=>f0(l.map((c)=>t[c])));for(let[l,c]of e.entries())for(let u=0;u<4;u++){let d=c[u],h=c[(u+1)%4],m=s(d,h);n[d].faces.push(r[l]);let g=i.get(m);if(!g){let v=f0([t[d],t[h]]);n[d].edges.push(v),n[h].edges.push(v),g={id:t.length+e.length+i.size,ends:v,faces:[]},i.set(m,g)}g.faces.push(r[l])}let a=n.map(({faces:l,edges:c},u)=>{let d=l.length;if(!d)return t[u];return Q1([[t[u],(d-3)/d],[f0(l),1/d],[f0(c),2/d]])});a.push(...r);for(let l of i.values())a.push(f0([l.ends,f0(l.faces)]));let o=e.flatMap((l,c)=>l.map((u,d)=>[u,i.get(s(u,l[(d+1)%4])).id,t.length+c,i.get(s(u,l[(d+3)%4])).id]));return{verts:a,faces:o}}function _l({tri:t}){let e=Array.from({length:t.length/6},(m,g)=>[0,1,2,5].map((v)=>t[6*g+v])),n=[...new Set(e.flat())],i=n.map((m)=>new Map([[m,1]])),s=L3(i,e.map((m)=>m.map((g)=>n.indexOf(g)))),{verts:r,faces:a}=L3(s.verts,s.faces),o=Array.from({length:9},(m,g)=>15*g+12),l=r.map((m)=>[...m].filter(([g])=>g%15>=10));for(let m=0;m<4;m++){let g=o.map((v)=>Q1([[new Map([[v,1]]),1],[r[n.indexOf(v)],-1]]));for(let[v,p]of l.entries())if(p.length)r[v]=Q1([[r[v],1],...p.map(([f,E])=>[g[Math.floor(f/15)],E*(1-0.12*(f%5-2)**2)])])}let c=Uint16Array.from(a.flatMap(([m,g,v,p])=>[m,g,v,m,v,p])),u=[],d=[],h=[];for(let m of r){for(let[g,v]of m)h.push(3*g),d.push(v);u.push(h.length)}return{end:u,coeff:d,node:h,index:c}}var xl;function D3({xyz:t,tri:e}){let n=0;for(let i=0;i<e.length;i+=3){let s=3*e[i],r=3*e[i+1],a=3*e[i+2];n+=t[s]*(t[r+1]*t[a+2]-t[r+2]*t[a+1])+t[s+1]*(t[r+2]*t[a]-t[r]*t[a+2])+t[s+2]*(t[r]*t[a+1]-t[r+1]*t[a])}return n}function yl(t,e,n,i){let s=n?0.5:0.6,r=n?Math.sqrt(0.75):0.8,a=1/0;for(let l=0;l<t.length;l+=3)a=Math.min(a,t[l]*s+t[l+1]*r);let o=a-i;for(let l=0;l<e.length;l+=3){let c=o-e[l]*s-e[l+1]*r;if(c<=0)continue;e[l]+=c*s,e[l+1]+=c*r}}function N3(t,e,n){let{end:i,coeff:s,node:r,index:a}=xl??=_l(t),o=new Float32Array(3*i.length),{xyz:l}=t;for(let d=0,h=0;d<i.length;d++){let m=0,g=0,v=0;for(;h<i[d];h++){let p=r[h],f=s[h];m+=f*l[p],g+=f*l[p+1],v+=f*l[p+2]}o[3*d]=m,o[3*d+1]=g,o[3*d+2]=v}if(n!==void 0)yl(l,o,e,n);let c={xyz:o,tri:a},u=D3(t)/D3(c);for(let d=2;d<o.length;d+=3)o[d]*=u;return c}var U3={seam:[3083,7440,246,7218,249,5880,245,5856,258,4935,244,5430,260,5368,243,4286,242,7133,254,6934,259,6645,1133,6788,1132,5694,241,3681,240,8757,239,8672,238,7584,250,9126,247,9026,3101,5943,1789,6673,1792,5486,1780,6609,1781,6909,1782,8710,1783,8990,2673,3961,2674,4159,1801,5014,1796,5071,1784,3688,1785,3784,1802,4057,1786,4160,1800,4746,1787,8178,1791,8163,1788,4934],weights:[[216,7949,7541,1279,5363,-4640,7028,707],[217,7978,7265,2499,5349,-10577,7820,-313],[218,7981,6773,3646,5276,-20188,7892,-2173],[219,7952,6086,4668,5127,-33181,6995,-4289],[220,7882,5214,5539,4892,-48569,5656,-6336],[221,7759,4194,6210,4585,-63608,4498,-8382],[222,7453,710,7200,3836,-97148,804,-8231],[223,7331,-301,7111,3755,-101817,-1013,-4317],[224,6989,-1000,6675,1817,-97372,-2257,-1139],[225,6789,-1572,6335,1802,-92712,-2996,1086],[226,6575,-2081,5933,1791,-86150,-3213,2489],[227,6385,-2515,5522,0,-78584,-3037,3151],[228,6458,-3060,5286,1860,-72714,-2744,3597],[229,6593,-3715,4966,1966,-64284,-2157,3674],[230,6684,-4390,4449,2066,-52790,-1522,3371],[231,6729,-4999,3768,2145,-40596,-1211,2847],[232,6734,-5495,2952,2196,-29597,-1336,2222],[233,6690,-5827,2040,2214,-21245,-1795,1568],[234,6603,-5985,1040,2204,-16010,-2290,891],[235,8356,-7048,3798,5513,-31671,-1099,2817],[236,8310,-7827,1322,5596,-13686,-3387,1116],[237,8316,-5526,5795,5163,-66433,-1359,4604],[238,1e4,8795,4759,6706,-19234,11392,-2245],[239,1e4,7891,6142,6539,-37882,9450,-5589],[240,1e4,6773,7357,6262,-62147,6827,-8114],[241,1e4,5469,8372,5898,-86476,5496,-11434],[242,1e4,-2455,9694,5179,-147186,-7625,6334],[243,1e4,-4017,9158,5509,-139554,-7471,8796],[244,1e4,-6773,7357,6262,-80557,-273,6054],[245,1e4,-8795,4759,6706,-28982,-7,3388],[246,1e4,-9864,1646,6799,-6836,-5264,1406],[247,1e4,9864,1646,6799,909,8605,2413],[248,8338,-7539,2601,5579,-20186,-2169,1944],[249,1e4,-9458,3247,6780,-14021,-2357,2248],[250,1e4,9458,3247,6780,-6642,10912,918],[251,8278,-2001,7839,4358,-116715,-4550,2673],[252,7994,-2710,7286,4352,-107514,-4670,4460],[253,7467,-2963,6555,2082,-94466,-3955,4361],[254,1e4,-826,9966,4989,-150915,-2364,-4371],[255,8308,-1312,8029,4281,-119282,-3323,-446],[256,7952,-3636,6776,4530,-95625,-3982,5259],[257,8351,-6366,4876,5376,-47716,-791,3721],[258,1e4,-7891,6142,6539,-51984,488,4586],[259,1e4,826,9966,4989,-135632,1620,-13904],[260,1e4,-5469,8372,5898,-110507,-3263,7422],[261,8221,-4583,6485,4882,-84392,-2730,5253],[335,3863,-3106,1671,0,0,0,0],[336,3893,-3506,580,0,0,0,0],[340,5200,-4305,2324,0,0,0,0],[341,5213,-4838,804,0,0,0,0],[342,4372,2691,3205,0,0,0,0],[343,9800,7734,6019,9616,-13259,3308,-1956],[344,9800,8619,4664,9861,-6732,3987,-786],[345,5867,5716,964,2033,0,0,0],[346,6249,4110,4570,1982,0,0,0],[347,1810,1232,1184,0,0,0,0],[351,9800,-809,9767,7337,-52820,-827,-1530],[364,9800,6637,7210,9209,-21752,2389,-2840],[374,9800,-2406,9500,7616,-51515,-2669,2217],[375,5164,-448,4864,0,0,0,0],[377,9800,5360,8204,8674,-30267,1924,-4002],[378,1271,-295,1094,0,0,0,0],[379,1274,-459,1034,0,0,0,0],[406,6123,4719,3755,2026,0,0,0],[407,6519,-544,6362,1697,0,0,0],[408,6528,-1578,6193,1755,0,0,0],[409,6532,-2572,5852,1852,0,0,0],[410,6534,-5620,3040,2218,0,0,0],[411,6537,-6306,1051,2260,0,0,0],[412,2552,-1250,1917,0,0,0,0],[432,1284,-1118,181,0,0,0,0],[433,1197,-937,488,0,0,0,0],[436,1760,700,1464,0,0,0,0],[437,944,-657,510,0,0,0,0],[443,5118,329,4839,0,0,0,0],[444,3768,192,3477,0,0,0,0],[445,2466,96,2239,0,0,0,0],[460,733,648,274,0,0,0,0],[461,5913,5512,1923,2038,0,0,0],[465,917,737,468,0,0,0,0],[466,3126,1394,2568,0,0,0,0],[476,1195,-706,786,0,0,0,0],[477,3859,-2388,2596,0,0,0,0],[478,5197,-3314,3599,0,0,0,0],[479,6532,-4328,4700,2075,0,0,0],[488,9800,9666,1613,9998,318,3012,845],[501,6352,3358,5260,1907,0,0,0],[502,4687,2296,3840,0,0,0,0],[503,3966,2900,2469,0,0,0,0],[504,3575,2977,1740,0,0,0,0],[505,3141,3005,518,0,0,0,0],[515,6003,5184,2860,2041,0,0,0],[516,6536,-6045,2074,2248,0,0,0],[517,5207,-4635,1586,0,0,0,0],[518,3881,-3354,1142,0,0,0,0],[519,1263,-1057,351,0,0,0,0],[522,3301,3000,1102,0,0,0,0],[523,9800,9269,3182,9970,-2325,3819,321],[524,2599,1465,1951,0,0,0,0],[525,1095,546,855,0,0,0,0],[532,6532,-5042,3923,2161,0,0,0],[533,5195,-3860,3001,0,0,0,0],[534,3851,-2777,2158,0,0,0,0],[590,9800,-3937,8975,8101,-48844,-2615,3079],[591,9800,-6637,7210,9209,-28195,-96,2119],[592,9800,-7734,6019,9616,-18194,171,1605],[593,9800,-8619,4664,9861,-10144,-2,1186],[594,9800,-9269,3182,9970,-4907,-825,787],[595,9800,-9666,1613,9998,-2393,-1842,492],[596,1258,-605,936,0,0,0,0],[639,6502,500,6353,1692,0,0,0],[640,9800,809,9767,7337,-47471,567,-4867],[749,676,237,572,0,0,0,0],[753,1216,36,1094,0,0,0,0],[756,2527,-243,2273,0,0,0,0],[757,1254,-125,1116,0,0,0,0],[760,3831,-350,3512,0,0,0,0],[761,2557,-594,2227,0,0,0,0],[762,3863,-902,3432,0,0,0,0],[763,5188,-1227,4744,0,0,0,0],[764,2565,-936,2106,0,0,0,0],[765,3874,-1439,3247,0,0,0,0],[766,5199,-1980,4485,0,0,0,0],[767,3871,-1940,2965,0,0,0,0],[768,5200,-2683,4100,0,0,0,0],[769,6533,-3497,5350,1966,0,0,0],[770,9800,-5360,8204,8674,-38678,-1142,2598],[827,2582,-2276,373,0,0,0,0],[828,2562,-2168,731,0,0,0,0],[829,2522,-1988,1060,0,0,0,0],[830,2481,-1751,1359,0,0,0,0],[831,2518,-1521,1662,0,0,0,0],[872,2845,-236,2656,0,-37220,-482,-1129],[873,2416,185,2253,0,-30159,116,-1961],[874,3415,2096,2341,0,-22507,2305,-2772],[875,2351,-519,2122,0,-30051,-722,-51],[876,3434,-2753,1261,0,-15945,-908,949],[877,3145,-1650,2333,0,-31002,-1079,1372],[878,3677,3232,883,0,-6904,3276,-345],[879,3713,2878,1805,0,-14197,3134,-1588],[880,2878,-1026,2450,0,-34351,-1091,790],[887,3285,-2245,1884,0,-23169,-874,1322],[888,5089,-3323,3255,0,-39646,-1321,2349],[889,4845,-4251,797,0,-14770,-1524,683],[890,5010,-2819,3656,0,-47485,-1634,2485],[891,5137,-3734,2796,0,-32226,-1169,2064],[892,5155,-4106,2190,0,-24673,-1210,1645],[893,5904,5423,981,1978,-6701,5260,92],[894,5972,5284,1808,1986,-10739,5528,-650],[895,5985,4933,2663,1958,-17711,5467,-1874],[896,5939,4465,3332,1900,-25706,4995,-3136],[897,5802,3787,3921,1793,-35408,4170,-4493],[898,5576,3060,4258,1658,-43300,3353,-5497],[899,4970,477,4694,1303,-62822,408,-4665],[900,5381,-757,5065,0,-72730,-1502,-1087],[901,5351,-1199,4932,0,-71187,-2015,353],[902,5189,-1573,4636,0,-66528,-2202,1364],[903,4933,-2370,3919,0,-53301,-1909,2376],[904,5169,-202,4917,1347,-69071,-643,-2845],[905,4899,-1896,4175,0,-58789,-2083,1947],[906,4133,-632,3845,0,-54793,-1122,-742],[907,3998,-884,3648,0,-52133,-1353,61],[908,4072,-1173,3625,0,-51678,-1567,743],[909,803,-658,230,0,-3429,-225,178],[922,5089,-4293,1574,0,-19195,-1377,1215],[938,2949,-2513,561,0,-10576,-875,467],[940,8500,8384,1399,9098,82,774,217],[941,8500,8039,2760,9073,-598,982,83],[942,8500,7476,4046,8974,-1731,1025,-202],[943,8500,6708,5221,8750,-3409,851,-503],[944,8500,5757,6254,8380,-5593,614,-730],[945,8500,4649,7116,7893,-7783,495,-1029],[946,8500,702,8471,6676,-12207,146,-1251],[947,8500,-702,8471,6676,-13582,-213,-393],[948,8500,-2087,8240,6930,-13247,-686,570],[949,8500,-3414,7784,7372,-12560,-672,792],[950,8500,-4649,7116,7893,-9946,-294,668],[951,8500,-5757,6254,8380,-7250,-25,545],[952,8500,-6708,5221,8750,-4679,44,413],[953,8500,-7476,4046,8974,-2608,-1,305],[954,8500,-8039,2760,9073,-1262,-212,202],[955,8500,-8384,1399,9098,-615,-474,127],[1132,1e4,4017,9158,5509,-105472,4718,-15739],[1133,1e4,2455,9694,5179,-120773,3666,-17652],[1134,3456,1112,3020,0,0,0,0],[1135,3654,693,3318,0,0,0,0],[1136,6425,2485,5797,1817,0,0,0],[1137,6473,1521,6164,1737,0,0,0],[1138,4901,1741,4330,0,0,0,0],[1139,5036,1071,4662,0,0,0,0],[1140,8500,3414,7784,7372,-9493,425,-1417],[1141,8500,2087,8240,6930,-10870,330,-1589],[1146,1900,475,1700,0,-21138,515,-2015],[1147,2365,1056,1908,0,-21162,1169,-2464],[1150,5103,2102,4318,1445,-48968,2353,-5941],[1151,4881,1231,4445,1318,-55322,1399,-5745],[1152,9800,3937,8975,8101,-36915,1651,-5509],[1153,9800,2406,9500,7616,-42270,1283,-6178],[1154,2142,618,1867,0,0,0,0],[1155,2352,396,2111,0,0,0,0],[1162,7591,3045,6676,4242,-76402,3475,-10105],[1163,7487,1860,7008,3977,-87531,2326,-10380],[1174,995,259,868,0,0,0,0],[1175,1142,174,1019,0,0,0,0],[1758,7949,7541,-1279,5363,-3644,6820,908],[1759,7978,7265,-2499,5349,-8979,7553,1854],[1760,7981,6773,-3646,5276,-18431,7733,3647],[1761,7952,6086,-4668,5127,-31590,6990,5806],[1762,7882,5214,-5539,4892,-47312,5701,8009],[1763,7759,4194,-6210,4585,-62696,4463,10181],[1764,7453,710,-7200,3836,-96728,677,9710],[1765,7331,-301,-7111,3755,-101456,-1089,5632],[1766,6989,-1000,-6675,1817,-97079,-2287,2315],[1767,6789,-1572,-6335,1802,-92480,-2981,-2],[1768,6575,-2081,-5933,1791,-85991,-3145,-1503],[1769,6385,-2515,-5522,0,-78506,-2917,-2261],[1770,6458,-3060,-5286,1860,-72730,-2565,-2779],[1771,6593,-3715,-4966,1966,-64435,-1915,-2947],[1772,6684,-4390,-4449,2066,-53102,-1243,-2756],[1773,6729,-4999,-3768,2145,-41044,-934,-2335],[1774,6734,-5495,-2952,2196,-30092,-1101,-1782],[1775,6690,-5827,-2040,2214,-21659,-1630,-1159],[1776,6603,-5985,-1040,2204,-16240,-2207,-492],[1777,8356,-7048,-3798,5513,-32498,-760,-2345],[1778,8310,-7827,-1322,5596,-14047,-3283,-630],[1779,8316,-5526,-5795,5163,-66866,-945,-3858],[1780,1e4,8795,-4759,6706,-16499,11122,3915],[1781,1e4,7891,-6142,6539,-35594,9598,7308],[1782,1e4,6773,-7357,6262,-60529,7091,10265],[1783,1e4,5469,-8372,5898,-85450,5441,13973],[1784,1e4,-2455,-9694,5179,-146773,-7696,-4688],[1785,1e4,-4017,-9158,5509,-139271,-7297,-7306],[1786,1e4,-6773,-7357,6262,-81102,352,-5192],[1787,1e4,-8795,-4759,6706,-30460,486,-3000],[1788,1e4,-9864,-1646,6799,-7365,-5161,-828],[1789,1e4,9864,-1646,6799,2769,8118,-265],[1790,8338,-7539,-2601,5579,-20862,-1946,-1481],[1791,1e4,-9458,-3247,6780,-15114,-2078,-1747],[1792,1e4,9458,-3247,6780,-3938,10315,984],[1793,8278,-2001,-7839,4358,-116412,-4548,-1345],[1794,7994,-2710,-7286,4352,-107306,-4580,-3259],[1795,7467,-2963,-6555,2082,-94352,-3812,-3308],[1796,1e4,-826,-9966,4989,-150418,-2450,6057],[1797,8308,-1312,-8029,4281,-118926,-3364,1828],[1798,7952,-3636,-6776,4530,-95581,-3764,-4206],[1799,8351,-6366,-4876,5376,-48422,-382,-3147],[1800,1e4,-7891,-6142,6539,-53095,1093,-4019],[1801,1e4,826,-9966,4989,-135095,1394,15880],[1802,1e4,-5469,-8372,5898,-110598,-2730,-6236],[1803,8221,-4583,-6485,4882,-84548,-2384,-4323],[1877,3863,-3106,-1671,0,0,0,0],[1878,3893,-3506,-580,0,0,0,0],[1882,5200,-4305,-2324,0,0,0,0],[1883,5213,-4838,-804,0,0,0,0],[1884,4372,2691,-3205,0,0,0,0],[1885,9800,7734,-6019,9616,-12458,3359,2558],[1886,9800,8619,-4664,9861,-5775,3893,1370],[1887,5867,5716,-964,2033,0,0,0],[1888,6249,4110,-4570,1982,0,0,0],[1889,1810,1232,-1184,0,0,0,0],[1893,9800,-809,-9767,7337,-52646,-857,2120],[1906,9800,6637,-7210,9209,-21185,2482,3593],[1916,9800,-2406,-9500,7616,-51371,-2693,-1641],[1917,5164,-448,-4864,0,0,0,0],[1919,9800,5360,-8204,8674,-29907,1904,4891],[1920,1271,-295,-1094,0,0,0,0],[1921,1274,-459,-1034,0,0,0,0],[1948,6123,4719,-3755,2026,0,0,0],[1949,6519,-544,-6362,1697,0,0,0],[1950,6528,-1578,-6193,1755,0,0,0],[1951,6532,-2572,-5852,1852,0,0,0],[1952,6534,-5620,-3040,2218,0,0,0],[1953,6537,-6306,-1051,2260,0,0,0],[1954,2552,-1250,-1917,0,0,0,0],[1974,1284,-1118,-181,0,0,0,0],[1975,1197,-937,-488,0,0,0,0],[1978,1760,700,-1464,0,0,0,0],[1979,944,-657,-510,0,0,0,0],[1985,5118,329,-4839,0,0,0,0],[1986,3768,192,-3477,0,0,0,0],[1987,2466,96,-2239,0,0,0,0],[2002,733,648,-274,0,0,0,0],[2003,5913,5512,-1923,2038,0,0,0],[2007,917,737,-468,0,0,0,0],[2008,3126,1394,-2568,0,0,0,0],[2018,1195,-706,-786,0,0,0,0],[2019,3859,-2388,-2596,0,0,0,0],[2020,5197,-3314,-3599,0,0,0,0],[2021,6532,-4328,-4700,2075,0,0,0],[2030,9800,9666,-1613,9998,969,2841,-93],[2043,6352,3358,-5260,1907,0,0,0],[2044,4687,2296,-3840,0,0,0,0],[2045,3966,2900,-2469,0,0,0,0],[2046,3575,2977,-1740,0,0,0,0],[2047,3141,3005,-518,0,0,0,0],[2057,6003,5184,-2860,2041,0,0,0],[2058,6536,-6045,-2074,2248,0,0,0],[2059,5207,-4635,-1586,0,0,0,0],[2060,3881,-3354,-1142,0,0,0,0],[2061,1263,-1057,-351,0,0,0,0],[2064,3301,3000,-1102,0,0,0,0],[2065,9800,9269,-3182,9970,-1378,3610,344],[2066,2599,1465,-1951,0,0,0,0],[2067,1095,546,-855,0,0,0,0],[2074,6532,-5042,-3923,2161,0,0,0],[2075,5195,-3860,-3001,0,0,0,0],[2076,3851,-2777,-2158,0,0,0,0],[2132,9800,-3937,-8975,8101,-48745,-2554,-2557],[2133,9800,-6637,-7210,9209,-28386,123,-1817],[2134,9800,-7734,-6019,9616,-18583,383,-1407],[2135,9800,-8619,-4664,9861,-10661,170,-1050],[2136,9800,-9269,-3182,9970,-5290,-727,-612],[2137,9800,-9666,-1613,9998,-2578,-1806,-290],[2138,1258,-605,-936,0,0,0,0],[2181,6502,500,-6353,1692,0,0,0],[2182,9800,809,-9767,7337,-47283,488,5558],[2291,676,237,-572,0,0,0,0],[2295,1216,36,-1094,0,0,0,0],[2298,2527,-243,-2273,0,0,0,0],[2299,1254,-125,-1116,0,0,0,0],[2302,3831,-350,-3512,0,0,0,0],[2303,2557,-594,-2227,0,0,0,0],[2304,3863,-902,-3432,0,0,0,0],[2305,5188,-1227,-4744,0,0,0,0],[2306,2565,-936,-2106,0,0,0,0],[2307,3874,-1439,-3247,0,0,0,0],[2308,5199,-1980,-4485,0,0,0,0],[2309,3871,-1940,-2965,0,0,0,0],[2310,5200,-2683,-4100,0,0,0,0],[2311,6533,-3497,-5350,1966,0,0,0],[2312,9800,-5360,-8204,8674,-38709,-956,-2183],[2369,2582,-2276,-373,0,0,0,0],[2370,2562,-2168,-731,0,0,0,0],[2371,2522,-1988,-1060,0,0,0,0],[2372,2481,-1751,-1359,0,0,0,0],[2373,2518,-1521,-1662,0,0,0,0],[2414,2845,-236,-2656,0,-37095,-495,1628],[2415,2416,185,-2253,0,-30019,89,2429],[2416,3415,2096,-2341,0,-22028,2282,3499],[2417,2351,-519,-2122,0,-29982,-712,424],[2418,3434,-2753,-1261,0,-16105,-821,-704],[2419,3145,-1650,-2333,0,-31050,-991,-1009],[2420,3677,3232,-883,0,-6493,3226,1074],[2421,3713,2878,-1805,0,-13595,3093,2328],[2422,2878,-1026,-2450,0,-34315,-1048,-383],[2429,3285,-2245,-1884,0,-23308,-767,-1030],[2430,5089,-3323,-3255,0,-39860,-1134,-1873],[2431,4845,-4251,-797,0,-14912,-1463,-377],[2432,5010,-2819,-3656,0,-47601,-1469,-1935],[2433,5137,-3734,-2796,0,-32507,-984,-1649],[2434,5155,-4106,-2190,0,-24975,-1051,-1281],[2435,5904,5423,-981,1978,-6115,5163,1088],[2436,5972,5284,-1808,1986,-9792,5400,1819],[2437,5985,4933,-2663,1958,-16604,5374,3030],[2438,5939,4465,-3332,1900,-24641,4955,4312],[2439,5802,3787,-3921,1793,-34515,4155,5715],[2440,5576,3060,-4258,1658,-42600,3319,6732],[2441,4970,477,-4694,1303,-62531,340,5644],[2442,5381,-757,-5065,0,-72513,-1517,1995],[2443,5351,-1199,-4932,0,-71013,-1998,501],[2444,5189,-1573,-4636,0,-66409,-2150,-585],[2445,4933,-2370,-3919,0,-53332,-1779,-1765],[2446,5169,-202,-4917,1347,-68821,-687,3778],[2447,4899,-1896,-4175,0,-58738,-1995,-1269],[2448,4133,-632,-3845,0,-54635,-1127,1433],[2449,3998,-884,-3648,0,-52008,-1337,576],[2450,4072,-1173,-3625,0,-51584,-1530,-128],[2451,803,-658,-230,0,-3458,-210,-122],[2464,5089,-4293,-1574,0,-19452,-1258,-882],[2480,2949,-2513,-561,0,-10658,-834,-273],[2482,8500,8384,-1399,9098,249,731,-24],[2483,8500,8039,-2760,9073,-354,928,89],[2484,8500,7476,-4046,8974,-1485,1001,352],[2485,8500,6708,-5221,8750,-3203,864,658],[2486,8500,5757,-6254,8380,-5448,638,924],[2487,8500,4649,-7116,7893,-7690,490,1258],[2488,8500,702,-8471,6676,-12159,125,1429],[2489,8500,-702,-8471,6676,-13538,-220,545],[2490,8500,-2087,-8240,6930,-13210,-693,-422],[2491,8500,-3414,-7784,7372,-12534,-657,-658],[2492,8500,-4649,-7116,7893,-9954,-246,-561],[2493,8500,-5757,-6254,8380,-7299,32,-467],[2494,8500,-6708,-5221,8750,-4779,98,-362],[2495,8500,-7476,-4046,8974,-2741,44,-270],[2496,8500,-8039,-2760,9073,-1360,-187,-157],[2497,8500,-8384,-1399,9098,-663,-464,-75],[2673,1e4,4017,-9158,5509,-104772,4482,18262],[2674,1e4,2455,-9694,5179,-120218,3409,19928],[2675,3456,1112,-3020,0,0,0,0],[2676,3654,693,-3318,0,0,0,0],[2677,6425,2485,-5797,1817,0,0,0],[2678,6473,1521,-6164,1737,0,0,0],[2679,4901,1741,-4330,0,0,0,0],[2680,5036,1071,-4662,0,0,0,0],[2681,8500,3414,-7784,7372,-9429,403,1644],[2682,8500,2087,-8240,6930,-10820,307,1793],[2687,1900,475,-1700,0,-20992,490,2414],[2688,2365,1056,-1908,0,-20910,1144,2981],[2691,5103,2102,-4318,1445,-48476,2292,7083],[2692,4881,1231,-4445,1318,-54964,1324,6790],[2693,9800,3937,-8975,8101,-36670,1569,6392],[2694,9800,2406,-9500,7616,-42076,1193,6975],[2695,2142,618,-1867,0,0,0,0],[2696,2352,396,-2111,0,0,0,0],[2703,7591,3045,-6676,4242,-75750,3357,11882],[2704,7487,1860,-7008,3977,-87033,2182,12026],[2715,995,259,-868,0,0,0,0],[2716,1142,174,-1019,0,0,0,0],[3076,1289,-1137,0,0,0,0,0],[3077,2588,-2312,0,0,0,0,0],[3078,3898,-3558,0,0,0,0,0],[3079,5216,-4907,0,0,0,0,0],[3080,6538,-6393,0,2263,0,0,0],[3081,8500,-8500,0,9100,-453,-588,29],[3082,9800,-9800,0,1e4,-1760,-2286,111],[3083,1e4,-1e4,0,6800,-5028,-6531,319],[3084,8296,-7921,0,5597,-11742,-3892,250],[3085,6561,-6028,0,2195,-14298,-2478,199],[3086,4733,-4215,0,0,-13164,-1568,148],[3087,2654,-2309,0,0,-8555,-817,85],[3098,3192,2891,0,0,-4220,2791,319],[3099,5741,5346,0,1928,-4884,4938,579],[3100,7915,7612,0,5350,-2266,6437,812],[3101,1e4,1e4,0,6800,4115,6698,1036],[3102,9800,9800,0,1e4,1440,2344,363],[3103,8500,8500,0,9100,370,603,93],[3104,5866,5797,0,2035,0,0,0],[3105,3214,3123,0,0,0,0,0],[3106,823,795,0,0,0,0,0],[3256,2807,1486,-2111,0,-21635,1615,3269],[3257,4078,-211,3847,535,-53863,-556,-2025],[3263,4531,2563,-3347,678,-33004,2787,5185],[3280,9400,-7418,5774,9616,-9357,88,825],[3296,9400,-8891,-3052,9970,-2721,-374,-315],[3325,1275,-378,-1069,0,0,0,0],[3334,9092,-2220,-8697,4755,-130384,-5774,-2560],[3338,6723,-5687,2509,2211,-25061,-1540,1899],[3342,4014,-1521,3406,0,-47804,-1620,1396],[3351,7511,-6660,2310,3748,-21218,-1993,1757],[3356,9800,3182,9269,7839,-39672,1496,-6034],[3358,793,508,-544,0,0,0,0],[3375,2625,0,2460,0,-33758,-150,-1647],[3389,8500,-8240,-2087,9091,-936,-333,-115],[3390,6459,-2299,-5712,891,-82099,-3053,-1939],[3392,635,-147,-545,0,0,0,0],[3412,7200,-7200,0,5000,0,0,0],[3417,8500,-8471,-702,9100,-508,-554,-26],[3424,5866,-3079,4708,882,0,0,0],[3431,6881,-1290,6503,1806,-95138,-2682,57],[3435,5836,4111,3619,1837,-30314,4566,-3799],[3450,9800,1613,9666,7444,-44860,978,-5803],[3461,9168,-8470,2913,6173,-17892,-2303,2117],[3465,4533,4438,0,785,0,0,0],[3471,7977,6457,-4177,5216,-24599,7473,4713],[3475,4523,-1062,-4073,0,0,0,0],[3488,8500,5221,6708,8147,-6727,541,-863],[3497,1221,-270,-1098,0,-15460,-358,232],[3503,1e4,9458,-3247,9372,-2560,6705,640],[3504,5865,5776,483,2034,0,0,0],[3505,9400,5141,7869,8674,-15566,989,-2058],[3509,6533,-3045,5620,1908,0,0,0],[3510,6530,-2082,6043,1799,0,0,0],[3520,7972,7435,1898,5366,-7161,7473,330],[3522,1156,69,1077,0,-14470,29,-881],[3530,6452,2012,6002,1774,0,0,0],[3562,4521,4359,745,782,0,0,0],[3565,3189,3087,258,0,0,0,0],[3567,4047,-739,-3735,0,-53193,-1222,1036],[3568,8500,0,-8500,6643,-12833,-10,1036],[3588,9800,4664,8619,8385,-33830,1784,-4770],[3592,6538,-6371,-527,2262,0,0,0],[3611,9800,-9500,-2406,9990,-3641,-1296,-445],[3618,8500,-7116,4649,8880,-3563,39,357],[3621,343,-3,321,0,-4400,-23,-206],[3627,606,17,544,0,0,0,0],[3630,9800,-8204,5360,9758,-13854,151,1389],[3631,5082,707,-4770,0,0,0,0],[3638,1370,-109,1274,0,-17779,-218,-555],[3652,3266,-721,-2965,0,-42079,-1040,533],[3659,9400,-8267,4474,9861,-5217,-1,610],[3661,9400,-9272,-1547,9998,-1326,-929,-149],[3668,7200,-7102,-1185,4999,0,0,0],[3681,1e4,6142,7891,6088,-74745,6011,-9589],[3684,1e4,5469,8372,8153,-56210,3573,-7432],[3686,2307,1887,1146,0,0,0,0],[3688,1e4,-3247,-9458,5331,-143716,-7855,-7459],[3697,5202,-4279,-1915,0,-22258,-1157,-1103],[3708,1e4,-9458,3247,9372,-9114,-1532,1462],[3716,8178,-2392,-7609,4377,-112786,-4740,-2634],[3728,636,-228,-515,0,0,0,0],[3729,3694,-479,3442,0,-48794,-875,-943],[3736,3437,3005,1416,0,0,0,0],[3745,5734,-5110,915,953,-15781,-1882,785],[3746,4740,3058,3174,730,-29187,3367,-3650],[3747,4531,2563,3347,678,-33593,2816,-4198],[3748,1612,1005,1075,0,-10304,1103,-1253],[3756,6646,-5924,1548,2210,-18207,-2061,1232],[3760,3175,2973,796,0,0,0,0],[3765,8500,1399,-8384,6774,-11487,229,1684],[3769,9800,-9767,-809,1e4,-1976,-2155,-100],[3779,6537,-6197,-1568,2256,0,0,0],[3784,1e4,-4759,-8795,5702,-124579,-5109,-6625],[3786,2412,1019,-1993,0,0,0,0],[3794,6393,-2766,-5393,907,-75616,-2768,-2547],[3800,3922,-3390,684,0,-13036,-1194,579],[3808,8817,-3195,-8059,4817,-120055,-5631,-4808],[3810,6535,-5853,-2565,2236,0,0,0],[3813,1978,1776,-682,0,0,0,0],[3816,1637,1470,0,0,-2396,1433,163],[3838,9400,-9400,0,1e4,-905,-1176,57],[3849,8746,2156,-8325,4594,-103455,2718,15484],[3853,9173,-7105,5488,5946,-50352,-284,4168],[3859,1e4,-7891,6142,9039,-33790,317,2981],[3865,6690,-1839,6146,1798,-89739,-3174,1906],[3868,5795,3491,4188,1758,-40243,3822,-5127],[3894,1e4,-5469,-8372,8153,-71889,-1775,-4053],[3895,5116,-3906,-2485,0,-28413,-985,-1465],[3901,2574,-2231,-555,0,0,0,0],[3904,1917,-694,-1564,0,0,0,0],[3911,4437,256,-4141,0,0,0,0],[3918,7919,5668,-5123,5017,-39269,6366,6904],[3929,2891,1462,-2280,0,0,0,0],[3936,4314,-3575,-1394,0,-17820,-1060,-777],[3942,7460,-6887,-1176,3750,-15641,-2683,-558],[3945,5657,2100,5043,803,0,0,0],[3948,3225,-2685,-885,0,-13023,-848,-472],[3952,1945,1882,0,0,0,0,0],[3961,1e4,3247,-9458,5331,-112740,4019,19653],[3967,1901,-922,-1419,0,0,0,0],[3969,1236,-664,-869,0,0,0,0],[3973,674,650,-35,0,0,0,0],[3974,7200,-6810,-2338,4985,0,0,0],[3981,1912,-443,1653,0,0,0,0],[3983,7200,-6332,3427,4931,0,0,0],[3989,7979,7041,3083,5318,-14922,7978,-1172],[3990,8988,8332,2863,6057,-9154,9216,152],[3993,4961,-4278,1193,0,-16706,-1457,952],[3999,3207,-747,2818,0,0,0,0],[4000,5880,-5039,1793,969,-20494,-1588,1385],[4012,3850,-627,3486,0,0,0,0],[4013,5015,-3051,3443,0,-43356,-1457,2423],[4019,4659,-679,-4356,0,-62066,-1275,1693],[4043,8500,-7784,3414,9036,-1841,-89,251],[4057,1e4,-6142,-7891,6088,-95963,-859,-5753],[4068,8500,2760,-8039,7134,-10147,362,1769],[4070,2561,-1097,-2020,0,0,0,0],[4078,5867,-4946,-2673,989,0,0,0],[4080,1269,-536,-990,0,0,0,0],[4096,1680,1599,275,0,0,0,0],[4099,7200,4876,5297,4604,0,0,0],[4102,674,650,35,0,0,0,0],[4103,2178,340,2004,0,-26003,335,-2085],[4104,6533,-5349,-3493,2193,0,0,0],[4113,4364,-3459,-1796,0,-21412,-956,-1031],[4120,9400,-8891,3052,9970,-2524,-424,405],[4134,9800,-8975,3937,9930,-7158,-345,977],[4146,7275,-2367,-6600,2969,-96368,-3789,-2230],[4154,8500,-1399,-8384,6774,-13383,-572,-11],[4159,1e4,1646,-9864,5062,-127633,2545,18711],[4160,1e4,-7357,-6773,6414,-66633,935,-4589],[4176,2241,1393,-1583,0,0,0,0],[4207,4012,-1040,-3612,0,-51476,-1446,164],[4209,9400,776,9368,7337,-24414,292,-2503],[4217,5875,-5553,-924,1011,0,0,0],[4249,9800,-9767,809,1e4,-1885,-2171,315],[4267,9800,-9500,2406,9990,-3358,-1360,637],[4280,8802,-3843,7730,4953,-112112,-5134,6516],[4286,1e4,-3247,9458,5331,-144091,-7873,9053],[4290,3871,-1174,-3352,0,0,0,0],[4291,9153,-6132,-6548,5703,-74003,-487,-4500],[4293,8280,-5063,-6175,5031,-76083,-1581,-4138],[4303,5323,2580,-4289,1546,-45550,2800,6970],[4325,4667,-1037,-4279,0,-61285,-1642,572],[4330,5871,-5322,-1823,1004,0,0,0],[4332,625,-299,-464,0,0,0,0],[4334,5387,-987,-5024,0,-72243,-1798,1208],[4339,6533,-3382,-5153,1913,-69097,-2274,-2916],[4340,9089,-5018,-7376,5380,-96760,-2615,-5208],[4343,5204,-4486,-1962,0,0,0,0],[4346,7526,2451,6856,4095,-82115,2935,-10506],[4351,5197,-4096,-2671,0,0,0,0],[4360,1e4,-1e4,0,9400,-3268,-4245,207],[4374,6655,3608,-5208,2956,-52413,3889,8389],[4380,6538,-6371,527,2262,0,0,0],[4393,1921,-1616,-409,0,-7384,-530,-204],[4397,5857,-1398,5449,798,0,0,0],[4398,1931,-1690,276,0,0,0,0],[4400,5187,-3586,3082,0,-36405,-1235,2257],[4414,5802,-3273,-4293,866,-55751,-1691,-2406],[4427,3236,-2881,474,0,0,0,0],[4429,9400,-9272,1547,9998,-1231,-948,253],[4430,7526,-1782,7070,2985,-104333,-3676,1740],[4431,793,508,544,0,0,0,0],[4432,1324,983,778,0,0,0,0],[4435,6941,5254,3987,3341,-29701,5949,-3716],[4440,9092,-2220,8697,4755,-130736,-5753,4031],[4441,1275,-378,1069,0,0,0,0],[4456,3311,1274,-2815,0,0,0,0],[4457,5082,707,4770,0,0,0,0],[4460,4523,-1062,4073,0,0,0,0],[4469,7977,6457,4177,5216,-26306,7550,-3234],[4473,7009,-2774,-6111,978,-87459,-3402,-2823],[4479,4616,4246,-1514,793,0,0,0],[4497,2502,-71,-2267,0,0,0,0],[4504,7707,-2886,-6875,3192,-100013,-4160,-3364],[4506,7395,-4150,-5689,3302,-73909,-2145,-3578],[4508,2544,-2087,-900,0,0,0,0],[4509,3110,139,-2845,0,0,0,0],[4529,4545,4172,0,761,-4980,3953,456],[4550,5785,5368,-497,1941,-5126,4987,811],[4557,6459,-2299,5712,891,-82218,-3148,2874],[4569,4182,-2324,-3035,0,-39737,-1246,-1504],[4578,4799,4069,2303,811,0,0,0],[4586,635,-147,545,0,0,0,0],[4597,3704,331,3472,488,-46407,249,-3232],[4606,5059,127,4810,1319,-66175,-121,-3802],[4607,5677,-2221,4870,0,-68912,-2548,2524],[4609,1e4,826,9966,6896,-88161,1053,-9038],[4615,3217,-1183,-2666,0,0,0,0],[4622,7833,4725,-5906,4749,-55261,5061,9114],[4626,2263,520,2006,0,0,0,0],[4640,9176,-7895,-4263,6099,-32191,-305,-2655],[4643,365,-261,-187,0,0,0,0],[4644,8500,-8240,2087,9091,-864,-350,164],[4660,1887,-185,-1687,0,0,0,0],[4669,5864,-4436,-3451,963,0,0,0],[4672,1950,684,1670,0,-19679,758,-2124],[4683,1114,-715,-676,0,0,0,0],[4707,5211,-4753,-1199,0,0,0,0],[4713,483,122,-422,0,0,0,0],[4720,8500,-2760,-8039,7134,-12934,-707,-671],[4734,3778,1605,-3129,539,-34811,1743,4988],[4746,1e4,-8372,-5469,6636,-40952,996,-3524],[4749,2462,-704,2168,0,-30628,-861,322],[4750,8500,-8471,702,9100,-485,-558,81],[4757,4047,-739,3735,0,-53336,-1226,-373],[4764,1e4,9458,3247,9372,-4317,7093,597],[4773,8350,-7319,3212,5554,-25302,-1563,2374],[4774,1221,-270,1098,0,-15495,-364,-39],[4780,8356,-6729,4354,5453,-39205,-836,3266],[4785,2456,-381,2259,0,-31905,-611,-475],[4795,9800,8975,3937,9930,-4285,4011,-195],[4797,6304,3751,-4933,1948,0,0,0],[4798,1265,-210,-1110,0,0,0,0],[4801,2807,1486,2111,0,-21979,1639,-2661],[4809,9800,9500,2406,9990,-803,3462,702],[4817,7540,-6250,3361,3708,-31076,-1284,2519],[4819,1178,440,-988,0,0,0,0],[4821,7200,6810,-2338,4985,0,0,0],[4825,1800,959,-1377,0,0,0,0],[4832,1470,660,-1188,0,0,0,0],[4834,4977,1418,4516,0,0,0,0],[4838,2094,-1674,-739,0,-9908,-518,-404],[4844,3266,-721,2965,0,-42178,-1054,-14],[4870,2418,253,-2188,0,0,0,0],[4874,8500,0,8500,6643,-12881,6,-872],[4878,270,89,-230,0,0,0,0],[4886,5750,1288,5392,781,0,0,0],[4889,867,267,-745,0,0,0,0],[4890,5955,5365,-2396,2042,0,0,0],[4895,614,336,-462,0,0,0,0],[4897,9400,8891,-3052,9970,-709,1857,177],[4902,8500,8240,-2087,9091,11,836,5],[4918,626,-63,-555,0,0,0,0],[4927,7200,-7102,1185,4999,0,0,0],[4930,1979,682,1688,0,0,0,0],[4933,3175,-298,2880,0,0,0,0],[4934,1e4,-9966,-826,6800,-5646,-6156,-285],[4935,1e4,-7357,6773,6414,-65813,312,5299],[4938,5867,-4946,2673,989,0,0,0],[4939,2412,1019,1993,0,0,0,0],[4945,2545,-418,2260,0,0,0,0],[4961,9150,-8932,0,6198,-8918,-4986,280],[4965,1736,276,-1553,0,0,0,0],[4975,8300,-7898,-664,5597,-12358,-3721,-195],[4981,9400,-5141,-7869,8674,-19908,-491,-1122],[4989,390,152,-324,0,0,0,0],[4993,4872,4404,-888,813,-6382,4274,1062],[5014,1e4,0,-1e4,4964,-142591,-115,11514],[5018,6850,6477,0,3461,-3996,5775,696],[5035,8500,4046,7476,7630,-8699,459,-1227],[5042,8500,-1399,8384,6774,-13423,-563,160],[5057,1e4,-4017,-9158,7615,-90526,-4743,-4749],[5064,7200,-1767,6980,3808,0,0,0],[5071,1e4,-1646,-9864,5062,-148695,-6360,-118],[5084,1269,-536,990,0,0,0,0],[5107,3292,2961,-382,0,-4659,2876,616],[5108,6533,-5349,3493,2193,0,0,0],[5119,2574,-2231,555,0,0,0,0],[5120,5116,-3906,2485,0,-28116,-1158,1849],[5125,8817,-3195,8059,4817,-120293,-5745,6129],[5126,1917,-694,1564,0,0,0,0],[5128,4437,256,4141,0,0,0,0],[5135,7919,5668,5123,5017,-40703,6328,-5318],[5136,8178,-2392,7609,4377,-113047,-4783,3908],[5143,2563,-767,2175,0,0,0,0],[5147,2991,534,-2699,0,0,0,0],[5148,1236,-664,869,0,0,0,0],[5152,1901,-922,1419,0,0,0,0],[5159,5938,-4781,2565,964,-27431,-1301,1931],[5163,1e4,4017,9158,7615,-68557,3067,-10231],[5172,4336,873,-3972,0,0,0,0],[5175,2561,-1097,2020,0,0,0,0],[5177,4903,844,-4567,1301,-58786,842,6337],[5183,4945,1649,-4361,1366,-51515,1801,7028],[5194,644,-566,0,0,0,0,0],[5206,5195,-3599,-3311,0,0,0,0],[5210,1288,-1132,91,0,0,0,0],[5229,7200,-6810,2338,4985,0,0,0],[5252,9400,6366,6916,9209,-11187,1229,-1460],[5258,4525,-3308,-2571,0,0,0,0],[5270,9156,-8817,-1478,6195,-11328,-4075,-714],[5272,9400,-2308,-9112,7616,-26419,-1385,-844],[5279,6061,4969,-3314,2037,0,0,0],[5280,3465,2048,-2563,0,0,0,0],[5287,4543,2516,-3539,0,0,0,0],[5305,5511,2810,-4532,825,0,0,0],[5308,9800,-3182,-9269,7839,-50301,-2749,-2611],[5309,3853,-2590,-2384,0,0,0,0],[5323,5202,-4279,1915,0,-21964,-1300,1454],[5324,8938,5973,6424,5567,-55345,6326,-7270],[5334,3804,-76,3509,0,0,0,0],[5339,6837,4490,4705,3175,-41888,4924,-5395],[5340,7275,-2367,6600,2969,-96551,-3867,3322],[5348,6178,-863,5858,808,-84700,-1829,-1188],[5359,9400,3776,8608,8101,-18985,849,-2833],[5362,636,-228,515,0,0,0,0],[5363,6537,-6197,1568,2256,0,0,0],[5368,1e4,-4759,8795,5702,-124695,-5475,7968],[5371,6393,-2766,5393,907,-75651,-2916,3399],[5397,6535,-5853,2565,2236,0,0,0],[5410,8500,-4046,-7476,7630,-11212,-460,-596],[5413,7198,-3370,5998,3097,-83315,-3271,4350],[5422,1e4,-5469,8372,8153,-71830,-2121,4824],[5426,5300,-498,5022,693,-71532,-1116,-1926],[5427,4659,-679,4356,0,-62249,-1266,-910],[5430,1e4,-6142,7891,6088,-95657,-1468,6777],[5433,1e4,-2455,-9694,7159,-95403,-5002,-3047],[5438,566,83,-505,0,0,0,0],[5441,1082,225,-956,0,0,0,0],[5456,5877,-1820,-5274,801,-75954,-2604,-974],[5470,7200,-5682,4422,4808,0,0,0],[5475,5195,-1608,-4631,0,0,0,0],[5482,8989,7757,-4187,5981,-18095,9232,3836],[5484,7200,6332,-3427,4931,0,0,0],[5486,1e4,9158,-4017,6752,-9447,10987,2317],[5491,8711,781,-8539,4423,-115355,941,12375],[5493,6213,607,-5929,2424,-79243,493,7529],[5500,9400,-3776,-8608,8101,-25069,-1314,-1315],[5509,2497,-1873,-1212,0,0,0,0],[5526,3172,-2261,-1756,0,0,0,0],[5528,6034,5461,-1421,2015,-7672,5376,1418],[5539,4528,-2842,-3087,0,0,0,0],[5546,4535,-1704,-3852,0,0,0,0],[5553,7925,7595,644,5354,-3000,6632,834],[5560,9800,-4664,-8619,8385,-43603,-1788,-2319],[5564,1759,-1232,-956,0,0,0,0],[5575,925,448,-721,0,-7690,486,1119],[5576,7467,1276,-7127,3892,-92176,1479,11185],[5577,5304,3380,-3874,835,0,0,0],[5580,4942,4335,-1433,819,-8844,4399,1572],[5581,8300,-7898,664,5597,-12176,-3771,690],[5590,8324,-7708,1970,5591,-16331,-2816,1529],[5595,9800,6019,7734,8953,-26161,2104,-3356],[5597,955,814,414,0,0,0,0],[5606,4314,-3575,1394,0,-17614,-1162,1069],[5608,7460,-6887,1176,3750,-15352,-2777,1000],[5615,4012,-1040,3612,0,-51583,-1474,456],[5616,2241,1393,1583,0,0,0,0],[5638,2891,1462,2280,0,0,0,0],[5645,7200,2892,6594,4051,0,0,0],[5646,494,229,-395,0,0,0,0],[5655,4364,-3459,1796,0,-21180,-1082,1345],[5657,3225,-2685,885,0,-12900,-911,691],[5662,3568,916,-3187,0,0,0,0],[5663,8500,7784,-3414,9036,-850,989,209],[5679,3719,450,-3414,0,0,0,0],[5694,1e4,4759,8795,5702,-96656,5097,-13629],[5695,7200,7102,1185,4999,0,0,0],[5697,4544,-3981,-1359,0,0,0,0],[5710,5287,-1396,-4804,0,-69087,-2117,-102],[5717,580,-339,-383,0,0,0,0],[5722,7493,-4948,-5097,3480,-59883,-1167,-3277],[5736,3220,-2751,-933,0,0,0,0],[5737,4552,-1346,-4055,0,-57841,-1781,-304],[5740,8799,3522,7893,4884,-90606,4072,-12683],[5747,6641,-4054,-4728,2017,-58984,-1552,-2887],[5754,6188,4433,-4175,2008,0,0,0],[5773,9400,9272,1547,9998,164,1549,434],[5779,3888,1822,-3185,0,0,0,0],[5781,1e4,6773,7357,8656,-40396,4437,-5274],[5782,1e4,-9864,-1646,9398,-4787,-3354,-538],[5785,3653,-1133,3208,0,-45507,-1402,784],[5787,1978,1776,682,0,0,0,0],[5798,6206,1555,-5725,2496,-70949,1733,9208],[5806,8962,8780,0,6076,404,6822,928],[5824,9400,-776,-9368,7337,-27075,-441,1090],[5825,7200,-2892,6594,4051,0,0,0],[5828,8974,6964,-5385,5821,-34100,8200,6537],[5849,1265,-210,1110,0,0,0,0],[5856,1e4,-8372,5469,6636,-39584,432,3968],[5859,5875,-5553,924,1011,0,0,0],[5861,1114,-715,676,0,0,0,0],[5880,1e4,-9158,4017,6752,-20452,-985,2791],[5881,626,-63,555,0,0,0,0],[5885,7200,3938,6028,4337,0,0,0],[5895,6304,3751,4933,1948,0,0,0],[5897,3387,2368,-1998,0,-16946,2572,2796],[5899,9176,-7895,4263,6099,-31100,-712,3107],[5901,1238,-43,1111,0,0,0,0],[5906,6981,5836,-3137,3443,-17833,6478,3368],[5910,1e4,-6773,-7357,8656,-52716,229,-3375],[5919,1e4,4017,-9158,7615,-68102,2913,11871],[5925,6392,2935,-5549,1862,0,0,0],[5926,1853,-1452,768,0,0,0,0],[5928,3871,-1174,3352,0,0,0,0],[5938,641,-556,90,0,0,0,0],[5941,4961,4018,-2228,808,-15073,4329,2672],[5943,1e4,9966,-826,6800,4061,7080,158],[5951,9400,2308,9112,7616,-21739,660,-3177],[5956,3193,-2538,-1361,0,0,0,0],[5960,3872,-3241,-1411,0,0,0,0],[5966,1536,-809,-1123,0,-14950,-477,-458],[5972,8500,2760,8039,7134,-10201,385,-1552],[5984,3498,2915,-1281,0,-9092,3030,1564],[5998,8500,-2760,8039,7134,-12968,-709,815],[6000,5178,-839,-4821,0,0,0,0],[6010,8500,1399,8384,6774,-11535,251,-1492],[6012,7200,1767,6980,3808,0,0,0],[6018,1781,1547,-432,0,-3488,1551,555],[6023,8500,7116,-4649,8880,-2267,955,508],[6071,9800,7210,-6637,9432,-16665,2914,3075],[6080,5144,-57,-4870,0,0,0,0],[6081,4313,-3086,-2352,0,-28100,-906,-1348],[6086,1795,1382,-858,0,-6713,1473,1130],[6092,1640,-1119,-921,0,-11583,-400,-487],[6102,2884,2043,-1830,0,0,0,0],[6123,3026,-1835,-2003,0,-25715,-816,-1000],[6134,3217,-1183,2666,0,0,0,0],[6135,2544,-2087,900,0,0,0,0],[6144,7833,4725,5906,4749,-56339,5047,-7363],[6145,7707,-2886,6875,3192,-100166,-4284,4481],[6149,3110,139,2845,0,0,0,0],[6154,5040,-2628,-3854,0,-51394,-1658,-1916],[6156,7009,-2774,6111,978,-87555,-3535,3805],[6166,5046,3792,-3107,828,0,0,0],[6178,4177,2818,-2845,0,0,0,0],[6187,7686,-3231,6678,3239,-95675,-4045,4797],[6196,5785,5368,497,1941,-5432,5039,354],[6199,2418,253,2188,0,0,0,0],[6200,7673,3630,6463,4410,-70276,3984,-9340],[6208,1836,62,1657,0,0,0,0],[6209,2502,-71,2267,0,0,0,0],[6212,8877,4815,7264,5238,-74593,5037,-9938],[6214,6655,3608,5208,2956,-53223,3924,-6886],[6221,6573,-6018,-522,2198,-14816,-2398,-148],[6222,628,-524,-173,0,0,0,0],[6225,3172,-2374,-1491,0,-18362,-723,-834],[6232,4553,-4158,689,0,0,0,0],[6243,1e4,-8795,4759,9270,-18838,-5,2202],[6249,5197,-4096,2671,0,0,0,0],[6254,1887,-185,1687,0,0,0,0],[6255,5864,-4436,3451,963,0,0,0],[6268,365,-261,187,0,0,0,0],[6277,9400,-6366,-6916,9209,-14598,63,-935],[6278,5840,-495,-5593,774,0,0,0],[6282,6925,6460,1118,3492,-6036,6156,331],[6302,1116,-832,525,0,0,0,0],[6318,8500,-5221,-6708,8147,-8637,-77,-518],[6334,5940,5090,-2228,1961,-12818,5394,2368],[6345,7419,176,-7205,3797,-100137,-206,7752],[6346,8861,-1167,-8659,4516,-128967,-3253,2958],[6348,1e4,-826,-9966,6896,-97771,-1592,3937],[6351,5865,-3808,-4136,927,0,0,0],[6356,2495,-1638,-1514,0,0,0,0],[6358,3210,-1589,-2431,0,0,0,0],[6359,1850,-1105,-1216,0,0,0,0],[6366,9400,7418,-5774,9616,-6407,1728,1316],[6368,3189,-1948,-2122,0,0,0,0],[6370,7200,-4876,-5297,4604,0,0,0],[6373,3874,-1695,-3117,0,0,0,0],[6379,5807,411,-5575,768,0,0,0],[6380,7200,5682,-4422,4808,0,0,0],[6393,3866,-2171,-2790,0,0,0,0],[6394,7200,2892,-6594,4051,0,0,0],[6410,8515,-469,-8361,4312,-121682,-1528,6237],[6411,9800,-1613,-9666,7444,-52043,-2226,-41],[6417,6532,-4701,-4326,2122,0,0,0],[6436,8122,-4100,6699,4717,-91399,-3477,5374],[6443,6512,-21,-6380,1688,0,0,0],[6451,8318,-1608,-7979,4321,-118410,-4015,351],[6456,2538,-1392,-1797,0,0,0,0],[6467,2859,-1262,2290,0,-31398,-1061,1079],[6468,4182,-2324,3035,0,-39647,-1376,1967],[6470,1921,-1616,409,0,-7327,-559,333],[6471,7200,6810,2338,4985,0,0,0],[6472,270,89,230,0,0,0,0],[6473,5955,5365,2396,2042,0,0,0],[6474,4616,4246,1514,793,0,0,0],[6478,2586,-2303,187,0,0,0,0],[6479,1937,-1718,0,0,0,0,0],[6483,1800,959,1377,0,0,0,0],[6487,2586,-2303,-187,0,0,0,0],[6488,1178,440,988,0,0,0,0],[6495,2094,-1674,739,0,-9819,-568,555],[6498,6392,2935,5549,1862,0,0,0],[6499,1470,660,1188,0,0,0,0],[6523,8339,-5963,5359,5279,-56918,-962,4174],[6557,9153,-6132,6548,5703,-73509,-996,5306],[6575,5882,5627,1445,2034,0,0,0],[6588,614,336,462,0,0,0,0],[6595,9800,-6019,-7734,8953,-33587,-301,-2014],[6609,1e4,8372,-5469,6636,-25191,10607,5644],[6617,4532,-3693,-1991,0,0,0,0],[6629,1908,-1605,-538,0,0,0,0],[6632,5931,-4359,-3266,942,-36853,-1001,-1976],[6634,3855,-2950,-1920,0,0,0,0],[6645,1e4,1646,9864,5062,-128171,2794,-16581],[6651,5705,-2722,-4600,824,-62896,-2150,-2231],[6661,6716,-4709,-4129,2110,-47065,-1031,-2569],[6673,1e4,9694,-2455,6793,119,9288,53],[6674,8500,8240,2087,9091,-206,890,180],[6683,1e4,7891,-6142,9039,-23136,6238,4751],[6684,9400,3776,-8608,8101,-18859,807,3287],[6703,6061,-1377,5620,807,-81638,-2453,642],[6704,7200,-595,-7175,3668,0,0,0],[6709,6573,-6018,522,2198,-14698,-2439,546],[6724,7395,-4150,5689,3302,-73750,-2434,4401],[6727,8280,-5063,6175,5031,-75793,-1972,4978],[6760,7435,-6957,0,3746,-13514,-3091,224],[6772,5802,-3273,4293,866,-55615,-1892,3043],[6780,9400,8891,3052,9970,-1196,1964,165],[6782,365,-246,-207,0,0,0,0],[6783,4123,-2018,-3212,0,-43448,-1419,-1372],[6788,1e4,3247,9458,5331,-113348,4275,-17240],[6806,8746,2156,8325,4594,-103994,2913,-13529],[6812,1e4,2455,9694,7159,-78502,2383,-11474],[6826,4667,-1037,4279,0,-61433,-1658,172],[6828,5211,-4753,1199,0,0,0,0],[6835,5204,-4486,1962,0,0,0,0],[6840,5871,-5322,1823,1004,0,0,0],[6847,625,-299,464,0,0,0,0],[6848,5387,-987,5024,0,-72440,-1799,-324],[6857,6533,-3382,5153,1913,-69019,-2485,3693],[6858,9089,-5018,7376,5380,-96626,-3035,6258],[6873,7200,595,-7175,3668,0,0,0],[6907,483,122,422,0,0,0,0],[6909,1e4,7357,-6773,6414,-47614,8327,8787],[6918,4553,-4158,-689,0,0,0,0],[6919,6941,5254,-3987,3341,-28390,5919,5071],[6923,1288,-1132,-91,0,0,0,0],[6926,8500,-4046,7476,7630,-11223,-493,717],[6932,7467,1276,7127,3892,-92629,1620,-9620],[6934,1e4,0,1e4,4964,-143122,63,-9692],[6939,5195,-3599,3311,0,0,0,0],[6950,5198,-3008,3863,0,0,0,0],[6954,9400,-5141,7869,8674,-19891,-587,1336],[6957,6213,607,5929,2424,-79602,587,-6298],[6969,8711,781,8539,4423,-115834,1110,-10647],[6971,2859,-1262,-2290,0,-31401,-999,-711],[6974,1547,423,1348,0,0,0,0],[6978,9800,9767,809,1e4,1067,2573,686],[6981,2462,-704,-2168,0,-30574,-838,48],[6983,8938,5973,-6424,5567,-53904,6447,9177],[7004,6974,6252,2151,3491,-11068,6615,-561],[7009,5864,-2268,5151,837,0,0,0],[7010,9400,6366,-6916,9209,-10895,1276,1848],[7035,6452,2012,-6002,1774,0,0,0],[7041,8500,6254,-5757,8583,-4285,749,791],[7045,5323,2580,4289,1546,-46139,2849,-5777],[7048,9800,8975,-3937,9930,-3307,3845,811],[7065,3778,1605,3129,539,-35193,1785,-4155],[7070,5885,-3849,-3840,908,-46477,-1222,-2291],[7074,1759,-1232,956,0,0,0,0],[7075,6034,5461,1421,2015,-8480,5500,-223],[7079,4535,-1704,3852,0,0,0,0],[7083,5200,-2339,4308,0,0,0,0],[7084,9400,9272,-1547,9998,498,1461,-48],[7085,2497,-1873,1212,0,0,0,0],[7091,4528,-2842,3087,0,0,0,0],[7103,7200,1767,-6980,3808,0,0,0],[7115,6056,4788,-3059,1962,-20690,5295,3711],[7121,5195,-1608,4631,0,0,0,0],[7123,6489,1015,-6281,1709,0,0,0],[7133,1e4,-1646,9864,5062,-149146,-6256,1778],[7139,7925,7595,-644,5354,-2471,6517,790],[7147,1399,-511,1177,0,-16418,-512,368],[7151,3175,-298,-2880,0,0,0,0],[7152,3804,-76,-3509,0,0,0,0],[7154,8324,-7708,-1970,5591,-16860,-2655,-1055],[7178,8350,-7319,-3212,5554,-26084,-1280,-1915],[7187,4494,-400,-4172,0,0,0,0],[7189,4272,-2808,-2655,0,-32780,-991,-1481],[7197,5300,-498,-5022,693,-71298,-1145,2849],[7199,9800,8204,-5360,9758,-8817,3713,1975],[7201,6524,-1064,-6299,1720,0,0,0],[7203,6925,6460,-1118,3492,-5282,6017,1063],[7209,8974,8673,-1456,6078,-1019,7535,524],[7218,1e4,-9694,2455,6793,-9595,-3885,1819],[7227,581,-455,233,0,0,0,0],[7231,3756,2947,-2094,0,0,0,0],[7233,3465,2048,2563,0,0,0,0],[7241,5857,-1398,-5449,798,0,0,0],[7252,3172,-2261,1756,0,0,0,0],[7262,5187,-3586,-3082,0,-36661,-1043,-1807],[7263,9400,8267,-4474,9861,-2970,2002,705],[7264,7200,-1767,-6980,3808,0,0,0],[7265,1e4,6773,-7357,8656,-39344,4609,6672],[7273,3653,-1133,-3208,0,-45434,-1362,-243],[7277,1e4,-7891,-6142,9039,-34512,711,-2612],[7282,4525,-3308,2571,0,0,0,0],[7285,5511,2810,4532,825,0,0,0],[7295,9156,-8817,1478,6195,-10885,-4183,1245],[7297,7200,-5682,-4422,4808,0,0,0],[7335,5304,3380,3874,835,0,0,0],[7338,4543,2516,3539,0,0,0,0],[7349,6061,4969,3314,2037,0,0,0],[7350,4805,2036,4104,0,0,0,0],[7352,1e4,-9864,1646,9398,-4444,-3422,914],[7368,9400,-2308,9112,7616,-26494,-1372,1140],[7387,1931,-1690,-276,0,0,0,0],[7389,1399,-511,-1177,0,-16403,-490,-173],[7391,9400,-7418,-5774,9616,-9557,197,-723],[7402,1e4,-2455,9694,7159,-95671,-4956,4117],[7403,6188,4433,4175,2008,0,0,0],[7405,3888,1822,3185,0,0,0,0],[7413,3694,-479,-3442,0,-48646,-883,1571],[7432,3853,-2590,2384,0,0,0,0],[7440,1e4,-9966,826,6800,-5385,-6202,900],[7446,1277,-1093,-269,0,0,0,0],[7451,7200,-3938,6028,4337,0,0,0],[7466,867,267,745,0,0,0,0],[7471,9800,-7210,-6637,9432,-23322,327,-1606],[7472,5750,1288,-5392,781,0,0,0],[7494,8989,7757,4187,5981,-20291,9439,-2241],[7505,6364,2576,5491,2685,-62611,2908,-7892],[7506,3897,-3545,-291,0,0,0,0],[7510,1e4,826,-9966,6896,-87812,906,10322],[7522,4942,4335,1433,819,-9542,4487,-599],[7550,1e4,-4017,9158,7615,-90710,-4856,5718],[7567,390,152,324,0,0,0,0],[7569,9800,-4664,8619,8385,-43643,-1916,2789],[7576,4872,4404,888,813,-6857,4343,-92],[7577,9400,-3776,8608,8101,-25120,-1345,1583],[7584,1e4,9158,4017,6752,-12244,11459,-556],[7591,494,229,395,0,0,0,0],[7601,3292,2961,382,0,-4845,2901,41],[7605,8500,-6254,-5757,8583,-5997,84,-413],[7630,3897,-3545,291,0,0,0,0],[7632,9400,8267,4474,9861,-3462,2051,-404],[7642,1e4,8795,4759,9270,-12502,7405,-1459],[7644,1e4,2455,-9694,7159,-78142,2216,12953],[7662,9400,2308,-9112,7616,-21639,614,3587],[7668,3241,-2924,0,0,0,0,0],[7670,9800,-3182,9269,7839,-50432,-2756,3169],[7674,9800,3182,-9269,7839,-39459,1407,6879],[7675,2780,848,2424,0,0,0,0],[7700,5938,-4781,-2565,964,-27818,-1107,-1525],[7704,9800,9500,-2406,9990,42,3251,19],[7711,4165,1411,3656,0,0,0,0],[7719,7200,4876,-5297,4604,0,0,0],[7723,3888,-3443,-864,0,0,0,0],[7728,2456,-381,-2259,0,-31814,-611,884],[7730,4078,-211,-3847,535,-53671,-584,2756],[7748,6641,-4054,4728,2017,-58753,-1816,3559],[7751,5287,-1396,4804,0,-69235,-2151,920],[7753,4544,-3981,1359,0,0,0,0],[7759,3311,1274,2815,0,0,0,0],[7777,7200,6332,3427,4931,0,0,0],[7779,580,-339,383,0,0,0,0],[7795,1e4,9864,-1646,9398,1800,5276,-172],[7801,6733,-5262,-3372,2173,-35307,-960,-2070],[7805,6237,-225,-5988,2419,-84409,-841,4753],[7822,7540,-6250,-3361,3708,-31713,-1002,-2055],[7831,8500,7784,3414,9036,-1102,1031,-50],[7842,3888,-3443,864,0,0,0,0],[7848,4762,-4225,398,0,-13555,-1564,413],[7852,641,-556,-90,0,0,0,0],[7889,5877,-1820,5274,801,-76092,-2665,1855],[7893,7198,-3370,-5998,3097,-83311,-3070,-3422],[7895,3236,-2881,-474,0,0,0,0],[7902,1612,1005,-1075,0,-10078,1091,1593],[7916,8802,-3843,-7730,4953,-111988,-4916,-5297],[7925,5665,-5120,0,944,-14163,-1987,174],[7935,9400,776,-9368,7337,-24317,251,2858],[7965,3220,-2751,933,0,0,0,0],[7968,5885,-3849,3840,908,-46218,-1451,2838],[7969,5042,-1729,4412,0,-62839,-2168,1690],[7970,4552,-1346,4055,0,-57945,-1825,989],[7971,3437,3005,-1416,0,0,0,0],[7983,7493,-4948,5097,3480,-59513,-1508,3959],[7987,1e4,8795,-4759,9270,-10725,7229,2545],[8012,9800,1613,-9666,7444,-44672,891,6549],[8017,5015,-3051,-3443,0,-43520,-1281,-1914],[8020,6178,-863,-5858,808,-84445,-1851,2231],[8025,7151,-685,-6891,2765,-99596,-1782,3785],[8026,4535,-2303,-3520,0,0,0,0],[8028,4921,3706,-2663,787,-20150,4060,3476],[8031,3850,-627,-3486,0,0,0,0],[8033,9800,9767,-809,1e4,1422,2478,55],[8039,9800,0,-9800,7300,-49907,-40,4030],[8053,7746,-1161,-7448,3005,-109401,-2824,2174],[8054,8122,-4100,-6699,4717,-91440,-3194,-4369],[8072,4799,4069,-2303,811,0,0,0],[8081,5200,-2339,-4308,0,0,0,0],[8082,5059,127,-4810,1319,-65906,-178,4755],[8087,7686,-3231,-6678,3239,-95584,-3875,-3737],[8089,5198,-3008,-3863,0,0,0,0],[8092,1e4,1e4,0,9400,2675,4354,674],[8110,4903,844,4567,1301,-59105,916,-5328],[8126,3874,-1695,3117,0,0,0,0],[8127,3866,-2171,2790,0,0,0,0],[8130,3189,-1948,2122,0,0,0,0],[8131,9400,9400,0,1e4,741,1206,187],[8132,7200,3938,-6028,4337,0,0,0],[8148,7972,7435,-1898,5366,-5804,7211,1257],[8149,6530,-2082,-6043,1799,0,0,0],[8158,3922,-3390,-684,0,-13147,-1143,-326],[8163,1e4,-9694,-2455,6793,-10402,-3704,-1273],[8178,1e4,-9158,-4017,6752,-21807,-595,-2365],[8181,2545,-418,-2260,0,0,0,0],[8184,9800,6019,-7734,8953,-25707,2147,4191],[8186,3470,877,3127,471,-38868,969,-3850],[8198,8500,8471,-702,9100,366,637,14],[8203,1950,684,-1670,0,-19503,734,2545],[8223,9173,-7105,-5488,5946,-51239,213,-3586],[8226,5705,-2722,4600,824,-62870,-2304,2945],[8243,5040,-2628,3854,0,-51322,-1809,2506],[8259,4762,-4225,-398,0,-13628,-1533,-116],[8263,5865,5776,-483,2034,0,0,0],[8264,3189,3087,-258,0,0,0,0],[8273,6206,1555,5725,2496,-71386,1838,-7863],[8279,4945,1649,4361,1366,-51930,1872,-5938],[8292,1240,-1007,426,0,0,0,0],[8299,365,-246,207,0,0,0,0],[8303,4123,-2018,3212,0,-43413,-1527,1874],[8308,4740,3058,-3174,730,-28477,3345,4649],[8319,9800,4664,-8619,8385,-33538,1723,5673],[8323,2563,-767,-2175,0,0,0,0],[8324,5864,-2268,-5151,837,0,0,0],[8329,6974,6252,-2151,3491,-9835,6431,1917],[8331,7200,7102,-1185,4999,0,0,0],[8332,7200,-2892,-6594,4051,0,0,0],[8339,1277,-1093,269,0,0,0,0],[8343,1156,69,-1077,0,-14404,17,1103],[8346,8500,-5221,6708,8147,-8609,-132,610],[8355,5795,3491,-4188,1758,-39433,3801,6384],[8371,6690,-1839,-6146,1798,-89542,-3133,-870],[8376,628,-524,173,0,0,0,0],[8388,7535,-5666,4303,3618,-44390,-1081,3276],[8389,8500,-7116,-4649,8880,-3686,90,-317],[8405,1908,-1605,538,0,0,0,0],[8408,5931,-4359,3266,942,-36497,-1228,2442],[8409,4865,-2112,4011,0,-55601,-1996,2179],[8418,3470,877,-3127,471,-38606,921,4585],[8434,6716,-4709,4129,2110,-46678,-1314,3130],[8453,9800,-8204,-5360,9758,-14333,349,-1233],[8459,5042,-1729,-4412,0,-62752,-2098,-961],[8470,2884,2043,1830,0,0,0,0],[8490,1185,109,-1064,0,0,0,0],[8493,1238,-43,-1111,0,0,0,0],[8497,1853,-1452,-768,0,0,0,0],[8502,2307,1887,-1146,0,0,0,0],[8503,1240,-1007,-426,0,0,0,0],[8504,9400,5141,-7869,8674,-15381,979,2515],[8507,343,-3,-321,0,-4383,-25,269],[8514,1e4,5469,-8372,8153,-55542,3537,9083],[8517,1116,-832,-525,0,0,0,0],[8518,581,-455,-233,0,0,0,0],[8570,955,814,-414,0,0,0,0],[8576,1185,109,1064,0,0,0,0],[8581,1324,983,-778,0,0,0,0],[8592,3387,2368,1998,0,-17472,2599,-2100],[8593,4961,4018,2228,808,-15930,4397,-1700],[8608,1536,-809,1123,0,-14926,-518,634],[8610,1e4,-6773,7357,8656,-52362,-177,3935],[8619,1082,225,956,0,0,0,0],[8621,6646,-5924,-1548,2210,-18538,-1937,-830],[8642,1836,62,-1657,0,0,0,0],[8645,1736,276,1553,0,0,0,0],[8647,8877,4815,-7264,5238,-73603,4999,12075],[8656,566,83,505,0,0,0,0],[8658,8974,6964,5385,5821,-36016,8153,-4889],[8659,1e4,-8795,-4759,9270,-19799,316,-1950],[8672,1e4,8372,5469,6636,-27747,10655,-3998],[8703,4977,1418,-4516,0,0,0,0],[8710,1e4,6142,-7891,6088,-73449,6135,11973],[8712,1370,-109,-1274,0,-17719,-223,795],[8719,8500,6254,5757,8583,-4462,725,-619],[8732,8500,8471,702,9100,274,662,176],[8735,8500,5221,-6708,8147,-6610,552,1078],[8757,1e4,7357,6773,6414,-49576,8061,-6880],[8761,3872,-3241,1411,0,0,0,0],[8762,3855,-2950,1920,0,0,0,0],[8763,9800,-7210,6637,9432,-23035,109,1855],[8775,4532,-3693,1991,0,0,0,0],[8790,9800,-6019,7734,8953,-33480,-514,2372],[8795,3193,-2538,1361,0,0,0,0],[8802,4921,3706,2663,787,-20993,4102,-2494],[8811,5657,2100,-5043,803,0,0,0],[8814,8799,3522,-7893,4884,-89912,3908,14812],[8816,3498,2915,1281,0,-9600,3078,-873],[8818,8500,-7784,-3414,9036,-1963,-54,-213],[8824,5882,5627,-1445,2034,0,0,0],[8825,1979,682,-1688,0,0,0,0],[8826,4805,2036,-4104,0,0,0,0],[8832,5880,-5039,-1793,969,-20819,-1448,-1012],[8855,4556,-4217,0,0,0,0,0],[8860,1781,1547,432,0,-3675,1572,-201],[8867,5677,-2221,-4870,0,-68849,-2444,-1737],[8870,7526,2451,-6856,4095,-81552,2797,12226],[8883,1422,-1228,0,0,-4789,-429,46],[8884,2780,848,-2424,0,0,0,0],[8894,2178,340,-2004,0,-25859,307,2525],[8895,3704,331,-3472,488,-46189,204,3956],[8931,5734,-5110,-915,953,-15963,-1811,-431],[8941,4336,873,3972,0,0,0,0],[8943,2991,534,2699,0,0,0,0],[8947,3568,916,3187,0,0,0,0],[8948,4014,-1521,-3406,0,-47763,-1551,-839],[8950,8500,7116,4649,8880,-2497,959,-360],[8954,4521,4359,-745,782,0,0,0],[8965,4865,-2112,-4011,0,-55590,-1888,-1541],[8974,8500,-6254,5757,8583,-5923,28,477],[8985,8974,8673,1456,6078,-2363,7851,1335],[8990,1e4,4759,-8795,5702,-95823,4922,16207],[8997,7200,7200,0,5000,0,0,0],[8999,3719,450,3414,0,0,0,0],[9006,9800,-8975,-3937,9930,-7632,-208,-828],[9008,2727,-2359,-267,0,-9079,-816,-88],[9015,7511,-6660,-2310,3748,-21747,-1800,-1318],[9016,9800,7210,6637,9432,-17352,2821,-2408],[9017,5840,-495,5593,774,0,0,0],[9018,6524,-1064,6299,1720,0,0,0],[9019,5144,-57,4870,0,0,0,0],[9026,1e4,9966,826,6800,3048,7351,1959],[9041,4272,-2808,2655,0,-32606,-1140,1878],[9042,1640,-1119,921,0,-11519,-451,634],[9043,1795,1382,858,0,-6988,1492,-770],[9049,5046,3792,3107,828,0,0,0],[9053,4313,-3086,2352,0,-27886,-1053,1707],[9059,9168,-8470,-2913,6173,-18755,-2051,-1635],[9060,9400,-8267,-4474,9861,-5483,87,-540],[9064,4177,2818,2845,0,0,0,0],[9082,6723,-5687,-2509,2211,-25532,-1337,-1478],[9085,2625,0,-2460,0,-33623,-172,2133],[9110,1e4,9864,1646,9398,591,5593,1569],[9111,3756,2947,2094,0,0,0,0],[9126,1e4,9694,2455,6793,-2294,9890,2005],[9130,9400,7418,5774,9616,-6819,1701,-1006],[9131,7200,-595,7175,3668,0,0,0],[9146,4494,-400,4172,0,0,0,0],[9147,5178,-839,4821,0,0,0,0],[9150,1e4,7891,6142,9039,-24623,6143,-3633],[9151,9800,8204,5360,9758,-9711,3729,-1399],[9156,3026,-1835,2003,0,-25624,-911,1308],[9171,3172,-2374,1491,0,-18213,-817,1084],[9185,9400,-6366,6916,9209,-14500,-49,1090],[9186,8500,4046,-7476,7630,-8624,443,1459],[9189,7673,3630,-6463,4410,-69508,3901,11147],[9209,6364,2576,-5491,2685,-62028,2823,9345],[9221,2727,-2359,267,0,-9038,-836,264],[9247,6733,-5262,3372,2173,-34821,-1220,2540],[9265,8339,-5963,-5359,5279,-57495,-542,-3519],[9267,6837,4490,-4705,3175,-40815,4929,6839],[9277,4165,1411,-3656,0,0,0,0],[9280,8356,-6729,-4354,5453,-40002,-455,-2756],[9282,606,17,-544,0,0,0,0],[9288,3741,-3289,0,0,-11311,-1188,118],[9295,2495,-1638,1514,0,0,0,0],[9296,5866,-3079,-4708,882,0,0,0],[9300,5940,5090,2228,1961,-13864,5510,-1218],[9301,6881,-1290,-6503,1806,-94874,-2690,1072],[9319,7419,176,7205,3797,-100530,-101,-6357],[9320,8861,-1167,8659,4516,-129369,-3193,-1472],[9325,7535,-5666,-4303,3618,-44952,-744,-2727],[9332,6533,-3926,-5042,2022,0,0,0],[9338,7526,-1782,-7070,2985,-104068,-3665,-538],[9342,2263,520,-2006,0,0,0,0],[9352,5877,-5631,0,1013,0,0,0],[9360,925,448,721,0,-7795,495,-918],[9370,6533,-3045,-5620,1908,0,0,0],[9375,7200,-3938,-6028,4337,0,0,0],[9384,6061,-1377,-5620,807,-81437,-2436,326],[9397,7151,-685,6891,2765,-99922,-1730,-2547],[9398,8515,-469,8361,4312,-122103,-1439,-4739],[9401,5836,4111,-3619,1837,-29333,4545,4989],[9404,7200,595,7175,3668,0,0,0],[9405,7200,-4876,5297,4604,0,0,0],[9411,6532,-4701,4326,2122,0,0,0],[9426,6512,-21,6380,1688,0,0,0],[9427,9800,0,9800,7300,-50093,22,-3392],[9432,1680,1599,-275,0,0,0,0],[9448,9800,-1613,9666,7444,-52201,-2190,622],[9458,6056,4788,3059,1962,-21815,5362,-2534],[9460,9400,-776,9368,7337,-27165,-425,-787],[9470,6489,1015,6281,1709,0,0,0],[9474,4535,-2303,3520,0,0,0,0],[9475,6533,-3926,5042,2022,0,0,0],[9476,1e4,-9458,-3247,9372,-9824,-1351,-1136],[9481,6237,-225,5988,2419,-84715,-781,-3626],[9483,1e4,-826,9966,6896,-98095,-1537,-2841],[9486,5865,-3808,4136,927,0,0,0],[9496,7746,-1161,7448,3005,-109731,-2788,-878],[9505,7200,5682,4422,4808,0,0,0],[9527,7200,-6332,-3427,4931,0,0,0],[9543,5807,411,5575,768,0,0,0],[9565,1912,-443,-1653,0,0,0,0],[9569,6981,5836,3137,3443,-19234,6600,-2044],[9572,5215,-4890,403,0,0,0,0],[9574,3175,2973,-796,0,0,0,0],[9579,3207,-747,-2818,0,0,0,0],[9581,4961,-4278,-1193,0,-16912,-1367,-634],[9586,3210,-1589,2431,0,0,0,0],[9589,1850,-1105,1216,0,0,0,0],[9590,5215,-4890,-403,0,0,0,0],[9597,8988,8332,-2863,6057,-7079,8820,1572],[9607,7979,7041,-3083,5318,-13196,7749,2670],[9615,2538,-1392,1797,0,0,0,0],[9617,1547,423,-1348,0,0,0,0],[9625,8318,-1608,7979,4321,-118746,-3989,1012],[9957,7200,-7175,595,5000,0,0,0],[9959,636,-544,133,0,0,0,0],[9966,1804,-1173,1090,0,0,0,0],[9971,1922,-1655,409,0,0,0,0],[9972,1936,-1711,139,0,0,0,0],[9976,612,-497,208,0,0,0,0],[9977,515,-387,236,0,0,0,0],[9991,3201,-1775,2285,0,0,0,0],[9992,632,-266,492,0,0,0,0],[9996,3240,-2913,238,0,0,0,0],[9997,4555,-4202,346,0,0,0,0],[10004,610,-326,429,0,0,0,0],[10007,515,-325,316,0,0,0,0],[10010,5876,-5611,464,1013,0,0,0],[10015,3207,-2654,1151,0,0,0,0],[10016,636,-188,532,0,0,0,0],[10018,1881,-1021,1325,0,0,0,0],[10020,3177,-2109,1944,0,0,0,0],[10021,3179,-2405,1562,0,0,0,0],[10022,4549,-4084,1028,0,0,0,0],[10027,5874,-5456,1379,1008,0,0,0],[10028,4538,-3850,1681,0,0,0,0],[10029,5869,-5152,2256,998,0,0,0],[10031,1912,-812,1498,0,0,0,0],[10032,1806,-1347,865,0,0,0,0],[10039,7200,-6028,3938,4879,0,0,0],[10044,4532,-2581,3315,0,0,0,0],[10046,7200,-5297,4876,4716,0,0,0],[10050,1e4,-9966,826,9400,-3500,-4032,585],[10051,7200,-6980,1767,4995,0,0,0],[10057,7200,-6594,2892,4965,0,0,0],[10058,9400,-9112,2308,9990,-1727,-699,327],[10059,9400,-8608,3776,9930,-3681,-177,502],[10060,4527,-3512,2288,0,0,0,0],[10061,5865,-4707,3072,977,0,0,0],[10063,9400,-7869,5141,9758,-7125,78,714],[10065,1902,-314,1677,0,0,0,0],[10066,4525,-3085,2838,0,0,0,0],[10067,3216,-1391,2559,0,0,0,0],[10069,5864,-4136,3806,946,0,0,0],[10071,1917,-571,1615,0,0,0,0],[10073,631,-105,552,0,0,0,0],[10077,1e4,-9694,2455,9391,-6237,-2525,1182],[10078,617,-22,552,0,0,0,0],[10080,1866,-59,1680,0,0,0,0],[10081,4531,-1387,3977,0,0,0,0],[10087,5865,-3455,4437,905,0,0,0],[10090,9162,-8672,2204,6188,-13676,-3297,1678],[10092,1794,175,1616,0,0,0,0],[10096,7531,-6479,2848,3734,-25664,-1595,2137],[10102,9151,-8903,742,6197,-9341,-4786,779],[10105,1e4,-9158,4017,9334,-13294,-640,1814],[10110,3148,-76,2875,0,0,0,0],[10112,5862,-1839,5318,816,0,0,0],[10113,3214,-968,2753,0,0,0,0],[10114,9400,-6916,6366,9432,-11846,56,954],[10115,3194,-522,2861,0,0,0,0],[10121,9176,-7525,4894,6033,-40060,-350,3627],[10123,7442,-6940,591,3748,-13935,-3019,615],[10128,3788,-3316,337,0,-11735,-1195,344],[10129,4106,-3482,1039,0,-15064,-1181,823],[10131,7485,-6795,1751,3752,-17777,-2412,1380],[10132,9174,-8210,3601,6144,-23686,-1391,2597],[10133,5866,-2683,4947,859,0,0,0],[10134,4511,-732,4138,0,0,0,0],[10135,7200,-3427,6332,4192,0,0,0],[10136,1e4,-7357,6773,8866,-42779,203,3445],[10145,5805,-5088,1362,961,-17797,-1747,1089],[10147,5684,-5118,459,947,-14549,-1968,480],[10153,1e4,-8372,5469,9173,-25729,281,2579],[10154,7541,-5976,3848,3669,-37373,-1105,2900],[10159,4470,-69,4173,0,0,0,0],[10160,3060,344,2786,0,0,0,0],[10161,5850,-949,5541,783,0,0,0],[10162,1e4,-6142,7891,8416,-62177,-954,4405],[10164,9166,-6639,6042,5835,-61648,-482,4737],[10165,9400,-4474,8267,8385,-22445,-986,1434],[10167,7521,-5321,4722,3556,-51875,-1216,3635],[10183,5929,-4126,3579,929,-41449,-1307,2667],[10189,5936,-4946,2196,972,-23737,-1432,1667],[10194,2143,1025,1709,0,0,0,0],[10196,1518,-1301,169,0,-5289,-456,161],[10203,7200,-2338,6810,3920,0,0,0],[10204,7200,-1185,7102,3722,0,0,0],[10206,9068,-1660,8800,4663,-131999,-4798,1337],[10209,9400,-3052,8891,7839,-25936,-1417,1630],[10216,405,119,349,0,0,0,0],[10221,3536,1204,3072,491,-36418,1346,-4017],[10234,4549,4302,1125,785,0,0,0],[10236,5930,-4577,2922,953,-31716,-1227,2190],[10237,1872,1804,142,0,0,0,0],[10247,2169,1871,914,0,0,0,0],[10249,1362,799,991,0,0,0,0],[10250,4042,1636,3440,0,0,0,0],[10251,5591,2470,4807,815,0,0,0],[10252,5826,-41,5604,769,0,0,0],[10253,1e4,-4759,8795,7882,-81052,-3559,5179],[10254,7200,0,7200,3650,0,0,0],[10255,9131,-5589,6997,5550,-85396,-1868,5830],[10256,1e4,-3247,9458,7369,-93659,-5118,5884],[10259,6780,4078,5002,3082,-47923,4429,-6193],[10266,3564,598,3293,475,-42596,617,-3624],[10275,1708,1587,438,0,0,0,0],[10282,9400,9112,2308,9990,-413,1780,361],[10284,4527,4415,371,784,0,0,0],[10285,7200,7175,595,5000,0,0,0],[10286,9400,9368,776,1e4,549,1323,353],[10291,4241,-3206,2031,0,-23848,-1028,1496],[10294,5179,3606,3500,834,0,0,0],[10296,4124,-2505,2784,0,-35308,-1221,1894],[10299,1e4,-1646,9864,6998,-96945,-4066,1156],[10300,3192,2076,2205,0,0,0,0],[10301,9003,-4430,7650,5188,-106208,-4280,6529],[10302,3697,1962,2892,0,0,0,0],[10304,7312,-3751,5885,3202,-79371,-2917,4454],[10305,7200,3427,6332,4192,0,0,0],[10306,8661,122,8526,4374,-120397,-92,-7859],[10307,7417,-2095,6856,2984,-100918,-3875,2719],[10344,4702,4171,1907,802,0,0,0],[10345,7200,6980,1767,4995,0,0,0],[10346,2568,1965,1462,0,0,0,0],[10357,4626,-3771,1702,0,-20253,-1181,1289],[10361,4448,-2324,3367,0,-44794,-1571,2115],[10364,1551,-941,1012,0,-13017,-470,644],[10366,1270,-371,1111,0,-15635,-434,163],[10369,7617,-1460,7250,2985,-106987,-3284,483],[10372,5836,-3557,4076,886,-50986,-1654,2966],[10373,5416,3114,4219,832,0,0,0],[10375,1e4,4759,8795,7882,-62827,3313,-8859],[10376,7112,-2581,6324,1962,-91623,-3708,3621],[10377,1e4,0,1e4,6862,-93029,41,-6300],[10378,9400,0,9400,7300,-25762,11,-1745],[10379,9022,-2763,8456,4820,-127042,-6039,5780],[10380,5660,-2455,4718,0,-65758,-2441,2762],[10381,5770,-3001,4475,847,-59706,-2123,3047],[10382,7072,-3035,6045,1999,-85549,-3442,4088],[10383,8253,-3289,7335,4586,-107062,-4802,5481],[10385,7200,6594,2892,4965,0,0,0],[10403,1e4,9966,826,9400,1981,4778,1273],[10417,4915,3944,2704,820,0,0,0],[10442,3965,-1728,3230,0,-44554,-1551,1632],[10443,1449,-646,1147,0,-15685,-523,520],[10447,9400,6916,6366,9432,-8924,1451,-1238],[10449,9400,5774,7418,8953,-13454,1082,-1726],[10450,9400,1547,9272,7444,-23071,503,-2985],[10451,6217,-568,5940,1614,-85217,-1364,-2322],[10452,8068,-870,7840,4130,-115281,-2288,-2409],[10453,6127,-1129,5751,808,-83479,-2191,-203],[10454,5979,-1608,5461,805,-79176,-2611,1331],[10455,5764,-2017,5067,0,-72515,-2632,2236],[10456,4591,-3160,2696,0,-32299,-1143,1947],[10482,1e4,9694,2455,9391,-1491,6429,1303],[10485,8965,8753,731,6077,-478,7164,1264],[10487,7200,6028,3938,4879,0,0,0],[10491,8912,5414,6871,5411,-65256,5605,-8540],[10496,7200,5297,4876,4716,0,0,0],[10505,3348,-899,2988,0,-42474,-1198,387],[10506,1262,-190,1158,0,-16295,-298,-267],[10512,8837,4181,7604,5058,-83033,4548,-11398],[10513,6197,1071,5837,2448,-75680,1240,-7277],[10514,3867,62,3647,507,-50051,-144,-2676],[10545,6871,6475,565,3470,-4616,5901,554],[10547,4623,4226,442,773,-5528,4059,190],[10548,9400,8608,3776,9930,-2204,2063,-100],[10552,1699,1189,983,0,-8691,1298,-1031],[10555,1677,1495,204,0,-2729,1476,1],[10556,4835,4090,1793,795,-12234,4368,-1098],[10559,6883,4881,4359,3259,-35651,5442,-4557],[10571,6976,6402,1647,3507,-8186,6436,-31],[10575,4315,-1432,3770,0,-53524,-1754,1215],[10579,1769,1461,643,0,-5066,1536,-461],[10580,4721,3311,2863,742,-24492,3659,-3011],[10582,1e4,7357,6773,8866,-32225,5240,-4472],[10584,6232,171,5983,2417,-82755,-104,-5021],[10585,4433,-467,4167,0,-59109,-953,-1451],[10586,4629,-1205,4188,0,-60049,-1777,634],[10587,4690,-861,4349,0,-62365,-1487,-358],[10588,3365,-580,3100,0,-44053,-941,-451],[10610,8983,8534,2168,6074,-5243,8607,955],[10611,1e4,9158,4017,9334,-7958,7448,-361],[10612,833,102,770,0,-10118,91,-742],[10613,5022,3037,3569,762,-34341,3335,-4325],[10614,2413,-1991,678,0,-10016,-679,526],[10630,1374,-11,1283,0,-17602,-90,-822],[10632,5313,4171,2650,859,-19580,4620,-2243],[10650,8989,8072,3537,6027,-14153,9523,-954],[10651,6968,6055,2650,3466,-14772,6676,-1249],[10652,6989,5584,3590,3410,-24264,6365,-2882],[10653,5282,4733,1247,880,-8293,4777,-305],[10672,7452,-4554,5422,3395,-66952,-1933,4224],[10673,7200,-4422,5682,4476,0,0,0],[10674,9400,-5774,7418,8953,-17218,-264,1220],[10675,4536,-2010,3699,0,0,0,0],[10676,7200,4422,5682,4476,0,0,0],[10677,589,52,528,0,0,0,0],[10681,8958,6490,5926,5705,-45410,7217,-6089],[10688,4110,2059,3219,601,-34226,2272,-4198],[10698,643,-564,45,0,0,0,0],[10701,1886,-1538,658,0,0,0,0],[10707,883,370,724,0,0,0,0],[10709,1727,-1292,788,0,-9888,-459,568],[10715,9400,-1547,9272,7444,-26846,-1126,320],[10726,1e4,6142,7891,8416,-48584,3907,-6233],[10734,9400,7869,5141,9758,-4994,1918,-720],[10737,1e4,8372,5469,9173,-18035,6926,-2599],[10739,8985,7387,4805,5913,-27590,8949,-3590],[10767,3230,-2826,707,0,0,0,0],[10791,9400,-9368,776,1e4,-969,-1116,162],[10862,533,108,471,0,0,0,0],[10863,1336,735,977,0,-10020,809,-1208],[10865,6504,3098,5363,2817,-58062,3416,-7474],[10866,6261,2058,5608,2575,-67010,2388,-8050],[10867,8731,1465,8464,4493,-110157,2109,-12594],[10868,8768,2844,8133,4726,-97515,3549,-13489],[10869,9400,4474,8267,8385,-17398,918,-2453],[10870,9400,3052,8891,7839,-20403,770,-3103],[10873,1e4,1646,9864,6998,-83311,1816,-10778],[10874,1e4,3247,9458,7369,-73676,2779,-11206],[10875,7200,1185,7102,3722,0,0,0],[10876,7200,2338,6810,3920,0,0,0],[10877,5782,855,5505,773,0,0,0],[10878,5709,1704,5238,791,0,0,0],[10879,4394,571,4074,0,0,0,0],[10880,4262,1154,3833,0,0,0,0],[10883,2621,956,2230,0,0,0,0],[10884,2901,704,2579,0,0,0,0],[10887,1393,453,1193,0,0,0,0],[10888,1657,361,1466,0,0,0,0],[11331,7200,-7175,-595,5000,0,0,0],[11333,636,-544,-133,0,0,0,0],[11340,1804,-1173,-1090,0,0,0,0],[11345,1922,-1655,-409,0,0,0,0],[11346,1936,-1711,-139,0,0,0,0],[11350,612,-497,-208,0,0,0,0],[11351,515,-387,-236,0,0,0,0],[11365,3201,-1775,-2285,0,0,0,0],[11366,632,-266,-492,0,0,0,0],[11370,3240,-2913,-238,0,0,0,0],[11371,4555,-4202,-346,0,0,0,0],[11378,610,-326,-429,0,0,0,0],[11381,515,-325,-316,0,0,0,0],[11384,5876,-5611,-464,1013,0,0,0],[11389,3207,-2654,-1151,0,0,0,0],[11390,636,-188,-532,0,0,0,0],[11392,1881,-1021,-1325,0,0,0,0],[11394,3177,-2109,-1944,0,0,0,0],[11395,3179,-2405,-1562,0,0,0,0],[11396,4549,-4084,-1028,0,0,0,0],[11401,5874,-5456,-1379,1008,0,0,0],[11402,4538,-3850,-1681,0,0,0,0],[11403,5869,-5152,-2256,998,0,0,0],[11405,1912,-812,-1498,0,0,0,0],[11406,1806,-1347,-865,0,0,0,0],[11413,7200,-6028,-3938,4879,0,0,0],[11418,4532,-2581,-3315,0,0,0,0],[11420,7200,-5297,-4876,4716,0,0,0],[11424,1e4,-9966,-826,9400,-3670,-4001,-185],[11425,7200,-6980,-1767,4995,0,0,0],[11431,7200,-6594,-2892,4965,0,0,0],[11432,9400,-9112,-2308,9990,-1872,-667,-229],[11433,9400,-8608,-3776,9930,-3925,-107,-426],[11434,4527,-3512,-2288,0,0,0,0],[11435,5865,-4707,-3072,977,0,0,0],[11437,9400,-7869,-5141,9758,-7371,179,-634],[11439,1902,-314,-1677,0,0,0,0],[11440,4525,-3085,-2838,0,0,0,0],[11441,3216,-1391,-2559,0,0,0,0],[11443,5864,-4136,-3806,946,0,0,0],[11445,1917,-571,-1615,0,0,0,0],[11447,631,-105,-552,0,0,0,0],[11451,1e4,-9694,-2455,9391,-6761,-2407,-827],[11452,617,-22,-552,0,0,0,0],[11454,1866,-59,-1680,0,0,0,0],[11455,4531,-1387,-3977,0,0,0,0],[11461,5865,-3455,-4437,905,0,0,0],[11464,9162,-8672,-2204,6188,-14336,-3121,-1169],[11466,1794,175,-1616,0,0,0,0],[11470,7531,-6479,-2848,3734,-26269,-1355,-1692],[11476,9151,-8903,-742,6197,-9563,-4734,-228],[11479,1e4,-9158,-4017,9334,-14175,-387,-1537],[11484,3148,-76,-2875,0,0,0,0],[11486,5862,-1839,-5318,816,0,0,0],[11487,3214,-968,-2753,0,0,0,0],[11488,9400,-6916,-6366,9432,-11994,168,-826],[11489,3194,-522,-2861,0,0,0,0],[11495,9176,-7525,-4894,6033,-41096,112,-3130],[11497,7442,-6940,-591,3748,-14082,-2973,-169],[11502,3788,-3316,-337,0,-11791,-1170,-103],[11503,4106,-3482,-1039,0,-15226,-1105,-552],[11505,7485,-6795,-1751,3752,-18197,-2269,-940],[11506,9174,-8210,-3601,6144,-24709,-1058,-2142],[11507,5866,-2683,-4947,859,0,0,0],[11508,4511,-732,-4138,0,0,0,0],[11509,7200,-3427,-6332,4192,0,0,0],[11510,1e4,-7357,-6773,8866,-43311,608,-2983],[11519,5805,-5088,-1362,961,-18058,-1640,-727],[11521,5684,-5118,-459,947,-14642,-1932,-130],[11527,1e4,-8372,-5469,9173,-26619,647,-2290],[11528,7541,-5976,-3848,3669,-37994,-790,-2402],[11533,4470,-69,-4173,0,0,0,0],[11534,3060,344,-2786,0,0,0,0],[11535,5850,-949,-5541,783,0,0,0],[11536,1e4,-6142,-7891,8416,-62376,-559,-3740],[11538,9166,-6639,-6042,5835,-62342,30,-4049],[11539,9400,-4474,-8267,8385,-22424,-920,-1192],[11541,7521,-5321,-4722,3556,-52349,-871,-3023],[11557,5929,-4126,-3579,929,-41764,-1074,-2161],[11563,5936,-4946,-2196,972,-24107,-1262,-1280],[11568,2143,1025,-1709,0,0,0,0],[11570,1518,-1301,-169,0,-5313,-444,-61],[11577,7200,-2338,-6810,3920,0,0,0],[11578,7200,-1185,-7102,3722,0,0,0],[11580,9068,-1660,-8800,4663,-131614,-4850,158],[11583,9400,-3052,-8891,7839,-25869,-1414,-1343],[11590,405,119,-349,0,0,0,0],[11595,3536,1204,-3072,491,-36109,1300,4787],[11608,4549,4302,-1125,785,0,0,0],[11610,5930,-4577,-2922,953,-32098,-1013,-1759],[11611,1872,1804,-142,0,0,0,0],[11621,2169,1871,-914,0,0,0,0],[11623,1362,799,-991,0,0,0,0],[11624,4042,1636,-3440,0,0,0,0],[11625,5591,2470,-4807,815,0,0,0],[11626,5826,-41,-5604,769,0,0,0],[11627,1e4,-4759,-8795,7882,-80976,-3321,-4306],[11628,7200,0,-7200,3650,0,0,0],[11629,9131,-5589,-6997,5550,-85702,-1386,-4900],[11630,1e4,-3247,-9458,7369,-93416,-5106,-4848],[11633,6780,4078,-5002,3082,-46980,4420,7682],[11640,3564,598,-3293,475,-42360,568,4351],[11649,1708,1587,-438,0,0,0,0],[11656,9400,9112,-2308,9990,21,1672,10],[11658,4527,4415,-371,784,0,0,0],[11659,7200,7175,-595,5000,0,0,0],[11660,9400,9368,-776,1e4,731,1274,28],[11665,4241,-3206,-2031,0,-24072,-892,-1169],[11668,5179,3606,-3500,834,0,0,0],[11670,4124,-2505,-2784,0,-35438,-1084,-1475],[11673,1e4,-1646,-9864,6998,-96651,-4134,-77],[11674,3192,2076,-2205,0,0,0,0],[11675,9003,-4430,-7650,5188,-106192,-3959,-5375],[11676,3697,1962,-2892,0,0,0,0],[11678,7312,-3751,-5885,3202,-79439,-2671,-3571],[11679,7200,3427,-6332,4192,0,0,0],[11680,8661,122,-8526,4374,-119941,-227,9469],[11681,7417,-2095,-6856,2984,-100691,-3832,-1568],[11718,4702,4171,-1907,802,0,0,0],[11719,7200,6980,-1767,4995,0,0,0],[11720,2568,1965,-1462,0,0,0,0],[11731,4626,-3771,-1702,0,-20496,-1058,-970],[11735,4448,-2324,-3367,0,-44860,-1441,-1597],[11738,1551,-941,-1012,0,-13062,-423,-486],[11740,1270,-371,-1111,0,-15609,-422,27],[11743,7617,-1460,-7250,2985,-106688,-3299,765],[11746,5836,-3557,-4076,886,-51183,-1436,-2375],[11747,5416,3114,-4219,832,0,0,0],[11749,1e4,4759,-8795,7882,-62285,3199,10535],[11750,7112,-2581,-6324,1962,-91484,-3601,-2589],[11751,1e4,0,-1e4,6862,-92684,-75,7484],[11752,9400,0,-9400,7300,-25666,-21,2073],[11753,9022,-2763,-8456,4820,-126735,-6000,-4365],[11754,5660,-2455,-4718,0,-65738,-2312,-2014],[11755,5770,-3001,-4475,847,-59785,-1943,-2367],[11756,7072,-3035,-6045,1999,-85492,-3279,-3132],[11757,8253,-3289,-7335,4586,-106910,-4646,-4302],[11759,7200,6594,-2892,4965,0,0,0],[11777,1e4,9966,-826,9400,2640,4602,102],[11791,4915,3944,-2704,820,0,0,0],[11816,3965,-1728,-3230,0,-44550,-1464,-1116],[11817,1449,-646,-1147,0,-15689,-491,-335],[11821,9400,6916,-6366,9432,-8570,1499,1582],[11823,9400,5774,-7418,8953,-13221,1104,2155],[11824,9400,1547,-9272,7444,-22974,458,3368],[11825,6217,-568,-5940,1614,-84937,-1405,3404],[11826,8068,-870,-7840,4130,-114912,-2347,3788],[11827,6127,-1129,-5751,808,-83250,-2194,1209],[11828,5979,-1608,-5461,805,-79005,-2573,-405],[11829,5764,-2017,-5067,0,-72413,-2550,-1403],[11830,4591,-3160,-2696,0,-32514,-980,-1546],[11856,1e4,9694,-2455,9391,77,6037,34],[11859,8965,8753,-731,6077,244,6988,600],[11861,7200,6028,-3938,4879,0,0,0],[11865,8912,5414,-6871,5411,-64054,5661,10585],[11870,7200,5297,-4876,4716,0,0,0],[11879,3348,-899,-2988,0,-42391,-1172,126],[11880,1262,-190,-1158,0,-16248,-298,478],[11886,8837,4181,-7604,5058,-82212,4433,13560],[11887,6197,1071,-5837,2448,-75289,1137,8565],[11888,3867,62,-3647,507,-49847,-183,3400],[11919,6871,6475,-565,3470,-4219,5824,840],[11921,4623,4226,-442,773,-5287,4022,736],[11922,9400,8608,-3776,9930,-1701,1978,417],[11926,1699,1189,-983,0,-8434,1284,1380],[11929,1677,1495,-204,0,-2636,1465,333],[11930,4835,4090,-1793,795,-11457,4288,2044],[11933,6883,4881,-4359,3259,-34452,5440,5951],[11945,6976,6402,-1647,3507,-7148,6259,1413],[11949,4315,-1432,-3770,0,-53447,-1698,-587],[11953,1769,1461,-643,0,-4823,1513,812],[11954,4721,3311,-2863,742,-23727,3630,3977],[11956,1e4,7357,-6773,8866,-30949,5412,5712],[11958,6232,171,-5983,2417,-82424,-183,6197],[11959,4433,-467,-4167,0,-58920,-972,2217],[11960,4629,-1205,-4188,0,-59922,-1747,82],[11961,4690,-861,-4349,0,-62197,-1484,1127],[11962,3365,-580,-3100,0,-43933,-939,1006],[11984,8983,8534,-2168,6074,-3446,8214,851],[11985,1e4,9158,-4017,9334,-6141,7142,1506],[11986,833,102,-770,0,-10066,81,907],[11987,5022,3037,-3569,762,-33638,3311,5406],[11988,2413,-1991,-678,0,-10105,-632,-360],[12004,1374,-11,-1283,0,-17532,-101,1075],[12006,5313,4171,-2650,859,-18638,4561,3286],[12024,8989,8072,-3537,6027,-11955,9197,2599],[12025,6968,6055,-2650,3466,-13421,6513,2581],[12026,6989,5584,-3590,3410,-22878,6291,4216],[12027,5282,4733,-1247,880,-7633,4683,1351],[12046,7452,-4554,-5422,3395,-67215,-1611,-3470],[12047,7200,-4422,-5682,4476,0,0,0],[12048,9400,-5774,-7418,8953,-17273,-155,-1036],[12049,4536,-2010,-3699,0,0,0,0],[12050,7200,4422,-5682,4476,0,0,0],[12051,589,52,-528,0,0,0,0],[12055,8958,6490,-5926,5705,-43722,7335,7852],[12062,4110,2059,-3219,601,-33750,2236,5103],[12072,643,-564,-45,0,0,0,0],[12075,1886,-1538,-658,0,0,0,0],[12081,883,370,-724,0,0,0,0],[12083,1727,-1292,-788,0,-9963,-410,-431],[12089,9400,-1547,-9272,7444,-26765,-1145,-21],[12100,1e4,6142,-7891,8416,-47742,3988,7782],[12108,9400,7869,-5141,9758,-4534,1909,1016],[12111,1e4,8372,-5469,9173,-16374,6895,3668],[12113,8985,7387,-4805,5913,-25497,8878,5182],[12141,3230,-2826,-707,0,0,0,0],[12165,9400,-9368,-776,1e4,-1016,-1108,-51],[12236,533,108,-471,0,0,0,0],[12237,1336,735,-977,0,-9851,798,1495],[12239,6504,3098,-5363,2817,-57375,3353,8963],[12240,6261,2058,-5608,2575,-66511,2288,9452],[12241,8731,1465,-8464,4493,-109655,1921,14438],[12242,8768,2844,-8133,4726,-96915,3360,15544],[12243,9400,4474,-8267,8385,-17248,886,2917],[12244,9400,3052,-8891,7839,-20293,723,3538],[12247,1e4,1646,-9864,6998,-82962,1654,12162],[12248,1e4,3247,-9458,7369,-73281,2612,12775],[12249,7200,1185,-7102,3722,0,0,0],[12250,7200,2338,-6810,3920,0,0,0],[12251,5782,855,-5505,773,0,0,0],[12252,5709,1704,-5238,791,0,0,0],[12253,4394,571,-4074,0,0,0,0],[12254,4262,1154,-3833,0,0,0,0],[12257,2621,956,-2230,0,0,0,0],[12258,2901,704,-2579,0,0,0,0],[12261,1393,453,-1193,0,0,0,0],[12262,1657,361,-1466,0,0,0,0]]};function F3(t,e){let n=p2-1,i=Math.min((n-1)/2,1/(t[45]*t[1])),s=n;if(e!==void 0&&t[1]>0&&t[0]>0.045){let u=-1/0;for(let d=Math.ceil(n-2*i);d<=n-i;d++){let h=0;for(let m=0;m<5;m++)h+=t[V0+d*o0+8*m]+t[V0+d*o0+8*m+4];if(h>u)u=h,s=d}s+=e*i}let r=Math.min(n,Math.floor(s)),a=s-r,o=V0+o0*r;function l(u,d,h){let m=o+u*8+d*4+h;return t[m]+a*(t[r===n?m:m+o0]-t[m])}function c(u,d,h){let m=l(u,d,h),g=l(u,1-d,h);return m+Math.max(0,-m-g)/2}return{displacement:l,edge:c}}function Ml({xyz:t,tri:e}){let n=t.length/3,i=new Map,s=[],r=[],a=[];function o(l,c){let u=Math.min(l,c)*(t.length/3)+Math.max(l,c);if(!i.has(u))s.push([l,c,n]),i.set(u,n++);return i.get(u)}for(let l=0;l<e.length;l+=3){let c=[];for(let u=0;u<3;u++){let d=e[l+u],h=e[l+(u+1)%3];if(c.push(d),(d|h)%2===0)c.push(o(d,h))}if(c.length===3)a.push(...c);else if(c.length===4){let u=c.findIndex((d)=>d>=t.length/3);a.push(c[u],c[(u+1)%4],c[(u+2)%4],c[u],c[(u+2)%4],c[(u+3)%4])}else{for(let u=0;u<6;u++)a.push(c[u],c[(u+1)%6],n);r.push([n++,c])}}return{count:n,splits:s,faces:r,tri:new Uint16Array(a)}}var O3=new WeakMap;function B3(t,e,n,i,s){let r=t[On],a=t[_2]?[0,3,1]:[0,1],o=n===0?1:-1,{edge:l,displacement:c}=F3(t,i),u=new Float64Array(7*a.length*2),d=new Float64Array(u.length),h=Si(7,a.length,2,(p,f,E)=>{let C=kt(p-1,0,4),x=a[f],y=p===0?0:p===6?1:p/5-0.1,b=x===3?0.6666666666666666:x,A=(I)=>p===0?0:p===6?t[17]/2:c(C,I,x),_=A(0),S=A(1),L=(p*a.length+f)*2,R=(_-S+o*Math.max(0,_+S))/2;u[L]=_+S,d[L]=e[2]+(_-S)/2;let P=l(C,n,2)+r*(1.8+4.7*Math.sin(y*Math.PI)),G=[e[0]+(0.5-y)*t[15],e[1]+(b-0.5)*(t[18]+(E?2.75*r:0)),e[2]+(E?o*Math.max(P,o*R+r):R)];return E&&s?s(G,R,o):G}),m=O3.get(h.tri)??Ml(h);O3.set(h.tri,m);let g=new Float32Array(3*m.count);g.set(h.xyz);let v=new Uint8Array(m.count);for(let p=0;p<u.length;p+=2)v[p]=+(u[p]===0);for(let[p,f,E]of m.splits){let C=u[p]*u[f]<0,x=C?kt(u[p]/(u[p]-u[f]),0.0001,0.9999):0.5;for(let y=0;y<3;y++)g[3*E+y]=(1-x)*g[3*p+y]+x*g[3*f+y];if(C)v[E]=1,g[3*E+2]=(1-x)*d[p]+x*d[f]}for(let[p,f]of m.faces){let[E,,C,,x]=f,y=Math.min(u[E],u[C],u[x])<0&&Math.max(u[E],u[C],u[x])>0,[b,A]=y?f.filter((_)=>v[_]):[E,C];for(let _=0;_<3;_++)g[3*p+_]=y?(g[3*b+_]+g[3*A+_])/2:(g[3*E+_]+g[3*C+_]+g[3*x+_])/3}return{xyz:g,tri:m.tri}}var ts=[{origin:[0.9803,-0.4232],angle:-0.022475,glottis:[-41.936,-112.6484],jaw:[1.001,0.266],lips:[37.876,-25.731],plane:3.209},{origin:[0,0],angle:0,glottis:[-40.2511,-103.1778],jaw:[0,0],lips:[34.187,-25.744],plane:3.3675},{origin:[0.4659,0.8747],angle:0.013633,glottis:[-36.8684,-107.7333],jaw:[1.88,0.411],lips:[36.025,-25.588],plane:3.5055},{origin:[1.3045,1.8765],angle:0.030557,glottis:[-34.322,-111.453],jaw:[3.708,0.689],lips:[37.82,-25.757],plane:3.4385},{origin:[3.6836,1.1905],angle:0.0471033,glottis:[-35.744,-123.7522],jaw:[1.406,-5.639],lips:[45.282,-30.496],plane:2.218},{origin:[3.4767,-0.6583],angle:0.0432712,glottis:[-35.6034,-124.9361],jaw:[3.336,-4.4],lips:[47.862,-30.88],plane:3.556},{origin:[2.8993,-2.7008],angle:0.0348492,glottis:[-41.2711,-104.7956],jaw:[5.143,0.597],lips:[40.164,-24.392],plane:4.633},{origin:[3.7306,-0.8214],angle:0.0508025,glottis:[-36.3355,-106.6049],jaw:[7.767,2.385],lips:[46.238,-24.178],plane:3.0095},{origin:[3.0691,1.2658],angle:0.0372455,glottis:[-34.7698,-103.9417],jaw:[-0.759,-1.3],lips:[37.195,-27.341],plane:4.005},{origin:[3.3149,1.6178],angle:0.0452435,glottis:[-35.9436,-123.7446],jaw:[0.428,-3.644],lips:[44.994,-30.415],plane:3.2105},{origin:[-0.2426,-0.0889],angle:0.0349851,glottis:[-36.9807,-121.9927],jaw:[3.141,-0.979],lips:[47.451,-29.033],plane:2.9875},{origin:[1.9927,-0.4548],angle:0.0282703,glottis:[-36.021,-117.1725],jaw:[3.361,-1.872],lips:[37.602,-26.187],plane:3.4985},{origin:[2.0438,0.112],angle:0.024967,glottis:[-42.9502,-111.0127],jaw:[2.518,-0.522],lips:[41.121,-24.596],plane:4.0155},{origin:[2.8537,0.2352],angle:0.0358984,glottis:[-39.7553,-109.1671],jaw:[2.845,-0.204],lips:[39.495,-26.192],plane:2.3385},{origin:[-2.1032,-2.4722],angle:-0.0632051,glottis:[-45.7564,-105.3488],jaw:[-0.976,-2.518],lips:[36.408,-28.2],plane:4.277},{origin:[-2.3665,-1.1977],angle:-0.0475001,glottis:[-41.5591,-109.0881],jaw:[1.636,-1.491],lips:[38.192,-27.388],plane:2.8595},{origin:[1.8279,-1.665],angle:-0.0102831,glottis:[-41.8757,-101.1204],jaw:[-1.114,-1.731],lips:[36.67,-27.074],plane:3.7225},{origin:[0.5339,-1.9075],angle:-0.0109252,glottis:[-39.8082,-117.0683],jaw:[1.313,-1.446],lips:[38.02,-27.088],plane:5.0865},{origin:[-0.7855,-4.2634],angle:-0.0573282,glottis:[-42.4325,-119.0092],jaw:[0.73,-4.361],lips:[42.878,-29.816],plane:3.4545},{origin:[0.0105,-2.6178],angle:-0.0859989,glottis:[-49.326,-125.0154],jaw:[-0.1,-4.991],lips:[43.116,-30.348],plane:2.265},{origin:[1.4481,-3.33],angle:-0.0389842,glottis:[-41.8845,-114.6038],jaw:[2.254,-1.992],lips:[42.829,-27.349],plane:2.765},{origin:[0.5594,-1.8622],angle:-0.0306503,glottis:[-43.9946,-112.2301],jaw:[-0.473,-5.513],lips:[42.412,-30.247],plane:2.2355},{origin:[0.4088,-0.7591],angle:-0.0062239,glottis:[-43.3159,-82.5483],jaw:[8.9,8.628],lips:[38.801,-31.179],plane:2.6545},{origin:[0,0],angle:0,glottis:[-42.2589,-69.9218],jaw:[0,0],lips:[31.771,-34.599],plane:1.706},{origin:[0.5246,1.4449],angle:0.0090404,glottis:[-41.3635,-69.3524],jaw:[5.525,6.93],lips:[35.921,-30.938],plane:-0.3105},{origin:[0.4034,2.5824],angle:0.0065916,glottis:[-40.5641,-73.5846],jaw:[6.782,7.593],lips:[37.339,-29.234],plane:-0.2845},{origin:[1.5503,0.1066],angle:0.0045162,glottis:[-38.9547,-76.391],jaw:[3.629,3.608],lips:[40.256,-33.676],plane:1.059},{origin:[0.7467,-0.668],angle:0.0096638,glottis:[-38.0294,-82.5302],jaw:[6.564,6.89],lips:[41.704,-32.151],plane:0.7925},{origin:[0.5184,1.7617],angle:0.0070875,glottis:[-41.4674,-70.7812],jaw:[10.283,9.743],lips:[38.428,-29.129],plane:2.55},{origin:[0.6798,0.6226],angle:0.0088358,glottis:[-39.9683,-67.8432],jaw:[9.83,9.554],lips:[40.972,-30.079],plane:3.2715},{origin:[-0.8955,-0.0532],angle:0.0028328,glottis:[-41.4503,-72.2121],jaw:[1.348,-0.512],lips:[34.71,-36.919],plane:2.276},{origin:[0.5435,0.0612],angle:0.0070505,glottis:[-39.177,-79.359],jaw:[5.029,4.445],lips:[40.457,-33.918],plane:0.9765},{origin:[-0.6357,1.127],angle:0.0075245,glottis:[-39.6604,-80.1043],jaw:[6.102,6.356],lips:[40.931,-33.468],plane:1.962},{origin:[-1.7708,1.3708],angle:0.0085223,glottis:[-39.1774,-81.2421],jaw:[7.813,6.732],lips:[35.47,-31.538],plane:-0.1765},{origin:[0.5045,0.4215],angle:0.0064277,glottis:[-40.1831,-67.3324],jaw:[7.609,8.193],lips:[39.221,-30.157],plane:2.099},{origin:[-0.5747,-0.6618],angle:0.0076842,glottis:[-40.1856,-66.8956],jaw:[8.188,8.653],lips:[38.215,-28.114],plane:2.722},{origin:[-0.8771,-2.2997],angle:0.0002159,glottis:[-45.207,-67.8061],jaw:[5.626,4.919],lips:[36.092,-32.463],plane:2.778},{origin:[-0.7144,0.9178],angle:0.0065687,glottis:[-43.1646,-74.6394],jaw:[5.858,3.912],lips:[35.981,-33.521],plane:3.796},{origin:[0.4672,-1.0769],angle:0.0118612,glottis:[-39.5084,-78.2515],jaw:[5.225,1.698],lips:[36.629,-34.226],plane:2.448},{origin:[0.264,-0.6521],angle:0.0098548,glottis:[-38.4209,-87.4423],jaw:[6.62,4.254],lips:[37.557,-32.536],plane:-1.272},{origin:[0.2052,-1.1237],angle:0.006131,glottis:[-41.2848,-80.966],jaw:[3.867,-0.524],lips:[38.138,-35.959],plane:2.191},{origin:[0.1648,-0.4961],angle:0.0057454,glottis:[-38.9062,-85.4809],jaw:[7.195,4.346],lips:[39.363,-35.039],plane:0.9685},{origin:[1.1613,-0.6974],angle:0.0044802,glottis:[-39.4494,-83.2279],jaw:[7.041,4.705],lips:[41.965,-34.248],plane:1.3645},{origin:[0.9429,0.2535],angle:-0.0008682,glottis:[-39.1001,-82.0208],jaw:[4.801,0.607],lips:[39.876,-36.121],plane:1.2175}];var z3=[[101.2887,151.4651,-0.0048893],[100.3991,159.131,-0.0476488],[101.6009,163.2308,-0.0260954],[101.3831,166.6527,-0.0121673],[96.212,161.6346,-0.0418273],[96.9194,162.2366,-0.0451564],[94.1802,145.8905,-0.1033994],[96.1124,147.4939,-0.123145],[99.1643,145.5882,-0.0763821],[96.5281,162.061,-0.04071],[97.791,159.6282,-0.0412018],[99.5254,155.498,0.0124184],[94.1357,150.7984,-0.0689235],[95.1758,147.9917,-0.0861518],[103.0563,145.0098,-0.0353735],[104.5961,148.5169,-0.0051179],[99.3726,141.3944,-0.0855844],[101.3754,154.4964,0.0172807],[105.7792,156.6224,0.0203364],[104.7431,161.3353,0.0357833],[103.4745,152.2287,-0.0076533],[100.648,150.2297,-0.0599942],[84.9251,168.5021,-0.2837338],[90.723,120.3695,-0.4030601],[90.4997,120.7818,-0.3925003],[91.3827,124.3561,-0.3338558],[92.8991,126.7055,-0.3475563],[92.9715,132.0211,-0.2854089],[90.5227,122.3076,-0.3684206],[91.564,119.852,-0.4179502],[90.9751,123.1409,-0.4184301],[92.3754,129.0632,-0.3314851],[91.9136,129.5635,-0.3256109],[92.187,130.6952,-0.2737106],[91.6719,119.3403,-0.4086086],[91.5096,119.0351,-0.3884157],[87.9824,119.6756,-0.4366551],[86.1498,127.8397,-0.3706934],[85.8673,164.0237,-0.3388527],[86.9941,172.1292,-0.2362988],[84.9569,166.4374,-0.3370915],[86.9772,170.7553,-0.2834825],[86.7905,168.7424,-0.3125612],[87.6324,167.7101,-0.326042]];var Ai=(t)=>zn[t].subject;function Y0(t,e){let n=k3.get(e);if(n)return n;let i={dominant:t,angle:0,axis:0,glottis:[0,0],jaw:[0,0],lips:[0,0],plane:0};for(let s=0;s<ts.length;s++){let r=e[wi+s];if(!r)continue;if(r>e[wi+i.dominant])i.dominant=s;let a=ts[s];i.angle+=a.angle*r,i.axis+=(a.angle+z3[s][2])*r,i.plane+=a.plane*r;for(let o of["glottis","jaw","lips"])i[o][0]+=r*a[o][0],i[o][1]+=r*a[o][1]}return k3.set(e,i),i}var k3=new WeakMap;function q0(t,e,n){let{angle:i,glottis:s}=n?Y0(t,n):ts[t];return[s[0]+Math.cos(i)*e[0]-Math.sin(i)*e[1],s[1]+Math.sin(i)*e[0]+Math.cos(i)*e[1],e[2]??0]}var ni=(t,e)=>[t[e],t[e+1],t[e+2]];function Ti(t,e){let n=Y0(t,e),i=kt(e[38],0,1),s=Math.max(0,e[39]),r=kt(0.68*i+0.32*kt(s/11,0,1),0,1),a=kt(W0(e,31,2)*(1-e[38]*(e[38]>0?1.05:1)),11.5,54),o=kt(4*W0(e,31,0)/(Math.PI*a),0,36),l=0;for(let g=0;g<zn.length;g++){let v=e[wi+g];if(v)l+=v*4*zn[g].area[31]/(Math.PI*zn[g].width[31])}let c=e[Bn]??0,u=e[Bn+1]??0,d=e[Bn+2]??0,h=n.lips[1]-0.18*e[36]-0.15*(o-l-c+u)+0.5*(c+u),m=n.lips[0]+e[39]+(Ai(t)===2?10.4:8.4);return{middle:h,xLip:m,aperture:o,width:a,tuck:d,pucker:r}}function wl(t,e){let{jaw:n,glottis:i}=Y0(t,e),{xLip:s,middle:r,aperture:a}=Ti(t,e),o=Ai(t)===2,l=(c)=>q0(t,l0(e,c,2,2),e);return{root:l(1),body:l(4),tip:l(8),jaw:[(o?23:26)+n[0]-e[36]*0.19,(o?-72:-69)+n[1]-e[36],0],hyoid:q0(t,ni(e,a0+6),e),larynx:[i[0],i[1]+e[41],0],lips:[s-1,r-0.5*a,0],velum:ln(e,5,3,1)}}var El={skin:0,brain:1,cord:2,muscle:4,ligament:4,gland:4,fat:5,tendon:5,cartilage:6,bone:7,sclera:8,iris:9,pupil:10,lung:12,diaphragm:13,gingiva:14,tongue:15,dentin:16,air:17,palate:19,vocal:20};function le(t,e,n,i=!1,s){return{name:t,layer:e,...n,static:i,key:s,rank:El[e]}}function Al(t,e,n,i){let s=Mt(-12,-100,n);return t?[0.915*e+0.138*n+2+5*s,0.934*n-0.147*e+0.5,0.945*i]:[0.963*e+0.011*n+0.75,n-2,i]}var Tl=(t,e,n,i)=>{let s=-i/99,r=Math.cos(s),a=Math.sin(s);return[(t+65)*r-(e-13)*a-65+n,(t+65)*a+(e-13)*r+13]};function Rl(t,e,n){let i=Math.abs(n),s=Mt(3,31,t)*Mt(42,12,i),r=-25.55+0.29*Math.sin(0.13*i),a=Mt(r+0.43,r-0.33,e),o=s*Mt(24,8,Math.abs(e+25.5)),l=s*Mt(10.2,6.5,Math.abs(e+25.5)+0.011*i*i)*Mt(26,20,i),c=Mt(-85,-5,t)*Mt(67,37,i)*Mt(-111,-62,e)*((1-s)*Mt(-10,-44,e)+s*a);return[o,a,c,l]}function G3(t){let e=t?[[31.2,0],[30.7,4.6],[27,12.3],[20.9,18.2],[13.2,22],[4.4,24.7],[-5.6,27.1],[-16.2,27.9],[-22,28]]:[[26.6,0],[26.3,2.9],[24.6,8.8],[19.6,13.6],[13.7,18.7],[5.5,21.8],[-4.8,24.6],[-16,25.6],[-22,25.8]],n=[...e.slice(1).reverse().map(([r,a])=>[r,-a]),...e],i=(n.length-1)*5,s=Array.from({length:i+1},(r,a)=>{let o=Math.min(n.length-2,Math.floor(a/5)),l=a/5-o,c=n[Math.max(0,o-1)],u=n[o],d=n[o+1],h=n[Math.min(o+2,n.length-1)];return u.map((m,g)=>m+0.5*l*(d[g]-c[g]+l*(2*c[g]-5*m+4*d[g]-h[g]+l*(3*(m-d[g])+h[g]-c[g]))))});return Fn(s.length,16,(r,a)=>{let[o,l]=s[r],[c,u]=s[Math.max(0,r-1)],[d,h]=s[Math.min(i,r+1)],g=(5.6-0.8*Mt(8,29,o))*(0.5+0.5*Mt(-22,-15,o))*Math.cos(a)/Math.hypot(d-c,h-u),v=(t?8.9:7.7)-0.8*Math.cos(r*2*Math.PI/5);return[o+(h-u)*g,(t?-8.6:-39)+v*Math.sin(a),l-(d-c)*g]})}function H3(t,e){let n=(y)=>t.get(y),i=[];function s(y,b,A){i.push(le(y,b,A,!0))}let r=(y,b,A)=>Al(e,y,b,A),a=(y,b,A)=>{let _=r(y,b,A),S=Math.abs(A),L=Mt(34,49,y)*Mt(23,7,S)*Mt(-11,6,b)*Mt(45,14,b),R=Mt(-30,23,y)*Mt(54,13,S)*Mt(-35,-54,b)*Mt(-99,-75,b),P=Mt(-117,-33,y)*Mt(81,17,S)*Mt(-196,-155,b),G=Mt(-29,-56,b)*Mt(-100,-74,b)*Mt(-61,12,y)*Mt(71,17,S),I=e?4*Mt(-53,-76,b)+34*Mt(-84,-139,b):5*Mt(-66,-86,b)+21*Mt(-80,-132,b);if(_[0]+=L*(e?13:7.6)+R*(e?8.5:9)+P*I,_[1]+=2.1-4*R-2*L-(e?8:2.2)*G,y>18)_[1]-=1.05*Mt(19,25,y)*Mt(18,6,Math.abs(S-32))*Mt(47,50,b)*Mt(61,51,b);return _};s("Cranium","bone",Pe(n("skull"),r));let o=(y,b,A)=>{let _=r(y,b,A);return _[0]+=e?0.9:-1.2,_[1]+=2.3+4.8*Mt(-8,29,y),_},l=Pe(n("maxillary"),o);s("Upper teeth","dentin",l);let c=Cl(l);s("Upper gingiva","gingiva",Pe(G3(!0),o)),s("Cervical spine","bone",Pe(n("cervical"),(y,b,A)=>{let _=r(y,b,A);return _[0]+=Mt(20,-105,b)*27+8,_}));let u=e?"2":"1";s("Nasal passages","air",n("nose"+u)),s("Sinuses","air",n("sinus"+u)),s("Fat pads","fat",n("fat"+u)),s("Cerebrum","brain",H0(r(-67,83,0),[80,57,61],32)),s("Cerebellum","brain",H0(r(-118,41,0),[34,25,46],22)),s("Spinal cord","cord",Qe([r(-96,35,0),r(-94,1,0),r(-96,-46,0),r(-97,-96,0),r(-108,-143,0)],[12,7,6,6,5],1.1,18));for(let y of["L","R"]){let b=y==="L"?1:-1,A=y==="L"?"R":"L";s("Eye "+y,"sclera",Pe(n("sclera"+A),a));let _=n("iris"+A),S=new Float32Array(_.xyz.length),L=Pe(_,(R,P,G,I)=>{let O=Math.hypot(P-46.7,G-31.7*b),W=0.9+0.15*Math.sin(41*Math.atan2(P-46.7,G-31.7*b)),z=1-0.76*Mt(4.3,5.9,O);return S.set([0.074*W*z,0.134*W*z,0.131*W*z],3*I),a(26.08-0.043*O*O+(R-22.9)*0.25,P,G)});i.push({...le("Iris "+y,"iris",L,!0),paint:S}),s("Pupil "+y,"pupil",H0(a(26.24,46.7,31.7*b),[0.37,2.29,2.29],24)),s("Pharyngeal wall "+y,"muscle",Qe([r(-60,7,16*b),r(-62,-19,18*b),r(-64,-57,16*b),r(-60,-104,11*b),r(-55,-136,11*b)],[6,9,7,6,5],1.2))}let d=n("skin"),h=Pe(d,a);h.envelope=n("envelope").tri;let m=new Float32Array(4*d.xyz.length/3);for(let[y,b,A,_,S,L,R,P]of U3.weights)m.set([b/1e4,A/1e4,_/1e4,S/1e4],4*y),h.xyz[3*y+1]-=(e?0.934*R-0.147*L:R)/1e4,h.xyz[3*y+2]+=(e?1.210000000000001*_-0.945*P:-P)/1e4;let g=a(39.4,-25.65,0)[1],v=new Float32Array(2*d.xyz.length),p=new Float32Array(d.xyz.length);for(let y=0;y<d.xyz.length;y+=3){let[b,A,_]=ni(d.xyz,y),S=Rl(b,A,_),L=y/3,R=m[4*L],P=m[4*L+1],G=m[4*L+2],I=m[4*L+3],O=Mt(0,0.58,R),W=(q,ot)=>q+O*(ot-q),z=W(S[0],R),nt=W(S[1],0.5-0.5*P/Math.max(0.01,R)),X=S[2]*(1-O)+nt*O,tt=W(S[0]*(1-2*S[1])*Math.sqrt(Math.max(0,1-(_/23)**2)),P),Z=W(_*Math.min(1,S[0]*1.12)*0.89,22*G),at=W(S[3],I),rt=Math.abs(_);v.set([z,nt,X,at,tt,Z],6*L);let Lt=Mt(25,13,Math.abs(rt-33))*Mt(6,1,Math.abs(A-61+0.012*(rt-33)**2))*Mt(2,15,b),Tt=Mt(19,12,Math.abs(rt-32))*Mt(8,4,Math.abs(A-47))*Mt(7,17,b),Y=d.visibility[y/3]/65535,B=(1-0.83*Lt-0.21*Tt)*(0.06+0.94*Math.pow(Y,0.9));p.set([B*(0.79-0.19*at),B*(0.501-0.307*at),B*(0.375-0.204*at)],y)}let f=(y,b,A)=>{let _=r(y,b,A),S=Mt(-45,21,y);return _[0]+=(e?5.9:3)*S,_[1]-=(e?5.2:1.4)*Mt(-25,-64,b)*S,_},E=Pe(n("jaw"),f),C=Pe(n("mandibular"),f),x=Pe(G3(!1),f);return{stable:i,skin:h,paint:p,weights:v,jaw:E,teeth:C,gums:x,lipCenter:g,edge:c}}function Cl(t){return Array.from({length:33},(e,n)=>{let i=0,s=1/0;for(let r=0;r<t.xyz.length;r+=3){let a=t.xyz[r+2];if(Math.abs(a-(n-16))>1.75||t.xyz[r]<11||t.xyz[r+1]>=s)continue;i=t.xyz[r],s=t.xyz[r+1]}if(!Number.isFinite(s))throw Error("Missing anterior dental surface");return[i,s]})}function Pl(t,e,n){let{middle:i,xLip:s,aperture:r,width:a,tuck:o}=Ti(e,n),l=(h,m,g)=>h+(m-h)*g,c=Mt(0,2.1,n[Bn+5]??0),u=kt((n[Bn+6]||a)*0.5,3,15),d=Si(14,2,41,(h,m,g)=>{let v=(g-20)/20,p=u*v,f=kt(2+2.5*v,0,4),E=Math.min(3,Math.floor(f)),C=l(n[Bn+8+E]??0,n[Bn+9+E]??0,f-E),x=Math.floor(p)+16,y=p-Math.floor(p),b=l(t[x][0],t[x+1][0],y),A=l(t[x][1],t[x+1][1],y),_=s-3-o-10*v*v,S=kt(2*p/a,-1,1),L=i-0.5*r*Math.sqrt(1-S*S)-0.38,R=l(L-1.8,A-C,c*(1-Mt(1.6,4.5,C))),P=(h-3)/10,G=b+P*(P<0?13:Math.max(2,_-b)),I=P<0?R-55*P*P:l(R,L,Mt(0,1,P)),O=Mt(0.8,1,Math.abs(v));return[G,I-(1-m)*(4.6-2*v*v)-5*O,p]});return{...le("Lower lip lining","gingiva",d),rank:17.5,pigment:11226947}}function Il(t,e,n,i){let{skin:s,weights:r,paint:a}=t,o=Y0(e,n),l=Ai(e)===2,c=o.jaw[0]-0.18*n[36],u=(l?10.5:6.7)-o.jaw[1]+n[36],{middle:d,aperture:h,xLip:m,width:g,tuck:v,pucker:p}=Ti(e,n),f=g/44,E=s.xyz.slice(),C=i.filter((P)=>P.name.startsWith("Hyoid")||P.name.startsWith("Thyroid")||P.name.startsWith("Cricothyroid")||P.name==="Cricoid"||P.name==="Subglottis and trachea"),x=-u/99,y=Math.cos(x),b=Math.sin(x),A=t.lipCenter,_=l?35.7:40.2;for(let P=0,G=0;P<E.length;P+=3,G+=6){let[I,O,W]=[E[P],E[P+1],E[P+2]],z=r[G],nt=r[G+1],X=r[G+2]*(1-z),tt=r[G+3],Z=r[G+4],at=r[G+5],rt=Math.max(0,1-at/19*(at/19)),Lt=p*(tt*rt*4+z*(1-rt)*1.1),Tt=1-2*nt,Y=p*tt*rt*(1-0.45*Math.abs(Z))*Tt*1.6,B=1-0.24*p*(1-rt),q=Math.max(0.28,f);if(E[P]+=X*((I+65)*(y-1)-(O-13)*b+c)+z*(m-_+nt*(-1.4+0.3*c-v))+Lt,E[P+1]+=X*((I+65)*b+(O-13)*(y-1))+z*(d-A)+0.5*h*Z*B+Y,E[P+2]+=(q-1)*at,I>-76&&I<16&&O<-37&&O>-189&&Math.abs(W)<52){let ot=Mt(-76,-42,I)*Mt(52,27,Math.abs(W))*Mt(-189,-148,O)*Mt(-37,-57,O),ht=-90;for(let Gt=0;Gt<C.length;Gt++){let Pt=C[Gt].xyz;for(let Dt=0;Dt<Pt.length;Dt+=3){let Wt=E[P+1]-Pt[Dt+1],Bt=W-Pt[Dt+2];ht=Math.max(ht,Pt[Dt]-(Wt*Wt+0.83*Bt*Bt)/58)}}let ft=ht+6-E[P];E[P]+=ot*0.5*(ft+Math.sqrt(ft*ft+3.6))}}let S=(P)=>Pe(P,(G,I,O)=>[...Tl(G,I,c,u),O]),L=le("Face","skin",{xyz:E,tri:s.tri,envelope:s.envelope});L.paint=a;let R=Fn(5,28,(P,G)=>{let I=P*0.25;return[m-17+I*26,d+Math.cos(G)*Math.max(0.001,0.5*h),Math.sin(G)*22*f]});return[L,le("Mandible","bone",S(t.jaw)),le("Lower teeth","dentin",S(t.teeth)),le("Lower gingiva","gingiva",S(t.gums)),Pl(t.edge,e,n),le("Lip aperture","air",R)]}function Ll(t,e,n,i=V3(e,n)){let s=Y0(e,n),r=s.dominant,a=y3(n),o=a?.wall??b3(t.get("air"+r)),l=Math.cos(s.axis),c=Math.sin(s.axis),u=a?.wall??{...Pe(o,(h,m,g)=>[s.glottis[0]+l*h-c*m,s.glottis[1]+c*h+l*m,g-s.plane]),station:o.station},d=q0(e,ni(n,a0+6),n);return I3(u,i,n,a?.scan??zn[r],s.plane,s.lips[1],Ti(e,n).middle,d[1]),u}function Dl(t){let e=Si(6,7,2,(n,i,s)=>{let r=ln(t,5,i),a=t[m2+i],o=r[0]-a,l=r[1],c=r[2],u=[o,o-1,o,o,o-1,o+2][n],d=[o+14,o+a+3,o+a,o+a,o+a+6,o+18][n];return[s===0?u:d,[5,l+4,l+0.75,l-0.7,l-6,l-14][n],c]});return[le("Velopharyngeal port","air",X1(e)),le("Soft palate","palate",X1(Si(9,7,2,(n,i,s)=>ln(t,n,i,s))))]}function V3(t,e){let n=Si(9,3,5,(i,s,r)=>q0(t,l0(e,i,s,r),e));return N3(n,Ai(t)===2,Z1(e)?.clearance)}function Nl(t,e,n,i,s,r){let a=e[On],o=[],l=e[15],c=(x,y,b)=>ae(n,[x,y,b]),u=e[53]*Math.PI/180,d=e[54]*Math.PI/180,h=e[55],m=e[56],g=(x,y,b,A,_)=>{let S=A*a*(1+0.12*Math.min(_,2)),L=h3(y,b,S);v?.fit(x,y,L),o.push(le(x,"muscle",L,!1,y))},v=m3(t,e,n,i,s),p=s?0.846:1,f=(x,y,b)=>ae(i,[x*p,y*p,b*p]),E=(x,y,b,A)=>{let _=[0.32,0.81,1.05,0.89,0.82,0.86,1.01,0.79,0.32],[S,L]=y,R=L[0]-S[0],P=L[1]-S[1],G=L[2]-S[2],I=Math.hypot(R,P,G),O=x.startsWith("Lateral")?Math.min(0.23,4/I)*Mt(6,14,-R):0,W=_.map((tt,Z)=>{let at=Z/(_.length-1),rt=4*at*(1-at)*O;return ae(oe(S,L,at),[-P*rt,R*rt,0])}),z=Math.min(b*a,0.13*I),nt=Qe(W,_.map((tt)=>tt*z),A,18),X=le(x,"ligament",nt);X.pigment=14794401,o.push(X)};if(v?.bone){o.push(le("Hyoid bone","bone",v.bone));for(let[x,y]of Object.entries(v.bands))if(x==="Thyroepiglottic ligament")E(x,y,0.26,1.55);else E(x,y,0.6,3)}else o.push(le("Hyoid body","bone",Qe([-10,-7,-4,0,4,7,10].map((x)=>f(-0.021*x*x,0,x)),[1.6,2.05,2.4,2.6,2.4,2.05,1.6].map((x)=>x*p),1.61,14)));if(v)for(let[x,y]of v.pieces)o.push(le(x,"cartilage",y));let C=[];for(let x of[0,1]){let y=x===0?1:-1,b=x===0?" L":" R",A=B3(e,n,x,r,v?.fitFold);o.push(le("Vocal fold"+b,"vocal",x?A:X1(A)));let _=c(-l*0.5-2*a,1.4*a,y*(7*a-h)),S=ae(_,[a*4.6*Math.cos(d),0,-y*a*4.6*Math.sin(d)]),L=ae(_,[a*4.4*Math.sin(d),-0.8*a,y*a*4.4*Math.cos(d)]),R=v?.sides[x];if(R)C.push(R.ia);else{C.push(ae(_,[-1.7*a,1.2*a,0]));let P=H0(_,[3.8*a,4.8*a,3.5*a]);o.push(le("Arytenoid"+b,"cartilage",P)),o.push(le("Muscular process"+b,"cartilage",Qe([_,L],[1.83*a,1.45*a]))),o.push(le("Vocal process"+b,"cartilage",Qe([_,S,c(-0.48*l,0,y*(0.7*a+0.5*e[17]))],[1.9*a,1.4*a,0.75*a])))}if(R?.strap&&R.lateral)E("Lateral thyrohyoid ligament"+b,R.lateral,0.77,1.27),g("Thyrohyoid"+b,"Thyrohyoid",R.strap,2.35,e[99+5*Y1.indexOf("Thyrohyoid")]);else{let P=f(-2,0,y*9.3);o.push(le("Hyoid horn"+b,"bone",Qe([P,f(-6,0.2,y*13),f(-13,1.4,y*16),f(-22,3,y*18),f(-30,5,y*19),f(-33,6,y*19.4)],[2,2.4,2.05,1.65,1.24,1.5].map((G)=>G*p),0.77,12))),o.push(le("Hyoid lesser horn"+b,"bone",Qe([P,f(-4,3,y*10.5),f(-5,6,y*11)],[1.4,1.1,0.55].map((G)=>G*p),0.84,10)))}if(!v){let P=l*0.5+3.8*a;o.push(le("Thyroid lamina"+b,"cartilage",Qe([c(P,0,0),c(P-3*a,1,y*11*a),c(-7*a,2,y*15*a),c(-11*a,13*a,y*15*a)],[5*a,8*a,7*a,1.5*a],0.34)))}g("Cricothyroid"+b,"CT",R?.ct??[c(8*a,-17*a,y*3*a),c(9*a,-11*a,y*9*a),c(1*a,-3*a-11*a*Math.sin(u),y*13*a)],3.5,e[57]),g("Thyroarytenoid"+b,"TA",R?.ta??[c(l*0.5,-0.2,y*1.9*a),c(0.22*l,0,y*(7.1*a-m*0.55)),c(-0.22*l,0,y*(7.4*a-m*0.55)),S],3.1,e[58]),g("Lateral cricoarytenoid"+b,"LCA",R?.lca??[c(2*a,-8*a,y*10.1*a),c(-3*a,-4*a,y*11*a),L],2.4,e[59]),g("Posterior cricoarytenoid"+b,"PCA",R?.pca??[c(-11*a,-13*a,y*1.1*a),c(-13*a,-7*a,y*6*a),L],3.8,e[61]),g("Aryepiglottic"+b,"Aryepiglottic",R?.ae??[_,c(0,10*a,y*(10-5*e[42])*a),ae(i,[-9,6,y*6])],1.85,e[42])}if(g("Transverse interarytenoid","IA",[C[0],v?ae(oe(C[0],C[1],0.5),[-0.8*a,0.3*a,0]):c(-l*0.5-4*a,2.9*a,0),C[1]],2.8,e[60]),!v){let x=Array.from({length:30},(y,b)=>{let A=(b/29-0.5)*Math.PI*1.99;return c(10.3*a*Math.cos(A),(-10-3.2*Math.cos(A))*a,9.7*a*Math.sin(A))});o.push(le("Cricoid","cartilage",Qe(x,x.map((y,b)=>a*(3.4+1.35*Math.cos(b*2*Math.PI/29))),0.44,12)))}if(o.push(le("Subglottis and trachea","air",c3(e))),!v)o.push(le("Epiglottis","cartilage",Qe([c(6,3,0),c(5,11,0),ae(i,[-7,3,0]),ae(i,[-10,10,0])],[1.3,2.5,2.2,0.9],4.4)));for(let x of o)x.region="larynx";return{parts:o,limited:v?.limited??!1}}function Ul(t,e,n,i){let s=[],r=(o)=>q0(t,o,e);function a(o,l,c,u,d=1){let h=c.length===2?[c[0],oe(c[0],c[1],0.24),oe(c[0],c[1],0.6),c[1]]:c,m=Qe(h,h.map((g,v)=>u*(0.32+0.68*Math.sin(Math.PI*v/(h.length-1)))),d);s.push(le(o,"muscle",m,!1,l))}for(let o of[-1,1]){let l=o>0?" L":" R",c=(R,P)=>[R[0],R[1],P*o],u=o===1?5:1,d=g2+(o>0?9:0),h=ni(e,d),m=ni(e,d+3),g=ni(e,d+6),v=ln(e,6,u,1),p=ln(e,1,u,1),f=(R)=>r(l0(e,R,2,o<0?0:4));a("Levator veli palatini"+l,"Levator",[h,oe(h,g,0.65),g,ln(e,4,3,0)],2.2,1.4),a("Tensor veli palatini"+l,"TensorVeli",[ae(p,[-9,29,o*8]),ae(p,[-3,-2,o*9]),ln(e,1,3,1)],1.4),a("Palatoglossus"+l,"Palatoglossus",[g,oe(g,f(2),0.48),f(2)],1.9),a("Palatopharyngeus"+l,"Palatopharyngeus",[g,oe(g,m,0.46),m],2.9),a("Musculus uvulae"+l,"Uvula",[ln(e,2,3,0),ln(e,4,3,0),ln(e,6,3,0),ln(e,8,3,0)].map((R)=>c(R,1.4)),1.5),a("Superior constrictor"+l,"Constrictor",[ae(p,[0,2,o*10]),ae(g,[-6,-4,o*12]),c(ae(v,[-12,-1,0]),0)],3.6,1.3),Y1.forEach((R,P)=>{if(i&&R==="Thyrohyoid")return;let G=95+5*P,[I,O,W]=[[47,44,8],[43,49,8],[7,9,3.1],[6,6,3.2],[28,10,3.7],[38,13,2.2],[8,9,3],[15,12,3],[7,11,3.5]][P],z=r([e[G],e[G+1],o*I]),nt=r([e[G+2],e[G+3],o*O]);a(R+l,R,[z,nt],W,P===4?0.34:0.79)});let E=c(r(ni(e,a0)),3);a("Hyoglossus"+l,"Hyo",[c(n.hyoid,12),f(3)],4),a("Styloglossus"+l,"Stylo",[c(r(ni(e,a0+3)),24),f(2),f(5)],3.4);for(let[R,P]of[[1,"GGP"],[4,"GGM"],[7,"GGA"]])a(P+l,P,[E,r(l0(e,R,1,o<0?1:3))],4.4);let C=Ti(t,e),x=o<0?1:3,y=(R,P,G=x)=>r(l0(e,R,P,G));for(let R of[0,2]){let P=Array.from({length:9},(G,I)=>oe(y(I,R),y(I,1),0.23));a((R?"Superior":"Inferior")+" longitudinal"+l,R?"SL":"IL",P,1.48,1.6)}for(let R of[3,5,7])a("Verticalis "+R+l,"Vert",[y(R,0),y(R,1),y(R,2)],1.25),a("Transversus "+R+l,"Trans",[y(R,1,2),y(R,1),y(R,1,o<0?0:4)],1.48);let b=C.xLip-3,A=C.middle;a("Risorius"+l,"Risorius",[[b-44,A-2,o*49],[b-8,A,o*21]],2.4);let _=C.aperture*0.5,S=b-C.tuck,L=o*Math.min(19,C.width*0.4);a("Mentalis"+l,"Mentalis",[[E[0]+6,E[1]+4,o*5.6],[S-8,A-_-13,o*5.8],[S-3,A-_-6.5,o*6.2]],2.9),a("Lower marginal orbicularis"+l,"MarginalLower",[[S-2.7,A-_-2.1,0],[S-5,A-0.77*_-2.4,L*0.68],[b-10,A-1.5,L]],1.55),a("Levator labii superioris"+l,"LabiiSuperioris",[[17,17,o*22],[b-13,A+_+13,o*15],[b-5,A+_+6,o*12]],2.05),a("Upper lip and alar levator"+l,"AlarLift",[[23,21,o*12],[b-9,A+_+16,o*10],[b-4,A+_+6,o*7]],1.5),a("Orbicularis periphery"+l,"Pucker",[[b-4,A+9+_,0],[b-9,A+6+_*0.7,o*16],[b-14,A,o*26],[b-10,A-_*0.7-7,o*16],[S-5,A-9-_,0]],2.25),a("Orbicularis oris"+l,"Orbicularis",[[b-3,A+4+_,0],[b-7,A+4+_*0.7,o*16],[b-11,A,o*24],[b-8,A-_*0.7-4,o*16],[S-3,A-4-_,0]],2.65)}return s}function Fl([t,e,n],i){return[t,e,n*(1+(i-1)*Mt(-47,-32,t))]}class T2{assets;base;who;nose;passages(t,e){if(t.name!=="Nasal passages"||e===1)return t;if(this.nose?.source!==t||this.nose.width!==e){let n=Pe(t,(i,s,r)=>Fl([i,s,r],e));this.nose={source:t,width:e,resized:{...t,...n}}}return this.nose.resized}parts=[];limited=!1;constructor(t,e){this.assets=t;this.who=Ai(e),this.base=H3(t,this.who===2)}update(t,e,n){if(this.who!==Ai(t))this.who=Ai(t),this.base=H3(this.assets,this.who===2);let i=wl(t,e),{parts:s,limited:r}=Nl(this.assets,e,i.larynx,i.hyoid,this.who===2,n);this.limited=r;let a=V3(t,e),o=l3(e).nasalWidth;return this.parts=[...this.base.stable.map((l)=>this.passages(l,o)),...Il(this.base,t,e,s),...Ul(t,e,i,this.assets.has("hyoid")),...s,le("Tongue","tongue",a),...Dl(e),le("Oral airway","air",Ll(this.assets,t,e,a))].sort((l,c)=>l.rank-c.rank),this.parts}}function Ol(t){if(t.layer==="skin")return"skin";if(t.layer==="vocal")return"vocal";if(t.layer==="ligament")return"fascia";if(t.layer==="cartilage")return"cartilage";if(t.layer==="muscle"){if(t.name.startsWith("Cricothyroid")||t.name.startsWith("Thyrohyoid")||t.name.startsWith("Infrahyoid")||t.name.startsWith("Sternothyroid")||t.name.startsWith("Levator veli")||t.name.startsWith("Tensor veli")||t.name.startsWith("Digastric")||t.name.startsWith("Geniohyoid")||t.name.startsWith("Stylohyoid")||t.name.startsWith("Pharyngeal")||t.name.startsWith("Superior constrictor"))return"muscle_teal";if(t.name.startsWith("Masseter")||t.name.startsWith("Temporalis")||t.name.startsWith("Risorius"))return"muscle_outer";return"muscle_core"}if(t.layer==="bone")return t.name==="Mandible"?"mandible":"bone";if(t.name==="Oral airway"||t.name==="Nasal passages"||t.name==="Velopharyngeal port"||t.name==="Subglottis and trachea")return"air";if(t.layer==="palate")return"palate";if(t.layer==="tongue")return"tongue";if(t.layer==="dentin")return"teeth";return"hidden"}function Bl(t){let e=t.name.endsWith(" L")?1:t.name.endsWith(" R")?-1:0;if(t.layer==="skin")return[145,10,0];if(t.name==="Cranium")return[-105,32,0];if(t.name==="Cervical spine")return[-102,-10,0];if(t.name.startsWith("Orbicularis")||t.name.startsWith("Lower marginal")||t.name.startsWith("Mentalis")||t.name.startsWith("Levator labii")||t.name.startsWith("Upper lip")||t.name.startsWith("Risorius"))return[84,2,e*20];if(t.name==="Upper teeth")return[48,16,0];if(t.name==="Lower teeth")return[46,-26,0];if(t.name==="Mandible")return[26,-46,0];if(t.name.startsWith("Masseter")||t.name.startsWith("Temporalis"))return[-12,-10,e*60];if(t.name.startsWith("Digastric")||t.name.startsWith("Geniohyoid")||t.name.startsWith("Suprahyoid")||t.name.startsWith("Stylohyoid"))return[10,-36,e*32];if(t.layer==="palate")return[-24,42,0];if(t.name.startsWith("Levator veli")||t.name.startsWith("Tensor veli")||t.name.startsWith("Palato")||t.name.startsWith("Musculus uvulae")||t.name.startsWith("Superior constrictor")||t.name.startsWith("Pharyngeal"))return[-48,36,e*28];if(t.layer==="tongue")return[6,6,0];if(t.name.startsWith("GG")||t.name.startsWith("Hyoglossus")||t.name.startsWith("Styloglossus")||t.name.includes("longitudinal")||t.name.startsWith("Verticalis")||t.name.startsWith("Transversus"))return[12,-4,e*26];if(t.layer==="vocal")return[14,-58,e*8];if(t.layer==="ligament")return[28,-50,e*24];if(t.name==="Thyroid cartilage")return[22,-60,0];if(t.name==="Cricoid")return[6,-68,0];if(t.name==="Epiglottis")return[-10,-44,0];if(t.layer==="cartilage")return[-12,-56,e*22];if(t.name==="Hyoid bone")return[18,-40,0];if(t.region==="larynx"&&t.layer==="muscle")return[14,-60,e*30];if(t.name.startsWith("Infrahyoid")||t.name.startsWith("Sternothyroid"))return[22,-32,e*32];if(t.name==="Nasal passages")return[-10,24,0];if(t.name==="Subglottis and trachea")return[-6,-54,0];return[0,0,0]}function zl(t,e){let n=(i)=>(i.clippingPlanes=[e],i);switch(t){case"skin":return n(new D0({color:9357567,emissive:729656,emissiveIntensity:0.45,roughness:0.16,metalness:0.08,transmission:0,transparent:!0,opacity:0.22,depthWrite:!1,side:ve}));case"vocal":return new He({color:6022070,emissive:3135648,emissiveIntensity:0.85,roughness:0.25,metalness:0.05,side:ve});case"tongue":return new He({color:15232126,emissive:4329756,emissiveIntensity:0.32,roughness:0.42,metalness:0.04,side:ve});case"palate":return new He({color:16762496,emissive:4138508,emissiveIntensity:0.25,roughness:0.48,side:ve});case"muscle_core":return new He({color:14240611,emissive:3869718,emissiveIntensity:0.28,roughness:0.44,side:ve});case"muscle_outer":return n(new He({color:13124441,roughness:0.48,transparent:!0,opacity:0.48,side:ve}));case"muscle_teal":return new He({color:5031892,emissive:799805,emissiveIntensity:0.35,roughness:0.36,side:ve});case"fascia":return new He({color:7987967,emissive:1460830,emissiveIntensity:0.5,roughness:0.28,transparent:!0,opacity:0.84,side:ve});case"cartilage":return new He({color:10405350,emissive:1189432,emissiveIntensity:0.25,roughness:0.35,transparent:!0,opacity:0.82,side:ve});case"mandible":case"bone":return n(new He({color:13358047,roughness:0.55,metalness:0.05,transparent:!0,opacity:0.42,depthWrite:!1,side:ve}));case"teeth":return new He({color:16052712,roughness:0.24,metalness:0.05,side:ve});case"air":return new D0({color:6022070,emissive:1465931,emissiveIntensity:0.45,roughness:0.25,transparent:!0,opacity:0.24,depthWrite:!1,side:ve});default:return new He({visible:!1})}}class W3{renderer;scene;camera;controls;root;cutPlane;headModel=null;meshes=new Map;mode="glass";explodeTarget=0;explodeCurrent=0;disposed=!1;rafId=0;lastScan=0;lastFrame=null;needsMeshSync=!1;container;constructor(t){this.container=t,this.scene=new C1,this.scene.background=new Vt(131845);let e=Math.max(320,t.clientWidth||1080),n=Math.max(280,t.clientHeight||460);this.camera=new Ge(30,e/n,5,3000),this.camera.position.set(450,22,330),this.renderer=new l2({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e,n),this.renderer.toneMapping=S0,this.renderer.toneMappingExposure=1.18,this.renderer.localClippingEnabled=!0,t.innerHTML="",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",t.appendChild(this.renderer.domElement),this.controls=new u2(this.camera,this.renderer.domElement),this.controls.target.set(6,-12,0),this.controls.enableDamping=!0,this.controls.dampingFactor=0.08,this.controls.enablePan=!1,this.controls.minDistance=190,this.controls.maxDistance=1100,this.controls.update(),this.scene.add(new O1(13625599,1580072,0.85));let i=new t0(16774378,1.55);i.position.set(280,260,220),this.scene.add(i);let s=new t0(7981055,1.35);s.position.set(-240,140,-180),this.scene.add(s);let r=new t0(6022070,0.55);r.position.set(40,-240,120),this.scene.add(r),this.cutPlane=new We(new k(0,0,-1),1e4),this.root=new $n,this.scene.add(this.root);let a=()=>{if(this.disposed)return;let l=Math.max(320,this.container.clientWidth||1080),c=Math.max(280,this.container.clientHeight||460);this.camera.aspect=l/c,this.camera.updateProjectionMatrix(),this.renderer.setSize(l,c)};window.addEventListener("resize",a);let o=()=>{if(this.disposed)return;if(this.rafId=requestAnimationFrame(o),Math.abs(this.explodeCurrent-this.explodeTarget)>0.002)this.explodeCurrent+=(this.explodeTarget-this.explodeCurrent)*0.14,this.applyExplodePositions();if(this.needsMeshSync&&this.lastFrame&&this.headModel)this.needsMeshSync=!1,this.syncHeadParts(this.lastScan,this.lastFrame);this.controls.update(),this.renderer.render(this.scene,this.camera)};o()}async loadAssets(t="head3d"){let e=async(a)=>{let o=await fetch(`${t}/${a}`);if(!o.ok)throw Error(`HTTP ${o.status} loading ${a}`);return new Uint8Array(await o.arrayBuffer())},[n,i,s]=await Promise.all([e("head.bin"),e("morph.bin"),e("larynx.bin")]),r=d2(n);A2(i);for(let[a,o]of d2(s))r.set(a,o);this.headModel=new T2(r,0)}setMode(t){if(this.mode=t,this.explodeTarget=t==="explode"?1:0,this.cutPlane.constant=t==="cutaway"?0.5:1e4,t==="cutaway")this.camera.position.set(12,-10,540),this.controls.target.set(8,-12,0);else if(t==="explode")this.camera.position.set(520,48,490),this.controls.target.set(14,-12,0);else if(t==="glass")this.camera.position.set(450,22,330),this.controls.target.set(6,-12,0);this.controls.update();for(let e of this.meshes.values()){let n=e.mesh.material;if(e.tag==="skin")n.opacity=t==="solid"?0.92:t==="cutaway"?0.36:t==="explode"?0.18:0.24,n.transparent=t!=="solid",n.depthWrite=t==="solid";else if(e.tag==="bone"||e.tag==="mandible")n.opacity=t==="explode"?0.62:t==="cutaway"?0.58:0.34;else if(e.tag==="muscle_outer")n.opacity=t==="explode"?0.68:t==="cutaway"?0.18:0.28;e.mesh.visible=e.tag!=="hidden"&&(t!=="solid"||e.tag==="skin"||e.tag==="teeth"||e.tag==="tongue"),n.needsUpdate=!0}}setExplode(t){this.explodeTarget=Math.max(0,Math.min(1,t))}setFrame(t,e){this.lastScan=t,this.lastFrame=e,this.needsMeshSync=!0;try{let n=Ti(t,e);return{lipAperture:n.aperture,lipPucker:n.pucker}}catch{return{lipAperture:0,lipPucker:0}}}applyExplodePositions(){let t=this.explodeCurrent;for(let e of this.meshes.values()){let[n,i,s]=e.baseOffset;e.mesh.position.set(n*t,i*t,-s*t)}}syncHeadParts(t,e){if(!this.headModel)return;let n=this.headModel.update(t,e),i=new Set;for(let s of n){let r=Ol(s);if(r==="hidden")continue;i.add(s.name);let a=this.meshes.get(s.name);if(!a){let o=new rn,l=new Fe(s.xyz.slice(),3);l.setUsage(vr),o.setAttribute("position",l),o.setIndex(new Fe(s.tri,1)),o.computeVertexNormals();let c=zl(r,this.cutPlane),u=new Ke(o,c);u.scale.z=-1,u.name=s.name,u.frustumCulled=!1,u.renderOrder=r==="skin"?20:r==="air"?15:r==="vocal"?10:5,this.root.add(u),a={mesh:u,tag:r,baseOffset:Bl(s)},this.meshes.set(s.name,a)}else{let o=a.mesh.geometry.getAttribute("position");if(o.array.length===s.xyz.length){if(o.array.set(s.xyz),o.needsUpdate=!0,!s.static)a.mesh.geometry.computeVertexNormals()}else a.mesh.geometry.setAttribute("position",new Fe(s.xyz.slice(),3)),a.mesh.geometry.setIndex(new Fe(s.tri,1)),a.mesh.geometry.computeVertexNormals()}if(r==="vocal"){let o=e[20]||0,l=a.mesh.material;l.emissiveIntensity=0.45+Math.min(1.6,Math.abs(o)*0.14)}}for(let[s,r]of this.meshes.entries())if(!i.has(s))r.mesh.visible=!1;else r.mesh.visible=this.mode!=="solid"||r.tag==="skin"||r.tag==="teeth"||r.tag==="tongue";this.applyExplodePositions()}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),this.controls.dispose(),this.renderer.dispose()}}window.GlassHead3D=W3;export{W3 as GlassHead3D};
