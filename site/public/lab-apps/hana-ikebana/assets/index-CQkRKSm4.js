(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const td="modulepreload",nd=function(i,e){return new URL(i,e).href},Cc={},ch=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(u){return Promise.all(u.map(f=>Promise.resolve(f).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(u=>{if(u=nd(u,n),u in Cc)return;Cc[u]=!0;const f=u.endsWith(".css"),h=f?'[rel="stylesheet"]':"";if(n)for(let m=a.length-1;m>=0;m--){const v=a[m];if(v.href===u&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${h}`))return;const d=document.createElement("link");if(d.rel=f?"stylesheet":td,f||(d.as="script"),d.crossOrigin="",d.href=u,l&&d.setAttribute("nonce",l),document.head.appendChild(d),f)return new Promise((m,v)=>{d.addEventListener("load",m),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};const Ol="187",id=0,Pc=1,sd=2,cr=1,rd=2,rr=3,Oi=0,Mn=1,_n=2,Ls=0,ur=1,Lc=2,Ic=3,Dc=4,ad=5,Rs=100,od=101,ld=102,cd=103,ud=104,hd=200,fd=201,dd=202,pd=203,uh=204,hh=205,md=206,gd=207,vd=208,xd=209,_d=210,Md=211,yd=212,Sd=213,bd=214,Uo=0,Fo=1,Oo=2,gr=3,zo=4,Bo=5,ko=6,Ho=7,zl=0,wd=1,Ed=2,xi=0,fh=1,dh=2,ph=3,Bl=4,mh=5,gh=6,vh=7,xh=300,Us=301,vr=302,Ga=303,Wa=304,Fs=1e3,vi=1001,Vo=1002,Zt=1003,Td=1004,Br=1005,rn=1006,Xa=1007,Nn=1008,Cn=1009,_h=1010,Mh=1011,xr=1012,kl=1013,si=1014,Wn=1015,ri=1016,Hl=1017,Vl=1018,Os=1020,yh=35902,Sh=35899,bh=1021,wh=1022,Un=1023,zi=1026,Ui=1027,Gl=1028,Wl=1029,ss=1030,Xl=1031,ql=1033,da=33776,pa=33777,ma=33778,ga=33779,Go=35840,Wo=35841,Xo=35842,qo=35843,Yo=36196,$o=37492,Zo=37496,Jo=37488,Ko=37489,Ma=37490,Qo=37491,jo=37808,el=37809,tl=37810,nl=37811,il=37812,sl=37813,rl=37814,al=37815,ol=37816,ll=37817,cl=37818,ul=37819,hl=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,vl=36284,ya=36285,xl=36286,Ad=3200,Sa=0,Rd=1,Ni="",Sn="srgb",ba="srgb-linear",wa="linear",Tt="srgb",qa=7680,Cd=519,Pd=512,Ld=513,Id=514,Eh=515,Dd=516,Nd=517,Th=518,Ah=519,Ud=35044,Nc="300 es",Xn=2e3,_r=2001;function Fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){const i=Mr("canvas");return i.style.display="block",i}const Uc={};function Fc(...i){const e="THREE."+i.shift();console.log(e,...i)}function Rh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Rh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=Rh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Is(...i){const e=i.join(" ");e in Uc||(Uc[e]=!0,Qe(...i))}function zd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Bd={[Uo]:Uo,[Oo]:ko,[zo]:zo,[gr]:Bo,[Fo]:Fo,[ko]:Oo,[Ho]:Ho,[Bo]:gr};class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oc=1234567;const hr=Math.PI/180,yr=180/Math.PI;function hs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Yl(i,e){return(i%e+e)%e}function kd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Hd(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function Vd(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function Gd(i,e=1){return e-Math.abs(Yl(i,e*2)-e)}function Wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Yd(i,e){return i+Math.random()*(e-i)}function $d(i){return i*(.5-Math.random())}function Zd(i){i!==void 0&&(Oc=i);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jd(i){return i*hr}function Kd(i){return i*yr}function Qd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ch(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ep(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*f,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*f,o*c);break;case"ZXZ":i.set(l*f,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*d,o*u,o*c);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ph(i,e){if(e.constructor===Float32Array)return i;const t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lh(i,e){if(e.constructor===Float32Array)return i;const t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Yt={DEG2RAD:hr,RAD2DEG:yr,generateUUID:hs,clamp:ot,euclideanModulo:Yl,mapLinear:kd,inverseLerp:Hd,lerp:fr,damp:Vd,pingpong:Gd,smoothstep:Wd,smootherstep:Xd,randInt:qd,randFloat:Yd,randFloatSpread:$d,seededRandom:Zd,degToRad:Jd,radToDeg:Kd,isPowerOfTwo:Qd,ceilPowerOfTwo:jd,floorPowerOfTwo:Ch,setQuaternionFromProperEuler:ep,normalize:Lh,denormalize:Ph},xc=class xc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xc.prototype.isVector2=!0;let ve=xc;class Jt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(f!==v||l!==h||c!==d||u!==m){let g=l*h+c*d+u*m+f*v;g<0&&(h=-h,d=-d,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){const _=Math.acos(g),y=Math.sin(_);p=Math.sin(p*_)/y,o=Math.sin(o*_)/y,l=l*p+h*o,c=c*p+d*o,u=u*p+m*o,f=f*p+v*o}else{l=l*p+h*o,c=c*p+d*o,u=u*p+m*o,f=f*p+v*o;const _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+u*f+l*d-c*h,e[t+1]=l*m+u*h+c*f-o*d,e[t+2]=c*m+u*d+o*h-l*f,e[t+3]=u*m-o*f-l*h-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"YXZ":this._x=h*u*f+c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"ZXY":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f-h*d*m;break;case"ZYX":this._x=h*u*f-c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f+h*d*m;break;case"YZX":this._x=h*u*f+c*d*m,this._y=c*d*f+h*u*m,this._z=c*u*m-h*d*f,this._w=c*u*f-h*d*m;break;case"XZY":this._x=h*u*f-c*d*m,this._y=c*d*f-h*u*m,this._z=c*u*m+h*d*f,this._w=c*u*f+h*d*m;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){const d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const _c=class _c{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ya.copy(this).projectOnVector(e),this.sub(Ya)}reflect(e){return this.sub(Ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};_c.prototype.isVector3=!0;let H=_c;const Ya=new H,zc=new Jt,Mc=class Mc{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],m=n[8],v=s[0],g=s[3],p=s[6],_=s[1],y=s[4],M=s[7],b=s[2],w=s[5],x=s[8];return r[0]=a*v+o*_+l*b,r[3]=a*g+o*y+l*w,r[6]=a*p+o*M+l*x,r[1]=c*v+u*_+f*b,r[4]=c*g+u*y+f*w,r[7]=c*p+u*M+f*x,r[2]=h*v+d*_+m*b,r[5]=h*g+d*y+m*w,r[8]=h*p+d*M+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,m=t*f+n*h+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=f*v,e[1]=(s*c-u*n)*v,e[2]=(o*n-s*a)*v,e[3]=h*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($a.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($a.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mc.prototype.isMatrix3=!0;let tt=Mc;const $a=new tt,Bc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){const i={enabled:!0,workingColorSpace:ba,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ba]:{primaries:e,whitePoint:n,transfer:wa,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Bc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}const mt=tp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ds;class np{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ds===void 0&&(ds=Mr("canvas")),ds.width=e.width,ds.height=e.height;const s=ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ip=0;class Ua{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Za(s[a].image)):r.push(Za(s[a]))}else r=Za(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?np.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let sp=0;const Ja=new H;class an extends us{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=vi,s=vi,r=rn,a=Nn,o=Un,l=Cn,c=an.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=hs(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ja).x}get height(){return this.source.getSize(Ja).y}get depth(){return this.source.getSize(Ja).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=xh;an.DEFAULT_ANISOTROPY=1;const yc=class yc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,M=(d+1)/2,b=(p+1)/2,w=(u+h)/4,x=(f+v)/4,S=(m+g)/4;return y>M&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yc.prototype.isVector4=!0;let Lt=yc;class rp extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ua(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends rp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ih extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ap extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Na=class Na{constructor(e,t,n,s,r,a,o,l,c,u,f,h,d,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,f,h,d,m,v,g)}set(e,t,n,s,r,a,o,l,c,u,f,h,d,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=h,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Na().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*u,d=a*f,m=o*u,v=o*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,d=l*f,m=c*u,v=c*f;t[0]=h+v*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-m,t[6]=v+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,d=l*f,m=c*u,v=c*f;t[0]=h-v*o,t[4]=-a*f,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*u,t[9]=v-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,d=a*f,m=o*u,v=o*f;t[0]=l*u,t[4]=m*c-d,t[8]=h*c+v,t[1]=l*f,t[5]=v*c+h,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-h*f,t[8]=m*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*f+m,t[10]=h-v*f}else if(e.order==="XZY"){const h=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+v,t[5]=a*u,t[9]=d*f-m,t[2]=m*f-d,t[6]=o*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(op,e,lp)}lookAt(e,t,n){const s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Ti.crossVectors(n,Tn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Ti.crossVectors(n,Tn)),Ti.normalize(),kr.crossVectors(Tn,Ti),s[0]=Ti.x,s[4]=kr.x,s[8]=Tn.x,s[1]=Ti.y,s[5]=kr.y,s[9]=Tn.y,s[2]=Ti.z,s[6]=kr.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],M=n[11],b=n[15],w=s[0],x=s[4],S=s[8],R=s[12],T=s[1],P=s[5],N=s[9],F=s[13],L=s[2],O=s[6],W=s[10],C=s[14],z=s[3],U=s[7],q=s[11],B=s[15];return r[0]=a*w+o*T+l*L+c*z,r[4]=a*x+o*P+l*O+c*U,r[8]=a*S+o*N+l*W+c*q,r[12]=a*R+o*F+l*C+c*B,r[1]=u*w+f*T+h*L+d*z,r[5]=u*x+f*P+h*O+d*U,r[9]=u*S+f*N+h*W+d*q,r[13]=u*R+f*F+h*C+d*B,r[2]=m*w+v*T+g*L+p*z,r[6]=m*x+v*P+g*O+p*U,r[10]=m*S+v*N+g*W+p*q,r[14]=m*R+v*F+g*C+p*B,r[3]=_*w+y*T+M*L+b*z,r[7]=_*x+y*P+M*O+b*U,r[11]=_*S+y*N+M*W+b*q,r[15]=_*R+y*F+M*C+b*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15],_=l*d-c*h,y=o*d-c*f,M=o*h-l*f,b=a*d-c*u,w=a*h-l*u,x=a*f-o*u;return t*(v*_-g*y+p*M)-n*(m*_-g*b+p*w)+s*(m*y-v*b+p*x)-r*(m*M-v*w+g*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=t*o-n*a,y=t*l-s*a,M=t*c-r*a,b=n*l-s*o,w=n*c-r*o,x=s*c-r*l,S=u*v-f*m,R=u*g-h*m,T=u*p-d*m,P=f*g-h*v,N=f*p-d*v,F=h*p-d*g,L=_*F-y*N+M*P+b*T-w*R+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=(o*F-l*N+c*P)*O,e[1]=(s*N-n*F-r*P)*O,e[2]=(v*x-g*w+p*b)*O,e[3]=(h*w-f*x-d*b)*O,e[4]=(l*T-a*F-c*R)*O,e[5]=(t*F-s*T+r*R)*O,e[6]=(g*M-m*x-p*y)*O,e[7]=(u*x-h*M+d*y)*O,e[8]=(a*N-o*T+c*S)*O,e[9]=(n*T-t*N-r*S)*O,e[10]=(m*w-v*M+p*_)*O,e[11]=(f*M-u*w-d*_)*O,e[12]=(o*R-a*P-l*S)*O,e[13]=(t*P-n*R+s*S)*O,e[14]=(v*y-m*b-g*_)*O,e[15]=(u*b-f*y+h*_)*O,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,m=r*f,v=a*u,g=a*f,p=o*f,_=l*c,y=l*u,M=l*f,b=n.x,w=n.y,x=n.z;return s[0]=(1-(v+p))*b,s[1]=(d+M)*b,s[2]=(m-y)*b,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(h+p))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(m+y)*x,s[9]=(g-_)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ps.set(s[0],s[1],s[2]).length();const o=ps.set(s[4],s[5],s[6]).length(),l=ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);const c=1/a,u=1/o,f=1/l;return On.elements[0]*=c,On.elements[1]*=c,On.elements[2]*=c,On.elements[4]*=u,On.elements[5]*=u,On.elements[6]*=u,On.elements[8]*=f,On.elements[9]*=f,On.elements[10]*=f,t.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){const c=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Xn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===_r)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){const c=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s);let m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Xn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===_r)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Na.prototype.isMatrix4=!0;let pt=Na;const ps=new H,On=new pt,op=new H(0,0,0),lp=new H(1,1,1),Ti=new H,kr=new H,Tn=new H,Hc=new pt,Vc=new Jt;class yn{constructor(e=0,t=0,n=0,s=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Zl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let cp=0;const Gc=new H,ms=new Jt,li=new pt,Hr=new H,Zs=new H,up=new H,hp=new Jt,Wc=new H(1,0,0),Xc=new H(0,1,0),qc=new H(0,0,1),Yc={type:"added"},fp={type:"removed"},gs={type:"childadded",child:null},Ka={type:"childremoved",child:null};class Kt extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new H,t=new yn,n=new Jt,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new tt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(qc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Hr.copy(e):Hr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Zs,Hr,this.up):li.lookAt(Hr,Zs,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(li),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),gs.child=e,this.dispatchEvent(gs),gs.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new H(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class bn extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dp={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&h>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function ja(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Yl(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ja(a,r,e+1/3),this.g=ja(a,r,e),this.b=ja(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const n=Dh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return mt.workingToColorSpace(dn.copy(this),e),Math.round(ot(dn.r*255,0,255))*65536+Math.round(ot(dn.g*255,0,255))*256+Math.round(ot(dn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(dn.copy(this),t);const n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Sn){mt.workingToColorSpace(dn.copy(this),e);const t=dn.r,n=dn.g,s=dn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(Vr);const n=fr(Ai.h,Vr.h,t),s=fr(Ai.s,Vr.s,t),r=fr(Ai.l,Vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new je;je.NAMES=Dh;class Nh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new Nh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ea extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const zn=new H,ci=new H,eo=new H,ui=new H,vs=new H,xs=new H,$c=new H,to=new H,no=new H,io=new H,so=new Lt,ro=new Lt,ao=new Lt;class Gn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),ci.subVectors(n,t),eo.subVectors(e,t);const a=zn.dot(zn),o=zn.dot(ci),l=zn.dot(eo),c=ci.dot(ci),u=ci.dot(eo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,d=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(a,ui.y),l.addScaledVector(o,ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return so.setScalar(0),ro.setScalar(0),ao.setScalar(0),so.fromBufferAttribute(e,t),ro.fromBufferAttribute(e,n),ao.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(so,r.x),a.addScaledVector(ro,r.y),a.addScaledVector(ao,r.z),a}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),ci.subVectors(e,t),zn.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),zn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Gn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;vs.subVectors(s,n),xs.subVectors(r,n),to.subVectors(e,n);const l=vs.dot(to),c=xs.dot(to);if(l<=0&&c<=0)return t.copy(n);no.subVectors(e,s);const u=vs.dot(no),f=xs.dot(no);if(u>=0&&f<=u)return t.copy(s);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(vs,a);io.subVectors(e,r);const d=vs.dot(io),m=xs.dot(io);if(m>=0&&d<=m)return t.copy(r);const v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(xs,o);const g=u*m-d*f;if(g<=0&&f-u>=0&&d-m>=0)return $c.subVectors(r,s),o=(f-u)/(f-u+(d-m)),t.copy(s).addScaledVector($c,o);const p=1/(g+v+h);return a=v*p,o=h*p,t.copy(n).addScaledVector(vs,a).addScaledVector(xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class fs{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),Wr.subVectors(this.max,Js),_s.subVectors(e.a,Js),Ms.subVectors(e.b,Js),ys.subVectors(e.c,Js),Ri.subVectors(Ms,_s),Ci.subVectors(ys,Ms),Yi.subVectors(_s,ys);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Yi.y,Yi.x,0];return!oo(t,_s,Ms,ys,Wr)||(t=[1,0,0,0,1,0,0,0,1],!oo(t,_s,Ms,ys,Wr))?!1:(Xr.crossVectors(Ri,Ci),t=[Xr.x,Xr.y,Xr.z],oo(t,_s,Ms,ys,Wr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const hi=[new H,new H,new H,new H,new H,new H,new H,new H],Bn=new H,Gr=new fs,_s=new H,Ms=new H,ys=new H,Ri=new H,Ci=new H,Yi=new H,Js=new H,Wr=new H,Xr=new H,$i=new H;function oo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);const o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),u=n.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Wt=new H,qr=new ve;let pp=0;class ni extends us{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ud,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ph(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lh(e,this.array)}}class Uh extends ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fh extends ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yt extends ni{constructor(e,t,n){super(new Float32Array(e),t,n)}}const mp=new fs,Ks=new H,lo=new H;class Ws{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);const t=Ks.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(lo)),this.expandByPoint(Ks.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let gp=0;const In=new pt,co=new Kt,Ss=new H,An=new fs,Qs=new fs,tn=new H;class on extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?Fh:Uh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(An.min,Qs.min),An.expandByPoint(tn),tn.addVectors(An.max,Qs.max),An.expandByPoint(tn)):(An.expandByPoint(Qs.min),An.expandByPoint(Qs.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)tn.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(e,c),tn.add(Ss)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new H,l[R]=new H;const u=new H,f=new H,h=new H,d=new ve,m=new ve,v=new ve,g=new H,p=new H;function _(R,T,P){c[R]=c[T]=c[P]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,T),h.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,T),v.fromBufferAttribute(r,P),f.sub(u),h.sub(u),m.sub(d),v.sub(d);const N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(N),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(N),o[R].add(g),o[T].add(g),o[P].add(g),l[R].add(p),l[T].add(p),l[P].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,T=y.length;R<T;++R){const P=y[R],N=P.start,F=P.count;for(let L=N,O=N+F;L<O;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new H,b=new H,w=new H,x=new H;function S(R){w.fromBufferAttribute(s,R),x.copy(w);const T=o[R];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),b.crossVectors(x,T);const N=b.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,T=n.count;R<T;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);const s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let h=0,d=e.count;h<d;h+=3){const m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u);let d=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*u;for(let p=0;p<u;p++)h[m++]=c[d++]}return new ni(h,u,f)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){const h=c[u],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uo=new H,vp=new H,xp=new tt;class gi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=uo.subVectors(n,t).cross(vp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(uo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xp.getNormalMatrix(e),s=this.coplanarPoint(uo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let _p=0;class Vi extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=ur,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=hh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const fi=new H,ho=new H,Yr=new H,$r=new H;class Jl{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ho.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(ho);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Yr),o=$r.dot(this.direction),l=-$r.dot(Yr),c=$r.lengthSq(),u=Math.abs(1-a*a);let f,h,d,m;if(u>0)if(f=a*l-o,h=a*o-l,m=r*u,f>=0)if(h>=-m)if(h<=m){const v=1/u;f*=v,h*=v,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ho).addScaledVector(Yr,h),d}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);const n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,m=t.x-a.x,v=t.y-a.y,g=t.z-a.z,p=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),b=Math.abs(c),w=Math.abs(u);let x,S,R,T,P,N,F,L,O,W,C,z;if(M>=b&&M>=w?(R=l,N=f,O=m,z=p,l>=0?(x=c,S=u,T=h,P=d,F=v,L=g,W=_,C=y):(x=u,S=c,T=d,P=h,F=g,L=v,W=y,C=_)):b>=w?(R=c,N=h,O=v,z=_,c>=0?(x=u,S=l,T=d,P=f,F=g,L=m,W=y,C=p):(x=l,S=u,T=f,P=d,F=m,L=g,W=p,C=y)):(R=u,N=d,O=g,z=y,u>=0?(x=l,S=c,T=f,P=h,F=m,L=v,W=p,C=_):(x=c,S=l,T=h,P=f,F=v,L=m,W=_,C=p)),R===0)return null;const U=x/R,q=S/R,B=1/R,ee=T-U*N,fe=P-q*N,Y=F-U*O,ue=L-q*O,le=W-U*z,Le=C-q*z,me=le*ue-Le*Y,Ue=ee*Le-fe*le,at=Y*fe-ue*ee;if(s){if(me<0||Ue<0||at<0)return null}else if((me<0||Ue<0||at<0)&&(me>0||Ue>0||at>0))return null;const Oe=me+Ue+at;if(Oe===0)return null;const qe=B*(me*N+Ue*O+at*z);return(Oe>0?qe<0:qe>0)?null:this.at(qe/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kl extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zc=new pt,Zi=new Jl,Zr=new Ws,Jc=new H,Jr=new H,Kr=new H,Qr=new H,fo=new H,jr=new H,Kc=new H,ea=new H;class kt extends Kt{constructor(e=new on,t=new Kl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],f=r[l];u!==0&&(fo.fromBufferAttribute(f,e),a?jr.addScaledVector(fo,u):jr.addScaledVector(fo.sub(t),u))}t.add(jr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Zr.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Zr,Jc)===null||Zi.origin.distanceToSquared(Jc)>(e.far-e.near)**2))&&(Zc.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Zc),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,b=y;M<b;M+=3){const w=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);s=ta(this,p,e,n,c,u,f,w,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=ta(this,a,e,n,c,u,f,_,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=h.length;m<v;m++){const g=h[m],p=a[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,b=y;M<b;M+=3){const w=M,x=M+1,S=M+2;s=ta(this,p,e,n,c,u,f,w,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){const _=g,y=g+1,M=g+2;s=ta(this,a,e,n,c,u,f,_,y,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Mp(i,e,t,n,s,r,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:i}}function ta(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Jr),i.getVertexPosition(l,Kr),i.getVertexPosition(c,Qr);const u=Mp(i,e,t,n,Jr,Kr,Qr,Kc);if(u){const f=new H;Gn.getBarycoord(Kc,Jr,Kr,Qr,f),s&&(u.uv=Gn.getInterpolatedAttribute(s,o,l,c,f,new ve)),r&&(u.uv1=Gn.getInterpolatedAttribute(r,o,l,c,f,new ve)),a&&(u.normal=Gn.getInterpolatedAttribute(a,o,l,c,f,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new H,materialIndex:0};Gn.getNormal(Jr,Kr,Qr,h.normal),u.face=h,u.barycoord=f}return u}class Xs extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Zt,u=Zt,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qc extends ni{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new pt,jc=new pt,na=[],eu=new fs,yp=new pt,js=new kt,er=new Ws;class Ql extends kt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),eu.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(eu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ws),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),er.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(js.geometry=this.geometry,js.material=this.material,js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),e.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),jc.multiplyMatrices(n,bs),js.matrixWorld=jc,js.raycast(e,na);for(let a=0,o=na.length;a<o;a++){const l=na[a];l.instanceId=r,l.object=this,t.push(l)}na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,Gl,Wn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ji=new Ws,Sp=new ve(.5,.5),ia=new H;class Sr{constructor(e=new gi,t=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],m=r[8],v=r[9],g=r[10],p=r[11],_=r[12],y=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,d-u,p-m,b-_).normalize(),s[1].setComponents(c+a,d+u,p+m,b+_).normalize(),s[2].setComponents(c+o,d+f,p+v,b+y).normalize(),s[3].setComponents(c-o,d-f,p-v,b-y).normalize(),n)s[4].setComponents(l,h,g,M).normalize(),s[5].setComponents(c-l,d-h,p-g,b-M).normalize();else if(s[4].setComponents(c-l,d-h,p-g,b-M).normalize(),t===Xn)s[5].setComponents(c+l,d+h,p+g,b+M).normalize();else if(t===_r)s[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=Sp.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tu=new pt;class jl{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Sr),n[s].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Sr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new jl().copy(this)}}class bp extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const nu=new pt,_l=new Jl,sa=new Ws,ra=new H;class Ny extends Kt{constructor(e=new on,t=new bp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,e.ray.intersectsSphere(sa)===!1)return;nu.copy(s).invert(),_l.copy(e.ray).applyMatrix4(nu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=h,v=d;m<v;m++){const g=c.getX(m);ra.fromBufferAttribute(f,g),iu(ra,g,l,s,e,t,this)}}else{const h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=h,v=d;m<v;m++)ra.fromBufferAttribute(f,m),iu(ra,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function iu(i,e,t,n,s,r,a){const o=_l.distanceSqToPoint(i);if(o<t){const l=new H;_l.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class wp extends an{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Zt,this.minFilter=Zt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this}}class Oh extends an{constructor(e=[],t=Us,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ep extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zs extends an{constructor(e,t,n=si,s,r,a,o=Zt,l=Zt,c,u=zi,f=1){if(u!==zi&&u!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zh extends zs{constructor(e,t=si,n=Us,s,r,a=Zt,o=Zt,l,c=zi){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Bh extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Yn extends on{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],f=[];let h=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(f,2));function m(v,g,p,_,y,M,b,w,x,S,R){const T=M/x,P=b/S,N=M/2,F=b/2,L=w/2,O=x+1,W=S+1;let C=0,z=0;const U=new H;for(let q=0;q<W;q++){const B=q*P-F;for(let ee=0;ee<O;ee++){const fe=ee*T-N;U[v]=fe*_,U[g]=B*y,U[p]=L,c.push(U.x,U.y,U.z),U[v]=0,U[g]=0,U[p]=w>0?1:-1,u.push(U.x,U.y,U.z),f.push(ee/x),f.push(1-q/S),C+=1}}for(let q=0;q<S;q++)for(let B=0;B<x;B++){const ee=h+B+O*q,fe=h+B+O*(q+1),Y=h+(B+1)+O*(q+1),ue=h+(B+1)+O*q;l.push(ee,fe,ue),l.push(fe,Y,ue),z+=6}o.addGroup(d,z,R),d+=z,h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class is extends on{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],f=[],h=[],d=[];let m=0;const v=[],g=n/2;let p=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function _(){const M=new H,b=new H;let w=0;const x=(t-e)/n;for(let S=0;S<=r;S++){const R=[],T=S/r,P=T*(t-e)+e;for(let N=0;N<=s;N++){const F=N/s,L=F*l+o,O=Math.sin(L),W=Math.cos(L);b.x=P*O,b.y=-T*n+g,b.z=P*W,f.push(b.x,b.y,b.z),M.set(O,x,W).normalize(),h.push(M.x,M.y,M.z),d.push(F,1-T),R.push(m++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const T=v[R][S],P=v[R+1][S],N=v[R+1][S+1],F=v[R][S+1];(e>0||R!==0)&&(u.push(T,P,F),w+=3),(t>0||R!==r-1)&&(u.push(P,N,F),w+=3)}c.addGroup(p,w,0),p+=w}function y(M){const b=m,w=new ve,x=new H;let S=0;const R=M===!0?e:t,T=M===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*T,0),h.push(0,T,0),d.push(.5,.5),m++;const P=m;for(let N=0;N<=s;N++){const L=N/s*l+o,O=Math.cos(L),W=Math.sin(L);x.x=R*W,x.y=g*T,x.z=R*O,f.push(x.x,x.y,x.z),h.push(0,T,0),w.x=O*.5+.5,w.y=W*.5*T+.5,d.push(w.x,w.y),m++}for(let N=0;N<s;N++){const F=b+N,L=P+N;M===!0?u.push(L,L+1,F):u.push(L+1,L,F),S+=3}c.addGroup(p,S,M===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fa extends on{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new H,M=new H,b=new H;for(let w=0;w<t.length;w+=3)d(t[w+0],y),d(t[w+1],M),d(t[w+2],b),l(y,M,b,_)}function l(_,y,M,b){const w=b+1,x=[];for(let S=0;S<=w;S++){x[S]=[];const R=_.clone().lerp(M,S/w),T=y.clone().lerp(M,S/w),P=w-S;for(let N=0;N<=P;N++)N===0&&S===w?x[S][N]=R:x[S][N]=R.clone().lerp(T,N/P)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){const T=Math.floor(R/2);R%2===0?(h(x[S][T+1]),h(x[S+1][T]),h(x[S][T])):(h(x[S][T+1]),h(x[S+1][T+1]),h(x[S+1][T]))}}function c(_){const y=new H;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){const _=new H;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];const M=g(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;a.push(M,1-b)}m(),f()}function f(){for(let _=0;_<a.length;_+=6){const y=a[_+0],M=a[_+2],b=a[_+4],w=Math.max(y,M,b),x=Math.min(y,M,b);w>.9&&x<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function d(_,y){const M=_*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function m(){const _=new H,y=new H,M=new H,b=new H,w=new ve,x=new ve,S=new ve;for(let R=0,T=0;R<r.length;R+=9,T+=6){_.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),w.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),b.copy(_).add(y).add(M).divideScalar(3);const P=g(b);v(w,T+0,_,P),v(x,T+2,y,P),v(S,T+4,M,P)}}function v(_,y,M,b){b<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=b/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fa(e.vertices,e.indices,e.radius,e.detail)}}class ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new H,s=[],r=[],a=[],o=new H,l=new pt;for(let d=0;d<=e;d++){const m=d/e;s[d]=this.getTangentAt(m,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ec extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Tp extends ec{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function tc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const su=new H,ru=new H,po=new tc,mo=new tc,go=new tc;class nc extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ru.subVectors(s[0],s[1]).add(s[0]),c=ru);const f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(su.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=su),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),po.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,v,g),mo.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,v,g),go.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(po.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),mo.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),go.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(po.calc(l),mo.calc(l),go.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function au(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Ap(i,e){const t=1-i;return t*t*e}function Rp(i,e){return 2*(1-i)*i*e}function Cp(i,e){return i*i*e}function dr(i,e,t,n){return Ap(i,e)+Rp(i,t)+Cp(i,n)}function Pp(i,e){const t=1-i;return t*t*t*e}function Lp(i,e){const t=1-i;return 3*t*t*i*e}function Ip(i,e){return 3*(1-i)*i*i*e}function Dp(i,e){return i*i*i*e}function pr(i,e,t,n,s){return Pp(i,e)+Lp(i,t)+Ip(i,n)+Dp(i,s)}class kh extends ai{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Np extends ai{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y),pr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Hh extends ai{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Up extends ai{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vh extends ai{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(e,s.x,r.x,a.x),dr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gh extends ai{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(e,s.x,r.x,a.x),dr(e,s.y,r.y,a.y),dr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wh extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(au(o,l.x,c.x,u.x,f.x),au(o,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ve().fromArray(s))}return this}}var Ta=Object.freeze({__proto__:null,ArcCurve:Tp,CatmullRomCurve3:nc,CubicBezierCurve:kh,CubicBezierCurve3:Np,EllipseCurve:ec,LineCurve:Hh,LineCurve3:Up,QuadraticBezierCurve:Vh,QuadraticBezierCurve3:Gh,SplineCurve:Wh});class Fp extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ta[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ta[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class ou extends Fp{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Hh(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Vh(this.currentPoint.clone(),new ve(e,t),new ve(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new kh(this.currentPoint.clone(),new ve(e,t),new ve(n,s),new ve(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Wh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new ec(e,t,n,s,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Xh extends ou{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ou().fromJSON(s))}return this}}function Op(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=qh(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Vp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,f=l;for(let h=t;h<s;h+=t){const d=i[h],m=i[h+1];d<o&&(o=d),m<l&&(l=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return br(r,a,t,o,l,c,0),a}function qh(i,e,t,n,s){let r;if(s===jp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=lu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lu(a/n|0,i[a],i[a+1],r);return r&&Bs(r,r.next)&&(Er(r),r=r.next),r}function rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Bs(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Er(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function br(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Yp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Bp(i,n,s,r):zp(i)){e.push(l.i,i.i,c.i),Er(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=kp(rs(i),e),br(i,e,t,n,s,r,2)):a===2&&Hp(i,e,t,n,s,r):br(rs(i),e,t,n,s,r,1);break}}}function zp(i){const e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=d&&ar(s,o,r,l,a,c,m.x,m.y)&&Ht(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bp(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),m=Math.min(u,f,h),v=Math.max(o,l,c),g=Math.max(u,f,h),p=Ml(d,m,e,t,n),_=Ml(v,g,e,t,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&ar(o,u,l,f,c,h,y.x,y.y)&&Ht(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&ar(o,u,l,f,c,h,M.x,M.y)&&Ht(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&ar(o,u,l,f,c,h,y.x,y.y)&&Ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&ar(o,u,l,f,c,h,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function kp(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Bs(n,s)&&$h(n,t,t.next,s)&&wr(n,s)&&wr(s,n)&&(e.push(n.i,t.i,s.i),Er(t),Er(t.next),t=i=s),t=t.next}while(t!==i);return rs(t)}function Hp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jp(a,o)){let l=Zh(a,o);a=rs(a,a.next),l=rs(l,l.next),br(a,e,t,n,s,r,0),br(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Vp(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=qh(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zp(c))}s.sort(Gp);for(let r=0;r<s.length;r++)t=Wp(s[r],t);return t}function Gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Wp(i,e){const t=Xp(i,e);if(!t)return e;const n=Zh(t,i);return rs(n,n.next),rs(t,t.next)}function Xp(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Bs(i,t))return t;do{if(Bs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yh(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const f=Math.abs(s-t.y)/(n-t.x);wr(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&qp(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function qp(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function Yp(i,e,t,n){let s=i;do s.z===0&&(s.z=Ml(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$p(s)}function $p(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Ml(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Yh(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ar(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Yh(i,e,t,n,s,r,a,o)}function Jp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kp(i,e)&&(wr(i,e)&&wr(e,i)&&Qp(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||Bs(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Bs(i,e){return i.x===e.x&&i.y===e.y}function $h(i,e,t,n){const s=oa(Ht(i,e,t)),r=oa(Ht(i,e,n)),a=oa(Ht(t,n,i)),o=oa(Ht(t,n,e));return!!(s!==r&&a!==o||s===0&&aa(i,t,e)||r===0&&aa(i,n,e)||a===0&&aa(t,i,n)||o===0&&aa(t,e,n))}function aa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oa(i){return i>0?1:i<0?-1:0}function Kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$h(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wr(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function Qp(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Zh(i,e){const t=yl(i.i,i.x,i.y),n=yl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lu(i,e,t,n){const s=yl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class e0{static triangulate(e,t,n=2){return Op(e,t,n)}}class Cs{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Cs.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];cu(e),uu(n,e);let a=e.length;t.forEach(cu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,uu(n,t[l]);const o=e0.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function cu(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ic extends on{constructor(e=new Xh([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new yt(s,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:t0;let y,M=!1,b,w,x,S;if(p){y=p.getSpacedPoints(u),M=!0,h=!1;const se=p.isCatmullRomCurve3?p.closed:!1;b=p.computeFrenetFrames(u,se),w=new H,x=new H,S=new H}h||(g=0,d=0,m=0,v=0);const R=o.extractPoints(c);let T=R.shape;const P=R.holes;if(!Cs.isClockWise(T)){T=T.reverse();for(let se=0,pe=P.length;se<pe;se++){const _e=P[se];Cs.isClockWise(_e)&&(P[se]=_e.reverse())}}function F(se){const _e=10000000000000001e-36;let Pe=se[0];for(let we=1;we<=se.length;we++){const $e=we%se.length,Ne=se[$e],et=Ne.x-Pe.x,it=Ne.y-Pe.y,ht=et*et+it*it,G=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(Pe.x),Math.abs(Pe.y)),Rt=_e*G*G;if(ht<=Rt){se.splice($e,1),we--;continue}Pe=Ne}}F(T),P.forEach(F);const L=P.length,O=T;for(let se=0;se<L;se++){const pe=P[se];T=T.concat(pe)}function W(se,pe,_e){return pe||_t("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(pe,_e)}const C=T.length;function z(se,pe,_e){let Pe,we,$e;const Ne=se.x-pe.x,et=se.y-pe.y,it=_e.x-se.x,ht=_e.y-se.y,G=Ne*Ne+et*et,Rt=Ne*ht-et*it;if(Math.abs(Rt)>Number.EPSILON){const rt=Math.sqrt(G),Et=Math.sqrt(it*it+ht*ht),Ee=pe.x-et/rt,Dt=pe.y+Ne/rt,We=_e.x-ht/Et,Ze=_e.y+it/Et,I=((We-Ee)*ht-(Ze-Dt)*it)/(Ne*ht-et*it);Pe=Ee+Ne*I-se.x,we=Dt+et*I-se.y;const E=Pe*Pe+we*we;if(E<=2)return new ve(Pe,we);$e=Math.sqrt(E/2)}else{let rt=!1;Ne>Number.EPSILON?it>Number.EPSILON&&(rt=!0):Ne<-Number.EPSILON?it<-Number.EPSILON&&(rt=!0):Math.sign(et)===Math.sign(ht)&&(rt=!0),rt?(Pe=-et,we=Ne,$e=Math.sqrt(G)):(Pe=Ne,we=et,$e=Math.sqrt(G/2))}return new ve(Pe/$e,we/$e)}const U=[];for(let se=0,pe=O.length,_e=pe-1,Pe=se+1;se<pe;se++,_e++,Pe++)_e===pe&&(_e=0),Pe===pe&&(Pe=0),U[se]=z(O[se],O[_e],O[Pe]);const q=[];let B,ee=U.concat();for(let se=0,pe=L;se<pe;se++){const _e=P[se];B=[];for(let Pe=0,we=_e.length,$e=we-1,Ne=Pe+1;Pe<we;Pe++,$e++,Ne++)$e===we&&($e=0),Ne===we&&(Ne=0),B[Pe]=z(_e[Pe],_e[$e],_e[Ne]);q.push(B),ee=ee.concat(B)}let fe;if(g===0)fe=Cs.triangulateShape(O,P);else{const se=[],pe=[];for(let _e=0;_e<g;_e++){const Pe=_e/g,we=d*Math.cos(Pe*Math.PI/2),$e=m*Math.sin(Pe*Math.PI/2)+v;for(let Ne=0,et=O.length;Ne<et;Ne++){const it=W(O[Ne],U[Ne],$e);Ue(it.x,it.y,-we),Pe===0&&se.push(it)}for(let Ne=0,et=L;Ne<et;Ne++){const it=P[Ne];B=q[Ne];const ht=[];for(let G=0,Rt=it.length;G<Rt;G++){const rt=W(it[G],B[G],$e);Ue(rt.x,rt.y,-we),Pe===0&&ht.push(rt)}Pe===0&&pe.push(ht)}}fe=Cs.triangulateShape(se,pe)}const Y=fe.length,ue=m+v;for(let se=0;se<C;se++){const pe=h?W(T[se],ee[se],ue):T[se];M?(x.copy(b.normals[0]).multiplyScalar(pe.x),w.copy(b.binormals[0]).multiplyScalar(pe.y),S.copy(y[0]).add(x).add(w),Ue(S.x,S.y,S.z)):Ue(pe.x,pe.y,0)}for(let se=1;se<=u;se++)for(let pe=0;pe<C;pe++){const _e=h?W(T[pe],ee[pe],ue):T[pe];M?(x.copy(b.normals[se]).multiplyScalar(_e.x),w.copy(b.binormals[se]).multiplyScalar(_e.y),S.copy(y[se]).add(x).add(w),Ue(S.x,S.y,S.z)):Ue(_e.x,_e.y,f/u*se)}for(let se=g-1;se>=0;se--){const pe=se/g,_e=d*Math.cos(pe*Math.PI/2),Pe=m*Math.sin(pe*Math.PI/2)+v;for(let we=0,$e=O.length;we<$e;we++){const Ne=W(O[we],U[we],Pe);Ue(Ne.x,Ne.y,f+_e)}for(let we=0,$e=P.length;we<$e;we++){const Ne=P[we];B=q[we];for(let et=0,it=Ne.length;et<it;et++){const ht=W(Ne[et],B[et],Pe);M?Ue(ht.x,ht.y+y[u-1].y,y[u-1].x+_e):Ue(ht.x,ht.y,f+_e)}}}le(),Le();function le(){const se=s.length/3;if(h){let pe=0,_e=C*pe;for(let Pe=0;Pe<Y;Pe++){const we=fe[Pe];at(we[2]+_e,we[1]+_e,we[0]+_e)}pe=u+g*2,_e=C*pe;for(let Pe=0;Pe<Y;Pe++){const we=fe[Pe];at(we[0]+_e,we[1]+_e,we[2]+_e)}}else{for(let pe=0;pe<Y;pe++){const _e=fe[pe];at(_e[2],_e[1],_e[0])}for(let pe=0;pe<Y;pe++){const _e=fe[pe];at(_e[0]+C*u,_e[1]+C*u,_e[2]+C*u)}}n.addGroup(se,s.length/3-se,0)}function Le(){const se=s.length/3;let pe=0;me(O,pe),pe+=O.length;for(let _e=0,Pe=P.length;_e<Pe;_e++){const we=P[_e];me(we,pe),pe+=we.length}n.addGroup(se,s.length/3-se,1)}function me(se,pe){let _e=se.length;for(;--_e>=0;){const Pe=_e;let we=_e-1;we<0&&(we=se.length-1);for(let $e=0,Ne=u+g*2;$e<Ne;$e++){const et=C*$e,it=C*($e+1),ht=pe+Pe+et,G=pe+we+et,Rt=pe+we+it,rt=pe+Pe+it;Oe(ht,G,Rt,rt)}}}function Ue(se,pe,_e){l.push(se),l.push(pe),l.push(_e)}function at(se,pe,_e){qe(se),qe(pe),qe(_e);const Pe=s.length/3,we=_.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);Ye(we[0]),Ye(we[1]),Ye(we[2])}function Oe(se,pe,_e,Pe){qe(se),qe(pe),qe(Pe),qe(pe),qe(_e),qe(Pe);const we=s.length/3,$e=_.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);Ye($e[0]),Ye($e[1]),Ye($e[3]),Ye($e[1]),Ye($e[2]),Ye($e[3])}function qe(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function Ye(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return n0(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ta[s.type]().fromJSON(s)),new ic(n,e.options)}}const t0={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ve(r,a),new ve(o,l),new ve(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ve(a,1-l),new ve(c,1-f),new ve(h,1-m),new ve(v,1-p)]:[new ve(o,1-l),new ve(u,1-f),new ve(d,1-m),new ve(g,1-p)]}};function n0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Jh extends Fa{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Jh(e.radius,e.detail)}}class sc extends on{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,f=new H,h=new ve,d=new H,m=new H,v=new H;let g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){const y=n+_*u*s,M=Math.sin(y),b=Math.cos(y);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*M,f.y=e[w].y,f.z=e[w].x*b,a.push(f.x,f.y,f.z),h.x=_/t,h.y=w/(e.length-1),o.push(h.x,h.y);const x=l[3*w+0]*M,S=l[3*w+1],R=l[3*w+0]*b;c.push(x,S,R)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){const M=y+_*e.length,b=M,w=M+e.length,x=M+e.length+1,S=M+1;r.push(b,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("uv",new yt(o,2)),this.setAttribute("normal",new yt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.points,e.segments,e.phiStart,e.phiLength)}}class Kh extends Fa{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Kh(e.radius,e.detail)}}class Gi extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=e/o,h=t/l,d=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const _=p*h-a;for(let y=0;y<c;y++){const M=y*f-r;m.push(M,-_,0),v.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const y=_+c*p,M=_+c*(p+1),b=_+1+c*(p+1),w=_+1+c*p;d.push(y,M,w),d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.widthSegments,e.heightSegments)}}class rc extends on{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],u=[];let f=e;const h=(t-e)/s,d=new H,m=new ve;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}f+=h}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const _=p+g,y=_,M=_+n+1,b=_+n+2,w=_+1;o.push(y,M,w),o.push(M,b,w)}}this.setIndex(o),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qh extends on{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],f=new H,h=new H,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const _=[],y=p/n,M=a+y*o,b=e*Math.cos(M),w=Math.sqrt(e*e-b*b);let x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){const R=S/t,T=s+R*r;f.x=-w*Math.cos(T),f.y=b,f.z=w*Math.sin(T),m.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),g.push(R+x,1-y),_.push(c++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const y=u[p][_+1],M=u[p][_],b=u[p+1][_],w=u[p+1][_+1];(p!==0||a>0)&&d.push(y,M,w),(p!==n-1||l<Math.PI)&&d.push(M,b,w)}this.setIndex(d),this.setAttribute("position",new yt(m,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ks extends on{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],f=[],h=new H,d=new H,m=new H;for(let v=0;v<=n;v++){const g=a+v/n*o;for(let p=0;p<=s;p++){const _=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),m.subVectors(d,h).normalize(),u.push(m.x,m.y,m.z),f.push(p/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const p=(s+1)*v+g-1,_=(s+1)*(v-1)+g-1,y=(s+1)*(v-1)+g,M=(s+1)*v+g;l.push(p,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ac extends on{constructor(e=new Gh(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new H,l=new H,c=new ve;let u=new H;const f=[],h=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function v(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),p()}function g(y){u=e.getPointAt(y/t,u);const M=a.normals[y],b=a.binormals[y];for(let w=0;w<=s;w++){const x=w/s*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+S*b.x,l.y=R*M.y+S*b.y,l.z=R*M.z+S*b.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){const b=(s+1)*(y-1)+(M-1),w=(s+1)*y+(M-1),x=(s+1)*y+M,S=(s+1)*(y-1)+M;m.push(b,w,S),m.push(w,x,S)}}function _(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)c.x=y/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ac(new Ta[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class i0 extends Vi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new je(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function Hs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(hu(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hu(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){const e={};for(let t=0;t<i.length;t++){const n=Hs(i[t]);for(const s in n)e[s]=n[s]}return e}function hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function s0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jh(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const r0={clone:Hs,merge:vn};var a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bi extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=o0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=s0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class l0 extends Bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Si extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class as extends Si{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class c0 extends Vi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=zl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class u0 extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class h0 extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const vo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class f0{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){const f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){const d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const d0=new f0;class oc{constructor(e){this.manager=e!==void 0?e:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}oc.DEFAULT_MATERIAL_NAME="__DEFAULT";const ws=new WeakMap;class p0 extends oc{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=vo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=ws.get(a);f===void 0&&(f=[],ws.set(a,f)),f.push({onLoad:t,onError:s})}return a}const o=Mr("img");function l(){u(),t&&t(this);const f=ws.get(this)||[];for(let h=0;h<f.length;h++){const d=f[h];d.onLoad&&d.onLoad(this)}ws.delete(this),r.manager.itemEnd(e)}function c(f){u(),s&&s(f),vo.remove(`image:${e}`);const h=ws.get(this)||[];for(let d=0;d<h.length;d++){const m=h[d];m.onError&&m.onError(f)}ws.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Uy extends oc{constructor(e){super(e)}load(e,t,n,s){const r=new an,a=new p0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class lc extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class m0 extends lc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const xo=new pt,du=new H,pu=new H;class ef{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){xo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_r||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const la=new H,ca=new Jt,Jn=new H;let tf=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ca,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(la,ca,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};const Pi=new H,mu=new ve,gu=new ve;class Rn extends tf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class g0 extends ef{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}}class v0 extends lc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new g0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class nf extends tf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class x0 extends ef{constructor(){super(new nf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vu extends lc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new x0}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Es=-90,Ts=1;class Sl extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Rn(Es,Ts,e,t);s.layers=this.layers,this.add(s);const r=new Rn(Es,Ts,e,t);r.layers=this.layers,this.add(r);const a=new Rn(Es,Ts,e,t);a.layers=this.layers,this.add(a);const o=new Rn(Es,Ts,e,t);o.layers=this.layers,this.add(o);const l=new Rn(Es,Ts,e,t);l.layers=this.layers,this.add(l);const c=new Rn(Es,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class _0 extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const xu=new pt;class M0{constructor(e,t,n=0,s=1/0){this.ray=new Jl(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(e,t=!0,n=[]){return bl(e,this,n,t),n.sort(_u),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bl(e[s],this,n,t);return n.sort(_u),n}}function _u(i,e){return i.distance-e.distance}function bl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)bl(r[a],e,t,!0)}}function Mu(i,e,t,n){const s=y0(n);switch(t){case bh:return i*e;case Gl:return i*e/s.components*s.byteLength;case Wl:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case Xl:return i*e*2/s.components*s.byteLength;case wh:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case ql:return i*e*4/s.components*s.byteLength;case da:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:case qo:return Math.max(i,16)*Math.max(e,8)/4;case Go:case Xo:return Math.max(i,8)*Math.max(e,8)/2;case Yo:case $o:case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Ma:case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ya:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(i){switch(i){case Cn:case _h:return{byteLength:1,components:1};case xr:case Mh:case ri:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case si:case kl:case Wn:return{byteLength:4,components:1};case yh:case Sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);function sf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function S0(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){const u=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let h=0;for(let d=1;d<f.length;d++){const m=f[h],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,f[h]=v)}f.length=h+1;for(let d=0,m=f.length;d<m;d++){const v=f[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,P0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,X0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,$0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,Mm=`uniform sampler2D dfgLUT;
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
}`,ym=`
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
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xm=`#ifdef USE_NORMALMAP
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
#endif`,qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,$g=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,jg=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:b0,alphahash_pars_fragment:w0,alphamap_fragment:E0,alphamap_pars_fragment:T0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:P0,batching_pars_vertex:L0,batching_vertex:I0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:z0,clipping_planes_pars_fragment:B0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:H0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:$0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:K0,colorspace_fragment:Q0,colorspace_pars_fragment:j0,envmap_fragment:em,envmap_common_pars_fragment:tm,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:am,fog_fragment:om,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:um,lights_lambert_fragment:hm,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:vm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:Mm,lights_fragment_begin:ym,lights_fragment_maps:Sm,lights_fragment_end:bm,lightprobes_pars_fragment:wm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Pm,map_particle_fragment:Lm,map_particle_pars_fragment:Im,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Um,morphcolor_vertex:Fm,morphnormal_vertex:Om,morphtarget_pars_vertex:zm,morphtarget_vertex:Bm,normal_fragment_begin:km,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:Xm,clearcoat_normal_fragment_begin:qm,clearcoat_normal_fragment_maps:Ym,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:Km,premultiplied_alpha_fragment:Qm,project_vertex:jm,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:ug,skinnormal_vertex:hg,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:vg,uv_pars_fragment:xg,uv_pars_vertex:_g,uv_vertex:Mg,worldpos_vertex:yg,background_vert:Sg,background_frag:bg,backgroundCube_vert:wg,backgroundCube_frag:Eg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distance_vert:Pg,distance_frag:Lg,equirect_vert:Ig,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:$g,meshtoon_frag:Zg,points_vert:Jg,points_frag:Kg,shadow_vert:Qg,shadow_frag:jg,sprite_vert:ev,sprite_frag:tv},Ce={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ei={basic:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:vn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:vn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:vn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new je(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:vn([Ce.points,Ce.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:vn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:vn([Ce.common,Ce.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:vn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:vn([Ce.sprite,Ce.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:vn([Ce.common,Ce.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:vn([Ce.lights,Ce.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};ei.physical={uniforms:vn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const ua={r:0,b:0,g:0},nv=new pt,rf=new tt;rf.set(-1,0,0,0,1,0,0,0,1);function iv(i,e,t,n,s,r){const a=new je(0);let o=s===!0?0:1,l,c,u=null,f=0,h=null;function d(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const M=_.backgroundBlurriness>0;y=e.get(y,M)}return y}function m(_){let y=!1;const M=d(_);M===null?g(a,o):M&&M.isColor&&(g(M,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,y){const M=d(y);M&&M.isCubeTexture?(c===void 0&&(c=new kt(new Yn(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:Hs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(y.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rf),c.material.toneMapped=mt.getTransfer(M.colorSpace)!==Tt,(u!==M||f!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new kt(new Gi(2,2),new Bi({name:"BackgroundMaterial",uniforms:Hs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=mt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,y){_.getRGB(ua,jh(i)),t.buffers.color.setClear(ua.r,ua.g,ua.b,y,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:v,dispose:p}}function sv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(P,N,F,L,O){let W=!1;const C=f(P,L,F,N);r!==C&&(r=C,c(r.object)),W=d(P,L,F,O),W&&m(P,L,F,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(P,N,F,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function f(P,N,F,L){const O=L.wireframe===!0;let W=n[N.id];W===void 0&&(W={},n[N.id]=W);const C=P.isInstancedMesh===!0?P.id:0;let z=W[C];z===void 0&&(z={},W[C]=z);let U=z[F.id];U===void 0&&(U={},z[F.id]=U);let q=U[O];return q===void 0&&(q=h(l()),U[O]=q),q}function h(P){const N=[],F=[],L=[];for(let O=0;O<t;O++)N[O]=0,F[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:L,object:P,attributes:{},index:null}}function d(P,N,F,L){const O=r.attributes,W=N.attributes;let C=0;const z=F.getAttributes();for(const U in z)if(z[U].location>=0){const B=O[U];let ee=W[U];if(ee===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),B===void 0||B.attribute!==ee||ee&&B.data!==ee.data)return!0;C++}return r.attributesNum!==C||r.index!==L}function m(P,N,F,L){const O={},W=N.attributes;let C=0;const z=F.getAttributes();for(const U in z)if(z[U].location>=0){let B=W[U];B===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(B=P.instanceColor));const ee={};ee.attribute=B,B&&B.data&&(ee.data=B.data),O[U]=ee,C++}r.attributes=O,r.attributesNum=C,r.index=L}function v(){const P=r.newAttributes;for(let N=0,F=P.length;N<F;N++)P[N]=0}function g(P){p(P,0)}function p(P,N){const F=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;F[P]=1,L[P]===0&&(i.enableVertexAttribArray(P),L[P]=1),O[P]!==N&&(i.vertexAttribDivisor(P,N),O[P]=N)}function _(){const P=r.newAttributes,N=r.enabledAttributes;for(let F=0,L=N.length;F<L;F++)N[F]!==P[F]&&(i.disableVertexAttribArray(F),N[F]=0)}function y(P,N,F,L,O,W,C){C===!0?i.vertexAttribIPointer(P,N,F,O,W):i.vertexAttribPointer(P,N,F,L,O,W)}function M(P,N,F,L){v();const O=L.attributes,W=F.getAttributes(),C=N.defaultAttributeValues;for(const z in W){const U=W[z];if(U.location>=0){let q=O[z];if(q===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){const B=q.normalized,ee=q.itemSize,fe=e.get(q);if(fe===void 0)continue;const Y=fe.buffer,ue=fe.type,le=fe.bytesPerElement,Le=ue===i.INT||ue===i.UNSIGNED_INT||q.gpuType===kl;if(q.isInterleavedBufferAttribute){const me=q.data,Ue=me.isInterleavedBuffer===!0?me.stride:me.itemSize,at=q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Oe=0;Oe<U.locationSize;Oe++)p(U.location+Oe,me.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Oe=0;Oe<U.locationSize;Oe++)g(U.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Oe=0;Oe<U.locationSize;Oe++)y(U.location+Oe,ee/U.locationSize,ue,B,Ue*le,(at+ee/U.locationSize*Oe)*le,Le)}else{if(q.isInstancedBufferAttribute){for(let me=0;me<U.locationSize;me++)p(U.location+me,q.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let me=0;me<U.locationSize;me++)g(U.location+me);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let me=0;me<U.locationSize;me++)y(U.location+me,ee/U.locationSize,ue,B,ee*le,ee/U.locationSize*me*le,Le)}}else if(C!==void 0){const B=C[z];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(U.location,B);break;case 3:i.vertexAttrib3fv(U.location,B);break;case 4:i.vertexAttrib4fv(U.location,B);break;default:i.vertexAttrib1fv(U.location,B)}}}}_()}function b(){R();for(const P in n){const N=n[P];for(const F in N){const L=N[F];for(const O in L){const W=L[O];for(const C in W)u(W[C].object),delete W[C];delete L[O]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;const N=n[P.id];for(const F in N){const L=N[F];for(const O in L){const W=L[O];for(const C in W)u(W[C].object),delete W[C];delete L[O]}}delete n[P.id]}function x(P){for(const N in n){const F=n[N];for(const L in F){const O=F[L];if(O[P.id]===void 0)continue;const W=O[P.id];for(const C in W)u(W[C].object),delete W[C];delete O[P.id]}}}function S(P){for(const N in n){const F=n[N],L=P.isInstancedMesh===!0?P.id:0,O=F[L];if(O!==void 0){for(const W in O){const C=O[W];for(const z in C)u(C[z].object),delete C[z];delete O[W]}delete F[L],Object.keys(F).length===0&&delete n[N]}}}function R(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function rv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function av(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const S=x===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==Wn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:b,samples:w}}function ov(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new gi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){const m=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const _=r?0:n,y=_*4;let M=p.clippingState||null;l.value=M,M=u(m,h,y,d);for(let b=0;b!==y;++b)M[b]=t[b];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,m){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=d+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(f[y]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}class cc extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Bi({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ls});r.uniforms.tEquirect.value=t;const a=new kt(s,r),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=rn),new Sl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const yu=256,lv=3,cv=20,af=256,of=16,uv=3,hv=new H,fv=new je;class Tr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sl(1,10,null),this._boxMesh=new kt(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=hv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(fv));const g=new Sl(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yu,Ch(e))}_fromTexture(e,t){e.mapping===Us||e.mapping===vr?this._setSize(e.image.length===0?yu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Su(e,!1,!1),n=Math.log2(e)-lv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Su(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Us||e.mapping===vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=wu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=pv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/of);for(let a=0;a<=n;a++){const o=Tr.lodToRoughness(a,n);if(a>n-uv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(af*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Su(i,e,t){return new cc(i,{minFilter:Nn,generateMipmaps:e,type:ri,colorSpace:ba,depthBuffer:t})}function Nr(i,e,t){return new Bi({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Mn,blending:Ls,depthTest:!1,depthWrite:!1})}function dv(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function pv(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function mv(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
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
	`)}function bu(){return Nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wu(){return Nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===Ga||d===Wa)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new cc(m.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const d=h.mapping,m=d===Ga||d===Wa,v=d===Us||d===vr;if(m||v){let g=t.get(h);const p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Tr(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const _=h.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Tr(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===Ga?h.mapping=Us:d===Wa&&(h.mapping=vr),h}function l(h){let d=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&d++;return d===m}function c(h){const d=h.target;d.removeEventListener("dispose",c);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(h){const d=h.target;d.removeEventListener("dispose",u);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function vv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Is("WebGLRenderer: "+n+" extension not supported."),s}}}function xv(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(m){const v=m.attributes;for(const g in v)e.update(v[g],i.ARRAY_BUFFER)}function f(m){const v=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const _=v!==null?v.array.length:g.array.length/3-1,y=g.count>=65535?Fh:Uh,M=new y(Math.ceil(_/3)*6,1),b=M.array;if(v!==null){const x=v.array;p=v.version;for(let S=0,R=0;S<_;S+=3){const T=x[S+0],P=x[S+1],N=x[S+2];b[R++]=T,b[R++]=P,b[R++]=P,b[R++]=N,b[R++]=N,b[R++]=T}}else{p=g.version;for(let x=0,S=0;x<_;x+=3){const R=x+0,T=x+1,P=x+2;b[S++]=R,b[S++]=T,b[S++]=T,b[S++]=P,b[S++]=P,b[S++]=R}}M.version=p;const w=r.get(m);w&&e.remove(w),r.set(m,M)}function h(m){const v=r.get(m);if(v){const g=m.index;g!==null&&v.version<g.version&&f(m)}else f(m);return r.get(m)}function d(){for(const m in s){const v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function _v(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=h[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Mv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,e,t){const n=new WeakMap,s=new Lt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==f){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*b*4*f),x=new Ih(w,M,b,f);x.type=Wn,x.needsUpdate=!0;const S=y*4;for(let T=0;T<f;T++){const P=g[T],N=p[T],F=_[T],L=M*b*4*T;for(let O=0;O<P.count;O++){const W=O*S;d===!0&&(s.fromBufferAttribute(P,O),w[L+W+0]=s.x,w[L+W+1]=s.y,w[L+W+2]=s.z,w[L+W+3]=0),m===!0&&(s.fromBufferAttribute(N,O),w[L+W+4]=s.x,w[L+W+5]=s.y,w[L+W+6]=s.z,w[L+W+7]=0),v===!0&&(s.fromBufferAttribute(F,O),w[L+W+8]=s.x,w[L+W+9]=s.y,w[L+W+10]=s.z,w[L+W+11]=F.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new ve(M,b)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Sv(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,f=c.geometry,h=e.get(c,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const bv={[fh]:"LINEAR_TONE_MAPPING",[dh]:"REINHARD_TONE_MAPPING",[ph]:"CINEON_TONE_MAPPING",[Bl]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[vh]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function wv(i,e,t,n,s,r){const a=new qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new on;u.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new yt([0,2,0,0,2,0],2));const f=new l0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new kt(u,f),d=new nf(-1,1,1,-1,0,1);let m=null,v=null,g=!1,p,_=null,y=[],M=!1;this.setSize=function(b,w){a.setSize(b,w),o!==null&&o.setSize(b,w),l!==null&&l.setSize(b,w);for(let x=0;x<y.length;x++){const S=y[x];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;const w=a.width,x=a.height;y.length>0&&o===null&&(o=new qn(w,x,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new qn(w,x,{type:ri,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new zs(w,x),r===!0&&(c.format=Ui,c.type=Os)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){const T=y[R];T.setSize&&T.setSize(w,x),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,w){if(g||b.toneMapping===xi&&y.length===0)return!1;if(_=w,w!==null){const x=w.width,S=w.height;(a.width!==x||a.height!==S)&&this.setSize(x,S)}return M===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return M},this.end=function(b,w){b.toneMapping=p,g=!0;let x=a,S=o;for(let R=0;R<y.length;R++){const T=y[R];T.enabled!==!1&&(T.render(b,S,x,w),T.needsSwap!==!1&&(x=S,S=S===o?l:o))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,f.defines={},mt.getTransfer(m)===Tt&&(f.defines.SRGB_TRANSFER="");const R=bv[v];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(_),b.render(h,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const lf=new an,cf=new zs(1,1),uf=new zh(1),hf=new Ih,ff=new ap,df=new Oh,Eu=[],Tu=[],Au=new Float32Array(16),Ru=new Float32Array(9),Cu=new Float32Array(4);function qs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Eu[s];if(r===void 0&&(r=new Float32Array(s),Eu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=Tu[e];t===void 0&&(t=new Int32Array(e),Tu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ev(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Av(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Rv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Cv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Cu.set(n),i.uniformMatrix2fv(this.addr,!1,Cu),jt(t,n)}}function Pv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Ru.set(n),i.uniformMatrix3fv(this.addr,!1,Ru),jt(t,n)}}function Lv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;Au.set(n),i.uniformMatrix4fv(this.addr,!1,Au),jt(t,n)}}function Iv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Nv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function Uv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Fv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ov(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function Bv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function za(i){return i.version===0&&(i.compareFunction=Ah,i.needsUpdate=!0),i}function kv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=za(cf):r=lf,t.setTexture2D(e||r,s)}function Hv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ff,s)}function Vv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=za(uf):r=df,t.setTextureCube(e||r,s)}function Gv(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hf,s)}function Wv(i){switch(i){case 5126:return Ev;case 35664:return Tv;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Iv;case 35667:case 35671:return Dv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Fv;case 36294:return Ov;case 36295:return zv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Xv(i,e){i.uniform1fv(this.addr,e)}function qv(i,e){const t=qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Yv(i,e){const t=qs(e,this.size,3);i.uniform3fv(this.addr,t)}function $v(i,e){const t=qs(e,this.size,4);i.uniform4fv(this.addr,t)}function Zv(i,e){const t=qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jv(i,e){const t=qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kv(i,e){const t=qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qv(i,e){i.uniform1iv(this.addr,e)}function jv(i,e){i.uniform2iv(this.addr,e)}function ex(i,e){i.uniform3iv(this.addr,e)}function tx(i,e){i.uniform4iv(this.addr,e)}function nx(i,e){i.uniform1uiv(this.addr,e)}function ix(i,e){i.uniform2uiv(this.addr,e)}function sx(i,e){i.uniform3uiv(this.addr,e)}function rx(i,e){i.uniform4uiv(this.addr,e)}function ax(i,e,t){const n=this.cache,s=e.length,r=Oa(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=za(cf):a=lf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ox(i,e,t){const n=this.cache,s=e.length,r=Oa(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ff,r[a])}function lx(i,e,t){const n=this.cache,s=e.length,r=Oa(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=za(uf):a=df;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cx(i,e,t){const n=this.cache,s=e.length,r=Oa(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||hf,r[a])}function ux(i){switch(i){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return $v;case 35674:return Zv;case 35675:return Jv;case 35676:return Kv;case 5124:case 35670:return Qv;case 35667:case 35671:return jv;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}class hx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}}class fx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ux(t.type)}}class dx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function Pu(i,e){i.seq.push(e),i.map[e.id]=e}function px(i,e,t){const n=i.name,s=n.length;for(_o.lastIndex=0;;){const r=_o.exec(n),a=_o.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pu(t,c===void 0?new hx(o,i,e):new fx(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new dx(o),Pu(t,f)),t=f}}}class va{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);px(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Lu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const mx=37297;let gx=0;function vx(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Iu=new tt;function xx(i){mt._getMatrix(Iu,mt.workingColorSpace,i);const e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case wa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Du(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(e),o)}else return r}function _x(i,e){const t=xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Mx={[fh]:"Linear",[dh]:"Reinhard",[ph]:"Cineon",[Bl]:"ACESFilmic",[gh]:"AgX",[vh]:"Neutral",[mh]:"Custom"};function yx(i,e){const t=Mx[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ha=new H;function Sx(){mt.getLuminanceCoefficients(ha);const i=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function wx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ex(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function or(i){return i!==""}function Nu(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function wl(i){return i.replace(Tx,Ax)}function Ax(i,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wl(t)}const Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(i){return i.replace(Rx,Cx)}function Cx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ou(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Px={[cr]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function Lx(i){return Px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ix={[vr]:"ENVMAP_MODE_REFRACTION"};function Dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Nx={[zl]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Ed]:"ENVMAP_BLENDING_ADD"};function Ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Fx(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Lx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dx(t),f=Ux(t),h=bx(t),d=wx(r),m=s.createProgram();let v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(or).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(or).join(`
`),g.length>0&&(g+=`
`)):(v=[Ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),g=[Ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?st.tonemapping_pars_fragment:"",t.toneMapping!==xi?yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,_x("linearToOutputTexel",t.outputColorSpace),Sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=wl(a),a=Nu(a,t),a=Uu(a,t),o=wl(o),o=Nu(o,t),o=Uu(o,t),a=Fu(a),o=Fu(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=p+v+a,y=p+g+o,M=Lu(s,s.VERTEX_SHADER,_),b=Lu(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(T){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(m)||"",N=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(b)||"",L=P.trim(),O=N.trim(),W=F.trim();let C=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,b);else{const U=Du(s,M,"vertex"),q=Du(s,b,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+U+`
`+q)}else L!==""?Qe("WebGLProgram: Program Info Log:",L):(O===""||W==="")&&(z=!1);z&&(T.diagnostics={runnable:C,programLog:L,vertexShader:{log:O,prefix:v},fragmentShader:{log:W,prefix:g}})}s.deleteShader(M),s.deleteShader(b),x=new va(s,m),S=Ex(s,m)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,mx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}let Ox=0;class zx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bx(e),t.set(e,n)),n}}class Bx{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}}function kx(i){return i===ss||i===Ma||i===ya}function Hx(i,e,t,n,s,r){const a=new Zl,o=new zx,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,R,T,P,N){const F=T.fog,L=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,C=e.get(x.envMap||O,W),z=h[x.type];let U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&Qe("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));const q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,B=q!==void 0?q.length:0;let ee=0;L.morphAttributes.position!==void 0&&(ee=1),L.morphAttributes.normal!==void 0&&(ee=2),L.morphAttributes.color!==void 0&&(ee=3);let fe,Y,ue,le;if(z){const oe=ei[z];fe=oe.vertexShader,Y=oe.fragmentShader}else{fe=x.vertexShader,Y=x.fragmentShader;const oe=o.getVertexShaderStage(x),Re=o.getFragmentShaderStage(x);o.update(x,oe,Re),ue=oe.id,le=Re.id}const Le=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Ue=P.isInstancedMesh===!0,at=P.isBatchedMesh===!0,Oe=!!x.map,qe=!!x.matcap,Ye=!!C,se=Ye&&C.isPMREMTexture===!0,pe=!!x.aoMap,_e=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,we=!!x.normalMap,$e=!!x.displacementMap,Ne=!!x.emissiveMap,et=!!x.metalnessMap,it=!!x.roughnessMap,ht=x.anisotropy>0,G=x.clearcoat>0,Rt=x.diffuseRoughness>0,rt=x.dispersion>0,Et=x.retroreflectivity>0,Ee=x.iridescence>0,Dt=x.sheen>0,We=x.transmission>0,Ze=ht&&!!x.anisotropyMap,I=G&&!!x.clearcoatMap,E=G&&!!x.clearcoatNormalMap,$=G&&!!x.clearcoatRoughnessMap,ge=Rt&&!!x.diffuseRoughnessMap,ce=Ee&&!!x.iridescenceMap,Me=Ee&&!!x.iridescenceThicknessMap,ye=Dt&&!!x.sheenColorMap,ie=Dt&&!!x.sheenRoughnessMap,re=!!x.specularMap,Se=!!x.specularColorMap,k=!!x.specularIntensityMap,ae=We&&!!x.transmissionMap,te=We&&!!x.thicknessMap,be=!!x.gradientMap,D=!!x.alphaMap,X=x.alphaTest>0,K=!!x.alphaHash,de=!!x.extensions;let ne=xi;x.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ne=i.toneMapping);const he=se?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,xe={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:Y,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:at,batchingColor:at&&P._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&P.instanceColor!==null,instancingMorph:Ue&&P.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:qe,envMap:Ye,envMapMode:Ye&&C.mapping,envMapPMREM:se,envMapMaxLod:se?he.length-1:null,envMapSize:se?he[0].width:null,aoMap:pe,lightMap:_e,bumpMap:Pe,normalMap:we,displacementMap:$e,emissiveMap:Ne,normalMapObjectSpace:we&&x.normalMapType===Rd,normalMapTangentSpace:we&&x.normalMapType===Sa,packedNormalMap:we&&x.normalMapType===Sa&&kx(x.normalMap.format),metalnessMap:et,roughnessMap:it,anisotropy:ht,anisotropyMap:Ze,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:$,diffuseRoughness:Rt,diffuseRoughnessMap:ge,dispersion:rt,retroreflection:Et,iridescence:Ee,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:Dt,sheenColorMap:ye,sheenRoughnessMap:ie,specularMap:re,specularColorMap:Se,specularIntensityMap:k,transmission:We,transmissionMap:ae,thicknessMap:te,gradientMap:be,opaque:x.transparent===!1&&x.blending===ur&&x.alphaToCoverage===!1,alphaMap:D,alphaTest:X,alphaHash:K,combine:x.combine,mapUv:Oe&&d(x.map.channel),aoMapUv:pe&&d(x.aoMap.channel),lightMapUv:_e&&d(x.lightMap.channel),bumpMapUv:Pe&&d(x.bumpMap.channel),normalMapUv:we&&d(x.normalMap.channel),displacementMapUv:$e&&d(x.displacementMap.channel),emissiveMapUv:Ne&&d(x.emissiveMap.channel),metalnessMapUv:et&&d(x.metalnessMap.channel),roughnessMapUv:it&&d(x.roughnessMap.channel),anisotropyMapUv:Ze&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(x.sheenRoughnessMap.channel),specularMapUv:re&&d(x.specularMap.channel),specularColorMapUv:Se&&d(x.specularColorMap.channel),specularIntensityMapUv:k&&d(x.specularIntensityMap.channel),transmissionMapUv:ae&&d(x.transmissionMap.channel),thicknessMapUv:te&&d(x.thicknessMap.channel),alphaMapUv:D&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(we||ht),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Oe||D),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&we===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ee,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(oe=>oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:de&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&x.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function v(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(S,x),p(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const S=h[x.type];let R;if(S){const T=ei[S];R=r0.clone(T.uniforms)}else R=x.uniforms;return R}function y(x,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new Fx(i,S,x,s),c.push(R),u.set(S,R)),R}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:w}}function Vx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,m,v,g,p){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:d,material:m,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:p},i[e]=_):(_.id=h.id,_.object=h,_.geometry=d,_.material=m,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=g,_.group=p),e++,_}function l(h,d,m,v,g,p,_){_.reversedDepth===!0&&(g=-g);const y=o(h,d,m,v,g,p);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function c(h,d,m,v,g,p){const _=o(h,d,m,v,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,d){t.length>1&&t.sort(h||Gx),n.length>1&&n.sort(d||zu),s.length>1&&s.sort(d||zu)}function f(){for(let h=e,d=i.length;h<d;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Wx(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Bu,i.set(n,[a])):s>=r.length?(a=new Bu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new je};break;case"SpotLight":t={position:new H,direction:new H,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function qx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Yx=0;function $x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zx(i){const e=new Xx,t=qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new pt,a=new pt;function o(c){let u=0,f=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,y=0,M=0,b=0,w=0,x=0,S=0,R=0,T=0;c.sort($x);for(let N=0,F=c.length;N<F;N++){const L=c[N],O=L.color,W=L.intensity,C=L.distance;let z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ss?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=O.r*W,f+=O.g*W,h+=O.b*W;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],W);T++}else if(L.isSunLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,B=t.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=B,n.sunShadowMap[m]=z;const ee=q.getViewportCount();for(let fe=0;fe<ee;fe++)n.sunShadowMatrix[v+fe]=q.getMatrix(fe),n.sunShadowCascade[v+fe]=q._cascadeData[fe];v+=ee,m++}n.sun[d]=U,d++}else if(L.isDirectionalLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const q=L.shadow,B=t.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.directionalShadow[g]=B,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=L.shadow.matrix,b++}n.directional[g]=U,g++}else if(L.isSpotLight){const U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(O).multiplyScalar(W),U.distance=C,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[_]=U;const q=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,q.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=q.matrix,L.castShadow){const B=t.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=z,x++}_++}else if(L.isRectAreaLight){const U=e.get(L);U.color.copy(O).multiplyScalar(W),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=U,y++}else if(L.isPointLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){const q=L.shadow,B=t.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=z,n.pointShadowMatrix[p]=L.shadow.matrix,w++}n.point[p]=U,p++}else if(L.isHemisphereLight){const U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(W),U.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[M]=U,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;const P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==M||P.numSunShadows!==m||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==S||P.numLightProbes!==T)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=y,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=T,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=M,P.numSunShadows=m,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=S,P.numLightProbes=T,n.version=Yx++)}function l(c,u){let f=0,h=0,d=0,m=0,v=0,g=0;const p=u.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){const M=c[_];if(M.isSunLight){const b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),f++}else if(M.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(M.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function ku(i){const e=new Zx(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Jx(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ku(i),e.set(s,[o])):r>=a.length?(o=new ku(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`,jx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],e1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Hu=new pt,tr=new H,Mo=new H;function t1(i,e,t){let n=new Sr;const s=new ve,r=new ve,a=new Lt,o=new u0,l=new h0,c={},u=t.maxTextureSize,f={[Oi]:Mn,[Mn]:Oi,[_n]:_n},h=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Kx,fragmentShader:Qx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;const m=new on;m.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new kt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let p=this.type;this.render=function(w,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===rd&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);const R=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ls),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const F=p!==this.type;F&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=w.length;L<O;L++){const W=w[L],C=W.shadow;if(C===void 0){Qe("WebGLShadowMap:",W,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const z=C.getFrameExtents();s.multiply(z),r.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,C.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,C.mapSize.y=r.y));const U=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=U,C.map===null||F===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===rr){if(W.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new qn(s.x,s.y,{format:ss,type:ri,minFilter:rn,magFilter:rn,generateMipmaps:!1}),C.map.texture.name=W.name+".shadowMap",C.map.depthTexture=new zs(s.x,s.y,Wn),C.map.depthTexture.name=W.name+".shadowMapDepth",C.map.depthTexture.format=zi,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Zt,C.map.depthTexture.magFilter=Zt}else W.isPointLight?(C.map=new cc(s.x),C.map.depthTexture=new zh(s.x,si)):(C.map=new qn(s.x,s.y),C.map.depthTexture=new zs(s.x,s.y,si)),C.map.depthTexture.name=W.name+".shadowMap",C.map.depthTexture.format=zi,this.type===cr?(C.map.depthTexture.compareFunction=U?Th:Eh,C.map.depthTexture.minFilter=rn,C.map.depthTexture.magFilter=rn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Zt,C.map.depthTexture.magFilter=Zt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);const q=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();W.isPointLight!==!0&&C.updateMatrices(W,S);const B=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:S.layers;for(let ee=0;ee<q;ee++){const fe=C.getCamera(ee);if(W.isPointLight){const Y=C.camera,ue=C.matrix,le=W.distance||Y.far;le!==Y.far&&(Y.far=le,Y.updateProjectionMatrix()),tr.setFromMatrixPosition(W.matrixWorld),Y.position.copy(tr),Mo.copy(Y.position),Mo.add(jx[ee]),Y.up.copy(e1[ee]),Y.lookAt(Mo),Y.updateMatrixWorld(),ue.makeTranslation(-tr.x,-tr.y,-tr.z),Hu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),C._frustum.setFromProjectionMatrix(Hu,Y.coordinateSystem,Y.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(C.map),i.clear());const Y=C.getViewport(ee);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=C.getFrustum(ee),M(x,S,fe,W,B,this.type)}C.isPointLightShadow!==!0&&this.type===rr&&_(C,S),C.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(R,T,P)};function _(w,x){const S=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new qn(s.x,s.y,{format:ss,type:ri}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function y(w,x,S,R){let T=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)T=P;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const N=T.uuid,F=x.uuid;let L=c[N];L===void 0&&(L={},c[N]=L);let O=L[F];O===void 0&&(O=T.clone(),L[F]=O,x.addEventListener("dispose",b)),T=O}if(T.visible=x.visible,T.wireframe=x.wireframe,R===rr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:f[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const N=i.properties.get(T);N.light=S}return T}function M(w,x,S,R,T,P){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===rr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=e.update(w),O=w.material;if(Array.isArray(O)){const W=L.groups;for(let C=0,z=W.length;C<z;C++){const U=W[C],q=O[U.materialIndex];if(q&&q.visible){const B=y(w,q,R,P);w.onBeforeShadow(i,w,x,S,L,B,U),i.renderBufferDirect(S,null,L,B,w,U),w.onAfterShadow(i,w,x,S,L,B,U)}}}else if(O.visible){const W=y(w,O,R,P);w.onBeforeShadow(i,w,x,S,L,W,null),i.renderBufferDirect(S,null,L,W,w,null),w.onAfterShadow(i,w,x,S,L,W,null)}}const F=w.children;for(let L=0,O=F.length;L<O;L++)M(F[L],x,S,R,T,P)}function b(w){w.target.removeEventListener("dispose",b);for(const S in c){const R=c[S],T=w.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function n1(i,e){function t(){let k=!1;const ae=new Lt;let te=null;const be=new Lt(0,0,0,0);return{setMask:function(D){te!==D&&!k&&(i.colorMask(D,D,D,D),te=D)},setLocked:function(D){k=D},setClear:function(D,X,K,de,ne){ne===!0&&(D*=de,X*=de,K*=de),ae.set(D,X,K,de),be.equals(ae)===!1&&(i.clearColor(D,X,K,de),be.copy(ae))},reset:function(){k=!1,te=null,be.set(-1,0,0,0)}}}function n(){let k=!1,ae=!1,te=null,be=null,D=null;return{setReversed:function(X){if(ae!==X){const K=e.get("EXT_clip_control");X?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),ae=X;const de=D;D=null,this.setClear(de)}},getReversed:function(){return ae},setTest:function(X){X?me(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(X){te!==X&&!k&&(i.depthMask(X),te=X)},setFunc:function(X){if(ae&&(X=Bd[X]),be!==X){switch(X){case Uo:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=X}},setLocked:function(X){k=X},setClear:function(X){D!==X&&(D=X,ae&&(X=1-X),i.clearDepth(X))},reset:function(){k=!1,te=null,be=null,D=null,ae=!1}}}function s(){let k=!1,ae=null,te=null,be=null,D=null,X=null,K=null,de=null,ne=null;return{setTest:function(he){k||(he?me(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(he){ae!==he&&!k&&(i.stencilMask(he),ae=he)},setFunc:function(he,xe,oe){(te!==he||be!==xe||D!==oe)&&(i.stencilFunc(he,xe,oe),te=he,be=xe,D=oe)},setOp:function(he,xe,oe){(X!==he||K!==xe||de!==oe)&&(i.stencilOp(he,xe,oe),X=he,K=xe,de=oe)},setLocked:function(he){k=he},setClear:function(he){ne!==he&&(i.clearStencil(he),ne=he)},reset:function(){k=!1,ae=null,te=null,be=null,D=null,X=null,K=null,de=null,ne=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},f={},h={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,y=null,M=null,b=null,w=null,x=null,S=new je(0,0,0),R=0,T=!1,P=null,N=null,F=null,L=null,O=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,z=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),C=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),C=z>=2);let q=null,B={};const ee=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),Y=new Lt().fromArray(ee),ue=new Lt().fromArray(fe);function le(k,ae,te,be){const D=new Uint8Array(4),X=i.createTexture();i.bindTexture(k,X),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let K=0;K<te;K++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(ae+K,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return X}const Le={};Le[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(gr),Pe(!1),we(Pc),me(i.CULL_FACE),pe(Ls);function me(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Ue(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function at(k,ae){return h[k]!==ae?(i.bindFramebuffer(k,ae),h[k]=ae,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Oe(k,ae){let te=m,be=!1;if(k){te=d.get(ae),te===void 0&&(te=[],d.set(ae,te));const D=k.textures;if(te.length!==D.length||te[0]!==i.COLOR_ATTACHMENT0){for(let X=0,K=D.length;X<K;X++)te[X]=i.COLOR_ATTACHMENT0+X;te.length=D.length,be=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,be=!0);be&&i.drawBuffers(te)}function qe(k){return v!==k?(i.useProgram(k),v=k,!0):!1}const Ye={[Rs]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};Ye[cd]=i.MIN,Ye[ud]=i.MAX;const se={[hd]:i.ZERO,[fd]:i.ONE,[dd]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[vd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[hh]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[Md]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Sd]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(k,ae,te,be,D,X,K,de,ne,he){if(k===Ls){g===!0&&(Ue(i.BLEND),g=!1);return}if(g===!1&&(me(i.BLEND),g=!0),k!==ad){if(k!==p||he!==T){if((_!==Rs||b!==Rs)&&(i.blendEquation(i.FUNC_ADD),_=Rs,b=Rs),he)switch(k){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",k);break}else switch(k){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ic:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",k);break}y=null,M=null,w=null,x=null,S.set(0,0,0),R=0,p=k,T=he}return}D=D||ae,X=X||te,K=K||be,(ae!==_||D!==b)&&(i.blendEquationSeparate(Ye[ae],Ye[D]),_=ae,b=D),(te!==y||be!==M||X!==w||K!==x)&&(i.blendFuncSeparate(se[te],se[be],se[X],se[K]),y=te,M=be,w=X,x=K),(de.equals(S)===!1||ne!==R)&&(i.blendColor(de.r,de.g,de.b,ne),S.copy(de),R=ne),p=k,T=!1}function _e(k,ae){k.side===_n?Ue(i.CULL_FACE):me(i.CULL_FACE);let te=k.side===Mn;ae&&(te=!te),Pe(te),k.blending===ur&&k.transparent===!1?pe(Ls):pe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const be=k.stencilWrite;o.setTest(be),be&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ne(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(k){P!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),P=k)}function we(k){k!==id?(me(i.CULL_FACE),k!==N&&(k===Pc?i.cullFace(i.BACK):k===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),N=k}function $e(k){k!==F&&(C&&i.lineWidth(k),F=k)}function Ne(k,ae,te){k?(me(i.POLYGON_OFFSET_FILL),(L!==ae||O!==te)&&(L=ae,O=te,a.getReversed()&&(ae=-ae,te=-te),i.polygonOffset(ae,te))):Ue(i.POLYGON_OFFSET_FILL)}function et(k){k?me(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function it(k){k===void 0&&(k=i.TEXTURE0+W-1),q!==k&&(i.activeTexture(k),q=k)}function ht(k,ae,te){te===void 0&&(q===null?te=i.TEXTURE0+W-1:te=q);let be=B[te];be===void 0&&(be={type:void 0,texture:void 0},B[te]=be),(be.type!==k||be.texture!==ae)&&(q!==te&&(i.activeTexture(te),q=te),i.bindTexture(k,ae||Le[k]),be.type=k,be.texture=ae)}function G(){const k=B[q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function Et(){try{i.texSubImage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function Ze(){try{i.texStorage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function I(){try{i.texStorage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function E(){try{i.texImage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function $(){try{i.texImage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function ge(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function ce(k,ae){f[k]!==ae&&(i.pixelStorei(k,ae),f[k]=ae)}function Me(k){Y.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Y.copy(k))}function ye(k){ue.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ue.copy(k))}function ie(k,ae){let te=c.get(ae);te===void 0&&(te=new WeakMap,c.set(ae,te));let be=te.get(k);be===void 0&&(be=i.getUniformBlockIndex(ae,k.name),i.uniformBlockBinding(ae,be,be),te.set(k,be))}function re(k,ae,te){const D=c.get(ae).get(k);l[D]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,D,te),l[D]=te)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},q=null,B={},h={},l={},d=new WeakMap,m=[],v=null,g=!1,p=null,_=null,y=null,M=null,b=null,w=null,x=null,S=new je(0,0,0),R=0,T=!1,P=null,N=null,F=null,L=null,O=null,Y.set(0,0,i.canvas.width,i.canvas.height),ue.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Ue,bindFramebuffer:at,drawBuffers:Oe,useProgram:qe,setBlending:pe,setMaterial:_e,setFlipSided:Pe,setCullFace:we,setLineWidth:$e,setPolygonOffset:Ne,setScissorTest:et,activeTexture:it,bindTexture:ht,unbindTexture:G,compressedTexImage2D:Rt,compressedTexImage3D:rt,texImage2D:E,texImage3D:$,pixelStorei:ce,getParameter:ge,updateUBOMapping:ie,uniformBlockBinding:re,texStorage2D:Ze,texStorage3D:I,texSubImage2D:Et,texSubImage3D:Ee,compressedTexSubImage2D:Dt,compressedTexSubImage3D:We,scissor:Me,viewport:ye,reset:Se}}function i1(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,f=new Set;let h;const d=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return g?new OffscreenCanvas(I,E):Mr("canvas")}function _(I,E,$){let ge=1;const ce=Ze(I);if((ce.width>$||ce.height>$)&&(ge=$/Math.max(ce.width,ce.height)),ge<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Me=Math.floor(ge*ce.width),ye=Math.floor(ge*ce.height);h===void 0&&(h=p(Me,ye));const ie=E?p(Me,ye):h;return ie.width=Me,ie.height=ye,ie.getContext("2d").drawImage(I,0,0,Me,ye),Qe("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+ye+")."),ie}else return"data"in I&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function y(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,E,$,ge,ce,Me=!1){if(I!==null){if(i[I]!==void 0)return i[I];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ye;ge&&(ye=e.get("EXT_texture_norm16"),ye||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=E;if(E===i.RED&&($===i.FLOAT&&(ie=i.R32F),$===i.HALF_FLOAT&&(ie=i.R16F),$===i.UNSIGNED_BYTE&&(ie=i.R8),$===i.UNSIGNED_SHORT&&ye&&(ie=ye.R16_EXT),$===i.SHORT&&ye&&(ie=ye.R16_SNORM_EXT)),E===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.R8UI),$===i.UNSIGNED_SHORT&&(ie=i.R16UI),$===i.UNSIGNED_INT&&(ie=i.R32UI),$===i.BYTE&&(ie=i.R8I),$===i.SHORT&&(ie=i.R16I),$===i.INT&&(ie=i.R32I)),E===i.RG&&($===i.FLOAT&&(ie=i.RG32F),$===i.HALF_FLOAT&&(ie=i.RG16F),$===i.UNSIGNED_BYTE&&(ie=i.RG8),$===i.UNSIGNED_SHORT&&ye&&(ie=ye.RG16_EXT),$===i.SHORT&&ye&&(ie=ye.RG16_SNORM_EXT)),E===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RG8UI),$===i.UNSIGNED_SHORT&&(ie=i.RG16UI),$===i.UNSIGNED_INT&&(ie=i.RG32UI),$===i.BYTE&&(ie=i.RG8I),$===i.SHORT&&(ie=i.RG16I),$===i.INT&&(ie=i.RG32I)),E===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),$===i.UNSIGNED_INT&&(ie=i.RGB32UI),$===i.BYTE&&(ie=i.RGB8I),$===i.SHORT&&(ie=i.RGB16I),$===i.INT&&(ie=i.RGB32I)),E===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),$===i.UNSIGNED_INT&&(ie=i.RGBA32UI),$===i.BYTE&&(ie=i.RGBA8I),$===i.SHORT&&(ie=i.RGBA16I),$===i.INT&&(ie=i.RGBA32I)),E===i.RGB&&($===i.UNSIGNED_SHORT&&ye&&(ie=ye.RGB16_EXT),$===i.SHORT&&ye&&(ie=ye.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),E===i.RGBA){const re=Me?wa:mt.getTransfer(ce);$===i.FLOAT&&(ie=i.RGBA32F),$===i.HALF_FLOAT&&(ie=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ie=re===Tt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&ye&&(ie=ye.RGBA16_EXT),$===i.SHORT&&ye&&(ie=ye.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(I,E){let $;return I?E===null||E===si||E===Os?$=i.DEPTH24_STENCIL8:E===Wn?$=i.DEPTH32F_STENCIL8:E===xr&&($=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===si||E===Os?$=i.DEPTH_COMPONENT24:E===Wn?$=i.DEPTH_COMPONENT32F:E===xr&&($=i.DEPTH_COMPONENT16),$}function S(I,E){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==Zt&&I.minFilter!==rn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function R(I){const E=new WeakRef(I);n.get(I).__ref=E,m.add(E),v.register(I,E,E)}function T(I){const E=n.get(I).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function P(I){F(I.target)}function N(I){L(I.target)}function F(I){I.removeEventListener("dispose",P),T(I),W(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function L(I){I.removeEventListener("dispose",N),T(I),z(I)}function O(){for(const I of m){const E=I.deref();E!==void 0&&(E.isRenderTarget===!0?L(E):F(E))}m.clear(),f.clear()}function W(I){const E=n.get(I);if(E.__webglInit===void 0)return;const $=I.source,ge=d.get($);if(ge){const ce=ge[E.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&C(I),Object.keys(ge).length===0&&d.delete($)}n.remove(I)}function C(I){const E=n.get(I);i.deleteTexture(E.__webglTexture);const $=I.source,ge=d.get($);delete ge[E.__cacheKey],a.memory.textures--}function z(I){const E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();const $=I.depthTexture;if($&&$.renderTarget===I&&F($),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(E.__webglFramebuffer[ce]))for(let Me=0;Me<E.__webglFramebuffer[ce].length;Me++)i.deleteFramebuffer(E.__webglFramebuffer[ce][Me]);else i.deleteFramebuffer(E.__webglFramebuffer[ce]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ce])}else{if(Array.isArray(E.__webglFramebuffer))for(let ce=0;ce<E.__webglFramebuffer.length;ce++)i.deleteFramebuffer(E.__webglFramebuffer[ce]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ce=0;ce<E.__webglColorRenderbuffer.length;ce++)E.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ce]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const ge=I.textures;for(let ce=0,Me=ge.length;ce<Me;ce++){const ye=n.get(ge[ce]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ge[ce])}n.remove(I)}let U=0;function q(){U=0}function B(){return U}function ee(I){U=I}function fe(){const I=U;return I>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,I}function Y(I){const E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ue(I,E){const $=n.get(I);if(I.isVideoTexture&&Dt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&$.__version!==I.version){const ge=I.image;if(ge===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{_e($,I,E);return}}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+E)}function le(I,E){const $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){_e($,I,E);return}else I.isExternalTexture&&($.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+E)}function Le(I,E){const $=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&$.__version!==I.version){_e($,I,E);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+E)}function me(I,E){const $=n.get(I);if(I.version>0&&$.__version!==I.version){Pe($,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+E)}const Ue={[Fs]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[Vo]:i.MIRRORED_REPEAT},at={[Zt]:i.NEAREST,[Td]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},Oe={[Pd]:i.NEVER,[Ah]:i.ALWAYS,[Ld]:i.LESS,[Eh]:i.LEQUAL,[Id]:i.EQUAL,[Th]:i.GEQUAL,[Dd]:i.GREATER,[Nd]:i.NOTEQUAL};function qe(I,E){if(E.type===Wn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===rn||E.magFilter===Xa||E.magFilter===Br||E.magFilter===Nn||E.minFilter===rn||E.minFilter===Xa||E.minFilter===Br||E.minFilter===Nn)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Ue[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ue[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ue[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,at[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,at[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Zt||E.minFilter!==Br&&E.minFilter!==Nn||E.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ye(I,E){let $=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",P),R(E));const ge=E.source;let ce=d.get(ge);ce===void 0&&(ce={},d.set(ge,ce));const Me=Y(E);if(Me!==I.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ce[Me].usedTimes++;const ye=ce[I.__cacheKey];ye!==void 0&&(ce[I.__cacheKey].usedTimes--,ye.usedTimes===0&&C(E)),I.__cacheKey=Me,I.__webglTexture=ce[Me].texture}return $}function se(I,E,$){return Math.floor(Math.floor(I/$)/E)}function pe(I,E,$,ge){const Me=I.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,$,ge,E.data);else{Me.sort((k,ae)=>k.start-ae.start);let ye=0;for(let k=1;k<Me.length;k++){const ae=Me[ye],te=Me[k],be=ae.start+ae.count,D=se(te.start,E.width,4),X=se(ae.start,E.width,4);te.start<=be+1&&D===X&&se(te.start+te.count-1,E.width,4)===D?ae.count=Math.max(ae.count,te.start+te.count-ae.start):(++ye,Me[ye]=te)}Me.length=ye+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let k=0,ae=Me.length;k<ae;k++){const te=Me[k],be=Math.floor(te.start/4),D=Math.ceil(te.count/4),X=be%E.width,K=Math.floor(be/E.width),de=D,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,X,K,de,ne,$,ge,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function _e(I,E,$){let ge=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ge=i.TEXTURE_3D);const ce=Ye(I,E),Me=E.source;t.bindTexture(ge,I.__webglTexture,i.TEXTURE0+$);const ye=n.get(Me);if(Me.version!==ye.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){const ne=mt.getPrimaries(mt.workingColorSpace),he=E.colorSpace===Ni?null:mt.getPrimaries(E.colorSpace),xe=E.colorSpace===Ni||ne===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let re=_(E.image,!1,s.maxTextureSize);re=We(E,re);const Se=r.convert(E.format,E.colorSpace),k=r.convert(E.type);let ae=w(E.internalFormat,Se,k,E.normalized,E.colorSpace,E.isVideoTexture);qe(ge,E);let te;const be=E.mipmaps,D=E.isVideoTexture!==!0,X=ye.__version===void 0||ce===!0,K=Me.dataReady,de=S(E,re);if(E.isDepthTexture)ae=x(E.format===Ui,E.type),X&&(D?t.texStorage2D(i.TEXTURE_2D,1,ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,Se,k,null));else if(E.isDataTexture)if(be.length>0){D&&X&&t.texStorage2D(i.TEXTURE_2D,de,ae,be[0].width,be[0].height);for(let ne=0,he=be.length;ne<he;ne++)te=be[ne],D?K&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,te.width,te.height,Se,k,te.data):t.texImage2D(i.TEXTURE_2D,ne,ae,te.width,te.height,0,Se,k,te.data);E.generateMipmaps=!1}else D?(X&&t.texStorage2D(i.TEXTURE_2D,de,ae,re.width,re.height),K&&pe(E,re,Se,k)):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,Se,k,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){D&&X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ae,be[0].width,be[0].height,re.depth);for(let ne=0,he=be.length;ne<he;ne++)if(te=be[ne],E.format!==Un)if(Se!==null)if(D){if(K)if(E.layerUpdates.size>0){const xe=Mu(te.width,te.height,E.format,E.type);for(const oe of E.layerUpdates){const Re=te.data.subarray(oe*xe/te.data.BYTES_PER_ELEMENT,(oe+1)*xe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,oe,te.width,te.height,1,Se,Re)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,te.width,te.height,re.depth,Se,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ae,te.width,te.height,re.depth,0,te.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?K&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,te.width,te.height,re.depth,Se,k,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ae,te.width,te.height,re.depth,0,Se,k,te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{D&&X&&t.texStorage2D(i.TEXTURE_2D,de,ae,be[0].width,be[0].height);for(let ne=0,he=be.length;ne<he;ne++)te=be[ne],E.format!==Un?Se!==null?D?K&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,te.width,te.height,Se,te.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ae,te.width,te.height,0,te.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?K&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,te.width,te.height,Se,k,te.data):t.texImage2D(i.TEXTURE_2D,ne,ae,te.width,te.height,0,Se,k,te.data)}else if(E.isDataArrayTexture)if(D){if(X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ae,re.width,re.height,re.depth),K)if(E.layerUpdates.size>0){const ne=Mu(re.width,re.height,E.format,E.type);for(const he of E.layerUpdates){const xe=re.data.subarray(he*ne/re.data.BYTES_PER_ELEMENT,(he+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,re.width,re.height,1,Se,k,xe)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,k,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,re.width,re.height,re.depth,0,Se,k,re.data);else if(E.isData3DTexture)D?(X&&t.texStorage3D(i.TEXTURE_3D,de,ae,re.width,re.height,re.depth),K&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,k,re.data)):t.texImage3D(i.TEXTURE_3D,0,ae,re.width,re.height,re.depth,0,Se,k,re.data);else if(E.isFramebufferTexture){if(X)if(D)t.texStorage2D(i.TEXTURE_2D,de,ae,re.width,re.height);else{let ne=re.width,he=re.height;for(let xe=0;xe<de;xe++)t.texImage2D(i.TEXTURE_2D,xe,ae,ne,he,0,Se,k,null),ne>>=1,he>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),re.parentNode!==ne){ne.appendChild(re),f.add(E),ne.onpaint=he=>{const xe=he.changedElements;for(const oe of f)xe.includes(oe.image)&&(oe.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{const xe=i.RGBA,oe=i.RGBA,Re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,xe,oe,Re,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(D&&X){const ne=Ze(be[0]);t.texStorage2D(i.TEXTURE_2D,de,ae,ne.width,ne.height)}for(let ne=0,he=be.length;ne<he;ne++)te=be[ne],D?K&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Se,k,te):t.texImage2D(i.TEXTURE_2D,ne,ae,Se,k,te);E.generateMipmaps=!1}else if(D){if(X){const ne=Ze(re);t.texStorage2D(i.TEXTURE_2D,de,ae,ne.width,ne.height)}K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,k,re)}else t.texImage2D(i.TEXTURE_2D,0,ae,Se,k,re);y(E)&&E.mipmapsAutoUpdate===!0&&M(ge),ye.__version=Me.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Pe(I,E,$){if(E.image.length!==6)return;const ge=Ye(I,E),ce=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+$);const Me=n.get(ce);if(ce.version!==Me.__version||ge===!0){t.activeTexture(i.TEXTURE0+$);const ye=mt.getPrimaries(mt.workingColorSpace),ie=E.colorSpace===Ni?null:mt.getPrimaries(E.colorSpace),re=E.colorSpace===Ni||ye===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Se=E.isCompressedTexture||E.image[0].isCompressedTexture,k=E.image[0]&&E.image[0].isDataTexture,ae=[];for(let oe=0;oe<6;oe++)!Se&&!k?ae[oe]=_(E.image[oe],!0,s.maxCubemapSize):ae[oe]=k?E.image[oe].image:E.image[oe],ae[oe]=We(E,ae[oe]);const te=ae[0],be=r.convert(E.format,E.colorSpace),D=r.convert(E.type);let X=w(E.internalFormat,be,D,E.normalized,E.colorSpace);const K=E.isVideoTexture!==!0,de=Me.__version===void 0||ge===!0,ne=ce.dataReady;let he=S(E,te);qe(i.TEXTURE_CUBE_MAP,E);let xe;if(E.isDepthTexture){if(X=x(E.format===Ui,E.type),de)if(K)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,te.width,te.height);else for(let oe=0;oe<6;oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,X,te.width,te.height,0,be,D,null)}else if(Se){K&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,X,te.width,te.height);for(let oe=0;oe<6;oe++){xe=ae[oe].mipmaps;for(let Re=0;Re<xe.length;Re++){const Je=xe[Re];E.format!==Un?be!==null?K?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re,0,0,Je.width,Je.height,be,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re,X,Je.width,Je.height,0,Je.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re,0,0,Je.width,Je.height,be,D,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re,X,Je.width,Je.height,0,be,D,Je.data)}}}else{if(xe=E.mipmaps,K&&de){xe.length>0&&he++;const oe=Ze(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,X,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(k){K?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ae[oe].width,ae[oe].height,be,D,ae[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,X,ae[oe].width,ae[oe].height,0,be,D,ae[oe].data);for(let Re=0;Re<xe.length;Re++){const vt=xe[Re].image[oe].image;K?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re+1,0,0,vt.width,vt.height,be,D,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re+1,X,vt.width,vt.height,0,be,D,vt.data)}}else{K?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,be,D,ae[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,X,be,D,ae[oe]);for(let Re=0;Re<xe.length;Re++){const Je=xe[Re];K?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re+1,0,0,be,D,Je.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Re+1,X,be,D,Je.image[oe])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Me.__version=ce.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function we(I,E,$,ge,ce,Me){const ye=r.convert($.format,$.colorSpace),ie=r.convert($.type),re=w($.internalFormat,ye,ie,$.normalized,$.colorSpace),Se=n.get(E),k=n.get($);if(k.__renderTarget=E,!Se.__hasExternalTextures){const ae=Math.max(1,E.width>>Me),te=Math.max(1,E.height>>Me);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,re,ae,te,E.depth,0,ye,ie,null):t.texImage2D(ce,Me,re,ae,te,0,ye,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ee(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ce,k.__webglTexture,0,Et(E)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ce,k.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(I,E,$){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){const ge=E.depthTexture,ce=ge&&ge.isDepthTexture?ge.type:null,Me=x(E.stencilBuffer,ce),ye=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),Me,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),Me,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Me,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,I)}else{const ge=E.textures;for(let ce=0;ce<ge.length;ce++){const Me=ge[ce],ye=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),re=w(Me.internalFormat,ye,ie,Me.normalized,Me.colorSpace);Ee(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(E),re,E.width,E.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(E),re,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,re,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(I,E,$){const ge=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=n.get(E.depthTexture);ce.__renderTarget=E;const Me=ge?E.depthTexture.image[0]:E.depthTexture.image;(!ce.__webglTexture||Me.width!==E.width||Me.height!==E.height)&&(Me.width=E.width,Me.height=E.height,E.depthTexture.needsUpdate=!0),ge?me(E.depthTexture,0):ue(E.depthTexture,0);const ye=ce.__webglTexture,ie=Et(E),re=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Se=E.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===zi)Ee(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,ye,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,ye,0);else if(E.depthTexture.format===Ui)Ee(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,ye,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(I){const E=n.get(I),$=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){const ge=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ge){const ce=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ge.removeEventListener("dispose",ce)};ge.addEventListener("dispose",ce),E.__depthDisposeCallback=ce}E.__boundDepthTexture=ge}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if($)for(let ge=0;ge<6;ge++)Ne(E.__webglFramebuffer[ge],I,ge);else I.texture.mipmaps.length>0?Ne(E.__webglFramebuffer[0],I,0):Ne(E.__webglFramebuffer,I,0);else if($){E.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ge]),E.__webglDepthbuffer[ge]===void 0)E.__webglDepthbuffer[ge]=i.createRenderbuffer(),$e(E.__webglDepthbuffer[ge],I,!1);else{const ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),$e(E.__webglDepthbuffer,I,!1);else{const ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,E,$){const ge=n.get(I);E!==void 0&&we(ge.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&et(I)}function ht(I){const E=I.texture,$=n.get(I),ge=n.get(E);I.addEventListener("dispose",N),R(I);const ce=I.textures,Me=I.isWebGLCubeRenderTarget===!0,ye=ce.length>1;if(ye||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=E.version,a.memory.textures++),Me){$.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0){$.__webglFramebuffer[ie]=[];for(let re=0;re<E.mipmaps.length;re++)$.__webglFramebuffer[ie][re]=i.createFramebuffer()}else $.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(E.mipmaps.length>0){$.__webglFramebuffer=[];for(let ie=0;ie<E.mipmaps.length;ie++)$.__webglFramebuffer[ie]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ie=0,re=ce.length;ie<re;ie++){const Se=n.get(ce[ie]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ee(I)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){const re=ce[ie];$.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ie]);const Se=r.convert(re.format,re.colorSpace),k=r.convert(re.type),ae=w(re.internalFormat,Se,k,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),te=Et(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,ae,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,$.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),$e($.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),qe(i.TEXTURE_CUBE_MAP,E);for(let ie=0;ie<6;ie++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)we($.__webglFramebuffer[ie][re],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,re);else we($.__webglFramebuffer[ie],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ie=0,re=ce.length;ie<re;ie++){const Se=ce[ie],k=n.get(Se);let ae=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,k.__webglTexture),qe(ae,Se),we($.__webglFramebuffer,I,Se,i.COLOR_ATTACHMENT0+ie,ae,0),y(Se)&&M(ae)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ge.__webglTexture),qe(ie,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)we($.__webglFramebuffer[re],I,E,i.COLOR_ATTACHMENT0,ie,re);else we($.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ie,0);y(E)?M(ie):E.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&et(I)}function G(I){const E=I.textures;for(let $=0,ge=E.length;$<ge;$++){const ce=E[$];if(y(ce)&&ce.mipmapsAutoUpdate===!0){const Me=b(I),ye=n.get(ce).__webglTexture;t.bindTexture(Me,ye),M(Me),t.unbindTexture()}}}const Rt=[];function rt(I){if(I.samples>0){if(Ee(I)===!1){const E=I.textures,$=I.width,ge=I.height;let ce=i.COLOR_BUFFER_BIT;const Me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(I),ie=E.length>1;if(ie)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Se]);const k=n.get(E[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,$,ge,0,0,$,ge,ce,i.NEAREST),l===!0&&(Rt.length=0,Rt.push(i.COLOR_ATTACHMENT0+Se),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Rt.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Se]);const k=n.get(E[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Et(I){return Math.min(s.maxSamples,I.samples)}function Ee(I){const E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Dt(I){const E=a.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function We(I,E){const $=I.colorSpace,ge=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||$!==ba&&$!==Ni&&(mt.getTransfer($)===Tt?(ge!==Un||ce!==Cn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",$)),E}function Ze(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=q,this.getTextureUnits=B,this.setTextureUnits=ee,this.setTexture2D=ue,this.setTexture2DArray=le,this.setTexture3D=Le,this.setTextureCube=me,this.rebindTextures=it,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ee,this.dispose=O}function s1(i,e){function t(n,s=Ni){let r;const a=mt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===Mh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===wh)return i.RGB;if(n===Un)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Gl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===da||n===pa||n===ma||n===ga)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Wo||n===Xo||n===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===$o||n===Zo||n===Jo||n===Ko||n===Ma||n===Qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yo||n===$o)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jo)return r.COMPRESSED_R11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return r.COMPRESSED_RG11_EAC;if(n===Qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===dl)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===vl||n===ya||n===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`;class o1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Bh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bi({vertexShader:r1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class l1 extends us{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,m=null;const v=typeof XRWebGLBinding<"u",g=new o1,p={},_=t.getContextAttributes();let y=null,M=null;const b=[],w=[],x=new ve;let S=null,R=null;const T=new Rn;T.viewport=new Lt;const P=new Rn;P.viewport=new Lt;const N=[T,P],F=new _0;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ue=b[Y];return ue===void 0&&(ue=new Qa,b[Y]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Y){let ue=b[Y];return ue===void 0&&(ue=new Qa,b[Y]=ue),ue.getGripSpace()},this.getHand=function(Y){let ue=b[Y];return ue===void 0&&(ue=new Qa,b[Y]=ue),ue.getHandSpace()};function W(Y){const ue=w.indexOf(Y.inputSource);if(ue===-1)return;const le=b[ue];le!==void 0&&(le.update(Y.inputSource,Y.frame,c||a),le.dispatchEvent({type:Y.type,data:Y.inputSource}))}function C(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<b.length;Y++){const ue=w[Y];ue!==null&&(w[Y]=null,b[Y].disconnect(ue))}L=null,O=null,g.reset();for(const Y in p)delete p[Y];if(e.setRenderTarget(y),d=null,h=null,f=null,s=null,M=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",C),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Le=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?Ui:zi,Le=_.stencil?Os:si);const Ue={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ue),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new qn(h.textureWidth,h.textureHeight,{format:Un,type:Cn,depthTexture:new zs(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new qn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),fe.setContext(s),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(Y){for(let ue=0;ue<Y.removed.length;ue++){const le=Y.removed[ue],Le=w.indexOf(le);Le>=0&&(w[Le]=null,b[Le].disconnect(le))}for(let ue=0;ue<Y.added.length;ue++){const le=Y.added[ue];let Le=w.indexOf(le);if(Le===-1){for(let Ue=0;Ue<b.length;Ue++)if(Ue>=w.length){w.push(le),Le=Ue;break}else if(w[Ue]===null){w[Ue]=le,Le=Ue;break}if(Le===-1)break}const me=b[Le];me&&me.connect(le)}}function U(Y,ue){ue===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ue.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ue=Y.near,le=Y.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(le=g.depthFar)),F.near=P.near=T.near=ue,F.far=P.far=T.far=le,(L!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),L=F.near,O=F.far),F.layers.mask=Y.layers.mask|6,T.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;const Le=Y.parent,me=F.cameras;U(F,Le);for(let Ue=0;Ue<me.length;Ue++)U(me[Ue],Le);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,F,Le)};function q(Y,ue,le){le===null?Y.matrix.copy(ue.matrixWorld):(Y.matrix.copy(le.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ue.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ue.projectionMatrix),Y.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return p[Y]};let B=null;function ee(Y,ue){if(u=ue.getViewerPose(c||a),m=ue,u!==null){const le=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Le=!1;le.length!==F.cameras.length&&(F.cameras.length=0,Le=!0);for(let Oe=0;Oe<le.length;Oe++){const qe=le[Oe];let Ye=null;if(d!==null)Ye=d.getViewport(qe);else{const pe=f.getViewSubImage(h,qe);Ye=pe.viewport,Oe===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let se=N[Oe];se===void 0&&(se=new Rn,se.layers.enable(Oe),se.viewport=new Lt,N[Oe]=se),se.matrix.fromArray(qe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(qe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Oe===0&&(F.matrix.copy(se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Le===!0&&F.cameras.push(se)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const Oe=f.getDepthInformation(le[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Oe=0;Oe<le.length;Oe++){const qe=le[Oe].camera;if(qe){let Ye=p[qe];Ye||(Ye=new Bh,p[qe]=Ye);const se=f.getCameraImage(qe);Ye.sourceTexture=se}}}}for(let le=0;le<b.length;le++){const Le=w[le],me=b[le];Le!==null&&me!==void 0&&me.update(Le,ue,c||a)}B&&B(Y,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}const fe=new sf;fe.setAnimationLoop(ee),this.setAnimationLoop=function(Y){B=Y},this.dispose=function(){}}}const c1=new pt,pf=new tt;pf.set(-1,0,0,0,1,0,0,0,1);function u1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,jh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&d(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Mn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Mn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,M=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(pf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Mn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h1(i,e,t,n){let s={},r={};function a(_,y){const M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));const b=y.program;n.updateUBOMapping(_,b);const w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){const y=i.createBuffer(),M=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){const y=s[_.id],M=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,x=M.length;w<x;w++){const S=M[w];if(Array.isArray(S))for(let R=0,T=S.length;R<T;R++)u(S[R],w,R,b);else u(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,y,M,b){if(h(_,y,M,b)===!0){const w=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){const T=x[R],P=v(T,!0);f(T,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function f(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function h(_,y,M,b){const w=_.value,x=y+"_"+M;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);const S=b[x];let R=!1;for(let T=0;T<w.length;T++)d(w[T],S,T)===!0&&(R=!0);return R}return d(w,b,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{const b=y[M];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){const y=_.uniforms;let M=0;const b=16;for(let x=0,S=y.length;x<S;x++){const R=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,P=R.length;T<P;T++){const N=R[T],F=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(y[x])||Array.isArray(N.value);let O=M;for(let C=0,z=F.length;C<z;C++){const U=F[C],q=v(U,L),B=M%b,ee=B%q.boundary,fe=B+ee;M+=ee,fe!==0&&b-fe<q.storage&&(M+=b-fe),C===0&&(O=M),M+=q.storage}const W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((M-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}const w=M%b;return w>0&&(M+=b-w),_.__size=M,_.__cache={},this}function v(_,y){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){const y=_.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}const f1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Kn=null;function d1(){return Kn===null&&(Kn=new Xs(f1,16,16,ss,ri),Kn.name="DFG_LUT",Kn.minFilter=rn,Kn.magFilter=rn,Kn.wrapS=vi,Kn.wrapT=vi,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}class p1{constructor(e={}){const{canvas:t=Od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Cn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=d,g=new Set([ql,Xl,Wl]),p=new Set([Cn,si,xr,Os,Hl,Vl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,w=null;const x=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let P=!1,N=null,F=null,L=null,O=null;this._outputColorSpace=Sn;let W=0,C=0,z=null,U=-1,q=null;const B=new Lt,ee=new Lt;let fe=null;const Y=new je(0);let ue=0,le=t.width,Le=t.height,me=1,Ue=null,at=null;const Oe=new Lt(0,0,le,Le),qe=new Lt(0,0,le,Le);let Ye=!1;const se=new Sr,pe=new jl;let _e=!1,Pe=!1;const we=new pt,$e=new H,Ne=new Lt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function ht(){return z===null?me:1}let G=n;function Rt(A,V){return t.getContext(A,V)}let rt,Et,Ee,Dt,We,Ze,I,E,$,ge,ce,Me,ye,ie,re,Se,k,ae,te,be,D,X,K;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ol}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",oe,!1),G===null){const V="webgl2";if(G=Rt(V,A),G===null)throw Rt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(A){throw t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),_t("WebGLRenderer: "+A.message),A}function de(){rt=new vv(G),rt.init(),D=new s1(G,rt),Et=new av(G,rt,e,D),Ee=new n1(G,rt),Et.reversedDepthBuffer&&h&&Ee.buffers.depth.setReversed(!0),F=G.createFramebuffer(),L=G.createFramebuffer(),O=G.createFramebuffer(),Dt=new Mv(G),We=new Vx,Ze=new i1(G,rt,Ee,We,Et,D,Dt),I=new gv(T),E=new S0(G),X=new sv(G,E),$=new xv(G,E,Dt,X),ge=new Sv(G,$,E,X,Dt),ae=new yv(G,Et,Ze),re=new ov(We),ce=new Hx(T,I,rt,Et,X,re),Me=new u1(T,We),ye=new Wx,ie=new Jx(rt),k=new iv(T,I,Ee,ge,m,l),Se=new t1(T,ge,Et),K=new h1(G,Dt,Et,Ee),te=new rv(G,rt,Dt),be=new _v(G,rt,Dt),Dt.programs=ce.programs,T.capabilities=Et,T.extensions=rt,T.properties=We,T.renderLists=ye,T.shadowMap=Se,T.state=Ee,T.info=Dt}v!==Cn&&(R=new wv(v,t.width,t.height,o,s,r));const ne=new l1(T,G);this.xr=ne,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A!==void 0&&(me=A,this.setSize(le,Le,!1))},this.getSize=function(A){return A.set(le,Le)},this.setSize=function(A,V,j=!0){if(ne.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}le=A,Le=V,t.width=Math.floor(A*me),t.height=Math.floor(V*me),j===!0&&(t.style.width=A+"px",t.style.height=V+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(le*me,Le*me).floor()},this.setDrawingBufferSize=function(A,V,j){le=A,Le=V,me=j,t.width=Math.floor(A*j),t.height=Math.floor(V*j),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(v===Cn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(Oe)},this.setViewport=function(A,V,j,Z){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,V,j,Z),Ee.viewport(B.copy(Oe).multiplyScalar(ht()).round())},this.getScissor=function(A){return A.copy(qe)},this.setScissor=function(A,V,j,Z){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,V,j,Z),Ee.scissor(ee.copy(qe).multiplyScalar(ht()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(A){Ee.setScissorTest(Ye=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){at=A},this.getClearColor=function(A){return A.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,j=!0){let Z=0;if(A){let J=!1;if(z!==null){const Ae=z.texture.format;J=g.has(Ae)}if(J){const Ae=z.texture.type,ze=p.has(Ae),Te=k.getClearColor(),Ie=k.getClearAlpha(),Ge=Te.r,nt=Te.g,ft=Te.b;ze?(_[0]=Ge,_[1]=nt,_[2]=ft,_[3]=Ie,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=Ge,y[1]=nt,y[2]=ft,y[3]=Ie,G.clearBufferiv(G.COLOR,0,y))}else Z|=G.COLOR_BUFFER_BIT}V&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),k.dispose(),ye.dispose(),ie.dispose(),Ze.dispose(),We.dispose(),I.dispose(),ge.dispose(),$.dispose(),X.dispose(),K.dispose(),ce.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Zn),ne.removeEventListener("sessionend",Wi),En.stop()};function he(A){A.preventDefault(),Fc("WebGLRenderer: Context Lost."),P=!0}function xe(){Fc("WebGLRenderer: Context Restored."),P=!1;const A=Dt.autoReset,V=Se.enabled,j=Se.autoUpdate,Z=Se.needsUpdate,J=Se.type;de(),Dt.autoReset=A,Se.enabled=V,Se.autoUpdate=j,Se.needsUpdate=Z,Se.type=J}function oe(A){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Re(A){const V=A.target;V.removeEventListener("dispose",Re),Je(V)}function Je(A){vt(A),We.remove(A)}function vt(A){const V=We.get(A).programs;V!==void 0&&(V.forEach(function(j){ce.releaseProgram(j)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,j,Z,J,Ae){V===null&&(V=et);const ze=J.isMesh&&J.matrixWorld.determinantAffine()<0,Te=Qf(A,V,j,Z,J);Ee.setMaterial(Z,ze);let Ie=j.index,Ge=1;if(Z.wireframe===!0){if(Ie=$.getWireframeAttribute(j),Ie===void 0)return;Ge=2}const nt=j.drawRange,ft=j.attributes.position;let Be=nt.start*Ge,dt=(nt.start+nt.count)*Ge;Ae!==null&&(Be=Math.max(Be,Ae.start*Ge),dt=Math.min(dt,(Ae.start+Ae.count)*Ge)),Ie!==null?(Be=Math.max(Be,0),dt=Math.min(dt,Ie.count)):ft!=null&&(Be=Math.max(Be,0),dt=Math.min(dt,ft.count));const Gt=dt-Be;if(Gt<0||Gt===1/0)return;X.setup(J,Z,Te,j,Ie);let It,Ct=te;if(Ie!==null&&(It=E.get(Ie),Ct=be,Ct.setIndex(It)),J.isMesh)Z.wireframe===!0?(Ee.setLineWidth(Z.wireframeLinewidth*ht()),Ct.setMode(G.LINES)):Ct.setMode(G.TRIANGLES);else if(J.isLine){let un=Z.linewidth;un===void 0&&(un=1),Ee.setLineWidth(un*ht()),J.isLineSegments?Ct.setMode(G.LINES):J.isLineLoop?Ct.setMode(G.LINE_LOOP):Ct.setMode(G.LINE_STRIP)}else J.isPoints?Ct.setMode(G.POINTS):J.isSprite&&Ct.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const un=J._multiDrawStarts,ke=J._multiDrawCounts,gn=J._multiDrawCount,bt=Ie?E.get(Ie).bytesPerElement:1,Xi=We.get(Z).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)Xi.setValue(G,"_gl_DrawID",hn),Ct.render(un[hn]/bt,ke[hn])}else if(J.isInstancedMesh)Ct.renderInstances(Be,Gt,J.count);else if(j.isInstancedBufferGeometry){const un=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ke=Math.min(j.instanceCount,un);Ct.renderInstances(Be,Gt,ke)}else Ct.render(Be,Gt)};function Vt(A,V,j,Z){N!==null&&A.isNodeMaterial&&N.setObject(Z,A),_e===!0&&re.setState(A,j,!1),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=Mn,A.needsUpdate=!0,$s(A,V,Z),A.side=Oi,A.needsUpdate=!0,$s(A,V,Z),A.side=_n):$s(A,V,Z)}this.compile=function(A,V,j=null){j===null&&(j=A),N!==null&&N.renderStart(A,V,j),w=ie.get(j),w.init(V),S.push(w),j.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),A!==j&&A.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),Pe=this.localClippingEnabled,_e=re.init(this.clippingPlanes,Pe),_e===!0&&re.setGlobalState(this.clippingPlanes,V),N!==null&&Se.render(w.state.shadowsArray,j,V);const Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let ze=0;ze<Ae.length;ze++){const Te=Ae[ze];Vt(Te,j,V,J),Z.add(Te)}else Vt(Ae,j,V,J),Z.add(Ae)}),w=S.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(A,V,j=null){const Z=this.compile(A,V,j);return new Promise(J=>{function Ae(){if(Z.forEach(function(ze){const Ie=We.get(ze).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(ze)}),Z.size===0){J(A);return}setTimeout(Ae,10)}rt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let cn=null;function $n(A){cn&&cn(A)}function Zn(){En.stop()}function Wi(){En.start()}const En=new sf;En.setAnimationLoop($n),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(A){cn=A,ne.setAnimationLoop(A),A===null?En.stop():En.start()},ne.addEventListener("sessionstart",Zn),ne.addEventListener("sessionend",Wi),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(A,V);const j=ne.enabled===!0&&ne.isPresenting===!0,Z=R!==null&&(z===null||j)&&R.begin(T,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(V),V=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,V,z),w=ie.get(A,S.length),w.init(V),w.state.textureUnits=Ze.getTextureUnits(),S.push(w),we.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?pe.setFromArrayCamera(V):se.setFromProjectionMatrix(we,Xn,V.reversedDepth),Pe=this.localClippingEnabled,_e=re.init(this.clippingPlanes,Pe),b=ye.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const ze=T.xr.getDepthSensingMesh();ze!==null&&wi(ze,V,-1/0,T.sortObjects)}wi(A,V,0,T.sortObjects),b.finish(),N!==null&&N.updateLights(w.state.lightsArray),T.sortObjects===!0&&b.sort(Ue,at),it=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,it&&k.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),_e===!0&&re.beginShadows();const J=w.state.shadowsArray;if(Se.render(J,A,V),_e===!0&&re.endShadows(),(Z&&R.hasRenderPass())===!1){const ze=b.opaque,Te=b.transmissive;if(w.setupLights(),V.isArrayCamera){const Ie=V.cameras;if(Te.length>0)for(let Ge=0,nt=Ie.length;Ge<nt;Ge++){const ft=Ie[Ge];Sc(ze,Te,A,ft)}it&&k.render(A);for(let Ge=0,nt=Ie.length;Ge<nt;Ge++){const ft=Ie[Ge];Ys(b,A,ft,ft.viewport)}}else Te.length>0&&Sc(ze,Te,A,V),it&&k.render(A),Ys(b,A,V)}z!==null&&C===0&&(Ze.updateMultisampleRenderTarget(z),Ze.updateRenderTargetMipmap(z)),Z&&R.end(T),A.isScene===!0&&A.onAfterRender(T,A,V),X.resetDefaultState(),U=-1,q=null,S.pop(),S.length>0?(w=S[S.length-1],Ze.setTextureUnits(w.state.textureUnits),_e===!0&&re.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,N!==null&&N.renderEnd()};function wi(A,V,j,Z){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const ze=V.isArrayCamera?pe:se;if(!A.frustumCulled||A.intersectsFrustum(ze)){Z&&Ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);const Te=ge.update(A),Ie=A.material;Ie.visible&&b.push(A,Te,Ie,j,Ne.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const ze=V.isArrayCamera?pe:se;if(!A.frustumCulled||A.intersectsFrustum(ze)){const Te=ge.update(A),Ie=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ne.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ne.copy(Te.boundingSphere.center)),Ne.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(Ie)){const Ge=Te.groups;for(let nt=0,ft=Ge.length;nt<ft;nt++){const Be=Ge[nt],dt=Ie[Be.materialIndex];dt&&dt.visible&&b.push(A,Te,dt,j,Ne.z,Be,V)}}else Ie.visible&&b.push(A,Te,Ie,j,Ne.z,null,V)}}}const Ae=A.children;for(let ze=0,Te=Ae.length;ze<Te;ze++)wi(Ae[ze],V,j,Z)}function Ys(A,V,j,Z){const{opaque:J,transmissive:Ae,transparent:ze}=A;w.setupLightsView(j),_e===!0&&re.setGlobalState(T.clippingPlanes,j),Z&&Ee.viewport(B.copy(Z)),J.length>0&&Or(J,V,j),Ae.length>0&&Or(Ae,V,j),ze.length>0&&Or(ze,V,j),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Sc(A,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const Be=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new qn(1,1,{generateMipmaps:!0,type:Be?ri:Cn,minFilter:Nn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Ae=w.state.transmissionRenderTarget[Z.id],ze=Z.viewport||B;Ae.setSize(ze.z*T.transmissionResolutionScale,ze.w*T.transmissionResolutionScale);const Te=T.getRenderTarget(),Ie=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();T.setRenderTarget(Ae),T.getClearColor(Y),ue=T.getClearAlpha(),ue<1&&T.setClearColor(16777215,.5),T.clear(),it&&k.render(j);const nt=T.toneMapping;T.toneMapping=xi;const ft=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),_e===!0&&re.setGlobalState(T.clippingPlanes,Z),Or(A,j,Z),Ze.updateMultisampleRenderTarget(Ae),Ze.updateRenderTargetMipmap(Ae),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let dt=0,Gt=V.length;dt<Gt;dt++){const It=V[dt],{object:Ct,geometry:un,material:ke,group:gn}=It;if(ke.side===_n&&Ct.layers.test(Z.layers)){const bt=ke.side;ke.side=Mn,ke.needsUpdate=!0,bc(Ct,j,Z,un,ke,gn),ke.side=bt,ke.needsUpdate=!0,Be=!0}}Be===!0&&(Ze.updateMultisampleRenderTarget(Ae),Ze.updateRenderTargetMipmap(Ae))}T.setRenderTarget(Te,Ie,Ge),T.setClearColor(Y,ue),ft!==void 0&&(Z.viewport=ft),T.toneMapping=nt}function Or(A,V,j){const Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Ae=A.length;J<Ae;J++){const ze=A[J],{object:Te,geometry:Ie,group:Ge}=ze;let nt=ze.material;nt.allowOverride===!0&&Z!==null&&(nt=Z),Te.layers.test(j.layers)&&bc(Te,V,j,Ie,nt,Ge)}}function bc(A,V,j,Z,J,Ae){N!==null&&J.isNodeMaterial&&N.setObject(A,J),A.onBeforeRender(T,V,j,Z,J,Ae),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(T,V,j,Z,A,Ae),J.transparent===!0&&J.side===_n&&J.forceSinglePass===!1?(J.side=Mn,J.needsUpdate=!0,T.renderBufferDirect(j,V,Z,J,A,Ae),J.side=Oi,J.needsUpdate=!0,T.renderBufferDirect(j,V,Z,J,A,Ae),J.side=_n):T.renderBufferDirect(j,V,Z,J,A,Ae),A.onAfterRender(T,V,j,Z,J,Ae)}function wc(A){let V=0;for(const j of A)j.texture!==null&&V++;return V}function $s(A,V,j){V.isScene!==!0&&(V=et);const Z=We.get(A),J=w.state.lights,Ae=w.state.shadowsArray,ze=J.state.version,Te=ce.getParameters(A,J.state,Ae,V,j,w.state.lightProbeGridArray),Ie=ce.getProgramCacheKey(Te);let Ge=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;const nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=I.get(A.envMap||Z.environment,nt),Z.envMapRotation=Z.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",Re),Ge=new Map,Z.programs=Ge,Z.programVariants=new Map);let ft=Ge.get(Ie);if(ft!==void 0){if(Z.currentProgram===ft&&Z.lightsStateVersion===ze)return Tc(A,Te),ft}else Te.uniforms=ce.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,j,Te),A.onBeforeCompile(Te,T),ft=ce.acquireProgram(Te,Ie),Ge.set(Ie,ft),Z.uniforms=Te.uniforms;const Be=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Be.clippingPlanes=re.uniform),Tc(A,Te),Z.needsLights=ed(A),Z.lightsStateVersion=ze,Z.needsLights&&(Be.ambientLightColor.value=J.state.ambient,Be.lightProbe.value=J.state.probe,Be.sunLights.value=J.state.sun,Be.sunLightShadows.value=J.state.sunShadow,Be.directionalLights.value=J.state.directional,Be.directionalLightShadows.value=J.state.directionalShadow,Be.spotLights.value=J.state.spot,Be.spotLightShadows.value=J.state.spotShadow,Be.rectAreaLights.value=J.state.rectArea,Be.ltc_1.value=J.state.rectAreaLTC1,Be.ltc_2.value=J.state.rectAreaLTC2,Be.pointLights.value=J.state.point,Be.pointLightShadows.value=J.state.pointShadow,Be.hemisphereLights.value=J.state.hemi,Be.sunShadowMatrix.value=J.state.sunShadowMatrix,Be.sunShadowCascade.value=J.state.sunShadowCascade,Be.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Be.spotLightMatrix.value=J.state.spotLightMatrix,Be.spotLightMap.value=J.state.spotLightMap,Be.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=wc(w.state.lightProbeGridArray),Z.currentProgram=ft,Z.uniformsList=null,ft}function Kf(A,V,j,Z,J){const Ae=We.get(A),ze=Ae.currentProgram.id+","+Z+","+J;let Te=Ae.programVariants.get(ze);return Te===void 0?(Te=$s(A,V,j),Ae.programVariants.set(ze,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=J),Te}function Ec(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=va.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function Tc(A,V){const j=We.get(A);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Qf(A,V,j,Z,J){V.isScene!==!0&&(V=et),Ze.resetTextureUnits();const Ae=V.fog,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Te=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:mt.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ge=I.get(Z.envMap||ze,Ie),nt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ft=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!j.morphAttributes.position,dt=!!j.morphAttributes.normal,Gt=!!j.morphAttributes.color;let It=xi;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(It=T.toneMapping);const Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,un=Ct!==void 0?Ct.length:0,ke=We.get(Z),gn=w.state.lights;if(_e===!0&&(Pe===!0||A!==q)){const Ft=A===q&&Z.id===U;re.setState(Z,A,Ft)}let bt=!1,Xi=!1;Z.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==gn.state.version||J.isBatchedMesh&&ke.batching===!1||!J.isBatchedMesh&&ke.batching===!0||J.isBatchedMesh&&ke.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ke.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ke.instancing===!1||!J.isInstancedMesh&&ke.instancing===!0||J.isSkinnedMesh&&ke.skinning===!1||!J.isSkinnedMesh&&ke.skinning===!0||J.isInstancedMesh&&ke.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ke.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ke.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ke.instancingMorph===!1&&J.morphTexture!==null||ke.envMap!==Ge||Z.fog===!0&&ke.fog!==Ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==re.numPlanes||ke.numIntersection!==re.numIntersection)||ke.vertexAlphas!==nt||ke.vertexTangents!==ft||ke.morphTargets!==Be||ke.morphNormals!==dt||ke.morphColors!==Gt||ke.morphTargetsCount!==un||ke.numLightProbeGrids!==wc(w.state.lightProbeGridArray)?bt=!0:(ke.outputColorSpace!==Te||ke.toneMapping!==It)&&(Xi=!0):(bt=!0,ke.__version=Z.version);let hn=ke.currentProgram;(bt===!0||Xi===!0)&&(hn=Xi===!0?Kf(Z,V,J,Te,It):$s(Z,V,J),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,hn,ke));let zr=!1,Ei=!1,qi=!1;const xt=hn.getUniforms(),ln=ke.uniforms;if(Ee.useProgram(hn.program)&&(zr=!0,Ei=!0,qi=!0),Z.id!==U&&(U=Z.id,Ei=!0),zr||q!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(G,"projectionMatrix",A.projectionMatrix),xt.setValue(G,"viewMatrix",A.matrixWorldInverse);const en=xt.map.cameraPosition;en!==void 0&&en.setValue(G,$e.setFromMatrixPosition(A.matrixWorld)),Et.logarithmicDepthBuffer&&xt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Ei=!0,qi=!0)}if(ke.needsLights&&(gn.state.sunShadowMap.length>0&&xt.setValue(G,"sunShadowMap",gn.state.sunShadowMap,Ze),gn.state.directionalShadowMap.length>0&&xt.setValue(G,"directionalShadowMap",gn.state.directionalShadowMap,Ze),gn.state.spotShadowMap.length>0&&xt.setValue(G,"spotShadowMap",gn.state.spotShadowMap,Ze),gn.state.pointShadowMap.length>0&&xt.setValue(G,"pointShadowMap",gn.state.pointShadowMap,Ze)),J.isSkinnedMesh){xt.setOptional(G,J,"bindMatrix"),xt.setOptional(G,J,"bindMatrixInverse");const Ft=J.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),xt.setValue(G,"boneTexture",Ft.boneTexture,Ze))}J.isBatchedMesh&&(xt.setOptional(G,J,"batchingTexture"),xt.setValue(G,"batchingTexture",J._matricesTexture,Ze),xt.setOptional(G,J,"batchingIdTexture"),xt.setValue(G,"batchingIdTexture",J._indirectTexture,Ze),xt.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&xt.setValue(G,"batchingColorTexture",J._colorsTexture,Ze));const Fn=j.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ae.update(J,j,hn),(Ei||ke.receiveShadow!==J.receiveShadow)&&(ke.receiveShadow=J.receiveShadow,xt.setValue(G,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=d1()),Ei){if(xt.setValue(G,"toneMappingExposure",T.toneMappingExposure),ke.needsLights&&jf(ln,qi),Ae&&Z.fog===!0&&Me.refreshFogUniforms(ln,Ae),Me.refreshMaterialUniforms(ln,Z,me,Le,w.state.transmissionRenderTarget[A.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Ft=M;let en=0;for(const oi of w.state.lightProbeGridArray)oi.texture!==null&&(Ft.textures[en]=oi.texture,Ft.min[en]=oi.boundingBox.min,Ft.max[en]=oi.boundingBox.max,Ft.resolution[en]=oi.resolution,en++);for(const oi in Ft)Ft[oi].length=en;ln.probesSH.value=Ft.textures,ln.probesMin.value=Ft.min,ln.probesMax.value=Ft.max,ln.probesResolution.value=Ft.resolution}va.upload(G,Ec(ke),ln,Ze)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(va.upload(G,Ec(ke),ln,Ze),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xt.setValue(G,"center",J.center),xt.setValue(G,"modelViewMatrix",J.modelViewMatrix),xt.setValue(G,"normalMatrix",J.normalMatrix),xt.setValue(G,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const Ft=Z.uniformsGroups;for(let en=0,oi=Ft.length;en<oi;en++){const Rc=Ft[en];K.update(Rc,hn),K.bind(Rc,hn)}}return hn}function jf(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function ed(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,V,j){const Z=We.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),We.get(A.texture).__webglTexture=V,We.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const j=We.get(A);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,j=0){z=A,W=V,C=j;let Z=null,J=!1,Ae=!1;if(A){const Te=We.get(A);if(Te.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(G.FRAMEBUFFER,Te.__webglFramebuffer),B.copy(A.viewport),ee.copy(A.scissor),fe=A.scissorTest,Ee.viewport(B),Ee.scissor(ee),Ee.setScissorTest(fe),U=-1;return}else if(Te.__webglFramebuffer===void 0)Ze.setupRenderTarget(A);else if(Te.__hasExternalTextures)Ze.rebindTextures(A,We.get(A.texture).__webglTexture,We.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const nt=A.depthTexture;if(Te.__boundDepthTexture!==nt){if(nt!==null&&We.has(nt)&&(A.width!==nt.image.width||A.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);const Ge=We.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[V])?Z=Ge[V][j]:Z=Ge[V],J=!0):A.samples>0&&Ze.useMultisampledRTT(A)===!1?Z=We.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?Z=Ge[j]:Z=Ge,B.copy(A.viewport),ee.copy(A.scissor),fe=A.scissorTest}else B.copy(Oe).multiplyScalar(me).floor(),ee.copy(qe).multiplyScalar(me).floor(),fe=Ye;if(j!==0&&(Z=F),Ee.bindFramebuffer(G.FRAMEBUFFER,Z)&&Ee.drawBuffers(A,Z),Ee.viewport(B),Ee.scissor(ee),Ee.setScissorTest(fe),J){const Te=We.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+V,Te.__webglTexture,j)}else if(Ae){const Te=V;for(let Ie=0;Ie<A.textures.length;Ie++){const Ge=We.get(A.textures[Ie]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,j,Te)}}else if(A!==null&&j!==0){const Te=We.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Te.__webglTexture,j)}U=-1};function Ac(A){const V=We.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=Et.textureFormatReadable(A.format),V.__typeReadable=Et.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,j,Z,J,Ae,ze,Te=0){if(!(A&&A.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Ee.bindFramebuffer(G.FRAMEBUFFER,Ie);try{const Ge=A.textures[Te],nt=Ge.format,ft=Ge.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Te);const Be=Ac(Ge);if(Be.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-Z&&j>=0&&j<=A.height-J&&G.readPixels(V,j,Z,J,D.convert(nt),D.convert(ft),Ae)}finally{const Ge=z!==null?We.get(z).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,V,j,Z,J,Ae,ze,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(V>=0&&V<=A.width-Z&&j>=0&&j<=A.height-J){Ee.bindFramebuffer(G.FRAMEBUFFER,Ie);const Ge=A.textures[Te],nt=Ge.format,ft=Ge.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Te);const Be=Ac(Ge);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.bufferData(G.PIXEL_PACK_BUFFER,Ae.byteLength,G.STREAM_READ),G.readPixels(V,j,Z,J,D.convert(nt),D.convert(ft),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const Gt=z!==null?We.get(z).__webglFramebuffer:null;Ee.bindFramebuffer(G.FRAMEBUFFER,Gt);const It=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await zd(G,It,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ae),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(dt),G.deleteSync(It),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,j=0){const Z=Math.pow(2,-j),J=Math.floor(A.image.width*Z),Ae=Math.floor(A.image.height*Z),ze=V!==null?V.x:0,Te=V!==null?V.y:0;Ze.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,j,0,0,ze,Te,J,Ae),Ee.unbindTexture()},this.copyTextureToTexture=function(A,V,j=null,Z=null,J=0,Ae=0){let ze,Te,Ie,Ge,nt,ft,Be,dt,Gt;const It=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(j!==null)ze=j.max.x-j.min.x,Te=j.max.y-j.min.y,Ie=j.isBox3?j.max.z-j.min.z:1,Ge=j.min.x,nt=j.min.y,ft=j.isBox3?j.min.z:0;else{const xt=Math.pow(2,-J);ze=Math.floor(It.width*xt),Te=Math.floor(It.height*xt),A.isDataArrayTexture?Ie=It.depth:A.isData3DTexture?Ie=Math.floor(It.depth*xt):Ie=1,Ge=0,nt=0,ft=0}Z!==null?(Be=Z.x,dt=Z.y,Gt=Z.z):(Be=0,dt=0,Gt=0);const Ct=D.convert(V.format),un=D.convert(V.type);let ke;V.isData3DTexture?(Ze.setTexture3D(V,0),ke=G.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ze.setTexture2DArray(V,0),ke=G.TEXTURE_2D_ARRAY):(Ze.setTexture2D(V,0),ke=G.TEXTURE_2D),Ee.activeTexture(G.TEXTURE0),Ee.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),Ee.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Ee.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment);const gn=Ee.getParameter(G.UNPACK_ROW_LENGTH),bt=Ee.getParameter(G.UNPACK_IMAGE_HEIGHT),Xi=Ee.getParameter(G.UNPACK_SKIP_PIXELS),hn=Ee.getParameter(G.UNPACK_SKIP_ROWS),zr=Ee.getParameter(G.UNPACK_SKIP_IMAGES);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,It.width),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,It.height),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,Ge),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,nt),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,ft);const Ei=A.isDataArrayTexture||A.isData3DTexture,qi=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const xt=We.get(A),ln=We.get(V),Fn=We.get(xt.__renderTarget),Ft=We.get(ln.__renderTarget);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let en=0;en<Ie;en++)Ei&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(A).__webglTexture,J,ft+en),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(V).__webglTexture,Ae,Gt+en)),G.blitFramebuffer(Ge,nt,Ge+ze,nt+Te,Be,dt,Be+ze,dt+Te,G.DEPTH_BUFFER_BIT,G.NEAREST);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||We.has(A)){const xt=We.get(A),ln=We.get(V);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,L),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let Fn=0;Fn<Ie;Fn++)Ei?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xt.__webglTexture,J,ft+Fn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xt.__webglTexture,J),qi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ln.__webglTexture,Ae,Gt+Fn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ln.__webglTexture,Ae),J!==0?G.blitFramebuffer(Ge,nt,Ge+ze,nt+Te,Be,dt,Be+ze,dt+Te,G.COLOR_BUFFER_BIT,G.NEAREST):qi?G.copyTexSubImage3D(ke,Ae,Be,dt,Gt+Fn,Ge,nt,ze,Te):G.copyTexSubImage2D(ke,Ae,Be,dt,Ge,nt,ze,Te);Ee.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else qi?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(ke,Ae,Be,dt,Gt,ze,Te,Ie,Ct,un,It.data):V.isCompressedArrayTexture?G.compressedTexSubImage3D(ke,Ae,Be,dt,Gt,ze,Te,Ie,Ct,It.data):G.texSubImage3D(ke,Ae,Be,dt,Gt,ze,Te,Ie,Ct,un,It):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ae,Be,dt,ze,Te,Ct,un,It.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ae,Be,dt,It.width,It.height,Ct,It.data):G.texSubImage2D(G.TEXTURE_2D,Ae,Be,dt,ze,Te,Ct,un,It);Ee.pixelStorei(G.UNPACK_ROW_LENGTH,gn),Ee.pixelStorei(G.UNPACK_IMAGE_HEIGHT,bt),Ee.pixelStorei(G.UNPACK_SKIP_PIXELS,Xi),Ee.pixelStorei(G.UNPACK_SKIP_ROWS,hn),Ee.pixelStorei(G.UNPACK_SKIP_IMAGES,zr),Ae===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&G.generateMipmap(ke),Ee.unbindTexture()},this.initRenderTarget=function(A){We.get(A).__webglFramebuffer===void 0&&Ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ze.setTextureCube(A,0):A.isData3DTexture?Ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ze.setTexture2DArray(A,0):Ze.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){W=0,C=0,z=null,Ee.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const Mi=Object.freeze({bougainvillea:"三角梅",poppy:"虞美人",peony:"芍药",tulip:"郁金香",rose:"玫瑰",hydrangea:"绣球",orchid:"蝴蝶兰",daisy:"滨菊",eucalyptus:"尤加利",delphinium:"飞燕草",grass:"线叶"}),os=Object.keys(Mi),gt=(i,e,t)=>Math.max(e,Math.min(i,t)),xa=i=>Math.round(i*1e3)/1e3,mf={basin:"白瓷水盘",glass:"竖纹玻璃瓶",celadon:"青瓷小口瓶",stone:"砂陶钵"},Vs=24;function Ar(i=!0){const e={title:"未命名花作",vessel:"basin",size:1,glaze:"",water:.72,stems:[],nextId:1,scraps:[]};return i&&(ti(e,"bougainvillea",{x:-.186,y:.449,z:-.01,bend:.23,seed:15}),ti(e,"poppy",{x:.18,y:.3,z:-.05,seed:508}),ti(e,"poppy",{x:.245,y:.184,z:.03,scale:.84,turn:.32,seed:51}),ti(e,"grass",{x:.397,y:.12,z:.11,bend:.04,seed:92})),e}function Aa(i){let e=i,t=[],n=[],s=null;function r(){if(!s)return!1;const c=s;return s=null,JSON.stringify(c)===JSON.stringify(e)?!1:(t.push(c),t.length>80&&t.shift(),n=[],!0)}function a(){s||(s=e,e=structuredClone(e))}function o(c){a(),c(e)}function l(){s&&(e=s),s=null}return{get value(){return e},get canUndo(){return t.length>0},get canRedo(){return n.length>0},begin:a,preview:o,finish:r,cancel:l,commit(c){r();try{return o(c),r()}catch(u){throw l(),u}},undo(){r(),t.length&&(n.push(e),e=t.pop())},redo(){r(),n.length&&(t.push(e),e=n.pop())},replace(c){return this.commit(u=>Object.assign(u,structuredClone(c)))}}}function ts(i,e){const t=i.vessel==="basin"||i.vessel==="stone",n=e*2.399963,s=Math.sqrt(e*13%29/29)*(t?.032:.009);return[(i.vessel==="basin"?-.083:0)+s*Math.cos(n),t?.015:i.vessel==="glass"?.19:.22,s*Math.sin(n)].map(r=>r*i.size)}const m1={x:[-.5,.5],y:[.12,.72],z:[-.32,.32],bend:[-1,1],turn:[-Math.PI,Math.PI],open:[0,1],scale:[.5,1.6],leaves:[0,1]};function yi(i,e,t){const n=i.stems.find(s=>s.id===e);if(n){for(const[s,r]of Object.entries(m1))Number.isFinite(t[s])&&(n[s]=xa(gt(t[s],...r)));return os.includes(t.kind)&&(t.kind!==n.kind&&(delete n.pruned,delete n.fragment),n.kind=t.kind),Array.isArray(t.pruned)&&(n.pruned=[...new Set(t.pruned.filter(Rr))].slice(0,256)),Rr(t.fragment)&&(n.fragment=t.fragment),t.fragment===""&&delete n.fragment,(t.color===""||/^#[a-f\d]{6}$/i.test(t.color))&&(n.color=t.color),t.source!==void 0&&(n.source=String(t.source).slice(0,80)),t.memory!==void 0&&(n.memory=String(t.memory).slice(0,320)),n}}function ti(i,e,t={}){if(i.stems.length>=Vs||!os.includes(e))return null;const n=i.nextId++,s=n*2.4,r={id:n,kind:e,x:xa(.2*Math.sin(s)),y:xa(.36+.13*Math.cos(s)),z:xa(.1*Math.cos(s)),seed:t.seed??n*373,bend:.12,turn:0,open:1,leaves:1,scale:1,color:"",source:"",memory:""};return i.stems.push(r),yi(i,n,t)}const Vu=i=>({peony:.05,hydrangea:.064,tulip:.024,grass:.004}[i.kind]??.033)*i.scale*(.72+.28*i.open);function Ur(i,e){const t=i.stems.find(a=>a.id===e);if(!t||t.kind==="grass")return;const[n,s,r]=ts(i,e);for(let a=0;a<4;a++){let o=!1;for(const l of i.stems){if(l===t||l.kind==="grass")continue;const[c,u,f]=ts(i,l.id);let h=n+t.x-c-l.x,d=s+t.y-u-l.y,m=r+t.z-f-l.z,v=Math.hypot(h,d,m),g=Vu(t)+Vu(l)-v;if(g<=.001)continue;v<.004&&(h=t.x>0?-.68:.68,d=.14,m=t.z>0?-.72:.72,v=1);const p=Math.min(.054,g)/v;yi(i,e,{x:t.x+h*p,y:t.y+d*p,z:t.z+m*p}),o=!0}if(!o)break}}const Rr=i=>typeof i=="string"&&/^[a-zA-Z][a-zA-Z0-9]{0,11}$/.test(i);function ji(i){return i.kind==="grass"?Math.hypot(i.x,i.z):i.y}const uc=i=>i.kind==="grass"?.05:.12;function g1(i,e){const t=i.stems.find(c=>c.id===e.id);if(!t)return!1;const{type:n,part:s,ratio:r}=e,a=structuredClone(t);if(n==="stem"){if(!Number.isFinite(r)||r>=1||ji(t)<=uc(t)+5e-4||(x1(i,t.id,r),ji(t)>=ji(a)))return!1}else{if(!["branch","leaf","petal","bloom"].includes(n)||!Rr(s)||t.pruned?.includes(s)||t.pruned?.length>=256)return!1;(t.pruned??=[]).push(s)}const o=i.scraps??=[],l=(o.at(-1)?.key??0)+1;return o.push({key:l,type:n,part:s,stem:a,length:ji(a)-ji(t)}),o.length>8&&o.shift(),!0}function v1(i,e,t={}){const n=i.scraps?.find(a=>a.key===e);if(!n||!["bloom","branch"].includes(n.type))return null;const s=n.stem,r=ti(i,s.kind,{...s,x:-s.x*.44,y:.174,z:.092,...t,fragment:n.part});return r?(Ur(i,r.id),i.scraps=i.scraps.filter(a=>a.key!==e),r):null}function x1(i,e,t){const n=i.stems.find(r=>r.id===e);if(!n)return;const s=gt(t,uc(n)/(ji(n)||1),1);yi(i,e,{x:n.x*s,y:n.y*s,z:n.z*s})}const Vn=(...i)=>new H(...i),gf=Yt.lerp,Gu={leaf:"剪下叶片",petal:"剪下花瓣",branch:"剪下侧枝",bloom:"剪下花头"};function _1(i,e,t,n){let s=null;for(let r=1;r<i.length;r++){const a=i[r-1],o=i[r],l=o.x-a.x,c=o.y-a.y,u=gt(((e-a.x)*l+(t-a.y)*c)/(l*l+c*c||1),0,1),f=a.x+l*u,h=a.y+c*u,d=Math.hypot(e-f,t-h),m=gf(a.h,o.h,u);d>n||s&&s.distance<=d||m>i.at(-1).h-.006||(s={distance:d,x:f,y:h,height:m,angle:Math.atan2(l,-c),i:r,u})}return s}function M1(i,e,t,n,s,r,a){let o=null,l=null;for(const c of i.values()){const u=e.intersectObject(c.g,!0)[0];u&&(!l||u.distance<l.hit.distance)&&(l={o:c,hit:u})}if(l){const{o:c,hit:u}=l,h=(c.g.userData.parts||[]).find(d=>u.faceIndex>=d.start&&u.faceIndex<d.start+d.count);if(h&&Gu[h.type]){const d=h.type==="petal"||h.type==="bloom";if(!a&&d)return{blocked:!0,x:n,y:s,label:"花朵受保护 · 可切换精剪"};const m=c.g.localToWorld(Vn(...h.point)),v=t(m);return{type:h.type,id:c.id,part:h.id,point:m,...v,label:Gu[h.type]}}}for(const c of i.values()){if(l&&l.o!==c)continue;const u=c.g.userData.path||[Vn(),Vn(c.f.x,c.f.y,c.f.z)],f=ji(c.f),h=uc(c.f),d=c.f.kind==="grass",m=u.map((y,M)=>{const b=y.clone().applyMatrix4(c.g.matrixWorld);return{...t(b),p:b,h:d?f*M/(u.length-1):y.y}}),v=_1(m,n,s,r?21:13);if(!v||o&&o.distance<=v.distance||!l&&c.f.kind!=="grass"&&Math.hypot(n-m.at(-1).x,s-m.at(-1).y)<9)continue;const g=m[v.i-1].p.clone().lerp(m[v.i].p,v.u),p=gt(v.height/(f||1),h/(f||1),1),_=f<=h+5e-4||p>=1||v.height<h-.004;o={...v,point:g,blocked:_,ratio:p,id:c.id,type:"stem",label:_?f<=h+5e-4?"已到最短长度":"请在 "+Math.round(h*100)+" cm 以上修剪":(d?"留宽 ":"留高 ")+Math.round(p*f*100)+" cm"}}return o}function y1(i,e,t,n){const{sc:s}=i;let r=!1,a=!1,o=0,l=0,c=null,u=null,f=0,h=0,d=!1;const m=Vn(),v=new Jt().setFromEuler(new yn(0,-.33,0)),g=new Jt,p=new Jt().setFromAxisAngle(Vn(1,0,0),Math.PI/2),_=i.contact,y=[];s.traverse(R=>{R.isMesh&&R!==_&&y.push(R)});function M(R){if(R!==r){r=R,a=!1,u=null;for(const T of y)T.castShadow=!R;R?c=null:h=0}}let b=null;function w(R,T,P){c={x:R,y:T},u=P}function x(R){r&&(h=.12,b=R,u=null)}function S(R,T,P){if(!(n.view==="edit")&&n.view!=="white"){o=0,s.visible=n.view==="room",s.position.copy(T),s.quaternion.copy(v),s.scale.setScalar(.94),i.grip=0,_.visible=!0;return}const F=n.motion?R:1;o=gt(o+(r?1:-1)*F/.2,0,1),l=Yt.damp(l,a&&!r?1:0,22,F);const L=o*o*(3-2*o),O=P?.64:.94;if(m.copy(T),m.y+=l*.008,_&&(_.visible=L<.025,_.material.opacity=.23-l*.1),i.grip=L,!r&&L===0){s.position.copy(m),s.quaternion.copy(v),s.scale.setScalar(O);return}s.visible=!0;const W=t.clientWidth||1,C=t.clientHeight||1,z=h>0?b:u;h>0&&(h=Math.max(0,h-R));const U=z?.x??c?.x??W*.69,q=z?.y??c?.y??C*.54;let B=z?.point?-z.point.clone().applyMatrix4(e.matrixWorldInverse).z-.085:e.position.distanceTo(Vn(0,.21,0))-.22;B=gt(Math.min(B,e.position.distanceTo(Vn(0,.21,0))*.64),.16,6);const ee=2*B*Math.tan(e.fov*Math.PI/360)/C,fe=Vn(U/W*2-1,1-q/C*2,0).unproject(e);fe.sub(e.position).normalize().multiplyScalar(B/fe.dot(e.getWorldDirection(Vn()))).add(e.position),U>W-138&&(d=!0),U<W-196&&(d=!1);let Y=z?.angle||.18;Y>Math.PI/2&&(Y-=Math.PI),Y<-Math.PI/2&&(Y+=Math.PI);const ue=gt(-Y,-.95,.95)+(d?Math.PI:0);f+=Math.atan2(Math.sin(ue-f),Math.cos(ue-f))*(1-Math.exp(-F*26)),g.copy(e.quaternion).multiply(new Jt().setFromAxisAngle(Vn(0,0,1),f)).multiply(p);const le=ee*(P?92:142)/.174,Le=fe.sub(Vn(-.048,.006,0).multiplyScalar(le).applyQuaternion(g));s.position.copy(m).lerp(Le,L),s.position.y+=.043*Math.sin(L*Math.PI),s.quaternion.copy(v).slerp(g,L),s.scale.setScalar(gf(O,le,L))}return{set:M,move:w,strike:x,step:S,get held(){return r},hover(R){a=R}}}const St=(i,e,t)=>new H(i,e,t),Fe=i=>new je(i),ut=2*Math.PI,qt=St(0,1,0),S1=St(0,0,1),Xe=(i,e,t)=>i.clone().addScaledVector(e,t),yo=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Gs=(i,e,t)=>i+(e-i)*t;function ki(i){let e=Math.abs(Math.trunc(i))%2147483646+1;return(t=0,n=1)=>Gs(t,n,(e=e*16807%2147483647)/2147483647)}function mn(i){const e=St().crossVectors(Math.abs(i.y)>.975?S1:qt,i).normalize();return[e,St().crossVectors(i,e).normalize()]}function wt([i,e],t){return i.clone().multiplyScalar(Math.cos(t)).addScaledVector(e,Math.sin(t))}class b1{points=[];indices=[];colors=[];uvs=[];tissue=[];motion=[];parts=[];visible=new Set;offset=St();constructor({lite:e,pruned:t,fragment:n},s){this.lite=!!e,this.pruned=new Set(Array.isArray(t)?t:[]),this.fragment=n,this.target=s}part(e,t,n,s=""){const r=this.fragment===t;if(r&&(this.offset.copy(this.target).sub(n),s=""),this.skip=this.pruned.has(t)||!r&&(s?!this.visible.has(s):!!this.fragment),this.active=null,this.skip)return;this.visible.add(t);const a=n.clone().add(this.offset);this.active={id:t,type:e,parent:s,start:this.indices.length/3,count:0,point:a.toArray()},this.parts.push(this.active)}stem(){this.skip=!1,this.active=null}grid(e,t,n,s=3,r=2,a=0){if(this.skip)return;this.lite&&(a&&(e=Math.round(e*.8),t=Math.round(t*.8),a=0),e=Math.max(s,Math.floor(e*.45)),t=Math.min(t,Math.max(r,Math.floor(t*.45))));let o=this.points.length/3;for(let l=0;l<=t;l++){const c=l<a?e/2:e;for(let u=0;u<=c;u++,o++)if(n(u/c,l/t),u&&l){if(l===a){if(u%2===0){const h=o-u-e/2-1+u/2;this.indices.push(h-1,o-1,o-2,h-1,h,o-1,h,o,o-1)}continue}const f=o-c-1;this.indices.push(f-1,f,o,o,o-1,f-1)}}this.active&&(this.active.count=this.indices.length/3-this.active.start)}vertex(e,t,n,s=.5,r=.5,a=0,o=0){this.active&&this.fragment&&e.add(this.offset),this.points.push(e.x,e.y,e.z);const l=this.active?.type==="leaf"?1:this.active?.type==="petal"?.54:.22;this.motion.push(o*l*r*r),this.colors.push(t.r*n,t.g*n,t.b*n),this.uvs.push(a%2*.5+.012+s*.476,(a>>1)*.5+.012+r*.476),this.tissue.push(o)}tube(e,t,n,s,r=1,a=6){let o,l,c;this.grid(a,r,(u,f)=>{if(u===0){o=e(f);const _=e(Math.min(1,f+.001)).sub(e(Math.max(0,f-.001))).normalize();if(!c)l=mn(_);else{const y=St().crossVectors(_,c).normalize();l=[St().crossVectors(y,_).normalize(),y]}c=l[0]}const h=Math.cos(ut*(3*u+.32*f)),d=Math.sin(f*23+.42*Math.cos(ut*u)),m=r>12,v=Gs(t,n,f)*(m?1+.047*h+.044*d:1),g=Xe(o,wt(l,u*ut),v),p=m?s.clone().lerp(Fe(11886388),.26*(1-f)**2).lerp(Fe(10660694),.17*f**3):s;this.vertex(g,p,.67+f*.32+.134*h+.068*d,u,f,3)})}twig(e,t,n,s,r,a=5){this.tube(o=>e.clone().lerp(t,o),n,s,r,1,a)}grain(e,t,n,s,r,a=6,o=4){const l=mn(t);this.grid(a,o,(c,u)=>{const f=Math.PI*(u-.5),h=Xe(e,t,Math.sin(f)*s).addScaledVector(wt(l,c*ut),Math.cos(f)*n);this.vertex(h,r,.77+.23*u,c,u,0,.09)})}build(){const e=new on;for(const[t,n,s]of[["position",this.points,3],["color",this.colors,3],["uv",this.uvs,2],["tissue",this.tissue,1],["flutter",this.motion,1]])e.setAttribute(t,new yt(n,s));return e.setIndex(this.indices),e.computeVertexNormals(),e.computeBoundingSphere(),e}}function ls(i,e,t,n,s,r,a,o={}){const{type:l="leaf",twist:c=.23,droop:u=.16,detail:f=1,phase:h=.13,ratio:d=.79,teeth:m=0}=o,v=St().crossVectors(t,n).normalize(),g=St().crossVectors(v,t).normalize(),p=l==="bract",_=l==="coin",y=l==="blade",M=o.cols??Math.max(4,Math.round(12*f)),b=o.rows??Math.max(5,Math.round(14*f)),w=a.clone().lerp(Fe(11976028),.32),x=Fe(p?16758146:12372853),S=p?a.clone().lerp(Fe(16764820),.091):a.clone().lerp(Fe(9606712),.164);i.grid(M,b,(R,T)=>{const P=2*R-1,N=Math.abs(P),F=Math.sin(Math.PI*T);let L;_?L=Math.pow(F,.48)*(.84+.3*T):y?L=(.45+.6*Math.sin(T*3.1))*(1-T*T):p?L=Math.pow(F,.66)*(1.395-.79*T)*(1-.42*T**5):L=Math.pow(F,d)*(1.08-.23*T);const O=m&&!i.lite&&N===1?m*(Math.round(T*b)%2?.73+.34*Math.sin(T*28+h+P):-.25):0;L*=1+O;const W=r*.5*(L+.008)*(1+.085*P+.035*Math.sin(11*T+h+P)),C=Math.sin(6.4*Math.PI*T-1.9*N+h+P)*N*N,z=Math.sin(ut*(T*(p?5.6:7.35)-N*(.98+.72*T)-.21*N*N+(P>0?.37:0))),U=Math.exp(-N*22)*(1-.72*T),q=W*((p?.31:.19)*N+.15*P*P+(p?.105:.064)*C-.08*F+(p?.041:.025)*z*N+.065*U)+s*c*P*L*(T-.3)-s*u*T*T*T,B=Xe(e,t,s*(T+(.16*O-(p?.063:.024)*P*P+.012*C)*L)).addScaledVector(v,W*P+s*(p?.048:.027)*F*Math.sin(T*4+h)).addScaledVector(g,q),ee=.5+.64*T+.155*N+.083*C+.056*Math.sin(h+8*T)+.036*z-(p?.22:.09)*U,fe=P===0&&!p?w:a.clone().lerp(S,T*T).lerp(x,(p?.093:.065)*N**8),Y=(p?.54+.29*T:.25+.18*T)+.126*N**3-.07*U;i.vertex(B,fe,ee,R,T,p?1:2,Y)})}const es=512,fa=i=>Math.max(0,Math.min(255,Math.round(i*255)));function w1(){const i=new Uint8Array(es*es*4),{sin:e,cos:t,abs:n,exp:s,PI:r}=Math;let a=56347;for(let o=0;o<es;o++)for(let l=0;l<es;l++){const c=(l%256-6)/243,u=(o%256-6)/243,f=2*c-1,h=n(f),d=(l>>8)+(o>>8)*2;a=a*16807%2147483647;const m=a/2147483647-.5,v=f+.017*e(3*f+u*9)+.009*e(17*f+8*u)+.0015*e(56*u),g=s(-110*n(Math.min(1-u,(1-h)*.5))),p=e(11*v+5*u)*t(18*u-7*v);let _,y,M=0,b;if(d===0){const x=v*(.83+.17*u)+.006*e(v*49-2*u),S=x*29+.49*e(9*f+u*2),R=s(-n(e(S))*5.6),T=s(-n(e(S*2+2.1*u+e(v*7)))*5),P=e(2*S)+.47*t(106*x+e(9*u+v)),N=e(231*x+6*u+.8*e(34*v+u*11));_=.51+.128*P+.13*R+.066*T+.036*N+.07*m,y=.876+.044*P+.042*N+.052*p-.213*R-.103*T+.117*g+.105*m,M=.824+.081*P-.37*R-.16*T+.17*g,b=.78+.065*p+.08*m}else if(d===1||d===2){const x=d===1,S=s(-h*(51+88*u)),R=r*(u*(x?5.6:7.35)-h*(.98+.72*u)-.21*h*h+.119*e(v*7+u*11)+(f>0?.37:0)),T=s(-n(e(R))*6.1)*(1-h*.62),P=e(R*3.2+e(39*v+10*u))+t(v*36+e(u*47+v*5)),N=s(-n(P)*8)*(.64+.36*e(4*R+21*v)),F=S+.73*T+.35*N,L=.038*e(2*R)+.067*p+.12*m;_=.41+.35*F+L,y=(x?.86-.45*F:.69+.46*F)+L+.14*g,M=.76-.43*F+.16*g+.06*p,b=(x?.75:.57)+.09*F+.08*m}else{const x=e(f*44+2*e(u*7+f*5))+.45*e(f*144+4*u),S=s(-n(e(19*v+u*5))*9)*(.5+.5*e(78*u));_=.51+.114*x-.16*S+.131*m,y=.81+.084*x+.08*p-.21*S+.15*m,b=.74+.13*m}const w=4*(o*es+l);i[w]=fa(_),i[w+1]=fa(y),i[w+2]=fa(M),i[w+3]=fa(b)}return i}let E1;function T1(){const i=new Xs(E1??=w1(),es,es);return i.name="Veins / petals · bracts · leaves · bark",i.generateMipmaps=!0,i.magFilter=rn,i.minFilter=Nn,i.anisotropy=2,i.needsUpdate=!0,i}const vf={value:0},xf={value:0};function A1(i,e){vf.value=Number.isFinite(i)?i:0,xf.value=Number.isFinite(e)?Math.min(1,Math.max(0,e)):0}function R1(){const i=T1(),e=new Si({name:"Botanical tissue",vertexColors:!0,side:_n,map:i,bumpMap:i,bumpScale:.92,roughness:.83});return e.onBeforeCompile=t=>{t.uniforms.botanyTime=vf,t.uniforms.botanyWind=xf,t.vertexShader=`attribute float tissue, flutter;
      uniform float botanyTime, botanyWind;
      varying float vTissue;
      `+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vTissue=tissue;
        float phase = dot(position,vec3(23.,9.,11.));
        float ripple = .64*sin(2.6*botanyTime+phase) + .36*sin(4.5*botanyTime+2.3*phase);
        transformed += (.0025*normal+vec3(.0015,.0008,0.))*ripple*flutter*botanyWind;`);const n=st.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );",`float trans = max(0.0, -dot(geometryNormal, directLight.direction));
       float facing = saturate(-dot(geometryViewDir, directLight.direction));
       float forwardLobe = .81 + .48 * facing * facing;
       float rim = pow(1.0 - saturate(abs(dot(geometryViewDir, geometryNormal))), 3.0);
       vec3 scattered = directLight.color * tissueTransmission * (trans * forwardLobe + .045 + .32 * rim);
       reflectedLight.directDiffuse += (irradiance + scattered) * diffuseBRDF * ( 1.0 - F );`);t.fragmentShader=`varying float vTissue;
vec3 tissueTransmission;
`+t.fragmentShader.replace("#include <lights_physical_pars_fragment>",n).replace("#include <map_fragment>",`
          vec4 detail = texture2D(map, vMapUv);
          float sheet = smoothstep(.1, .34, vTissue);
          float pigment = mix(.96, detail.g, sheet + (1. - sheet) * .64);
          diffuseColor.rgb *= pigment;
        `).replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          roughnessFactor = mix(.87, detail.a, max(sheet, .58));
          // Backlighting carries a stronger colour cast than surface reflection.
          tissueTransmission = vTissue * detail.b *
            mix(vec3(.75), vec3(1.25), sqrt(saturate(diffuseColor.rgb)));
        `)},e.customProgramCacheKey=()=>"shihua-tissue-veins-r187",e}let _f=0,Ns=null;function Mf(){return Ns||(Ns=R1()),_f++,Ns}function yf(){--_f===0&&(Ns.map.dispose(),Ns.dispose(),Ns=null)}function Cr(i,e,t,n,s,r,a,{start:o=.1,arc:l=.6,curl:c=0,flute:u=.07,cupping:f=.23,bias:h=.09,phase:d=0,taper:m=.55,widthAt:v=.5,fold:g=.012,frill:p=.02,gain:_=1,rootGain:y=.42,scatter:M=.72,round:b=0,rootHue:w=null,cols:x=12,rows:S=12,offset:R=0}={}){const T=St().crossVectors(t,n).normalize(),P=r/(l||1),N=Math.sin(o),F=Math.cos(o);i.grid(x,S,(L,O)=>{const W=2*L-1,C=Math.abs(W),z=Math.pow(O,3),U=Math.pow(Math.sin(Math.PI*O),m)*(1+(v-.5)*3*(O-.5)),q=o+O*l,B=(l?P*(Math.sin(q)-N):r*O*Math.cos(o))+R,ee=l?P*(F-Math.cos(q)):r*O*Math.sin(o),fe=Math.sin(14*W+d+.8*Math.sin(O*3))+Math.sin(23*W+d*.4)*.37,Y=Math.sin(7*W+d+4*O)+.66*Math.sin(12*O-4*W+d),ue=(.025*(1-O)+.008+U)*a*.5,le=(.5*Y+.5*fe)*p*r*(O*O+C*.3)*U,Le=r*(.035*Math.sin(7*O+d)*U+h*W*U*.14),me=ue*(f*W*W+u*Y*C+h*W),Ue=fe*g*r*(.09+.96*O)*(.11+.89*U),at=b*U*W*W,Oe=Xe(e,n,B*(1-at)+le+.02*r*Y*C*U).addScaledVector(T,ue*W*(1-.5*at)+Le).addScaledVector(t,ee+me+z*c*r+Ue+b*.13*r*Y*U*W),qe=_*(Gs(y,1.02,O**.64)+.069*C+.05*fe+.053*Y),Ye=w?s.clone().lerp(w,.71*(1-O)**2.8):s;i.vertex(Oe,Ye,qe,L,O,0,M*(.5+.5*O))},2)}function Sf(i,e,t,n,s,r,a=68,o=!1){const l=Fe(o?15308068:6917940),c=Fe(o?16762157:16755476),u=Fe(15706665),f=Fe(12081937),h=Fe(16772508),d=i.lite?Math.ceil(a*.33):a;for(let p=0;p<d;p++){const _=ut*p*.618034+r(-.061,.061),y=wt(n,_),M=wt(n,_+Math.PI/2),b=Xe(e,y,.0036*s),w=r(.23,1),x=Xe(e,y,(.0052+.0088*w)*s).addScaledVector(t,(r(.0103,.0147)-.0047*w)*s).addScaledVector(M,r(-.0017,.0017)*s),S=Xe(St(),y,r(4e-4,.0021)*s).addScaledVector(M,r(-.001,.001)*s);i.tube(L=>b.clone().lerp(x,L).addScaledVector(S,4*L*(1-L)),29e-5*s,116e-6*s,u.clone().lerp(h,r(.08,.38)),2,3);const R=x.clone().sub(b).normalize().addScaledVector(M,r(-1,1)).normalize(),[T,P]=mn(R),N=r(.82,1.23)*s,F=c.clone().lerp(f,r(0,.8));i.grid(8,2,(L,O)=>{const W=L*ut,C=Math.abs(Math.sin(W)),z=(17e-5+43e-5*Math.sin(Math.PI*O))*N,U=Xe(x,R,.00242*(O-.5)*N).addScaledVector(T,z*Math.cos(W)).addScaledVector(P,z*Math.sin(W)*(.46+.32*(1-C))),q=F.clone().lerp(f,C**5).lerp(h,O**4*.75);i.vertex(U,q,.59+.61*O,L,O,0,.08)},4)}if(o){for(let p=0;p<4;p++){const _=wt(n,p*ut/4),y=t.clone().addScaledVector(_,.34).normalize(),M=Xe(e,y,.005*s);i.grain(M,y,.00231*s,.006*s,l.clone().lerp(Fe(10664516),.36),7,4),i.grain(Xe(M,y,.0057*s),_,.0014*s,.0021*s,Fe(12992849),6,3)}return}const m=Xe(e,t,.0096*s),v=Fe(16237651),g=Fe(4944166);i.grid(40,6,(p,_)=>{const y=.5+.5*Math.cos(ut*10*p),M=(.0028+.00164*Math.sin(Math.PI*_)+4e-4*y)*s,b=Xe(e,t,.00959*_*s).addScaledVector(wt(n,p*ut),M);i.vertex(b,g.clone().lerp(l,_).lerp(v,.22*_*_),.66+.26*y+.15*_,p,_,0,.12)}),i.grid(40,3,(p,_)=>{const y=.5+.5*Math.cos(ut*10*p),M=(4e-5+.00412*_+66e-5*y*_)*s,b=Xe(m,t,(34e-5+27e-5*y+44e-5*_**2)*s).addScaledVector(wt(n,p*ut),M);i.vertex(b,f.clone().lerp(v,y).lerp(h,_**3*.45),.62+.46*_,p,_,0,.09)});for(let p=0;p<10;p++){const _=wt(n,ut*p/10),y=Xe(m,t,58e-5*s),M=Xe(m,_,.00454*s).addScaledVector(t,.00106*s);i.twig(y,M,21e-5*s,45e-5*s,h,4)}}function C1(i){const{m:e,p:t,n,s,tint:r,open:a,rnd:o}=i,l=mn(n),c=o(-.74,.9),u=s*o(.049,.053);e.part("bloom","F0",t),e.grain(t,n,.005*s,.003*s,Fe(7438633),9,5),Sf(e,t,n,l,s*(.63+.57*a),ki(i.seed+991),85);for(let f=0;f<4;f++){const h=f>=2,d=c+f%2*Math.PI+(h?Math.PI/2:0)+o(-.114,.114),m=o(.89,1.14),v=o(0,ut),g=o(1.037,1.236),p=u*m*(h?.937:1),_=r.clone().multiplyScalar(o(.89,1.07)),y=a**(h?.89:.76),M=(h?.66:.358)+o(-.051,.135),b=Xe(t,n,h?.0013*s:0),w=Fe(16756779),x=Fe(16766122);e.part("petal","P"+f,b,"F0"),e.grid(67,20,(S,R)=>{const T=1-(1-R)**1.28,P=Math.sin(2.42*(S-.5))/.93562,N=1-Math.sqrt(Math.max(0,1-P*P)),F=T*(1-.394*N+.041*Math.sin(5*P+v)*T**2),L=d+g*(P*(.71+.29*F)+.052*Math.sin(v+2*F)),O=Math.sin(4*P+v+2*F)+.4*Math.cos(7*P+v+3*F),W=Math.cos(12*P+v+1.5*F)+.43*Math.cos(22*P+v-2*F),C=Math.sin(37*P+4*F+v)+.44*Math.sin(61*P+v+7*F),z=T**4,U=Math.sin(9*P+v+9*T)*z+.29*C,q=.12*O*F+.067*W*T**1.23+.016*U*T+.013*C*T,B=.083+.922*F+.063*Math.sin(Math.PI*F)+.025*z*W,ee=.054+.237*Math.sin(F*Math.PI),fe=Gs(ee,B,y)+(.07*P-.47*q)*F*y+.011*z*C+.024*T**8*U,Y=Gs(F*.814,(.08*F+.91*F*F)*M+.142*P*P*F,y)+q*(.35+.65*y)+(.017*U-.057*(h?.62:1))*T**9*y,ue=Xe(b,wt(l,L),p*fe).addScaledVector(n,p*Y),le=_.clone().lerp(x,.15*(1-T)+.097*z).lerp(w,.95*Math.max(0,1-F)**5.5),Le=(.41+.715*T**.68+.101*z+.052*O+.07*W+.037*C)*(h?1:.92-.14*P*P);e.vertex(ue,le,Le,S,T,0,.27+.71*T**.7)})}if(e.stem(),!e.lite){const f=Fe(13090696);for(let h=0;h<135;h++){const d=o(.18,.997),m=i.path(d),v=i.path(d+.001).sub(i.path(d-.001)).normalize(),g=wt(mn(v),o(0,ut)),p=Xe(m,g,o(.00183,.00292)).addScaledVector(v,o(4e-4,.00197));e.twig(Xe(m,g,.00113),p,69e-6,8e-6,f,3)}}}function P1(i,e,t,n){const s=Xe(e,t,.012*n),r=mn(t);i.twig(e,s,.0013*n,87e-5*n,Fe(16045984));const a=Fe(16774617);for(let o=0;o<5;o++){const l=ut*o/5,c=Xe(s,wt(r,l),.00174*n);i.grain(c,wt(r,l),.00108*n,.00167*n,a,4,2)}i.grain(s,t,92e-5*n,.0012*n,Fe(15313960),5,3)}function So(i,e,t,n,s,r,a,o=!1){const{m:l,tint:c,rnd:u,open:f}=i,h=mn(t),d=o?f*.22:Math.min(1,f*u(.8,1.26)+u(0,.11)),m=c.clone().lerp(Fe(16760212),u(.005,.13)).multiplyScalar(u(.77,1.14));l.part("bloom","F"+r,e,a),l.grain(e,t,.00205*n,.00283*n,Fe(9601346),6,3);for(let v=0;v<3;v++){const g=s+v*ut/3+u(-.15,.15),p=wt(h,g),_=t.clone().addScaledVector(p,.26+.13*d).normalize();!o&&(!l.lite||!v)&&P1(l,e,_,n)}for(let v=0;v<3;v++){const g=wt(h,s+v*ut/3+u(-.16,.16)),p=g.clone().multiplyScalar(.22+.83*d).addScaledVector(t,1.03-.67*d+u(-.22,.24)).normalize(),_=t.clone().addScaledVector(g,-.37),y=m.clone().multiplyScalar(u(.76,1.21)),M=n*u(.032,.041);v&&l.part("petal","P"+r+"a"+v,e,"F"+r),ls(l,e,p,_,M,M*u(.79,.97)*(.54+.46*d),y,{type:"bract",phase:u(0,ut),droop:u(-.17,.24),twist:u(-.29,.25),cols:o?6:12,rows:o?8:13})}}function L1(i){const{m:e,s:t,p:n,n:s,rnd:r,path:a,stemColor:o,turn:l,leaves:c}=i,u=l+r(-.65,.65),f=s.clone().addScaledVector(qt,.39).normalize();So(i,n,f,1.07*t,u,0,"");const h=[.91,.83,.735,.625,.465],d=Math.min(1.1,.46+n.length()*1.46)*(.67+.33*t);h.forEach((m,v)=>{const g=v+1,p="B"+g,_=m+r(-.021,.019),y=a(_),M=a(_+.004).sub(a(_-.004)).normalize(),b=u+g*2.97+r(-.45,.44),w=St(Math.cos(b),r(.11,.66),Math.sin(b)*.87).addScaledVector(M,.2).normalize(),x=St(-Math.sin(b),r(-.14,.66),Math.cos(b)),S=d*r(.87,1.13)*[.052,.071,.069,.091,.059][v],R=r(.06,.24),T=ee=>Xe(y,w,ee*S).addScaledVector(qt,-Math.sin(ee*Math.PI)*S*R).addScaledVector(x,.052*S*Math.sin(ee*8));e.part("branch",p,y),e.grain(y,M,.00209,.00318,o,7,4),e.tube(T,.00134,55e-5,o,9,6),e.twig(y,Xe(y,w,-.006*t).addScaledVector(M,-.003),.00116,4e-5,Fe(9125170));const P=T(1),N=T(r(.35,.71)),F=s.clone().multiplyScalar(.48).addScaledVector(w,.74).addScaledVector(qt,r(-.22,.6)).normalize(),L=t*(g===5?.69:g>2?.88:1.04)*r(.85,1.09);So(i,P,F,L,b,g,p);const O=x.clone().multiplyScalar(g%2?-.78:.87).addScaledVector(w,.5).addScaledVector(qt,.42).normalize(),W=Xe(N,O,S*r(.47,.79)),C="B"+g+"s";e.part("branch",C,N,p),e.tube(ee=>N.clone().lerp(W,ee).addScaledVector(qt,-.0042*Math.sin(Math.PI*ee)),81e-5,39e-5,o,4,5),So(i,W,O.clone().addScaledVector(qt,.6).normalize(),L*(g>=4?.45:.86),b+1.4,g+"s",C,g>=4);const z=T(.24),U=Xe(w,O,-1.37).addScaledVector(qt,-.37).normalize(),q=Xe(z,U,.006),B=r(.024,.044);c>(g-1)/5&&(e.part("leaf","LW"+g,z,p),e.twig(z,q,72e-5,41e-5,Fe(9530424)),ls(e,q,U,qt,B,.59*B,Fe(g<3?10131766:6390074),{twist:.18,phase:b,detail:.71,droop:.23}))})}function Wu(i){const{m:e,p:t,n,s,tint:r,open:a,rnd:o,kind:l}=i,c=l==="rose",u=mn(n),f=o(0,ut),h=s*(c?.045:.061)*o(.956,1.04),d=c?29:32,m=c?8:10,v=(1-a)**1.38,g=c?.042:.212,p=Xe(t,n,.051*h);e.part("bloom","F0",t),e.grain(p,n,.163*h,.213*h,Fe(c?6587698:8427062),11,7);for(let _=0;_<5;_++){const y=wt(u,f+_*ut/5),M=y.clone().addScaledVector(n,1.67*v-o(.11,.49)).normalize(),b=Xe(p,y,.095*h);ls(e,b,M,n,h*o(.45,.72),h*(c?.193:.31),Fe(7703087),{detail:.47,type:c?"blade":"leaf",twist:o(-.072,.13),phase:f+_,droop:a*.31})}if(c)e.grain(Xe(t,n,.49*h),n,.127*h,.5*h,r.clone().multiplyScalar(.25),7,5);else{const _=Xe(t,n,(.31+.24*a)*h);e.grain(Xe(t,n,.29*h),n,.177*h,.28*h,Fe(12878897),9,4),Sf(e,_,n,u,s*(.43+.85*a),ki(i.seed+7253),39,!0)}for(let _=d-1;_>=0;_--){_<m&&e.part("petal","P"+_,p,"F0");const y=_/(d-1),M=1-y,b=f+_*2.39996+o(-.15,.15),w=a**(.66+.93*y),x=w*M**1.15,S=o(0,ut),R=c?o(.96,1.22)+.92*y**2:o(.88,1.09)-.31*y,T=h*Gs(1,g,c?y**1.05:y)*o(.957,1.058),P=h*(c?1.35-.114*x-.09*y*y:1.03-.15*x-.185*y*a)*(1-.16*v)*o(c?.956:.915,c?1.045:1.09),N=o(-.18,.18),F=r.clone().lerp(Fe(16766649),o(.004,.071)*M).multiplyScalar(o(.87,1.09)),L=c?o(.177,.277):o(.09,.212),[O,W,C]=c?_<m?[36,12,7]:_<18?[22,10]:[16,9]:_<m?[32,12,8]:_<21?[20,8]:[16,8],z=Fe(c?16758943:16770242);e.grid(O,W,(U,q)=>{const B=1-(1-q)**1.36,ee=Math.sin(2.31*(U-.5))/Math.sin(1.155),fe=ee*ee,Y=B**3.6,ue=Math.sin(Math.PI*B),le=1-Math.max(0,1-fe)**.64,Le=ee*(.55+.45*Math.sqrt(B)-.022*Y)*R+B*(c?.39+.76*y:.16)+N*B,me=b+Le,Ue=Math.sin(5*ee+S+2*B)+.45*Math.cos(9*ee+2*S-B),at=Math.sin(13*ee+S+B)+.48*Math.sin(19*ee+.5*S+3*B),Oe=c?.035*Ue+.008*at:.061*Ue+.02*at,qe=Math.cos(6*ee+S+1.7*B),Ye=B**8*(.47+.53*Math.cos(4*ee+S)),se=Math.exp(-((ee-.23*Math.sin(S))**2)*81),pe=.086+.388*ue+.678*B,_e=.68*ue+.08*B+.108*Y,Pe=(Y+.29*B**8+.23*Ye)*x*(.31+.69*(1-fe))*(1+.16*qe+Oe),we=pe*w+(1-w)*_e*.545+L*Pe*(.93+.07*y),$e=.066*Math.sin(3*me+f+y*7)+.041*Math.cos(2*me-.63+9*y),Ne=1+(.131+.17*y)*ee*B-.125*fe+Oe*B+$e*(.29+.71*B),et=T*we*Ne*(1+.057*Ye*(c?.84:1.13)),it=P*(B*(1-.39*le+.47*N*ee)+.115*ue*B-.076*Pe-.101*B**10*x+Oe*Y*(c?.33:.41)+.29*$e*Y+B**6*(c?.017*qe-.032*se:.012*at-.043*se+.029*qe)-Ye*x*(c?.097:.054)),ht=Xe(p,wt(u,me),et).addScaledVector(n,it).addScaledVector(u[0],.086*B*y*h),G=(.255+.76*B**1.58+.33*Y)*(1-.33*y)*(.963+.115*ee+.095*Ue+.068*at-.078*se*Y),Rt=F.clone().lerp(z,(.074*Y+.051*B**15+.023*Ye)*(.46+.54*M));e.vertex(ht,Rt,G,U,B,0,(c?.67:.79)*(.15+.85*B))},3,2,C)}}function I1(i){const{m:e,p:t,s:n,tint:s,rnd:r,open:a}=i,o=i.n.clone().addScaledVector(qt,.94).normalize(),l=mn(o),c=r(0,ut);e.part("bloom","F0",t),e.grain(Xe(t,o,.013*n),o,.0037*n,.014*n,Fe(12171859),10,6);for(let u=0;u<6;u++){const f=wt(l,c+u*ut/6),h=Xe(t,o,.024*n).addScaledVector(f,.0081*n);e.twig(t,h,.001*n,71e-5*n,Fe(16763752)),e.grain(h,o,.00135*n,.0056*n,Fe(5778716),7,4),u%2&&e.grain(Xe(t,o,.027*n).addScaledVector(f,.00182*n),f,.0016*n,.0036*n,Fe(15195272),7,4)}for(let u=0;u<6;u++){const f=u<3;f||e.part("petal","P"+u,t,"F0");const h=c+(f?Math.PI/3:0)+u*ut/3+r(-.065,.065),d=s.clone().lerp(Fe(16767640),r(.012,.123)).multiplyScalar(r(.9,1.12)),m=n*r(.061,.069)*(f?.95:1),v=n*(f?.022:.025),g=a**(f?1.46:1.21)*r(.84,1.12),p=r(-.18,.18),_=Fe(16759621);e.grid(26,23,(y,M)=>{const b=Math.sin(Math.PI*(y-.5)),w=1-Math.sqrt(1-b*b),x=M*(1-(f?.34:.267)*w),S=.032*Math.sin(6*b+h+2*x)+.014*Math.cos(14*b+h+2*x),R=h+b*(1.11-.22*x)+p*x,T=Math.sin(Math.PI*x)**.695,P=v*(.106+.694*T+.83*x*g+.41*x**5*g)*(1+.13*b+S),N=m*(x*(1-.16*g)+S*x**3+.051*b*x),F=Xe(t,o,N).addScaledVector(wt(l,R),P),L=d.clone().lerp(_,.88*(1-x)**5).lerp(Fe(16768957),.129*M**8*(.67+.33*Math.cos(6*b+h))),O=.61+.49*Math.sqrt(M)+.062*Math.cos(15*b+c)+.093*b*b;e.vertex(F,L,O,y,M,0,.42+.39*M)})}}function bf(i,e,t,n,s,r,a,o){const l=mn(t);i.grid(8,3,(c,u)=>{const f=.5+.5*Math.cos(4*ut*c),h=u===1,d=i.lite?u===.5:u>.5&&!h,m=n*(h?.08:d?.83+.17*f:.64),v=h?.53:d?.74+.31*f:1.35*u-.26,g=Xe(e,t,s*v).addScaledVector(wt(l,ut*c+o),m),p=d?r.clone().lerp(a,.23+.67*f):r;i.vertex(g,p,h?.36:d?1.06:.71,c,u,0,.085)})}function D1(i){const{m:e,p:t,n,s,tint:r,open:a,rnd:o}=i,l=mn(n),c=29,u=Xe(t,n,.002*s);e.part("bloom","F0",t),e.grain(u,n,.009*s,.0043*s,Fe(14322964),15,6);const f=ki(i.seed+437),h=e.lite?42:147,d=Fe(16771190);for(let m=0;m<10;m++){const v=wt(l,m*ut/10).addScaledVector(n,-.34).normalize();ls(e,t,v,n,.012*s,.0042*s,Fe(8558392),{type:"blade",detail:.41,phase:m,twist:.071})}for(let m=0;m<h;m++){const v=Math.sqrt(m/h),g=wt(l,m*2.39996),p=Xe(u,n,s*.0043*Math.sqrt(1-v*v)).addScaledVector(g,v*.009*s),_=Fe(8865295).lerp(Fe(16758541),v**.74).multiplyScalar(f(.69,1.26)),y=n.clone().addScaledVector(g,v*.56).normalize();bf(e,p,y,(e.lite?.00134:78e-5)*s,f(.001,.00159)*s,_,d,m)}for(let m=0;m<c;m++){e.part("petal","P"+m,u,"F0");const v=wt(l,(m+o(-.17,.17))*ut/c),g=s*o(.022,.029);Cr(e,u,n,v,r,g,o(.006,.01)*s,{start:o(-.18,.1)+1.11*(1-a)+.17*(m%2),offset:.007*s,arc:.18,cupping:.31,fold:.004,flute:.03,frill:.05,phase:o(0,ut),taper:.45,widthAt:.67,gain:o(.8,1.14),cols:10,rows:13})}}function N1(i){const{m:e,p:t,n,s,tint:r,open:a,rnd:o,stemColor:l}=i,c=n.clone().addScaledVector(qt,.5).normalize(),u=mn(c),f=49,h=.046*s*(.72+.28*a);for(let d=0;d<f;d++){const m=d*2.39996,v=1-1.29*(d+.15)/f,g=wt(u,m).multiplyScalar(Math.sqrt(1-v*v)).addScaledVector(c,v),p=Xe(t,g,h*o(.84,1.03)),_=mn(g);e.part("bloom","F"+d,t),e.twig(t,p,97e-5*s,51e-5*s,l,4);const y=o(.014,.018)*s,M=r.clone().multiplyScalar(o(.71,1.02)).lerp(Fe(16248319),o(.035,.29));for(let b=0;b<4;b++){const w=wt(_,m+b*ut/4);Cr(e,p,g,w,M,y,y*o(.87,1.1),{start:o(-.3,.2)+.71*(1-a),arc:o(.14,.48),phase:m,cupping:.29,taper:.61,widthAt:.62,scatter:.79,rootGain:.56,cols:6,rows:5})}bf(e,p,g,.00191*s,.00288*s,Fe(9543113),Fe(16775644),m)}}function U1(i,e,t,n,s,r){const{m:a,tint:o,rnd:l,open:c}=i,u=mn(t);a.part("bloom",s,e,r);const f=Xe(e,t,.006*n);a.grain(e,t,.0039*n,.0082*n,Fe(16768153),9,6);for(let h=0;h<11;h++){const d=ut*h/11,m=Xe(f,t,.00739*n).addScaledVector(wt(u,d),.00237*n);a.grain(m,t,55e-5*n,8e-4*n,Fe(9905493),4,2)}for(let h=0;h<3;h++){const d=wt(u,-Math.PI/2+(h-1)*1.03);Cr(a,f,t,d,Fe(h===1?14693753:9576796),.016*n,.009*n,{start:.76,arc:-.81,cupping:.56,flute:.06,scatter:.53,cols:7,rows:8})}a.grain(Xe(f,t,.004*n),t,.0034*n,.0049*n,Fe(16760637),8,4),a.grain(Xe(f,u[1],.005*n),t,.004*n,.0056*n,Fe(16773594),8,4);for(let h=0;h<5;h++){a.part("petal","P"+s+"a"+h,e,s);const d=h<3,m=wt(u,d?Math.PI/2+h*ut/3:h===3?.18:Math.PI-.18),v=o.clone().multiplyScalar(l(.87,1.04));Cr(a,e,t,m,v,(d?.038:.042)*n,(d?.022:.041)*n,{start:(d?-.32:.032)+.73*(1-c),arc:.48,round:.07,flute:.055,bias:l(-.09,.09),phase:l(0,ut),cupping:.21,taper:.51,widthAt:.65,scatter:.86,rootGain:.61,cols:16,rows:13,rootHue:Fe(14300785)})}}function F1(i){const{m:e,p:t,path:n,n:s,s:r,turn:a,stemColor:o}=i,l=St(Math.cos(a),.09,-Math.sin(a)).normalize();for(let u=0;u<4;u++){const f=1-u*.138,h=u%2?1:-1,d=u===0?t:Xe(n(f),l,r*(u===1?.042:.062)*h).addScaledVector(s,r*(.014+.011*u));u&&e.part("branch","B"+u,n(f)),u&&e.tube(v=>n(f).lerp(d,v).addScaledVector(qt,.012*r*Math.sin(Math.PI*v)),.00143*r,89e-5*r,o,6,5);const m=s.clone().addScaledVector(l,h*.29).addScaledVector(qt,-.18).normalize();U1(i,d,m,r*(.71+u*.093),"F"+u,u?"B"+u:"")}const c=l.clone().addScaledVector(qt,.81).normalize();for(let u=0;u<2;u++){const f=Xe(t,c,r*(.035+u*.018)).addScaledVector(qt,(u?.009:-.006)*r);e.part("branch","B"+(4+u),t),e.twig(t,f,.0012,84e-5,o),e.part("bloom","F"+(4+u),f,"B"+(4+u)),e.grain(f,c,(u?.006:.0087)*r,.011*r,i.tint.clone().lerp(Fe(9875538),u?.58:.27),12,9)}}function O1(i){const{m:e,n:t,path:n,turn:s,s:r,tint:a,open:o,rnd:l,stemColor:c}=i,u=16;for(let f=0;f<u;f++){const h=1-.57*f/u,d=f*2.4+s,m=n(h),v=St(Math.cos(d),l(.31,.66),Math.sin(d)).addScaledVector(t,.58).normalize(),g=mn(v),p=(.48+.57*f/u)*r,_=Xe(m,v,.028*p);e.part("branch","B"+f,m),e.twig(m,_,84e-5,65e-5,c),e.grain(m,v,.00255,.0031,Fe(7832896)),e.part("bloom","F"+f,_,"B"+f);const y=a.clone().multiplyScalar(l(.68,1.17)).lerp(Fe(16183295),.16*h);if(f<2){e.grain(_,v,.008*r,.011*r,y,7,5);continue}const M=Xe(_,v,-.016*p).addScaledVector(qt,.01*p);e.tube(b=>_.clone().lerp(M,b).addScaledVector(qt,.0037*p*Math.sin(Math.PI*b)),.0041*p,68e-5*p,y,6,5);for(let b=0;b<5;b++){const w=wt(g,b*ut/5+d);Cr(e,_,v,w,y,.022*p,.018*p,{start:.13+.87*(1-o)+.33*h**4,arc:l(.13,.56),cupping:.52,taper:.54,widthAt:.58,phase:d,flute:.1,frill:.11,cols:8,rows:9})}for(let b=0;b<3;b++){const w=wt(g,d+b*ut/3),x=Xe(_,v,.00482*p).addScaledVector(w,.00247*p),S=v.clone().addScaledVector(w,.59).normalize();e.grain(x,S,.00217*p,.0047*p,Fe(16775140),7,4)}e.grain(Xe(_,v,.0082*p),v,.0023*p,.0024*p,Fe(4473420),5,3)}}function z1(i){const{m:e,path:t,p:n,seed:s,turn:r,s:a,tint:o,open:l,leaves:c,stemColor:u}=i,f=ki(s+137);f();const h=r+f(0,ut);for(let d=0;d<Math.round(10*c);d++){const m=1-d*.079,v=t(m);for(let g=0;g<2;g++){const p=h+d*1.61+g*Math.PI+f(-.19,.19),_=(.49+1.39*(1-m))*a*f(.84,1.15),y=St(Math.cos(p),.22+.67*(1-l)+.25*m+.09*Math.sin(d),Math.sin(p)).normalize(),M=Xe(v,y,.007*_);e.part("leaf","L"+(d*2+g),v),e.twig(v,M,82e-5,52e-5,u);const b=St(.3*Math.sin(p),1,.54),w=o.clone().lerp(Fe(12373398),f(.026,.19)+.19*m).multiplyScalar(f(.81,1.12));ls(e,M,y,b,.039*_,.034*_,w,{type:"coin",cols:14,rows:18,phase:p,twist:.13*Math.sin(p)+f(-.14,.14),droop:.31-.25*m})}}e.stem(),e.grain(n,qt,.0016*a,.0025*a,u)}function B1({m:i,p:e,tint:t,s:n,open:s,turn:r,bend:a}){const o=Math.hypot(e.x,e.z),l=o>1e-6?St(-e.z/o,0,e.x/o):St(1,0,0),c=o*.236*(.5+.5*s)+a*Math.min(.31*o,.09),u=a*Math.min(.15*e.length(),.13),f=h=>St(e.x*h,e.y*h+c*4*h*(1-h),e.z*h).addScaledVector(l,u*Math.sin(h*Math.PI));i.path=f,i.grid(6,54,(h,d)=>{const m=f(d),v=f(d+1e-4).sub(f(d-1e-4)).normalize(),g=St().copy(l).applyAxisAngle(v,r+.52+.57*Math.sin(d*2.7)),p=St().crossVectors(g,v).normalize(),_=.00283*n*(1-d**2.85)*(.81+.19*Math.sin(d*4)),y=h*2-1,M=m.addScaledVector(g,_*y).addScaledVector(p,_*.29*Math.abs(y)),b=Math.abs(y)**3,w=Math.cos(3*Math.PI*y+.47*Math.sin(4*d)),x=t.clone().lerp(Fe(12893012),.13*b+.11*d**4);i.vertex(M,x,.66+.48*d+.24*b+.079*w,h,d,2,.31+.29*d+.18*b)})}const bo={bougainvillea:[L1,16403835,.00248,5],poppy:[C1,16775656,.00189,2],peony:[Wu,16743047,.0031,4],tulip:[I1,16750716,.00386,3],rose:[Wu,14296138,.00292,4],hydrangea:[N1,6654681,.0038,4],orchid:[F1,16774391,.00248,2],daisy:[D1,16775387,.00156,4],eucalyptus:[z1,7641220,.00249,0],delphinium:[O1,4350151,.0025,3],grass:[B1,7438626,0,0]};function k1(i,e,t,n){const s=ki(t+379),r=St(i.x,0,i.z),a=St(.85,0,-.53).normalize(),o=Math.min(.6,i.length()),l=[];for(const u of n?[0,.1,.23,.32,.4,.48,.54,.63,.73,.82,.89,.96,1]:[0,.21,.54,.8,1]){const f=Math.sin(u*Math.PI),h=St(0,i.y*u,0).addScaledVector(r,u*(.41+.59*u)).addScaledVector(a,e*o*.29*f);n&&h.addScaledVector(a,s(-.063,.063)*o*f).addScaledVector(St(0,0,1),.014*f*Math.sin(u*25)),h.z+=.054*o*Math.sin(2*Math.PI*u)*f,l.push(h)}const c=new nc(l,!1,"catmullrom",n?.36:.5);return u=>c.getPoint(u)}function H1(i,e,t,n){const{m:s,path:r,seed:a,stemColor:o,kind:l,turn:c}=i,u=ki(a+427);u();const f=u(0,ut)+c,h=l==="tulip"||l==="orchid",d=l==="daisy"||l==="poppy",m=l==="rose",v=l==="peony",g=l==="delphinium",p=m||v||g,_=m||l==="hydrangea",y=h||d||g?.46:l==="hydrangea"?.89:.75;for(let M=0;M<Math.round(e*t);M++){const b=.173+(y-.173)*(M+u(.28,.92))/e,w=r(b),x=f+M*2.39996+u(-.21,.21),S=St(Math.cos(x),h?u(1.1,2.2):u(-.15,.91),Math.sin(x)).normalize(),R=Xe(w,S,p?u(.024,.046):u(.005,.012)),T="BL"+M;s.part(p?"branch":"leaf",p?T:"L"+M,w);const P=r(b+.004).sub(r(b-.004)).normalize(),N=Fe(11880743).lerp(o,h?.88:.49);s.grain(w,P,n*1.064,n*1.34,N,6,3),s.twig(w,R,h?.00146:89e-5,54e-5,o);const F=St(0,1,.42).addScaledVector(wt(mn(S),x),.42),L=h?u(.135,.205):l==="hydrangea"?u(.08,.119):v?u(.054,.077):u(.04,.066),O=Fe(h?5602372:4414506).lerp(Fe(9872969),u(.05,.39)+.37*b);if(p&&s.part("leaf","L"+M,R,T),ls(s,R,S,F,L,L*(h?.21:d?.31:v?.42:.64),O,{twist:h?u(-.23,.16):u(-.23,.28),phase:x,droop:h?u(.16,.45):u(.09,.349),type:h?"blade":"leaf",ratio:_?.69:.81,teeth:_?.095:d?.39:v?.13:0,cols:p?8:h?14:12,rows:p?22:h?20:_?26:16}),p){const W=w.clone().lerp(R,.58),C=St().crossVectors(S,F).normalize();for(let z=0;z<2;z++){const U=S.clone().addScaledVector(C,(z===0?1:-1)*u(1.23,1.89)).normalize(),q=L*u(.57,.79);s.part("leaf","L"+M+"a"+z,W,T),ls(s,W,U,F,q,q*(m?.68:.43),O.clone().multiplyScalar(u(.76,1.08)),{twist:u(-.15,.18),phase:x+z*.76,droop:u(.12,.34),teeth:m?.106:.15,cols:6,rows:14})}}}if(m){s.stem();const M=ki(a+316);for(let b=0;b<8;b++){const w=.15+.082*b+M(.01,.051),x=f+b*2.12,S=St(Math.cos(x),0,Math.sin(x)),R=Xe(r(w),S,.002),T=r(w-.012).sub(r(w)).normalize(),P=Xe(R,S,M(.003,.006)).addScaledVector(T,.0027);s.tube(N=>R.clone().lerp(P,N).addScaledVector(S,.0012*Math.sin(N*Math.PI)),.0016,6e-5,Fe(10118208),3,5)}}}const El=new WeakMap;function _a(i={}){const{kind:e="poppy",seed:t=1,x:n=0,y:s=.39,z:r=0,bend:a=0,turn:o=0,color:l}=i,[c,u,f,h]=Object.hasOwn(bo,e)?bo[e]:bo.poppy,d=Fe(/^#[0-9a-f]{6}$/i.test(l)?l:u),m=yo(i.open??.9),v=yo(i.scale??1,.5,1.6),g=St(n,s,r),p=new b1(i,g),_=ki(t+225),y=e==="bougainvillea",M=k1(g,a,t,y),b=Fe(y?8872773:e==="eucalyptus"?9599066:e==="tulip"?8560730:e==="rose"?7639092:8622919);f&&p.tube(M,f,f*(y?.36:.7),b,y?39:26,9),_();const w=_(.49,1.13)*(.7+.3*m),x=M(1).sub(M(.98)).normalize(),S=St(0,Math.cos(w),Math.sin(w)).applyAxisAngle(qt,_(-.89,.89)).addScaledVector(x,.28).normalize().applyAxisAngle(qt,o),R={m:p,p:g,n:S,path:M,tint:d,open:m,s:v,rnd:_,seed:t,stemColor:b,turn:o,kind:e,bend:a,leaves:yo(i.leaves??1)};H1(R,h,R.leaves,f),p.stem(),f&&p.grain(g,S,f*.91,f*.95,b,8,5),c(R);const T=new bn;T.userData.parts=p.parts,T.userData.path=Array.from({length:49},(N,F)=>(p.path||M)(F/48)),T.name=e;const P=new kt(p.build(),Mf());return P.name=e+" · stem and corolla",P.castShadow=P.receiveShadow=!0,T.add(P),El.set(T,P),T}function lr(i){const e=El.get(i);e&&(e.geometry.dispose(),e.removeFromParent(),yf(),El.delete(i))}function V1(i,e,t){const n=new ve,s=new ve,r=new H,a=new Lt,o=new pt,l=new pt,c=new Ea,u=new Rn,f=new je,h=new Bi({uniforms:{level:{value:0}},side:_n,vertexColors:!0,vertexShader:`
      uniform float level;
      varying float altitude;
      varying vec3 pigment;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        altitude=p.y-level;
        p.y=level-altitude;
        pigment=color*(.52+.48*abs(normal.y));
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying float altitude;
      varying vec3 pigment;
      void main(){
        if(altitude<0.) discard;
        gl_FragColor=vec4(pigment,1.);
      }`});let d,m;const v=[],g=new pt,p=new Lt,_=Array.from({length:8},()=>new ve),y=new H,M=new H,b=new pt;Object.assign(e,{under:{value:null},mirrorPlants:{value:null},waterPatch:{value:a},viewportSize:{value:n},hasPlants:{value:0},contacts:{value:_},contactCount:{value:0}});function w(R,T){return R.y>i.position.y||T.y<=i.position.y?!1:(R.lerp(T,(i.position.y-R.y)/(T.y-R.y)),_[e.contactCount.value++].set(R.x,R.z),!0)}function x(R){if(e.contactCount.value=0,t)for(const T of R.parent?.children||[]){const P=T.userData.path;if(!(!T.visible||!P?.length)){b.copy(R.matrixWorld).invert().multiply(T.matrixWorld),y.copy(P[0]).applyMatrix4(b);for(let N=1;N<P.length&&(M.copy(P[N]).applyMatrix4(b),!w(y,M));N++)y.copy(M);if(e.contactCount.value===_.length)break}}else for(const T of R.children)if(!(!T.visible||T.userData.submerged==null)&&(y.set(0,-.5,0).applyMatrix4(T.matrix),M.set(0,.5,0).applyMatrix4(T.matrix),w(y,M),e.contactCount.value===_.length))break}function S(R,T){const P=i.parent;let N=0,F=!m||!g.equals(o)||!p.equals(a);if(t&&a.z>128)for(const q of P.parent?.children||[]){if(!q.visible||!q.userData.path)continue;const B=q.children[0];if(!B?.visible||!B.geometry?.attributes.color)continue;let ee=v[N++];ee||(ee=new kt(B.geometry,h),ee.frustumCulled=ee.matrixAutoUpdate=!1,v.push(ee),c.add(ee),F=!0);const fe=B.geometry.attributes.position.version;F||=ee.geometry!==B.geometry||ee.userData.version!==fe||!ee.matrix.equals(B.matrixWorld),ee.userData.version=fe,ee.geometry=B.geometry,ee.matrix.copy(B.matrixWorld)}for(v.length!==N&&(F=!0);v.length>N;)v.pop().removeFromParent();if(e.hasPlants.value=N?1:0,!N||!F)return;g.copy(o),p.copy(a),m??=new qn(448,288),e.mirrorPlants.value=m.texture,h.uniforms.level.value=i.matrixWorld.elements[13],u.copy(T,!1);const L=n.x/a.z,O=n.y/a.w;l.makeScale(L,O,1).setPosition(L-1-2*a.x/a.z,O-1-2*a.y/a.w,0),u.projectionMatrix.premultiply(l),u.projectionMatrixInverse.copy(u.projectionMatrix).invert(),R.getClearColor(f);const W=R.getClearAlpha(),C=R.getRenderTarget(),z=R.info.autoReset,U=R.shadowMap.autoUpdate;try{R.shadowMap.autoUpdate=!1,R.info.autoReset=!1,R.setRenderTarget(m),R.setClearColor(0,0),R.state.buffers.depth.setMask(!0),R.autoClear||R.clear(),R.render(c,u)}finally{R.setRenderTarget(C),R.setClearColor(f,W),R.info.autoReset=z,R.shadowMap.autoUpdate=U}}i.onBeforeRender=(R,T,P)=>{x(i.parent),R.getDrawingBufferSize(n),o.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse).multiply(i.matrixWorld);let N=n.x,F=0,L=n.y,O=0;for(let z=0;z<16;z++){const U=z*Math.PI/8;r.set(Math.cos(U),Math.sin(U),0).applyMatrix4(o);const q=(r.x+1)*n.x*.5,B=(r.y+1)*n.y*.5;N=Math.min(N,q),F=Math.max(F,q),O=Math.max(O,B),L=Math.min(L,B)}const W=Math.min(n.x,128*Math.ceil((Math.max(0,F-N)+42)/128)),C=Math.min(n.y,128*Math.ceil((Math.max(0,O-L)+42)/128));s.set(Math.max(0,Math.min(n.x-W,Math.round((N+F-W)/2))),Math.max(0,Math.min(n.y-C,Math.round((L+O-C)/2)))),a.set(s.x,s.y,W,C),(!d||d.image.width!==W||d.image.height!==C)&&(d?.dispose(),d=new wp(W,C),d.minFilter=d.magFilter=rn,e.under.value=d),R.copyFramebufferToTexture(d,s),S(R,P)},i.material.addEventListener("dispose",()=>{h.dispose(),d?.dispose(),m?.dispose(),c.clear(),v.length=0})}const hc=`
  uniform float waterTime;
  uniform int waveCount;
  uniform vec4 waveSources[6];
  vec4 swell(vec2 p, vec2 k, float phase, float amp){
    float a=dot(p,k)+phase;
    float h=sin(a)*amp;
    return vec4(h,cos(a)*amp*k,-dot(k,k)*h);
  }
  vec4 fieldAt(vec2 p){
    float t=waterTime;
    vec4 field=swell(p,vec2(74.,-37.),t*.86,.000135)
      +swell(p,vec2(53.,111.),-t*1.23,.000096)
      +swell(p,vec2(185.,61.),t*1.73,.000048)
      +swell(p,vec2(-86.,231.),t*1.64,.000023)
      +swell(p,vec2(264.,-128.),-t*1.33,.000017);
    for(int i=0;i<6;++i){
      if(i>=waveCount) break;
      vec4 src=waveSources[i];
      vec2 d=p-src.xy;
      float r=length(d);
      float x=r-src.z;
      float width=.017+src.z*.105;
      float g=x/width;
      float a=.00097*src.w*exp(-g*g*.82)/(1.+src.z*5.);
      float phase=x*(288.-src.z*134.)-g*g*.7;
      float k=288.-src.z*134.-1.4*g/width;
      float h=sin(phase)*a;
      float slope=(cos(phase)*a*k-1.64*g*h/width);
      field+=vec4(h,slope*d/max(.003,r),-k*k*h);
    }
    return field;
  }
`,G1=`
  varying vec2 sheet;
  varying vec3 tangentU,tangentV;
  uniform vec2 waterEllipse;
  ${hc}
`,W1=`
  varying vec2 sheet;
  varying vec3 tangentU,tangentV;
  uniform vec2 waterEllipse,viewportSize;
  uniform vec4 waterPatch;
  uniform sampler2D under,mirrorPlants;
  uniform float waterDepth,hasPlants,frogOffset,glassWall;
  uniform int contactCount;
  uniform vec2 contacts[8];
  uniform mat4 projectionMatrix;
  ${hc}
`,X1=`
  vec2 q=sheet*waterEllipse;
  float radius=length(sheet);
  vec4 field=fieldAt(q);
  float meniscus=exp(-max(0.,1.-radius)*waterEllipse.y/.0026);
  vec2 slope=field.yz+sheet*.48*meniscus;
  for(int i=0;i<8;++i){
    if(i>=contactCount) break;
    vec2 d=q-contacts[i];
    if(dot(d,d)<.000144){
      float r=length(d);
      float tension=exp(-max(r-.0017,0.)/.002);
      slope-=.33*tension*d/max(r,.002);
      meniscus=max(meniscus,tension);
    }
  }
  vec3 flatNormal=normal;
  normal=normalize(flatNormal-tangentU*slope.x-tangentV*slope.y);
`,q1=`
  vec3 viewDir=normalize(vViewPosition);
  float cosTheta=saturate(dot(viewDir,normal));
  vec3 lightDir=reflect(-viewDir,normal);
  vec3 roomRay=transformNormalByInverseViewMatrix(lightDir,viewMatrix);
  float fresnel=.0204+.9796*pow(1.-cosTheta,5.);
  vec2 uv=(gl_FragCoord.xy-waterPatch.xy)/waterPatch.zw;
  float shallow=1.-smoothstep(.72,1.,radius);
  float depth=waterDepth*mix(.07,1.,shallow);
  float mount=1.-smoothstep(.028,.053,length(q-vec2(frogOffset,0.)));
  depth*=1.-.80*mount*smoothstep(.12,.145,waterEllipse.x);
  vec3 ray=refract(-viewDir,normal,1./1.333);
  vec3 travel=ray*(depth/max(.54,-dot(flatNormal,ray)));
  vec4 screen=projectionMatrix*vec4(travel-vViewPosition,1.);
  vec2 exitPixel=(screen.xy/screen.w*.5+.5)*viewportSize;
  vec2 bend=(exitPixel-gl_FragCoord.xy)/waterPatch.zw;
  vec4 bottom=texture2D(under,uv+bend*mix(.65,.043,glassWall));
  vec4 direct=texture2D(under,uv);
  float transmittance=exp(-depth*2.42);
  // Avoid copying a foreground leaf into the water when a refracted texel
  // crosses an occluder. At the submerged support retain some pin distortion.
  vec3 delta=abs(bottom.rgb-direct.rgb);
  float discontinuity=smoothstep(.026,.255,max(max(delta.r,delta.g),delta.b));
  float readable=smoothstep(.48,.99,bottom.a)*(1.-discontinuity*(1.-mount*.32));
  vec3 base=mix(direct.rgb,bottom.rgb,readable);
  base*=mix(vec3(.48,.91,.96),vec3(1.),transmittance);

  // A rough skylight is locked to the studio, not to the camera or dish.
  // Its edges fragment naturally where light meets a capillary wave.
  float frameX=roomRay.x+.12*roomRay.y+.12*roomRay.z;
  float frameY=roomRay.y-.16*roomRay.x;
  float sky=smoothstep(.08,.38,roomRay.y);
  float windowLight=smoothstep(-.43,-.28,frameX)*(1.-smoothstep(-.026,.04,frameX))
    *smoothstep(.13,.36,frameY)*(1.-smoothstep(.75,.91,frameY))*sky;
  float glassBar=1.-smoothstep(.009,.03,abs(frameX+.174));
  windowLight*=1.-glassBar*.73;
  float ribbon=(1.-smoothstep(.004,.037,abs(frameX+.105)))
    *smoothstep(.22,.39,frameY)*(1.-smoothstep(.64,.81,frameY));
  float shine=clamp(dot(gl_FragColor.rgb,vec3(.27,.61,.12)),.06,1.);
  vec3 reflection=mix(vec3(.26,.34,.34),vec3(.86,.92,.95),sky*.53);
  reflection=mix(reflection,vec3(1.,.992,.938),windowLight)*(.54+.78*shine);
  vec2 drift=vec2(dot(normal-flatNormal,vec3(1.,0.,0.)),dot(normal-flatNormal,vec3(0.,1.,0.)));
  vec4 plant=texture2D(mirrorPlants,uv+drift*.24)*hasPlants;
  reflection=reflection*(1.-plant.a)+sqrt(max(vec3(0.),plant.rgb))*(.25+.52*shine);
  float weight=clamp(.042+fresnel*.79+.15*windowLight+.27*plant.a+meniscus*.23,0.,.83);
  vec3 colour=mix(base,reflection,weight);
  colour+=gl_FragColor.rgb*(.018+.075*meniscus);
  colour+=vec3(1.,.98,.93)*shine*(.049*windowLight+.06*meniscus+.126*ribbon)*(1.-.9*plant.a);
  float coverage=mix(1.,.36+.39*meniscus,glassWall);
  gl_FragColor=vec4(colour,coverage*clamp(direct.a+.28+weight,0.,1.));
`;function Y1(i,e,t){e.glassWall={value:t==="glass"?1:0};const n=new as({name:"Water surface",color:12243924,roughness:.055,ior:1.333,transparent:!0,depthWrite:!1});n.onBeforeCompile=o=>{Object.assign(o.uniforms,e),o.vertexShader=G1+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      sheet=vec2(position.x,-position.y);
      tangentU=normalize(modelViewMatrix[0].xyz);
      tangentV=-normalize(modelViewMatrix[1].xyz);
      transformed.z+=fieldAt(sheet*waterEllipse).x*(1.-smoothstep(.91,1.,length(sheet)));
    `),o.fragmentShader=W1+o.fragmentShader.replace("#include <normal_fragment_maps>",X1).replace("#include <colorspace_fragment>","#include <colorspace_fragment>"+q1)},n.customProgramCacheKey=()=>"capillary-water";const s=new rc(0,1,144,30),r=s.attributes.position;for(let o=0;o<r.count;o++){const l=r.getX(o),c=r.getY(o),u=Math.hypot(l,c);if(u<.001)continue;const f=Math.max(0,(u-.8)*5),h=u+.175*f*(1-f);r.setXYZ(o,l*h/u,c*h/u,.00145*Math.exp(-67*(1-h)))}const a=new kt(s,n);return a.name="Water",a.rotation.x=-Math.PI/2,a.receiveShadow=!0,a.renderOrder=2,i.add(a),V1(a,e,t==="basin"||t==="stone"),a}const Di=(...i)=>new H(...i),wf={basin:[[0,.003],[.145,.003],[.151,1e-4],[.162,1e-4],[.174,.003],[.198,.006],[.216,.01],[.229,.021],[.234,.042],[.2345,.057],[.234,.0604],[.2315,.0613],[.229,.0608],[.228,.059],[.226,.04],[.222,.029],[.211,.018],[.195,.0132],[.178,.013],[.165,.013],[0,.013]],stone:[[0,0],[.087,0],[.11,.008],[.129,.018],[.148,.044],[.165,.08],[.17,.101],[.168,.104],[.161,.104],[.158,.1],[.15,.073],[.134,.043],[.123,.03],[.095,.015],[0,.015]],glass:[[0,.001],[.053,1e-4],[.08,.006],[.098,.014],[.11,.032],[.115,.061],[.113,.082],[.102,.103],[.082,.122],[.057,.14],[.048,.156],[.048,.17],[.053,.18],[.052,.182],[.048,.182],[.044,.17],[.045,.154],[.052,.141],[.08,.119],[.099,.1],[.109,.079],[.11,.062],[.104,.033],[.091,.022],[.07,.014],[0,.014]],celadon:[[0,0],[.055,0],[.061,.006],[.06,.014],[.072,.037],[.089,.093],[.088,.136],[.078,.154],[.058,.167],[.038,.178],[.032,.19],[.034,.207],[.036,.21],[.035,.212],[.029,.212],[.027,.192],[.028,.18],[.062,.155],[.072,.13],[.07,.08],[.054,.04],[0,.018]]};function zt(i,e,t,n=0,s=0,r=0){const a=new kt(e,t);return a.position.set(n,s,r),a.receiveShadow=!0,a.castShadow=!0,i.add(a),a}function Ra(i,e=100){return new sc(i.map(t=>new ve(...t)),e)}function Tl(i){const e=new Set,t=new Set,n=new Set;i.traverse(s=>{s.geometry&&e.add(s.geometry),s.material&&t.add(s.material),s.isInstancedMesh&&s.dispose()}),e.forEach(s=>s.dispose()),t.forEach(s=>{for(const r of Object.values(s))r?.isTexture&&!r.userData.cached&&n.add(r);s.dispose()}),n.forEach(s=>s.dispose()),i.removeFromParent()}const wo=new Map;function Ef(i,e,t,n){if(!wo.has(i)){const r=new Uint8ClampedArray(e*t*4);n(r),wo.set(i,new Uint8Array(r.buffer))}const s=new Xs(wo.get(i),e,t,Un);return s.name=i,s.wrapS=s.wrapT=Fs,s.generateMipmaps=!0,s.anisotropy=4,s.minFilter=Nn,s.magFilter=rn,s.needsUpdate=!0,s}function $1(i){const n=i==="stone",s=i==="celadon";return Ef(i+" glaze",1024,256,r=>{let a=83929;const o=()=>(a=a*16807%2147483647)/2147483647,l=Float64Array.from({length:1024},(f,h)=>h/1024*Math.PI*2),c=l.map(f=>.7*Math.cos(f*4)),u=l.map(f=>Math.sin(f*18));for(let f=0;f<256;f++){const h=Math.cos(f*.047),d=Math.sin(f*.21);for(let m=0;m<1024;m++){const v=(f*1024+m)*4,g=l[m],p=Math.sin(g*7+h)*1.37,_=Math.sin(f*.86+p)*.42+Math.sin(f*.255+c[m]),y=Math.sin(g*23+d)*Math.cos(f*.25+u[m]),M=o()>(n?.983:s?.998:.994)?o()*.65:0,w=.91+(o()-.5)*(n?.23:s?.067:.151)+_*(n?.047:.024)+.057*y,x=s?.062*_:Math.max(0,.94-w)*.29;r[v]=(w-M*.76)*255,r[v+1]=(w-M*1.07-x)*255,r[v+2]=(w-M*1.44-x*1.85)*255,r[v+3]=255}}})}function Pr(i,e,t,n=0,s=0,r=.35){const a=Ef("soft contact",128,128,l=>{for(let c=0;c<16384;c++){const u=Math.hypot((c%128-63.5)/64,((c>>7)-63.5)/64),f=1-Yt.smoothstep(u,.39,1);l[c*4]=l[c*4+1]=l[c*4+2]=255,l[c*4+3]=255*f*f}}),o=zt(i,new Gi(e,t),new Kl({map:a,color:2365971,transparent:!0,depthWrite:!1,opacity:r}),n,33e-5,s);return o.castShadow=o.receiveShadow=!1,o.rotation.x=-Math.PI/2,o.raycast=()=>{},o}const Tf={basin:[.0134,.053],stone:[.016,.095],glass:[.016,.151],celadon:[.023,.18]};function Z1(i,e){const t=wf[i];for(let n=t.length-1;n>0;n--){const[s,r]=t[n],[a,o]=t[n-1];if(r<=e&&e<o)return Yt.lerp(s,a,(e-r)/(o-r))}return .03}function J1(i,e,t){return i==="glass"?1+.018*Math.cos(32*e)*Math.sin(t*16):1+.005*Math.sin(3*e)+.003*Math.sin(7*e)}function K1(i){const e=i==="basin"||i==="stone",t=wf[i],n=[t[0]];for(let h=1;h<t.length;h++){const[d,m]=t[h-1],[v,g]=t[h];for(const p of[.16,.84])n.push([d+p*(v-d),m+p*(g-m)])}n.push(t.at(-1));const s=i==="glass"?224:128,r=Ra(n,s),{position:a,uv:o}=r.attributes,l=new Float32Array(a.count*3);for(let h=0;h<a.count;h++){const d=a.getX(h),m=a.getZ(h),v=a.getY(h),g=Math.atan2(d,m),p=J1(i,g,v);a.setXYZ(h,d*p,v+(e?.0011*Math.sin(3*g)*v/.065:0),m*p*(i==="basin"?.75:1));const _=v/Tf[i][1],y=h%n.length>n.length*.49,M=i==="glass"?1:y&&e?.86:.72+.28*Yt.smoothstep(_,0,.64),b=y&&!e?.73:1;l.set([M*b,M*b*(.927+.073*M),M*b*(.835+.165*M)],h*3),o.setY(h,o.getY(h)*1.29)}r.setAttribute("color",new ni(l,3)),r.computeVertexNormals();const c=r.attributes.normal,u=Di(),f=Di();for(let h=0;h<n.length;h++){const d=h+n.length*s;u.fromBufferAttribute(c,h).add(f.fromBufferAttribute(c,d)).normalize(),c.setXYZ(h,u.x,u.y,u.z),c.setXYZ(d,u.x,u.y,u.z)}return r}function Q1(i,e,t){const n=$1(i),s=i==="stone",r=i==="celadon",a=new as({color:e,map:n,bumpMap:n,roughnessMap:n,bumpScale:s?.126:r?.031:.067,roughness:s?.84:r?.24:.335,clearcoat:s?.067:r?.72:.46,clearcoatRoughness:s?.37:r?.125:.18,vertexColors:!0,side:_n});return a.name=i,r||(a.onBeforeCompile=o=>{Object.assign(o.uniforms,t),o.vertexShader=`varying vec3 firedPoint; varying float upFace;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
firedPoint=position;upFace=normal.y;`),o.fragmentShader=`
      varying vec3 firedPoint;
      varying float upFace;
      uniform float waterLine,waterPresent;
      uniform vec2 waterEllipse;
      uniform float frogOffset;
      ${hc}
      `+o.fragmentShader.replace("#include <opaque_fragment>",`
      float below=waterPresent*smoothstep(0.,.002,waterLine-firedPoint.y);
      float floorDist=length(firedPoint.xz/max(waterEllipse,vec2(.001)));
      float cup=below*smoothstep(-.05,.63,upFace)*(1.-smoothstep(.992,1.03,floorDist));
      if(cup>.001){

        float depth=waterLine-firedPoint.y;
        vec4 surf=fieldAt(firedPoint.xz+depth*vec2(-.26,.37));
        // Converging rays brighten while diverging rays lose the same energy.
        float focus=clamp(surf.w*depth*.64,-.34,.48);
        float frog=length(firedPoint.xz-vec2(frogOffset,0.));
        float edge=1.-.19*smoothstep(.69,1.,floorDist);
        vec3 sun=reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(.002));
        float key=smoothstep(.1,.9,dot(sun,vec3(.29,.6,.11)));
        float foot=mix(.45,1.,smoothstep(.024,.055,frog));
        vec3 wet=vec3(.693,.78,.786)*edge*foot;
        outgoingLight*=mix(vec3(1.),wet*(1.+focus*key),cup);
      }
      #include <opaque_fragment>`)},a.customProgramCacheKey=()=>"stoneware-water"),a}function j1(i,e){const t=new as({color:i,transmission:.97,thickness:.009,ior:1.5,attenuationColor:12245193,attenuationDistance:.41,roughness:.037,clearcoat:.3,clearcoatRoughness:.035,transparent:!0,opacity:.945,depthWrite:!1,side:Oi,envMapIntensity:1.03});return t.name="Fluted glass",t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=`varying vec3 glassPoint;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
glassPoint=position;`),n.fragmentShader=`
      varying vec3 glassPoint;
      uniform float waterTime,waterLine,waterPresent;
      `+n.fragmentShader.replace("#include <transmission_fragment>",st.transmission_fragment.replace("material.thickness = thickness;","material.thickness = thickness + .043 * waterPresent * smoothstep(-.001,.002,waterLine-glassPoint.y);")).replace("#include <opaque_fragment>",`
      float waterMask=waterPresent*(1.-smoothstep(-.001,.001,glassPoint.y-waterLine));
      float meniscus=waterPresent*(1.-smoothstep(.0003,.0025,abs(glassPoint.y-waterLine)));
      float facing=abs(dot(normalize(vViewPosition),normal));
      float angle=atan(glassPoint.x,glassPoint.z)*32.;
      float flute=pow(.5+.5*cos(angle),4.);
      float grazing=pow(1.-facing,2.);
      vec3 r=reflect(-normalize(vViewPosition),normal);
      float strip=(1.-smoothstep(.012,.071,abs(abs(r.x)-.645)))*smoothstep(-.15,.45,r.y);
      float edge=1.-smoothstep(.019,.186,glassPoint.y);
      float base=smoothstep(.0001,.021,glassPoint.y);
      float bend=.965-.46*grazing-.17*flute*edge;
      vec3 absorb=mix(vec3(.91,.96,.99),vec3(.72,.91,.88),waterMask);
      outgoingLight*=absorb*bend*(.71+.29*base);
      outgoingLight+=vec3(1.,.965,.9)*(.14*flute+1.2*strip+meniscus*.34)*(.4+.6*facing);
      diffuseColor.a=clamp(.54+.43*grazing+waterMask*.22+meniscus*.35+.38*strip,.0,.96);
      #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"fluted-vase",t}function e_(i,e){const t=new Si({color:9135424,metalness:.76,roughness:.28}),n=new as({color:14988376,metalness:.76,roughness:.203,clearcoat:.22,clearcoatRoughness:.13});zt(i,Ra([[0,.013],[.033,.013],[.036,.015],[.036,.022],[.035,.024],[.033,.025],[0,.025]],64),t,e);const s=zt(i,new ks(.035,875e-6,6,64),n,e,.0233);s.rotation.x=Math.PI/2;const r=[];for(let c=-6;c<=6;c++){const u=c*.00485;for(let f=-6;f<=6;f++){const h=(f+c%2*.5)*.0056;h*h+u*u<.032*.032&&r.push([e+h,u])}}const a=Ra([[98e-5,0],[92e-5,.016],[72e-5,.023],[12e-5,.029],[0,.0294]],7),o=new Ql(a,n,r.length),l=new pt;r.forEach(([c,u],f)=>{l.makeRotationY(f*2.39),l.setPosition(c,.0245,u),o.setMatrixAt(f,l)}),o.castShadow=o.receiveShadow=!0,o.name="Brass kenzan",i.add(o)}function t_(i,e){const t=new Map,n=Di(0,1,0),s=Di(),r=Di(),a=Di(),o=new is(1,1.08,1,10);for(const c of e.stems){const u=c.kind==="bougainvillea",f=new Si({color:u?7950389:7900223,roughness:.38}),h=zt(i,o,f);h.userData.submerged=c.id,h.name="Submerged stem",h.scale.x=h.scale.z=(u?.0025:.0021)/e.size;const d=Di(...ts(e,c.id)).divideScalar(e.size),m=Di(.033*Math.sin(c.id),.017,.031*Math.cos(c.id));t.set(c.id,{stem:h,foot:m,tip:d}),l(c.id,1)}function l(c,u,f){const h=t.get(c);if(!h)return;const{stem:d}=h;d.visible=u>0,d.visible&&(f?s.copy(f).divideScalar(e.size):s.copy(h.tip),r.copy(h.tip).lerp(h.foot,Yt.clamp(u,0,1)),d.position.lerpVectors(r,s,.5),d.scale.y=a.subVectors(s,r).length(),d.quaternion.setFromUnitVectors(n,a.normalize()))}return l}function n_(i,e,t){const n=[],s=Array.from({length:6},()=>new Lt(0,0,0,0)),r={waterTime:{value:0},waterLine:{value:0},waterDepth:{value:0},waterEllipse:{value:new ve},waterPresent:{value:0},frogOffset:{value:e==="basin"?-.083:0},waveSources:{value:s},waveCount:{value:0}},a=Y1(i,r,e),[o,l]=Tf[e];function c(_){const y=Yt.lerp(o,l,_),M=Z1(e,y),b=e==="basin"?.75:1;return a.visible=_>.001,a.visible||(n.length=r.waveCount.value=0),a.scale.set(M*.998,M*b*.998,1),a.position.y=y,r.waterDepth.value=(y-o)*i.scale.x,r.waterLine.value=y,r.waterPresent.value=a.visible?1:0,r.waterEllipse.value.set(a.scale.x,a.scale.y),_}let u=0,f=0,h=0,d=0,m=0;function v(_,y=!1){const M=Number.isFinite(_)?Yt.clamp(_,0,1):0;y&&M===h||(h=M,u=f,d=0,m=y&&Math.abs(f-h)>1e-4?.38+Math.abs(f-h)*.53:0,m||(f=c(h)))}function g(_,y,M=!0){const b=Math.max(0,_);if(m>0){const w=!a.visible;if(d+=b,!M||d>=m)f=c(h),m=0;else{const x=Yt.smoothstep(d,0,m);f=c(Yt.lerp(u,h,x))}w&&M&&a.visible&&p(0,.019,.55)}r.waterTime.value=M?y:0,M||(n.length=0);for(const w of n)w.z+=b*.32,w.w*=Math.exp(-1.72*b);for(;n.length&&n[0].z>a.scale.x*2+.09;)n.shift();n.forEach((w,x)=>s[x].copy(w)),r.waveCount.value=n.length}function p(_=0,y=0,M=1){!a.visible||!Number.isFinite(_+y+M)||M<=0||(n.length===s.length&&n.shift(),n.push(new Lt(_,y,0,Yt.clamp(M,0,2))))}return v(t),{u:r,fill:v,water:{m:a,update:g,disturb:p,waves:n,get level(){return f}}}}function Xu(i){const e=new bn,t=i.vessel,n=t==="glass",s=t==="basin",r={basin:16774630,stone:11364683,celadon:9089440,glass:15924730},a=i.glaze||r[t];e.scale.setScalar(i.size);const{water:o,u:l,fill:c}=n_(e,t,i.water),u=n?j1(a,l):Q1(t,a,l),f=zt(e,K1(t),u);if(f.castShadow=!n,n){f.renderOrder=3;const p=zt(e,new ks(.0504,.0022,10,96),new as({color:7704713,roughness:.084,clearcoat:.46,transparent:!0,opacity:.57,depthWrite:!1}),0,.181,0);p.rotation.x=-Math.PI/2,p.castShadow=!1,p.renderOrder=4}const h=s?.61:t==="stone"?.39:n?.227:.194;Pr(e,h*1.18,h*(s?.89:1.18),0,n?.01:0,n?.227:.84);const d=s||t==="stone";d&&e_(e,l.frogOffset.value);const m=d?()=>{}:t_(e,i);let v=!1;function g(){v||(v=!0,Tl(e))}return{g:e,shell:f,water:o,fill:c,setInsertion:m,dispose:g}}const Eo=(...i)=>new H(...i);function i_(i){if(i.type==="stem"){const t=gt(i.length,.025,.13),n=new is(.0018,.0024,t,9);return n.rotateZ(Math.PI/2),new kt(n,new Si({color:i.stem.kind==="bougainvillea"?8410433:8098888,roughness:.78}))}const e=_a({...i.stem,lite:!1});try{const t=e.children[0].geometry,n=e.userData.parts||[],s=new Set([i.part]);for(let f=0;f<5;f++)for(const h of n)s.has(h.parent)&&s.add(h.id);const r=n.filter(f=>s.has(f.id)&&f.count>0);if(!r.length)return null;const a=new on,o=[],l=new Map,c=[];for(const{start:f,count:h}of r)for(let d=f*3;d<(f+h)*3;d++){const m=t.index.getX(d);l.has(m)||(l.set(m,c.length),c.push(m)),o.push(l.get(m))}for(const[f,h]of Object.entries(t.attributes)){const d=new Float32Array(c.length*h.itemSize);for(let m=0;m<c.length;m++)for(let v=0;v<h.itemSize;v++)d[m*h.itemSize+v]=h.array[c[m]*h.itemSize+v];a.setAttribute(f,new ni(d,h.itemSize))}a.setIndex(o),a.center();const u=new kt(a,Mf());return u.userData.shared=!0,u}finally{lr(e)}}function s_(i){const e=new Set(Array.from(i,n=>n.slot));let t=0;for(;e.has(t);)t++;return t}function r_(i,e){const t=new bn,n=new Map;t.name="Cuttings",i.add(t);let s=null;function r(c){const u=c.scraps||[];for(const[f,h]of n)u.find(d=>d.key===f&&JSON.stringify(d)===h.tag)||(h.m.removeFromParent(),h.m.geometry.dispose(),h.m.userData.shared?yf():h.m.material.dispose(),h.sh.removeFromParent(),h.sh.geometry.dispose(),h.sh.material.map.dispose(),h.sh.material.dispose(),n.delete(f));for(const f of u){if(n.has(f.key))continue;const h=i_(f);if(!h)continue;const d=f.key;h.castShadow=h.receiveShadow=!0,t.add(h);const m=["branch","bloom"].includes(f.type),v=m?.136:.082,g=Pr(t,v,v*.77,0,0,.18),p=new yn(-1.32+Math.sin(d*2)*.25,d*2.4,.28*Math.cos(d)),_=h.geometry.attributes.position,y=Eo();let M=0;for(let b=0;b<_.count;b++)M=Math.max(M,-y.fromBufferAttribute(_,b).applyEuler(p).y);n.set(d,{m:h,sh:g,slot:s_(n.values()),entry:{...f.stem,fragment:f.part},tag:JSON.stringify(f),reusable:m,rotation:p,base:M+.001,age:s&&e.motion?0:2,start:s||Eo(),duration:m?.54:.74})}s=null}function a(c,u,f){if(t.visible=e.view==="edit",!!t.visible)for(const[h,d]of n){d.age+=c;const m=e.motion?gt(d.age/d.duration,0,1):1,v=u?-.216+d.slot%4*.1:f.x-.12+d.slot%4*.086,g=u?d.slot<4?.123:.463:d.slot<4?.219:.261,p=Eo(v,d.base,g),_=1-Math.pow(1-m,1.7),y=Math.sin(Math.PI*m);d.m.position.copy(d.start).lerp(p,_),d.m.position.y=o(d.start.y,d.base,m)+y*.03,d.m.position.x+=y*.034*Math.sin(m*7+h),d.m.rotation.copy(d.rotation),d.m.rotation.x+=1.35*(1-m),d.m.rotation.z+=y*(d.reusable?.33:.99),d.sh.position.set(d.m.position.x,.0012,d.m.position.z),d.sh.material.opacity=m*.22}}function o(c,u,f){return(c-u)*(1-f*f)+u}function l(){return t.visible?Array.from(n,([c,u])=>({action:"scrap",key:c,entry:u.entry,object:u.m,reusable:u.reusable,label:u.reusable?"拾起 · 重新插入":"清理碎叶"})):[]}return{group:t,sync:r,update:a,targets:l,drop(c){s=c?.clone()||null}}}const ns=(...i)=>new H(...i),Ca=new Jt,a_=i=>Yt.clamp(i,0,1),Hn=i=>Yt.smoothstep(i,0,1),Al={basin:.056,stone:.106,glass:.048,celadon:.05},o_=i=>i==="glass"||i==="celadon";function l_(i,e,t,n,s){const r=ns().copy(e),a=t.clone();a.y+=Al[n]*s;const o=i.closestPointToPoint(a,ns()),l=r.lengthSq()-o.distanceToSquared(a),c=o.clone(),u=Math.sqrt(Math.max(0,l)),f=Yt.clamp(r.dot(i.direction)/.04,-1,1);c.addScaledVector(i.direction,f*u);const h=c.clone().sub(a).normalize(),d=new Jt().setFromUnitVectors(r.clone().normalize(),h),m=Ca.angleTo(d);m>.53&&d.slerp(Ca,1-.53/m);const v=r.applyQuaternion(d),g=c.sub(v);if(l<0||m>.53){const p=a.y+v.y,_=Yt.smoothstep(-i.direction.y,.05,.22),y=Yt.clamp((p-(g.y+v.y))/Math.min(-.05,i.direction.y),-.27,.27);g.addScaledVector(i.direction,y*_)}return{position:g,rotation:d,scale:1}}function c_(i,e,t,n,s=null){const r=o_(t),a=i.x<0?-1:1,o=ns().copy(i),l=e.clone().add(ns(.014*a,Al[t]*n,.019)),c=!!s?.isVector3;let u=s;if(c){const f=ns(.68,.075,-.72).normalize().applyAxisAngle(ns(0,1,0),-(s.yaw||0)),h=new Jt().setFromUnitVectors(o.clone().normalize(),f),d=Math.min(.52,.105/o.length());u={position:s.clone().addScaledVector(f,-o.length()*d),rotation:h,scale:d}}else s||(u={position:l,rotation:new Jt().setFromEuler(new yn(.045,.08,-a*.07)),scale:1});return{start:u,root:e.clone(),height:Al[t]*n,tall:r,size:n,id:i.id,side:a,page:c,offAxis:Math.hypot(u.position.x-e.x,u.position.z-e.z)>(r?.018:.076)*n,duration:c?.59:r?.51:s?.38:.43,age:0,wet:!1,seated:!1}}function u_(i,e,t,n=!0){const{start:s,root:r,page:a,tall:o,side:l,height:c,size:u}=i,f=n?a_(e/i.duration):1,h=a?.73:.62,d=i.offAxis||a,m=Hn(d?(f-(a?0:.09))/(o?h-.13:.56):o?f/h:f),v=Yt.lerp(s.scale,1,Hn(f/.61)),g=s.position.clone().lerp(r,m),p=s.rotation.clone().slerp(Ca,Hn(a?f/.69:f)),_=o?Hn((f-h)/(1-h)):1;if(d){const w=c+(o?.003:.018),x=Hn(f/(a?.45:.25)),S=Hn(o?(f-(h-.29))/.29:(f-.57)/.43);g.y=Yt.lerp(s.position.y,r.y+w,x)-w*S,p.premultiply(new Jt().setFromEuler(new yn(.075,0,l*.085)).slerp(Ca,1-Math.sin(Math.PI*f)))}else p.premultiply(new Jt().setFromEuler(new yn(.025*Math.sin(Math.PI*f),0,0)));f===1&&(g.copy(r),p.identity());let y=g;if(o){const w=ns(.033*Math.sin(i.id),.017,.031*Math.cos(i.id)).multiplyScalar(u);y=r.clone().lerp(w,_)}let M=null;n&&!i.wet&&!i.seated&&t!=null&&(!d||f>(o?h:.57))&&y.y<=t&&(i.wet=!0,M=y.clone().divideScalar(u));const b=f>=1&&!i.seated;return b&&(i.seated=!0),{position:g,rotation:p,scale:v,progress:_,wet:M,seat:b,done:f>=1}}function h_(i,e){const t=i.attributes.position,n=t.array,s=n.slice(),r=new Float32Array(t.count),a=1/(.88*(e.x**2+e.y**2+e.z**2)||1);for(let o=0,l=0;o<t.count;o++,l+=3)r[o]=Hn((n[l]*e.x+n[l+1]*e.y+n[l+2]*e.z)*a);return(o,l)=>{for(let c=0,u=0;c<t.count;c++,u+=3)n[u]=s[u]+o*r[c],n[u+2]=s[u+2]+l*r[c];t.needsUpdate=!0}}class f_ extends Ea{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Yn;e.deleteAttribute("uv");const t=new Si({side:Mn}),n=new Si,s=new v0(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new kt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Ql(e,n,6),o=new Kt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const l=new kt(e,As(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new kt(e,As(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new kt(e,As(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const f=new kt(e,As(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const h=new kt(e,As(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const d=new kt(e,As(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function As(i){return new c0({color:0,emissive:16777215,emissiveIntensity:i})}function d_(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}const Qi=(i,e,t)=>Math.min(t,Math.max(e,i));function fc(i,e){const t=new Xs(i,e,e,Un);return t.wrapS=t.wrapT=Fs,t.magFilter=rn,t.minFilter=Nn,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t}function qu(i,e,t){const n=new Float32Array(i*i),s=new Uint16Array(i),r=new Uint16Array(i),a=new Float64Array(i);for(const[o,l,c]of t){const u=Float32Array.from({length:o*l},()=>e()*2-1);for(let f=0;f<i;f++){const h=f/i*o,d=Math.floor(h),m=h-d;s[f]=d,r[f]=(d+1)%o,a[f]=m*m*(3-2*m)}for(let f=0;f<i;f++){const h=f/i*l,d=Math.floor(h),m=d*o,v=(d+1)%l*o,g=h-d,p=g*g*(3-2*g);for(let _=0;_<i;_++){const y=s[_],M=r[_],b=a[_],w=u[m+y]+(u[m+M]-u[m+y])*b,x=u[v+y]+(u[v+M]-u[v+y])*b;n[i*f+_]+=(w+(x-w)*p)*c}}}return n}function Yu(i,e){const t=i==="oak",n=t?512:768,s=new Uint8Array(n*n*4),r=qu(n,e,t?[[3,4,.8],[4,9,.22],[5,60,.1],[8,153,.06]]:[[5,7,.63],[14,17,.42],[38,61,.24],[91,115,.14],[224,247,.12]]),a=t?qu(n,e,[[5,85,1],[18,378,.72]]):null;for(let o=0;o<r.length;o++){const l=r[o],c=o%n,u=Math.floor(o/n),f=e()-.5;let h;if(t){const d=Math.sin(2*Math.PI*28*u/n+8*l+Math.cos(6*Math.PI*c/n));h=.828-.12*Math.pow(.5+.5*d,5)+.116*l+.127*a[o]+.059*f}else if(i==="limestone"){const d=Math.pow(Math.max(0,1-Math.abs(.05+l)*5.2),4),m=e()>.966-Math.max(0,l)*.069?e()*.57:0,v=.9+.153*l+.161*f,g=d*.132+m+.056*Math.max(0,l);s[o*4]=Qi((v-g*.83)*255,0,255),s[o*4+1]=Qi((v-g*1.27)*255,0,255),s[o*4+2]=Qi((v-g*1.54)*255,0,255),s[o*4+3]=255;continue}else{const d=Math.pow(Math.max(0,1-Math.abs(l+.04)*8),6),m=e()>.99?.43*e():0;h=.91+.116*l+.131*f-.075*d-m}s[o*4]=Qi(h*255,0,255),s[o*4+1]=Qi((h+(h-.91)*.16)*255,0,255),s[o*4+2]=Qi((h+(h-.91)*.31)*255,0,255),s[o*4+3]=255}return fc(s,n)}function p_(i){const t=new Uint8Array(262144),n=(o,l,c,u,f,h)=>{const d=Math.ceil(Math.max(u,f)),m=Math.cos(c),v=Math.sin(c);for(let g=-d;g<=d;g++)for(let p=-d;p<=d;p++){const _=(g*m-p*v)/u,y=(p*m+g*v)/f,M=_*_+y*y;if(M>1)continue;const b=(Math.floor(l+p)+512*3)%512*512+(Math.floor(o+g)+512*3)%512,w=h*Qi((1-M)*2.1,0,1);t[b]=Math.max(t[b],w)}};for(let o=0;o<8;o++){let l=i()*512,c=i()*512,u=i()*Math.PI*2;for(let f=0;f<8;f++){u+=(i()-.5)*.7;const h=27*Math.cos(u),d=27*Math.sin(u);n(l+h*.5,c+d*.5,-u,25,4-f*.25,144),l+=h,c+=d;for(let m=0;m<6;m++){const v=i()*Math.PI*2,g=14+i()*43;n(l+g*Math.cos(v),c+g*Math.sin(v),-v+i()*.42,10+i()*20,6+i()*5,65+i()*189)}}}const s=new Uint8Array(512*512*4),r=new Uint8Array(512*512),a=511;for(let o=0;o<512;o++){const l=o*512;let c=0;for(let u=-4;u<=4;u++)c+=t[l+(u&a)];for(let u=0;u<512;u++)r[l+u]=c/9,c+=t[l+(u+5&a)]-t[l+(u-4&a)]}for(let o=0;o<512;o++){let l=0;for(let c=-4;c<=4;c++)l+=r[(c&a)*512+o];for(let c=0;c<512;c++){const u=(c*512+o)*4;s[u]=s[u+1]=s[u+2]=l/9,s[u+3]=255,l+=r[(c+5&a)*512+o]-r[(c-4&a)*512+o]}}return fc(s,512)}function m_(){const e=new Uint8Array(16384);for(let t=0;t<e.length/4;t++){const n=(t%64+.5)/64*2-1,s=(Math.floor(t/64)+.5)/64*2-1;e[t*4+3]=Math.pow(Math.max(0,1-(n*n+s*s)),2.5)*255}return fc(e,64)}function g_({closeup:i=!1}={}){const e=d_(376),t=Yu(i?"limestone":"stone",e),n=Yu("oak",e),s=m_(),r=p_(e),a=(u,f=.77,h={})=>new Si({color:u,roughness:f,...h}),o={foliageMap:{value:r},shadowClock:{value:0},leafStrength:{value:.38},passage:{value:0},air:{value:.1}},l=(u,f,h=.78,d=.02)=>{const m=a(u,h,{map:f,bumpMap:f,bumpScale:d});return m.onBeforeCompile=v=>{Object.assign(v.uniforms,o),v.vertexShader=`varying vec3 sunPoint;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
sunPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),v.fragmentShader=`uniform sampler2D foliageMap; varying vec3 sunPoint; uniform float shadowClock,leafStrength,passage,air;
`+v.fragmentShader.replace("#include <opaque_fragment>",i?`
          vec2 p=sunPoint.xz;
          float breeze=sin(shadowClock*.79+p.x*4.-p.y*3.)*.025*air;
          vec2 uv=p*vec2(.625,.51)+vec2(.195+passage+breeze,.29+breeze*.4+.27*passage);
          float nearTree=texture2D(foliageMap,uv,.59+smoothstep(.31,.88,-p.y)*1.41).r;
          float farTree=texture2D(foliageMap,uv*.64+vec2(-.17,.28),2.18).r;
          // Keep the work clear in the centre. Diffuse the projected
          // canopy towards the back where it is further from the stone.
          float edge=smoothstep(.28,.72,length(vec2(p.x-.055,(p.y-.01)*.97)));
          float cluster=.57+.4*cos(p.x*5.7+p.y*7.9+.8);
          float mask=mix(.081,.79,edge)*(.67*nearTree+.61*farTree*cluster);
          float veil=.166*smoothstep(.27,.73,abs(p.x-.16*p.y))+.165*smoothstep(.22,1.,-p.y);
          outgoingLight*=(1.-veil)*(1.-min(vec3(.69),leafStrength*mask*vec3(1.14,1.06,.94)));
          #include <opaque_fragment>`:`
        vec2 p=(sunPoint.xz+vec2(.93,.4)*sunPoint.y)*.47;
        float drift=sin(p.x*6.+p.y*2.+shadowClock*.9)*.021*air;
        p+=vec2(passage+drift,.15*passage+drift*.55);
        float tree=texture2D(foliageMap,p).r;
        float sides=smoothstep(.08,1.45,abs(sunPoint.x)+abs(sunPoint.y)*.62);
        float softness=smoothstep(-1.96,-.78,sunPoint.z);
        float dim=leafStrength*tree*mix(.142,.87,sides)*mix(.22,1.,softness);
        float floorEdges=smoothstep(-.78,-.51,sunPoint.y);
        float edgeDistance=min(2.73-abs(sunPoint.x),min(sunPoint.z+1.65,3.65-sunPoint.z));
        float bounce=mix(.77,1.,smoothstep(0.,.33,edgeDistance)+floorEdges*(1.-smoothstep(0.,.33,edgeDistance)));
        float falloff=1.-.28*smoothstep(.07,1.3,-sunPoint.z)*smoothstep(-.5,.3,sunPoint.y+.52);
        float tableLight=1.-.125*smoothstep(.16,.98,sunPoint.x);
        float timberShadow=1.-.26*smoothstep(1.79,2.4,sunPoint.x)*smoothstep(-.6,-.1,sunPoint.y);
        float floorShade=1.-.35*(1.-floorEdges)*smoothstep(-2.04,.44,sunPoint.x);
        outgoingLight*= (1.-dim*vec3(1.,.91,.78))*bounce*falloff*tableLight*timberShadow*floorShade;
        #include <opaque_fragment>`)},m.customProgramCacheKey=()=>i?"worktop-foliage-shadow":"atelier-foliage-shadow-4",m},c={workStone:l(i?15918041:14866635,t,.69,i?.041:.005),plaster:l(15853788,t,.84,.017),floor:l(15392718,t,.79,.012),timber:l(14267786,n,.62,.005),driftwood:l(13543551,n,.67,.009),dark:a(6898473,.72,{map:n}),white:a(16249835),sage:a(9015933,.68,{map:n}),copper:a(12884323,.26,{metalness:.84}),bronze:a(7951415,.29,{metalness:.67}),trim:a(10722697,.28,{metalness:.54}),clay:l(12086094,t,.87,.048),bark:l(6770491,n,.93,.18),earth:l(5848619,t,.95,.34),pot:a(15525335,.26,{map:t}),jade:a(9217177,.25,{map:t}),porcelain:a(16184814,.18),gravel:a(12236191,.9,{map:t,bumpMap:t,bumpScale:.038}),lake:a(7970468,.33,{metalness:.2}),water:a(7837848,.08,{metalness:.35}),contact:new Kl({map:s,transparent:!0,opacity:.302,depthWrite:!1}),pane:a(14148845,.11,{transparent:!0,opacity:.08,depthWrite:!1,side:_n,metalness:.58}),leaf:a(7373116,.83,{side:_n}),wood:a(12291936,.7,{map:n}),beam:a(8280375,.68,{map:n}),lamp:a(16773592,.38,{emissive:16761717,emissiveIntensity:.32})};return c.pane.forceSinglePass=!0,{m:c,uniforms:o,stone:t,oak:n,dispose(){for(const u of Object.values(c))u.dispose();for(const u of[t,n,s,r])u.dispose()}}}const v_={sun:0,cloud:.37,overcast:.8,rain:.86,storm:.98,snow:.65};function x_(i){const e=g_({closeup:!0}),t=new vu;t.name="Window",t.castShadow=!0;const n=t.shadow;Object.assign(n.camera,{left:-.94,right:.94,top:1.08,bottom:-.96,near:.14,far:6}),n.camera.updateProjectionMatrix(),n.bias=-55e-6,n.normalBias=45e-5;const s=new vu(16774378,.35);s.position.set(-1.6,.7,.85);const r=new m0(16776439,16768707,.6),a={backdrop:i.background,ibl:i.environmentIntensity},o=new je(16777215);i.background=o;const l=new i0({opacity:.27,color:5064001}),c=new kt(new Gi(12,12),e.m.workStone);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,i.add(t,t.target,s,r,c),e.stone.repeat.set(15,15),e.oak.repeat.set(5.6,9.6);const u=new je,{uniforms:f}=e;function h(d,m,v){const g=v?1:gt(Math.sin((d.hour-5.8)*Math.PI/13),0,1),p=v?0:v_[d.weather]||0,_=1-g,y=(d.hour-9)*.194;t.position.set(v?-.74:.43-1.63*Math.sin(y),v?2.45:1.27+g*1.35,v?-1.33:-.55-.21*Math.cos(y)),t.color.setHex(v?16775147:16773343).lerp(u.setHex(16756592),_*.92).lerp(u.setHex(13688831),p*.68),t.intensity=v?3.33:(1.43+g*3.98)*(1-p*.88),s.intensity=v?.66:.24+g*.11+p*.42,s.color.setHex(v?16777213:16773340).lerp(u.setHex(14806265),p),r.color.setHex(16448767).lerp(u.setHex(7899310),_*.82+p*.1),r.intensity=v?.81:.38+g*.28+p*.66,i.environmentIntensity=v?.32:.18+g*.12+p*.14,c.material=v?l:d.theme==="glass"?e.m.workStone:d.theme==="court"?e.m.timber:e.m.driftwood,f.shadowClock.value=d.motion?m:0,f.air.value=d.wind,f.passage.value=(d.hour-9)*.092,f.leafStrength.value=(1-p)*(.24+g*.865);const M=d.quality<=1?1024:2048;n.radius=(v?2.91:2.67+p*2.11)*M/2048,n.mapSize.x!==M&&(n.map?.dispose(),n.map=null,n.mapSize.set(M,M))}return h.dispose=()=>{i.remove(c,r,s,t,t.target),i.background===o&&(i.background=a.backdrop),i.environmentIntensity=a.ibl,c.geometry.dispose(),l.dispose(),n.dispose(),e.dispose()},h}const Oy=-.78,__={table:{pos:[1.18,.78,1.65],look:[-.22,.24,0]},garden:{pos:[-4.86,.78,2.23],look:[-5.49,-.045,.15]},rack:{pos:[.83,.78,2.1],look:[2.5,.49,2.1]},vases:{pos:[.64,.78,.89],look:[2.5,.76,.62]},sink:{pos:[1.36,.78,-.8],look:[2.5,.15,-.8]},display:{pos:[-.6,.78,1.82],look:[-.6,.25,3.28]},window:{pos:[-1.45,.78,.02],look:[-2.75,.56,.02]}};function Li(i,e,t,n,s){const{x:r,z:a}=i;if(r<=e||r>=t||a<=n||a>=s)return;const o=Math.min(r-e,t-r,a-n,s-a);o===r-e?i.x=e:o===t-r?i.x=t:o===a-n?i.z=n:i.z=s}function zy(i){i.x=Math.min(2.56,Math.max(-8.01,i.x));const e=i.x>-2.75;i.z=e?Math.min(3.41,Math.max(-1.36,i.z)):Math.min(4.31,Math.max(-2.61,i.z)),Li(i,-3.01,-2.47,-6,1.06),Li(i,-3.01,-2.47,2.54,6),e&&Li(i,-3.25,-1.33,-6,-.976),Li(i,-1.21,1.21,-.685,.685),Li(i,2.01,3.8,-2,3.03),Li(i,-1.63,.43,2.795,4.4);for(const t of[.16,3.4])Li(i,-7.37,-3.54,t-.595,t+.595);for(const[t,n]of M_)Li(i,t-.4,t+.4,n-.4,n+.4);return i}const M_=[[-4.2,-1.95],[-6.4,-1.7],[-7.6,.15],[-7.65,3.61]];function y_(i,e,t,n){const s=e/.228,r=.016*Math.sin(Math.sqrt(s)*Math.PI)-e*.011,a=n*n*(3-2*n),o=Math.sin(Math.PI*a),l=Math.PI*a+o*(.32-.62*s+t*1.42);return{x:i*e*Math.cos(l),y:.026+r+Math.sin(l)*e+o*s*(1-s)*.035}}const nr=new H;function Dn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;nr.copy(e),nr[n]=0,nr.normalize();const c=.5*a/(a+o),u=1-nr.angleTo(i)/l;return Math.sign(nr[t])===1?u*c:o/(a+o)+c+c*(1-u)}class dc extends Yn{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,v=new H,g=.5/a;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*r,f[p+1]=u.y*Math.sign(l.y)+c.y*r,f[p+2]=u.z*Math.sign(l.z)+c.z*r,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/m)){case 0:v.set(1,0,0),d[_+0]=Dn(v,c,"z","y",r,n),d[_+1]=1-Dn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[_+0]=1-Dn(v,c,"z","y",r,n),d[_+1]=1-Dn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[_+0]=1-Dn(v,c,"x","z",r,e),d[_+1]=Dn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-Dn(v,c,"x","z",r,e),d[_+1]=1-Dn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-Dn(v,c,"x","y",r,e),d[_+1]=1-Dn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[_+0]=Dn(v,c,"x","y",r,e),d[_+1]=1-Dn(v,c,"y","x",r,t);break}}static fromJSON(e){return new dc(e.width,e.height,e.depth,e.segments,e.radius)}}const Fi=(i,e=.7,t=0)=>new Si({color:i,roughness:e,metalness:t}),Af=(...i)=>new H(...i),cs=os.filter(i=>i!=="grass").map(i=>({kind:i,name:Mi[i],photo:globalThis.HANA_FILES?.[i]||"./photos/"+i+".webp"}));function S_({entry:i,object:e,uv:t}){if(i.cut||!t)return i;const n=e.material.map.image,s=t.x*n.width,r=(1-t.y)*n.height,a=document.createElement("canvas");a.width=a.height=144;const o=a.getContext("2d");o.drawImage(n,s-90,r-90,180,180,0,0,144,144);const l=o.createRadialGradient(72,72,27,72,72,72);l.addColorStop(0,"#000"),l.addColorStop(1,"#0000"),o.globalCompositeOperation="destination-in",o.fillStyle=l,o.fillRect(0,0,144,144);const c={...i,cut:a.toDataURL()};if(i.kind==="poppy"){const u=o.getImageData(56,56,32,32).data;let f=0,h=0,d=0,m=0;for(let v=0;v<u.length;v+=4){const[g,p,_]=u.subarray(v,v+3);g>160&&g>p*.96&&g>_*1.1&&(f+=g,h+=p,d+=_,m++)}m>85&&(c.color="#"+[f,h,d].map(v=>Math.round(v/m).toString(16).padStart(2,"0")).join(""))}return c}function b_(i,e){const t=document.createElement("canvas");t.width=768,t.height=1024;const n=t.getContext("2d"),s=n.createLinearGradient(0,0,768,0);["#786658","#e2d5be","#fff6e7","#faf2e6","#fff8ef","#e7dbc6"].forEach((l,c)=>s.addColorStop(e===0?1-[0,.033,.14,.56,.93,1][c]:[0,.033,.14,.56,.93,1][c],l)),n.fillStyle=s,n.fillRect(0,0,768,1024);let r=234;for(let l=0;l<5e4;l++)r=r*16807%2147483647,n.fillStyle=l%2?"#8e7a5912":"#fffcf329",n.fillRect(r%768,r%1021,2,1);const a=new Ep(t);a.anisotropy=8,a.colorSpace=Sn;const o=new Image;return o.onload=()=>{const l=e===0?67:93;n.shadowColor="#38271d8c",n.shadowBlur=13,n.shadowOffsetY=9,n.fillStyle="#fffcf8",n.fillRect(l,82,608,836),n.shadowColor="transparent";const c=Math.min(o.width/564,o.height/705);n.drawImage(o,(o.width-c*564)/2,(o.height-c*705)/2,c*564,c*705,l+22,104,564,705),n.fillStyle="#574c40",n.font='52px "Songti SC",SimSun,serif',n.textAlign="center",n.fillText(i.name.slice(0,12),l+304,878,546),n.fillStyle="#9b7648",n.font="italic 28px Georgia,serif",n.fillText(i.id?"Hana  /  Collection":"Hana   ·   "+i.kind[0].toUpperCase()+i.kind.slice(1),l+304,970),n.strokeStyle="#855f338c",n.lineWidth=3;for(const d of[40,567])n.beginPath(),n.moveTo(l+d-25,862),n.lineTo(l+d+25,862),n.stroke();const u=e===0?l:l+608,f=e===0?1:-1,h=n.createLinearGradient(u,918,u+f*34,884);h.addColorStop(0,"#765b39"),h.addColorStop(.55,"#e5dace"),h.addColorStop(.69,"#fffefd"),h.addColorStop(1,"#fffefd00"),n.fillStyle=h,n.fillRect(u,874,f*44,44),a.needsUpdate=!0},o.src=i.photo,a}function w_(i){const e=new Gi(.228,.306,40,10);return Rf(e,i,0),e}function Rf(i,e,t){const{position:n,uv:s}=i.attributes;for(let r=0;r<n.count;r++){const a=e>0?s.getX(r):1-s.getX(r),o=(.5-s.getY(r))*.306,l=y_(e,a*.228,o,t);n.setXYZ(r,l.x,l.y+.004*Math.pow(a,5)*Math.pow(o/.153,4),o)}n.needsUpdate=!0,i.computeVertexNormals(),i.computeBoundingSphere()}function E_(i){const e=Fi("#795039",.94),t=Fi("#ab8152",.38,.47);zt(i,new dc(.48,.009,.324,3,.004),e,0,.005);const n=new Ql(new Yn(.227,.0019,.308),Fi("#fffdf6"),12);for(let o=0;o<12;o++){const l=o<6?-1:1,c=o%6;n.setMatrixAt(o,new pt().makeTranslation(l*(.115+7e-4*Math.sin(o)),.011+c*.0024,6e-4*Math.cos(o))),n.setColorAt(o,new je(c%2?"#e5d6c0":"#cebea6"))}n.receiveShadow=!0,i.add(n);for(const o of[-1,1])zt(i,new Yn(.221,.001,.0016),t,o*.122,.0096,.157).castShadow=!1,zt(i,new Yn(.0012,.001,.307),t,o*.235,.0096).castShadow=!1;const s=new Gi(.014,.09,5,16),{position:r,uv:a}=s.attributes;for(let o=0;o<r.count;o++){const l=1-a.getY(o);r.setXYZ(o,r.getX(o)+l*l*.027,.015-.012*Math.pow(Math.max(l-.38,0)/.62,.84),.12+l*.09-.006*(1-2*Math.abs(.5-a.getX(o)))*Math.pow(l,15))}s.computeVertexNormals(),zt(i,s,Fi("#874531",.43)),Pr(i,.64,.45)}function T_(i){const e=new bn;i.add(e),E_(e);const t=[0,1].map(r=>zt(e,w_(r*2-1),Fi("#fffdfb")));let n=null;function s(r,a=0){if(n&&Tl(n),n=null,a){const o=t[a===1?1:0],l=o.material.clone();l.map=o.material.map.clone(),l.side=_n,n=zt(e,o.geometry.clone(),l),n.position.y=.0012,n.userData={time:0,dir:a}}t.forEach((o,l)=>{const c=r[l]||r[0];o.userData.entry=c,o.material.map?.dispose(),o.material.map=b_(c,l),o.material.needsUpdate=!0})}return s([cs[0],cs[1]]),{group:e,pages:t,show:s,update(r,a=!0){if(!n)return;const o=n.userData;if(o.time+=a?r/.62:1,o.time>=1){Tl(n),n=null;return}if(!o.reversed&&o.time>.51){o.reversed=!0,n.material.map.dispose();const l=t[o.dir===1?0:1].material.map;n.material.map=l.clone(),n.material.map.repeat.x=-1,n.material.map.offset.x=1,n.material.map.needsUpdate=!0}Rf(n.geometry,o.dir,o.time)}}}function To(i,e,t=24){return new ac(new nc(i.map(n=>Af(...n))),t,e,10)}function A_(i){const e=new bn,t=new bn;i.add(e,t);const n=Fi("#956845",.27,.83),s=Fi("#a0a29d",.19,.94),r=new Uint8Array(16384*4);for(let v=0;v<128;v++)for(let g=0;g<128;g++){const p=221+Math.round(Math.sin(41*v+Math.sin(g/45))*15+Math.sin(v*5.1)*10);r.set([p,p,p,255],(g+v*128)*4)}const a=new Xs(r,128,128);a.wrapS=a.wrapT=Fs,a.repeat.set(4,9),a.generateMipmaps=!0,a.minFilter=Nn,a.needsUpdate=!0,s.roughnessMap=a,s.envMapIntensity=1.35,n.envMapIntensity=1.2;let o=[];for(const v of[-1,1]){const g=new bn;e.add(g),o.push(g);const p=zt(g,new ks(.022,.0028,10,44),n,.059,.005,.017*v);p.rotation.x=-Math.PI/2,p.scale.x=1.46,p.scale.y=.72,zt(g,To([[0,.006,0],[.022,.006,.008*v],[.035,.006,.005*v],[.062,.005,.002*v]],.0037),n);const _=new Xh;_.moveTo(-.008,.002*v),_.lineTo(-.083,-.004*v),_.quadraticCurveTo(-.047,-.011*v,-.004,-.007*v),_.lineTo(.006,0),_.closePath();const y=zt(g,new ic(_,{depth:.0018,bevelSize:4e-4,bevelThickness:45e-5,bevelSegments:2}),s,0,.005+v*.0014,0);y.rotation.x=-Math.PI/2}zt(e,new is(.005,.005,.011,20),n,0,.007),e.rotation.y=-.33,zt(e,new is(.003,.003,.0015,20),s,0,.013),zt(e,new Yn(.005,25e-5,7e-4),Fi(3615521),0,.01385);const l=Pr(e,.218,.085,.01,0,.23),c=new as({color:"#b1c3b0",roughness:.32,clearcoat:.6});zt(t,Ra([[0,0],[.063,0],[.073,.012],[.071,.11],[.065,.13],[.04,.138],[.037,.144],[.033,.144],[.031,.136],[0,.127]]),c),zt(t,To([[-.053,.032,0],[-.102,.073,0],[-.138,.127,0],[-.195,.162,0]],.009),n),zt(t,To([[.05,.127,0],[.111,.141,0],[.136,.088,0],[.112,.026,0],[.068,.018,0]],.006),c);const u=zt(t,new ks(.036,.002,10,64),n,0,.144);u.rotation.x=-Math.PI/2;const f=Pr(t,.225,.225),h=zt(t,new is(.003,.004,.26,10),new as({color:"#cfeef4",transparent:!0,opacity:.6,clearcoat:1}));h.visible=!1;let d=0,m=0;return{sc:e,can:t,contact:l,grip:0,pour(){d=1.9},clip(){m=.275},update(v,g,p,_,y,M=!0){v=Math.max(0,v),m=M?Math.max(0,m-v):0,o.forEach((N,F)=>{N.rotation.y=(F===0?-1:1)*(this.grip>0?.04+this.grip*.245*(1-Math.max(0,1-Math.abs(.203-m)/.114)):.046+.22*Math.sin(m*Math.PI/.275))}),d=M?Math.max(0,d-v):0;const b=Math.min(1,(1.9-d)*2,d*2),w=b*b*(3-2*b);f.visible=w<.02;const x=.84,S=Math.cos(x),R=Math.sin(x),T=.192,P=Af(_.x+.195*S+.162*R,y+T+.195*R-.162*S,_.z);t.position.copy(g).lerp(P,w),t.rotation.z=w*.84,t.scale.setScalar(p?.68+.32*w:1),h.visible=w===1,h.scale.y=T/.26,h.position.set(-.195-T*R/2,.162-T*S/2,0),h.rotation.z=-x}}}const Nt=(...i)=>new H(...i),R_=()=>new yn(0,0,0,"YXZ"),C_={table:"工作台",garden:"花园",rack:"花材架",vases:"花器架",sink:"水池",window:"窗边",display:"展台"};function P_(i,e,t,n){const s=Math.sin(n),r=Math.cos(n),a=e*s-t*r,o=e*r+t*s;return Math.max(i,2*(Math.tan(17*Math.PI/180)*a+o/.78))}function L_(i,e){const t=new p1({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});t.outputColorSpace=Sn,t.toneMapping=Bl,t.shadowMap.enabled=!0,t.shadowMap.type=cr;const n=new Tr(t),s=new f_,r=n.fromScene(s,.025).texture;n.dispose(),s.dispose();const a=new Ea,o=new Ea;a.environment=o.environment=r,a.environmentIntensity=.4;const l=x_(o),c=new bn,u=new bn;c.add(u),o.add(c);const f=T_(c),h=A_(c),d=new Rn(35,1,.02,70);d.rotation.order="YXZ";const m=y1(h,d,i,e),v=r_(c,e),g=Nt(),p=Nt(),_=new M0,y=new Map,M=new Set,b=Nt(),w=R_(),x={yaw:0,pitch:.57,zoom:1,panX:0,panY:0,auto:0},S={exposure:1,focus:.3,aperture:0,bg:"room",fov:37};let R,T,P,N=o,F,L,O=!1,W=0,C=!1,z=0,U=0,q=.45,B=.31,ee=1,fe=1,Y=0,ue=!0,le=null,Le=!1,me=null;function Ue(D=!1){!e.motion||e.view==="room"||!Y||(me={start:U,placing:D,eye:d.position.clone(),rotation:d.quaternion.clone()})}function at(D){Le=D,D?me=null:Ue()}function Oe(D="table"){const{pos:X,look:K}=__[D];return b.fromArray(X),w.setFromQuaternion(new Jt().setFromRotationMatrix(new pt().lookAt(b,Nt(...K),Nt(0,1,0))),"YXZ"),D}Oe();async function qe(){return T||(T=ch(()=>import("./room-C12ByhN2.js"),[],import.meta.url).then(D=>R=D.createRoom(a)).catch(D=>{throw T=null,D})),T}function Ye(D){if(P&&(P.plants.forEach(lr),P.pot.dispose(),P.parent.removeFromParent(),P=null),!D||!R)return;const X=new bn,K=Xu(D);X.add(K.g),X.position.copy(R.displaySpot),X.rotation.y=Math.PI,a.add(X);const de=D.stems.map(ne=>{const he=_a({...ne,lite:!0});return he.position.fromArray(ts(D,ne.id)),X.add(he),he});P={parent:X,plants:de,pot:K}}function se(D){if(Le)return;const X=ee/fe;O=X<.93;const K=e.view==="room",de=e.view==="edit",ne=K||e.view==="photo"&&S.bg==="room";N=ne&&R?a:o,c.parent!==N&&N.add(c);const he=de;f.group.visible=h.sc.visible=h.can.visible=de&&ue||K;const xe=Math.min(1.08,X/1.35);if(O&&de?(u.position.set(0,0,-.085),f.group.position.set(-.045,0,.273),f.group.scale.setScalar(.75),f.group.rotation.y=.045,g.set(.205,0,.287),h.sc.scale.setScalar(.64),p.set(.228,0,.122)):(u.position.set(he?.134*xe:0,0,0),f.group.position.set(he?-.331*xe:-.59,0,.099),f.group.scale.setScalar(he?Math.min(.89,xe*.91):1),f.group.rotation.y=.16,g.set(he?.423*xe:.57,0,.203),h.sc.scale.setScalar(.94),p.set(he?.538*xe:.748,0,-.255)),K)d.position.copy(b),d.rotation.copy(w),d.fov=O?72:48;else{const oe=e.view==="photo";e.view;const Re=D?.vessel==="glass"||D?.vessel==="celadon",Je=Math.max(0,q-(Re?.69:.535)),vt=Nt(he?0:u.position.x,he?(Re?.255:.187)+(O?-.11:0)+Je*.46:Math.max(.16,q*.45),O&&de?.062:0);vt.x+=x.panX,vt.y+=x.panY,d.fov=oe?S.fov:34;let Vt=de?(O?Math.max(.93,.81/X,B*2.15/X):Math.max(.85,1.29/X))+Je*.91:Math.max(.835,1.32*q+.14,(B*2.23+.04)/X);if(de)for(const{g:Zn,root:Wi}of y.values()){const En=Zn.children[0].geometry.boundingBox;En&&(Vt=P_(Vt,En.max.y+Wi.y-vt.y+x.panY,vt.z-u.position.z-Wi.z-En.min.z,O?.77:.59))}let cn=Vt/(2*Math.tan(34*Math.PI/360))*x.zoom;const $n=gt(x.pitch+(O&&de?.18:0),.065,1.46);if(ne){const Zn=Math.min(cn,(2.58-vt.y)/Math.sin($n),2.8/Math.cos($n));d.fov=2*Math.atan(Math.tan(d.fov*Math.PI/360)*cn/Zn)*180/Math.PI,cn=Zn}d.position.copy(vt).add(Nt(0,cn*Math.sin($n),cn*Math.cos($n))),d.lookAt(vt)}if(me){const oe=U-me.start,Re=e.motion?me.placing?Math.cbrt(1-Yt.smoothstep(oe,.054,.43)):Math.max(0,1-oe/.265):0;Re?(d.position.lerp(me.eye,Re**3),d.quaternion.slerp(me.rotation,Re**3)):me=null}d.aspect=X,d.updateProjectionMatrix(),d.updateMatrixWorld()}let pe;function _e(){if(F)for(const D of y.values())(D.flight||D.recovery)&&Rt(D);Le=!1,me=null,Object.assign(x,{yaw:0,pitch:e.view==="edit"?.59:.235,zoom:1,panX:0,panY:0,auto:0}),se(pe)}function Pe(){Le=!1,me=null,ee=i.clientWidth||innerWidth,fe=i.clientHeight||innerHeight;const D=[.72,1,1.25,1.65,2][e.quality];t.setPixelRatio(Math.min(D,ee<700?1.6:2,Math.sqrt(5e6/(ee*fe)))),t.setSize(ee,fe,!1),se(pe)}let we=null,$e=!1,Ne=0,et=null,it=()=>{};function ht(D,X=1){if(!e.motion)return;const{f:K}=D,de=K.kind==="bougainvillea",ne={peony:1.24,hydrangea:1.4,eucalyptus:.7,grass:.54}[K.kind]||1,he=gt(Math.hypot(K.x,K.y,K.z),.18,.67),xe=X*he*(de?.016:.032)*ne,oe=K.x<0?-1:1;D.recovery={age:0,dx:oe*xe,dz:xe*(.65+.24*Math.sin(K.seed)),rate:(de?23:17)*Math.sqrt(.37/he)/Math.sqrt(ne),apply:D.recovery?.apply||h_(D.g.children[0].geometry,K)};const Re=D.root.clone().add(D.f);for(const Je of y.values()){if(Je===D||Je.flight)continue;const vt=Je.root.clone().add(Je.f),Vt=vt.distanceTo(Re);Vt<.17&&(Je.vel+=Math.sign(Re.x-vt.x)*(.17-Vt)*1.34)}}function G(D,X,K){const de=F.water.m;!e.motion||!de.visible||Math.hypot(X.x/de.scale.x,X.z/de.scale.y)>1||(F.water.disturb(X.x,X.z,K),it("dip"),D.contact={x:X.x,z:X.z,at:D.flight?.age??0})}function Rt(D){D.flight=null,D.recovery?.apply(0,0),D.recovery=null,D.g.position.copy(D.root),D.g.scale.setScalar(1),D.g.rotation.set(D.tilt*.35,0,D.tilt),F.setInsertion(D.id,1)}function rt(D,X){if(D.flight){const K=D.flight;K.age+=X;const de=F.water.m,ne=u_(K,K.age,de.visible?de.position.y*pe.size:null,e.motion);if(D.g.position.copy(ne.position),D.g.scale.setScalar(ne.scale),D.g.quaternion.copy(ne.rotation),F.setInsertion(D.id,ne.progress,D.g.position),ne.wet&&G(D,ne.wet,K.tall?.68:D.f.kind==="grass"?.6:1.02),ne.seat&&(D.flight=null,it("seat"),ht(D)),!ne.done)return}if(D.g.position.copy(D.root),D.recovery){const K=D.recovery;if(K.age+=X,!e.motion||K.age>=.82)K.apply(0,0),D.recovery=null;else{const de=Math.sin(K.age*K.rate)*Math.exp(-5.45*K.age);K.apply(K.dx*de,K.dz*de)}}D.g.rotation.set(D.tilt*.35,0,D.tilt)}function Et(D){et=null,D&&(D.isVector3?(et=u.worldToLocal(D.clone()),et.yaw=x.yaw):et=D)}function Ee(){if(!e.motion||!Y||!i.animate||C)return;const D=document.createElement("canvas");D.width=i.width,D.height=i.height,D.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0",D.getContext("2d").drawImage(i,0,0),i.after(D);const X=D.animate([{opacity:1},{opacity:0}],{duration:350,easing:"ease-in-out"});X.oncancel=X.onfinish=()=>D.remove()}function Dt(D){return JSON.stringify([D.kind,D.seed,D.x,D.y,D.z,D.scale,D.bend,D.turn,D.open,D.color,D.leaves,D.pruned,D.fragment,e.quality<=1])}function We(D,X){pe=D;const K=[D.vessel,D.size,D.glaze].join("|")+"|",de=["glass","celadon"].includes(D.vessel),ne=K+(de?D.stems.map(xe=>xe.id+"-"+xe.kind).join(","):""),he=!L?.startsWith(K);if(ne!==L){const xe=he?D.water:F.water.level;F?.dispose(),F=Xu({...D,water:xe}),!he&&!Ne&&xe!==D.water&&F.fill(D.water,e.motion),L=ne,u.add(F.g)}(he||!e.motion||we!==D.water||$e)&&((!e.motion||!$e||he)&&(Ne=0),Ne||F.fill(D.water,!!($e&&e.motion)),we=D.water),$e=!1,v.sync(D);for(const[xe,oe]of y)D.stems.some(Re=>Re.id===xe)||(lr(oe.g),oe.g.removeFromParent(),y.delete(xe));for(const xe of D.stems){const oe=Dt(xe);let Re=y.get(xe.id);if(Re?.key!==oe){const Je=X===xe.id&&le&&le.key===oe,vt=Je?le.group:_a({...xe,lite:e.quality<=1});Je&&(le=null),Re?.flight&&F.setInsertion(Re.id,1),Re&&(Re.g.removeFromParent(),lr(Re.g)),Re={key:oe,id:xe.id,g:vt,root:Nt(),flight:null,recovery:null,tilt:Re?.tilt||0,vel:Re?.vel||0},y.set(xe.id,Re),u.add(vt)}Re.f=xe,Re.root.fromArray(ts(D,xe.id)),(he||!e.motion)&&Rt(Re),Re.flight||Re.g.position.copy(Re.root),Re.g.userData.stem=xe.id}q=.24,B=.235*D.size;for(const{g:xe,root:oe}of y.values()){const Re=xe.children[0].geometry;Re.boundingBox||Re.computeBoundingBox();const{min:Je,max:vt}=Re.boundingBox;q=Math.max(q,vt.y+oe.y),B=Math.max(B,Math.hypot(Math.max(Math.abs(Je.x+oe.x),Math.abs(vt.x+oe.x)),Math.max(Math.abs(Je.z+oe.z),Math.abs(vt.z+oe.z))))}if(X){Ue(!0);const xe=Array.isArray(X)?X:[X];for(const[oe,Re]of xe.entries()){const Je=y.get(Re);Je&&(Je.recovery&&Rt(Je),Je.tilt=Je.vel=0,Je.flight=c_(Je.f,Je.root,pe.vessel,pe.size,et),Je.flight.age=-Math.min(.46,oe*.075),rt(Je,0))}}et=null,se(D),c.updateMatrixWorld(!0)}function Ze(D){const X=Nt(0,0,0);e.view==="room"&&(X.set(Number(M.has("KeyD")||M.has("ArrowRight"))-Number(M.has("KeyA")||M.has("ArrowLeft")),0,Number(M.has("KeyS")||M.has("ArrowDown"))-Number(M.has("KeyW")||M.has("ArrowUp"))),X.lengthSq()&&(b.addScaledVector(X.normalize().applyAxisAngle(Nt(0,1,0),w.y),D*(M.has("ShiftLeft")?2.15:1.25)),R?.collide(b))),x.yaw+=x.auto*D;for(const K of y.values()){const de=K.f;if(K.flight)continue;const ne=e.motion?Math.sin(U*1.82+de.seed)*(.23+e.wind*(e.windowOpen?2.6:.89))+.12*Math.sin(U*3.3+de.x*10):0;if(!e.motion){K.vel=K.tilt=0;continue}K.vel+=(ne-W*de.y-K.vel*8-K.tilt*(95-de.y*45))*D,K.tilt+=K.vel*D}W*=.82}function I(D){if(!pe)return;const X=C?0:gt(D,0,.08);for(U+=X,z+=X;z>=1/60;)Ze(1/60),z-=1/60;le?.pending&&U-le.stamp>.065&&ye(...le.pending,!0),se(pe);const K=e.view==="white"||e.view==="photo"&&S.bg!=="room";N===o?l(e,U,K):R.update(X,U,e),t.toneMappingExposure=e.view==="photo"?S.exposure:1,Ne>0&&(Ne=Math.max(0,Ne-X),Ne||F.fill(pe.water,e.motion)),f.update(X,e.motion),h.update(X,p,O&&e.view==="edit",u.position,F.water.m.position.y*pe.size,e.motion),m.step(X,g,O),v.update(X,O,u.position),A1(U,e.motion?e.wind*(e.windowOpen?1:.38):0),u.rotation.y=x.yaw,F.water.update(X,U,e.motion);for(const de of y.values())rt(de,X);t.render(N,d),Y++}function E(D,X){const K=i.getBoundingClientRect();return _.setFromCamera({x:(D-K.left)/K.width*2-1,y:1-(X-K.top)/K.height*2},d),_.ray}function $(D){const X=i.getBoundingClientRect(),K=D.clone().project(d);return{x:(K.x+1)*X.width/2+X.left,y:(1-K.y)*X.height/2+X.top,hidden:K.z>1||K.z<-1}}function ge(D,X){E(D,X);let K=[];if(e.view==="room")K=R?.targets.filter(he=>he.object?.visible)||[];else if(e.view!=="photo"){f.group.visible&&K.push(...f.pages.map(he=>({action:"page",object:he,entry:he.userData.entry,label:"摘取"+he.userData.entry.name})),...m.held?[]:[{action:"scissors",object:h.sc,label:"拿起剪刀 · 可拖动"}],...v.targets(),{action:"pour",object:h.can,label:"加水"});for(const he of y.values())K.push({object:he.g,action:"stem",id:he.id});K.push({object:F.water.m,action:"water"},{object:F.shell,action:"pot"})}let de=null,ne=1/0;for(const he of K){if(!he.object?.visible)continue;const xe=_.intersectObject(he.object,!0)[0];xe&&xe.distance<ne&&(ne=xe.distance,de={...he,point:xe.point,uv:xe.uv,distance:ne})}if((!de||de.action==="pot")&&e.view==="edit"){let he=O?22:15;for(const xe of v.targets()){const oe=xe.object.getWorldPosition(Nt()),Re=$(oe),Je=Math.hypot(Re.x-D,Re.y-X);Je<he&&(de={...xe,point:oe},he=Je)}}if((!de||de.action==="pot")&&e.view==="edit"&&!m.held){const he=$(g),xe=D-he.x,oe=X-he.y;if((xe/(O?42:74))**2+((oe-xe*.18)/(O?22:23))**2<1)return{action:"scissors",object:h.sc,label:"拿起剪刀 · 可拖动"}}if(!de&&e.view!=="room"&&e.view!=="photo")for(const he of y.values()){const xe=ce(he.id),oe=Math.hypot(xe.x-D,xe.y-X);oe<28&&oe<ne&&(ne=oe,de={action:"stem",id:he.id,object:he.g})}return de}function ce(D){const X=y.get(D);if(!X)return{hidden:!0};const K=X.g.localToWorld(Nt(X.f.x,X.f.y,X.f.z));return{...$(K),depth:K.z-u.getWorldPosition(Nt()).z}}function Me(D,X,K,de=0){const ne=E(D,X),he=u.getWorldPosition(Nt()),xe=Nt(...ts(pe,K)),oe=ne.intersectPlane(new gi(Nt(0,0,1),-(he.z+de)),Nt());if(!oe)return null;const Re=u.worldToLocal(oe).sub(xe);return{x:gt(Re.x,-.5,.5),y:gt(Re.y,.12,.72),z:gt(Re.z,-.32,.32)}}function ye(D,X,K,de=1,ne=!1){const he={...pe,stems:pe.stems.slice()},xe=Me(X,K,he.nextId)||{};let oe=ti(he,D.kind,{...D,...xe});if(!oe)return;Ur(he,oe.id);const Re=Dt(oe);if(le&&le.key!==Re&&!ne&&U-le.stamp<.065&&Math.hypot(oe.x-le.f.x,oe.y-le.f.y,oe.z-le.f.z)<.056)le.pending=[D,X,K,de],oe=le.f;else if(le?.key!==Re){const cn=_a({...oe,lite:e.quality<=1});ie(),le={key:Re,group:cn,f:oe,stamp:U},u.add(cn)}else le.pending=null;const Je=u.matrixWorld.clone().invert(),vt=E(X,K).clone().applyMatrix4(Je),Vt=l_(vt,oe,Nt(...ts(pe,oe.id)),pe.vessel,pe.size);if(de<1){const cn=Yt.smoothstep(de,0,1),$n=Nt().copy(oe).applyQuaternion(Vt.rotation),Zn=Vt.position.clone().add($n),Wi=vt.direction.y<-.1?(.056-vt.origin.y)/vt.direction.y:vt.origin.distanceTo(Zn),En=vt.at(Math.max(.1,Wi),Nt());Vt.scale=.12+.88*cn;const wi=$n.clone();if(wi.y=Math.min(.006,wi.y),wi.lengthSq()>1e-6){const Ys=new Jt().setFromUnitVectors($n.clone().normalize(),wi.normalize());Ys.slerp(new Jt,cn),Vt.rotation.premultiply(Ys)}Vt.position.copy(En.lerp(Zn,cn)).sub(Nt().copy(oe).applyQuaternion(Vt.rotation).multiplyScalar(Vt.scale))}le.group.scale.setScalar(Vt.scale),le.pose=Vt,le.group.position.copy(Vt.position),le.group.quaternion.copy(Vt.rotation),le.group.updateMatrixWorld(!0)}function ie(){le&&(le.group.removeFromParent(),lr(le.group),le=null)}function re(D,X,K=!1){if(me=null,e.view==="room"){w.y-=D*.004,w.x=gt(w.x-X*.004,-1.44,1.42);return}if(K){x.panX=gt(x.panX-D/fe,-.66,.66),x.panY=gt(x.panY+X/fe,-.43,.43);return}x.yaw+=D*.009,x.pitch=gt(x.pitch+X*.004,.07,1.34),W=gt(D*.55,-7,7)}function Se(D){x.zoom=gt(x.zoom*Math.exp(D*.0011),.55,1.75)}function k(D,X){E(D,X);const K=_.intersectObject(u,!0).find(de=>de.object.visible);return K?(S.anchor=u.worldToLocal(K.point.clone()),S.focus=gt(S.anchor.y,0,1.15),!0):!1}function ae(D){const X=F.g.worldToLocal(D.point.clone());F.water.disturb(X.x,X.z)}function te(D=480,X=!1){for(const ne of y.values())(ne.flight||ne.recovery)&&Rt(ne);me=null,se(pe);const K=[h.sc.visible,h.can.visible,f.group.visible,v.group.visible];v.group.visible=!1,X||(f.group.visible=h.sc.visible=h.can.visible=!1),t.render(N,d);const de=document.createElement("canvas");return de.width=D,de.height=Math.round(D*fe/ee),de.getContext("2d").drawImage(i,0,0,de.width,de.height),[h.sc.visible,h.can.visible,f.group.visible,v.group.visible]=K,de.toDataURL("image/jpeg",.85)}function be(){const{render:D,memory:X}=t.info;return{calls:D.calls,triangles:D.triangles,...X,dpr:t.getPixelRatio(),frameCount:Y}}return Pe(),{shears:m,cuttings:v,launch:Et,transition:Ee,holdFrame:at,inspect(){const D=(X,K)=>$(X.localToWorld(K.clone()));return{home:$(g),waterHeight:F.water.m.visible?F.water.m.position.y:null,yaw:x.yaw,can:$(p),landing:[...y.values()].some(X=>X.flight),heldFlower:le?{tip:D(le.group,Nt().copy(le.f)),root:D(le.group,Nt()),mesh:le.group.id}:null,scraps:v.targets().map(X=>({...D(X.object,Nt()),reusable:X.reusable})),stems:[...y.values()].map(({g:X,f:K,flight:de,contact:ne})=>({mesh:X.id,flight:de?.age,contact:ne,id:K.id,y:K.y,tip:ce(K.id),fragment:K.fragment,pruned:K.pruned,path:X.userData.path.map(he=>D(X,he)),parts:X.userData.parts.filter(he=>he.type!=="petal").map(he=>({id:he.id,type:he.type,...D(X,Nt(...he.point))}))}))}},onSeat(D){it=D},stemCutPoint(D,X){const K=y.get(D),de=K?.g.userData.path;if(de)return K.g.localToWorld(de[Math.round((de.length-1)*X)].clone())},aimCut(D,X,K,de){return E(D,X),M1(y,_,$,D,X,K,de)},nextPour(D=!1){$e=!0,Ne=D&&e.motion?.48:0},reseat(D){const X=y.get(D);if(!X)return;const K=F.water.m,de=X.root.clone().divideScalar(pe.size);K.visible&&(de.y<K.position.y||["glass","celadon"].includes(pe.vessel))&&G(X,de,.46),ht(X,.47)},recoil(D){const X=y.get(D);X&&e.motion&&(X.vel+=.32)},autofocus:k,camera:d,renderer:t,tools:h,album:f,step:I,sync:We,reset:_e,resize:Pe,pick:ge,position:Me,showGhost:ye,clearGhost:ie,get liftedPoint(){return le?.pending&&ye(...le.pending,!0),le?.pose},place:Oe,loadRoom:qe,showStand:Ye,keys:M,rotate:re,zoom:Se,touchWater:ae,stemPos:ce,project:$,arrangement:u,orbit:x,photo:S,snapshot:te,metrics:be,get room(){return R},get scene(){return N},get time(){return U},set paused(D){C=D},set toolVisible(D){ue=D},splash(){F.water.disturb(0,.019,1.45)}}}var sn=Uint8Array,Ln=Uint16Array,pc=Int32Array,Ba=new sn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),ka=new sn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Rl=new sn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Cf=function(i,e){for(var t=new Ln(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new pc(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},Pf=Cf(Ba,2),Lf=Pf.b,Cl=Pf.r;Lf[28]=258,Cl[258]=28;var If=Cf(ka,0),I_=If.b,$u=If.r,Pl=new Ln(32768);for(var Ut=0;Ut<32768;++Ut){var Ii=(Ut&43690)>>1|(Ut&21845)<<1;Ii=(Ii&52428)>>2|(Ii&13107)<<2,Ii=(Ii&61680)>>4|(Ii&3855)<<4,Pl[Ut]=((Ii&65280)>>8|(Ii&255)<<8)>>1}var ii=(function(i,e,t){for(var n=i.length,s=0,r=new Ln(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ln(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Ln(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=e-i[s],f=a[i[s]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)o[Pl[f]>>l]=c}else for(o=new Ln(n),s=0;s<n;++s)i[s]&&(o[s]=Pl[a[i[s]-1]++]>>15-i[s]);return o}),Hi=new sn(288);for(var Ut=0;Ut<144;++Ut)Hi[Ut]=8;for(var Ut=144;Ut<256;++Ut)Hi[Ut]=9;for(var Ut=256;Ut<280;++Ut)Hi[Ut]=7;for(var Ut=280;Ut<288;++Ut)Hi[Ut]=8;var Lr=new sn(32);for(var Ut=0;Ut<32;++Ut)Lr[Ut]=5;var D_=ii(Hi,9,0),N_=ii(Hi,9,1),U_=ii(Lr,5,0),F_=ii(Lr,5,1),Ao=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},kn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Ro=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},mc=function(i){return(i+7)/8|0},Ha=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new sn(i.subarray(e,t))},O_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],jn=function(i,e,t){var n=new Error(e||O_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,jn),!t)throw n;return n},z_=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new sn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new sn(s*3));var c=function(Oe){var qe=t.length;if(Oe>qe){var Ye=new sn(Math.max(qe*2,Oe));Ye.set(t),t=Ye}},u=e.f||0,f=e.p||0,h=e.b||0,d=e.l,m=e.d,v=e.m,g=e.n,p=s*8;do{if(!d){u=kn(i,f,1);var _=kn(i,f+1,3);if(f+=3,_)if(_==1)d=N_,m=F_,v=9,g=5;else if(_==2){var w=kn(i,f,31)+257,x=kn(i,f+10,15)+4,S=w+kn(i,f+5,31)+1;f+=14;for(var R=new sn(S),T=new sn(19),P=0;P<x;++P)T[Rl[P]]=kn(i,f+P*3,7);f+=x*3;for(var N=Ao(T),F=(1<<N)-1,L=ii(T,N,1),P=0;P<S;){var O=L[kn(i,f,F)];f+=O&15;var y=O>>4;if(y<16)R[P++]=y;else{var W=0,C=0;for(y==16?(C=3+kn(i,f,3),f+=2,W=R[P-1]):y==17?(C=3+kn(i,f,7),f+=3):y==18&&(C=11+kn(i,f,127),f+=7);C--;)R[P++]=W}}var z=R.subarray(0,w),U=R.subarray(w);v=Ao(z),g=Ao(U),d=ii(z,v,1),m=ii(U,g,1)}else jn(1);else{var y=mc(f)+4,M=i[y-4]|i[y-3]<<8,b=y+M;if(b>s){l&&jn(0);break}o&&c(h+M),t.set(i.subarray(y,b),h),e.b=h+=M,e.p=f=b*8,e.f=u;continue}if(f>p){l&&jn(0);break}}o&&c(h+131072);for(var q=(1<<v)-1,B=(1<<g)-1,ee=f;;ee=f){var W=d[Ro(i,f)&q],fe=W>>4;if(f+=W&15,f>p){l&&jn(0);break}if(W||jn(2),fe<256)t[h++]=fe;else if(fe==256){ee=f,d=null;break}else{var Y=fe-254;if(fe>264){var P=fe-257,ue=Ba[P];Y=kn(i,f,(1<<ue)-1)+Lf[P],f+=ue}var le=m[Ro(i,f)&B],Le=le>>4;le||jn(3),f+=le&15;var U=I_[Le];if(Le>3){var ue=ka[Le];U+=Ro(i,f)&(1<<ue)-1,f+=ue}if(f>p){l&&jn(0);break}o&&c(h+131072);var me=h+Y;if(h<U){var Ue=r-U,at=Math.min(U,me);for(Ue+h<0&&jn(3);h<at;++h)t[h]=n[Ue+h]}for(;h<me;++h)t[h]=t[h-U]}}e.l=d,e.p=ee,e.b=h,e.f=u,d&&(u=1,e.m=v,e.d=m,e.n=g)}while(!u);return h!=t.length&&a?Ha(t,0,h):t.subarray(0,h)},di=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8},ir=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8,i[n+2]|=t>>16},Co=function(i,e){for(var t=[],n=0;n<i.length;++n)i[n]&&t.push({s:n,f:i[n]});var s=t.length,r=t.slice();if(!s)return{t:Nf,l:0};if(s==1){var a=new sn(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(b,w){return b.f-w.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],c=0,u=1,f=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};u!=s-1;)o=t[t[c].f<t[f].f?c++:f++],l=t[c!=u&&t[c].f<t[f].f?c++:f++],t[u++]={s:-1,f:o.f+l.f,l:o,r:l};for(var h=r[0].s,n=1;n<s;++n)r[n].s>h&&(h=r[n].s);var d=new Ln(h+1),m=Ll(t[u-1],d,0);if(m>e){var n=0,v=0,g=m-e,p=1<<g;for(r.sort(function(w,x){return d[x.s]-d[w.s]||w.f-x.f});n<s;++n){var _=r[n].s;if(d[_]>e)v+=p-(1<<m-d[_]),d[_]=e;else break}for(v>>=g;v>0;){var y=r[n].s;d[y]<e?v-=1<<e-d[y]++-1:++n}for(;n>=0&&v;--n){var M=r[n].s;d[M]==e&&(--d[M],++v)}m=e}return{t:new sn(d),l:m}},Ll=function(i,e,t){return i.s==-1?Math.max(Ll(i.l,e,t+1),Ll(i.r,e,t+1)):e[i.s]=t},Zu=function(i){for(var e=i.length;e&&!i[--e];);for(var t=new Ln(++e),n=0,s=i[0],r=1,a=function(l){t[n++]=l},o=1;o<=e;++o)if(i[o]==s&&o!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=i[o]}return{c:t.subarray(0,n),n:e}},sr=function(i,e){for(var t=0,n=0;n<e.length;++n)t+=i[n]*e[n];return t},Df=function(i,e,t){var n=t.length,s=mc(e+2);i[s]=n&255,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var r=0;r<n;++r)i[s+r+4]=t[r];return(s+4+n)*8},Ju=function(i,e,t,n,s,r,a,o,l,c,u){di(e,u++,t),++s[256];for(var f=Co(s,15),h=f.t,d=f.l,m=Co(r,15),v=m.t,g=m.l,p=Zu(h),_=p.c,y=p.n,M=Zu(v),b=M.c,w=M.n,x=new Ln(19),S=0;S<_.length;++S)++x[_[S]&31];for(var S=0;S<b.length;++S)++x[b[S]&31];for(var R=Co(x,7),T=R.t,P=R.l,N=19;N>4&&!T[Rl[N-1]];--N);var F=c+5<<3,L=sr(s,Hi)+sr(r,Lr)+a,O=sr(s,h)+sr(r,v)+a+14+3*N+sr(x,T)+2*x[16]+3*x[17]+7*x[18];if(l>=0&&F<=L&&F<=O)return Df(e,u,i.subarray(l,l+c));var W,C,z,U;if(di(e,u,1+(O<L)),u+=2,O<L){W=ii(h,d,0),C=h,z=ii(v,g,0),U=v;var q=ii(T,P,0);di(e,u,y-257),di(e,u+5,w-1),di(e,u+10,N-4),u+=14;for(var S=0;S<N;++S)di(e,u+3*S,T[Rl[S]]);u+=3*N;for(var B=[_,b],ee=0;ee<2;++ee)for(var fe=B[ee],S=0;S<fe.length;++S){var Y=fe[S]&31;di(e,u,q[Y]),u+=T[Y],Y>15&&(di(e,u,fe[S]>>5&127),u+=fe[S]>>12)}}else W=D_,C=Hi,z=U_,U=Lr;for(var S=0;S<o;++S){var ue=n[S];if(ue>255){var Y=ue>>18&31;ir(e,u,W[Y+257]),u+=C[Y+257],Y>7&&(di(e,u,ue>>23&31),u+=Ba[Y]);var le=ue&31;ir(e,u,z[le]),u+=U[le],le>3&&(ir(e,u,ue>>5&8191),u+=ka[le])}else ir(e,u,W[ue]),u+=C[ue]}return ir(e,u,W[256]),u+C[256]},B_=new pc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Nf=new sn(0),k_=function(i,e,t,n,s,r){var a=r.z||i.length,o=new sn(n+a+5*(1+Math.ceil(a/7e3))+s),l=o.subarray(n,o.length-s),c=r.l,u=(r.r||0)&7;if(e){u&&(l[0]=r.r>>3);for(var f=B_[e-1],h=f>>13,d=f&8191,m=(1<<t)-1,v=r.p||new Ln(32768),g=r.h||new Ln(m+1),p=Math.ceil(t/3),_=2*p,y=function(se){return(i[se]^i[se+1]<<p^i[se+2]<<_)&m},M=new pc(25e3),b=new Ln(288),w=new Ln(32),x=0,S=0,R=r.i||0,T=0,P=r.w||0,N=0;R+2<a;++R){var F=y(R),L=R&32767,O=g[F];if(v[L]=O,g[F]=L,P<=R){var W=a-R;if((x>7e3||T>24576)&&(W>423||!c)){u=Ju(i,l,0,M,b,w,S,T,N,R-N,u),T=x=S=0,N=R;for(var C=0;C<286;++C)b[C]=0;for(var C=0;C<30;++C)w[C]=0}var z=2,U=0,q=d,B=L-O&32767;if(W>2&&F==y(R-B))for(var ee=Math.min(h,W)-1,fe=Math.min(32767,R),Y=Math.min(258,W);B<=fe&&--q&&L!=O;){if(i[R+z]==i[R+z-B]){for(var ue=0;ue<Y&&i[R+ue]==i[R+ue-B];++ue);if(ue>z){if(z=ue,U=B,ue>ee)break;for(var le=Math.min(B,ue-2),Le=0,C=0;C<le;++C){var me=R-B+C&32767,Ue=v[me],at=me-Ue&32767;at>Le&&(Le=at,O=me)}}}L=O,O=v[L],B+=L-O&32767}if(U){M[T++]=268435456|Cl[z]<<18|$u[U];var Oe=Cl[z]&31,qe=$u[U]&31;S+=Ba[Oe]+ka[qe],++b[257+Oe],++w[qe],P=R+z,++x}else M[T++]=i[R],++b[i[R]]}}for(R=Math.max(R,P);R<a;++R)M[T++]=i[R],++b[i[R]];u=Ju(i,l,c,M,b,w,S,T,N,R-N,u),c||(r.r=u&7|l[u/8|0]<<3,u-=7,r.h=g,r.p=v,r.i=R,r.w=P)}else{for(var R=r.w||0;R<a+c;R+=65535){var Ye=R+65535;Ye>=a&&(l[u/8|0]=c,Ye=a),u=Df(l,u+1,i.subarray(R,Ye))}r.i=a}return Ha(o,0,n+mc(u)+s)},H_=function(i,e,t,n,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),a=new sn(r.length+i.length);a.set(r),a.set(i,r.length),i=a,s.w=r.length}return k_(i,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+e.mem,t,n,s)};function V_(i,e){return H_(i,{},0,0)}function G_(i,e){return z_(i,{i:2},e&&e.out,e&&e.dictionary)}var Ku=typeof TextEncoder<"u"&&new TextEncoder,Il=typeof TextDecoder<"u"&&new TextDecoder,W_=0;try{Il.decode(Nf,{stream:!0}),W_=1}catch{}var X_=function(i){for(var e="",t=0;;){var n=i[t++],s=(n>127)+(n>223)+(n>239);if(t+s>i.length)return{s:e,r:Ha(i,t-1)};s?s==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}};function q_(i,e){var t;if(Ku)return Ku.encode(i);for(var n=i.length,s=new sn(i.length+(i.length>>1)),r=0,a=function(c){s[r++]=c},t=0;t<n;++t){if(r+5>s.length){var o=new sn(r+8+(n-t<<1));o.set(s),s=o}var l=i.charCodeAt(t);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|i.charCodeAt(++t)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return Ha(s,0,r)}function Y_(i,e){var t;if(Il)return Il.decode(i);var n=X_(i),s=n.s,t=n.r;return t.length&&jn(8),s}const Uf=["x","y","z","turn","scale","open","leaves","bend"],Pa=i=>/^#[0-9a-f]{6}$/i.test(i)?i:"",Po=(i,e=160)=>typeof i=="string"?i.slice(0,e):"",La=(i,e=3)=>Number.isInteger(i)&&i>=0&&i<=e?i:0;function Ff(i={}){return{paper:La(i.paper),ribbon:La(i.ribbon),message:Po(i.message),from:Po(i.from,30),to:Po(i.to,30),wrapped:i.wrapped!==!1}}function Va(i,e){const{vessel:t,size:n,glaze:s,water:r,stems:a}=i,o=[1,t,n,Pa(s),r,a.map(l=>[os.indexOf(l.kind),l.seed,...Uf.map(c=>Math.round(l[c]*1e3)),Pa(l.color),l.id,...l.pruned?.length||l.fragment?[l.pruned||[],l.fragment||""]:[]]),Ff(e)];return btoa(String.fromCharCode(...V_(q_(JSON.stringify(o))))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}function gc(i){const e=()=>{throw Error("花礼格式无效，请确认链接完整。")};/^[\w-]{8,12000}$/.test(i)||e();const t=Uint8Array.from(atob(i.replaceAll("-","+").replaceAll("_","/")),h=>h.charCodeAt(0)),n=G_(t,{out:new Uint8Array(131072)});n.length>=131072&&e();const[s,r,a,o,l,c,u]=JSON.parse(Y_(n));(s!==1||!Object.hasOwn(mf,r)||![a,l].every(Number.isFinite)||!Array.isArray(c)||c.length>Vs||!u)&&e();const f=Object.assign(Ar(!1),{title:"收到的花",vessel:r,size:gt(a,.72,1.35),water:gt(l,0,1),glaze:Pa(o)});for(const h of c){(!Array.isArray(h)||![11,12,14].includes(h.length)||!Number.isInteger(h[0])||!os[h[0]]||!h.slice(1,10).every(Number.isFinite))&&e();const d=Object.fromEntries(Uf.map((m,v)=>[m,h[v+2]/1e3]));if(h.length===14){const m=h[12],v=h[13];(!Array.isArray(m)||m.length>256||!m.every(Rr)||v!==""&&!Rr(v))&&e(),d.pruned=m,d.fragment=v}ti(f,os[h[0]],{...d,seed:La(h[1],2147483647),color:Pa(h[10])}),h.length>=12&&!La(h[11],999999)&&e()}return f.stems.forEach((h,d)=>{c[d].length>=12&&(h.id=c[d][11])}),new Set(f.stems.map(h=>h.id)).size!==f.stems.length&&e(),f.nextId=1+Math.max(0,...f.stems.map(h=>h.id)),{work:f,card:Ff(u)}}async function $_(){const i=await new Promise((t,n)=>{const s=indexedDB.open("hana-ateliers",1);s.onupgradeneeded=()=>["works","pictures","desk"].forEach(r=>s.result.createObjectStore(r)),s.onsuccess=()=>t(s.result),s.onerror=()=>n(s.error)});function e(t,n,...s){return new Promise((r,a)=>{const o=i.transaction(t,n==="get"||n==="getAll"?"readonly":"readwrite"),l=o.objectStore(t)[n](...s);o.oncomplete=()=>r(l.result),o.onabort=o.onerror=()=>a(o.error||l.error)})}return{get:(t,n)=>e(t,"get",n),all:t=>e(t,"getAll"),put:(t,n)=>e(t,"put",n,n.id),remove:(t,n)=>e(t,"delete",n)}}function Ps(i){if(!i)throw Error("备份损坏或格式不正确。")}function Lo(i){return Ps(typeof i=="string"&&i.length<=4e6&&/^data:image\/(?:jpeg|webp|png);base64,[a-zA-Z0-9+/]+=*$/.test(i)),i}function Io(i){return Ps(typeof i=="string"&&/^[a-z0-9_-]{1,80}$/i.test(i)),i}function Z_(i){const e=JSON.parse(i);Ps(e.version===1&&Array.isArray(e.works)&&Array.isArray(e.pictures));const t=e.pictures.map(s=>(Ps(os.includes(s.kind)&&/^#[\da-f]{6}$/i.test(s.color)),{id:Io(s.id),name:String(s.name).slice(0,24),kind:s.kind,color:s.color,photo:Lo(s.photo),cut:Lo(s.cut)}));return{works:e.works.map(s=>{const r=s.work;Ps(r.stems.length<=24);const{work:a}=gc(Va(r,{}));return a.title=String(r.title).slice(0,36),a.stems.forEach((o,l)=>{const c=r.stems[l];o.memory=String(c.memory||"").slice(0,320),o.source=c.source?Io(c.source):"",Number.isSafeInteger(c.id)&&c.id>0&&c.id<1e6&&(o.id=c.id)}),Ps(new Set(a.stems.map(o=>o.id)).size===a.stems.length),a.nextId=1+Math.max(0,...a.stems.map(o=>o.id)),{id:Io(s.id),cover:Lo(s.cover),at:Number(s.at)||Date.now(),work:a}}),pictures:t}}const Of=(i,e,t=[])=>{const n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(s=>{n.setAttribute(s,String(e[s]))}),t.length&&t.forEach(s=>{const r=Of(...s);n.appendChild(r)}),n};var J_=([i,e,t])=>Of(i,e,t);const Ve={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const K_=["svg",Ve,[["path",{d:"M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8"}],["path",{d:"M10 5H8a2 2 0 0 0 0 4h.68"}],["path",{d:"M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8"}],["path",{d:"M14 5h2a2 2 0 0 1 0 4h-.68"}],["path",{d:"M18 22H6"}],["path",{d:"M9 2h6"}]]];const Q_=["svg",Ve,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]]];const j_=["svg",Ve,[["path",{d:"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"}],["path",{d:"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]]];const eM=["svg",Ve,[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]]];const tM=["svg",Ve,[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]]];const nM=["svg",Ve,[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]]];const iM=["svg",Ve,[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]]];const sM=["svg",Ve,[["path",{d:"M12 7v14"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}]]];const rM=["svg",Ve,[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"}]]];const aM=["svg",Ve,[["path",{d:"m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"}],["path",{d:"M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"}]]];const oM=["svg",Ve,[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"}],["circle",{cx:"12",cy:"13",r:"3"}]]];const lM=["svg",Ve,[["path",{d:"M20 6 9 17l-5-5"}]]];const cM=["svg",Ve,[["path",{d:"m6 9 6 6 6-6"}]]];const uM=["svg",Ve,[["path",{d:"m15 18-6-6 6-6"}]]];const hM=["svg",Ve,[["path",{d:"m9 18 6-6-6-6"}]]];const fM=["svg",Ve,[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]]];const dM=["svg",Ve,[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}],["circle",{cx:"12",cy:"12",r:"10"}]]];const pM=["svg",Ve,[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]]];const mM=["svg",Ve,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"7 10 12 15 17 10"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3"}]]];const gM=["svg",Ve,[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"}]]];const vM=["svg",Ve,[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]]];const xM=["svg",Ve,[["path",{d:"m21 21-6-6m6 6v-4.8m0 4.8h-4.8"}],["path",{d:"M3 16.2V21m0 0h4.8M3 21l6-6"}],["path",{d:"M21 7.8V3m0 0h-4.8M21 3l-6 6"}],["path",{d:"M3 7.8V3m0 0h4.8M3 3l6 6"}]]];const _M=["svg",Ve,[["path",{d:"M15 3h6v6"}],["path",{d:"M10 14 21 3"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]]];const MM=["svg",Ve,[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]]];const yM=["svg",Ve,[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]]];const SM=["svg",Ve,[["path",{d:"m3 7 5 5-5 5V7"}],["path",{d:"m21 7-5 5 5 5V7"}],["path",{d:"M12 20v2"}],["path",{d:"M12 14v2"}],["path",{d:"M12 8v2"}],["path",{d:"M12 2v2"}]]];const bM=["svg",Ve,[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]]];const wM=["svg",Ve,[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]]];const EM=["svg",Ve,[["rect",{x:"3",y:"8",width:"18",height:"4",rx:"1"}],["path",{d:"M12 8v13"}],["path",{d:"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"}],["path",{d:"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"}]]];const TM=["svg",Ve,[["path",{d:"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{d:"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{d:"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{d:"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]]];const AM=["svg",Ve,[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]]];const RM=["svg",Ve,[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]]];const CM=["svg",Ve,[["path",{d:"M16 5h6"}],["path",{d:"M19 2v6"}],["path",{d:"M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}],["circle",{cx:"9",cy:"9",r:"2"}]]];const PM=["svg",Ve,[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18"}],["circle",{cx:"12",cy:"8",r:"2"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2"}]]];const LM=["svg",Ve,[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]]];const IM=["svg",Ve,[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1"}],["path",{d:"M7 3v18"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z"}]]];const DM=["svg",Ve,[["path",{d:"M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"}],["path",{d:"m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"}]]];const NM=["svg",Ve,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];const UM=["svg",Ve,[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]]];const FM=["svg",Ve,[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]]];const OM=["svg",Ve,[["path",{d:"M9 18V5l12-2v13"}],["circle",{cx:"6",cy:"18",r:"3"}],["circle",{cx:"18",cy:"16",r:"3"}]]];const zM=["svg",Ve,[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"}]]];const BM=["svg",Ve,[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1"}]]];const kM=["svg",Ve,[["path",{d:"M12 20h9"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"}]]];const HM=["svg",Ve,[["polygon",{points:"6 3 20 12 6 21 6 3"}]]];const VM=["svg",Ve,[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]]];const GM=["svg",Ve,[["path",{d:"m15 14 5-5-5-5"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"}]]];const WM=["svg",Ve,[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]]];const XM=["svg",Ve,[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}]]];const qM=["svg",Ve,[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7"}]]];const YM=["svg",Ve,[["circle",{cx:"6",cy:"6",r:"3"}],["path",{d:"M8.12 8.12 12 12"}],["path",{d:"M20 4 8.12 15.88"}],["circle",{cx:"6",cy:"18",r:"3"}],["path",{d:"M14.8 14.8 20 20"}]]];const $M=["svg",Ve,[["path",{d:"M20 7h-9"}],["path",{d:"M14 17H5"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]]];const ZM=["svg",Ve,[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]]];const JM=["svg",Ve,[["line",{x1:"21",x2:"14",y1:"4",y2:"4"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22"}]]];const KM=["svg",Ve,[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]]];const QM=["svg",Ve,[["path",{d:"M3 6h18"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17"}]]];const jM=["svg",Ve,[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]]];const ey=["svg",Ve,[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{points:"17 8 12 3 7 8"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15"}]]];const ty=["svg",Ve,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]]];const ny=["svg",Ve,[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15"}]]];const iy=["svg",Ve,[["path",{d:"M12.8 19.6A2 2 0 1 0 14 16H2"}],["path",{d:"M17.5 8a2.5 2.5 0 1 1 2 4H2"}],["path",{d:"M9.8 4.4A2 2 0 1 1 11 8H2"}]]];const sy=["svg",Ve,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]],ry={Undo2:jM,Redo2:GM,Camera:oM,Gift:EM,Bookmark:rM,LibraryBig:IM,Sun:KM,Volume2:ty,VolumeX:ny,Scissors:YM,Flower2:bM,Leaf:LM,Amphora:K_,Maximize:NM,Minimize:UM,CircleHelp:fM,X:sy,Plus:VM,ChevronLeft:uM,ChevronRight:hM,ImagePlus:CM,RotateCcw:WM,Trash2:QM,Copy:pM,Check:lM,Settings2:$M,Hand:TM,Droplets:gM,Move:FM,Save:qM,Download:mM,PenLine:kM,Images:PM,House:RM,Expand:xM,Focus:wM,Wind:iy,Compass:dM,Share2:ZM,BookOpen:sM,Upload:ey,Music:OM,Pause:BM,Play:HM,Aperture:Q_,Ellipsis:vM,Brush:aM,ChevronDown:cM,RotateCw:XM,ArrowLeft:tM,ArrowUp:iM,ArrowRight:nM,ArrowDown:eM,EyeOff:MM,Eye:yM,Heart:AM,MailOpen:DM,ExternalLink:_M,FlipHorizontal2:SM,Palette:zM,SlidersHorizontal:JM,Armchair:j_},ct=i=>document.getElementById(i),Mt=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Qu={Sprig:'<path d="M10.5 23c4-5 4.2-11.4-.8-15.5m3.8 8.8c4.8-1.8 6.6-5.3 6.2-9.3M12.5 19C9 18.9 5.2 16 4 12.1c3.8.1 7.5 2.9 8.5 6.9ZM11 22c1.9-3.3 5.5-4.6 9.1-4.3-1.6 2.4-4 4.4-9.1 4.3Z"/><path class="wash" d="M10.8 9.1C7.7 10 4.3 7.6 3.8 4c1.4 0 2.7.4 3.7 1.1C7.3 3.7 7.9 2.2 9 1.6c1.5.5 2.2 2 2.2 3.2.8-1.2 2.1-1.6 3.3-1.7-.1 3.4-1.4 5.3-3.7 6zM19.8 8c-2-.8-1.6-3.4-.2-4.5 1.4.3 2.4 2.8.2 4.5Z"/>',Porcelain:'<path d="M5.8 2.8H18c-2.3 2.9-2.4 5.7-.4 8.2 2.9 3.7 2.4 7-1 10H7.4c-3.5-3-4-6.3-1-10 2-2.5 1.9-5.3-.6-8.2Z"/><path d="M8.6 5.8h6.8M7.9 22.2h8.2m-6-10.9C8.4 13 8 15 8.5 17.5"/>',Shears:'<path d="M9.2 16.1 20 2.5c-2.5 8.4-6.2 9-10.8 13.6Zm5.6 0L4 2.5c2.5 8.4 6.2 9 10.8 13.6Z"/><ellipse cx="6" cy="18" rx="4.8" ry="2.9" transform="rotate(-41 6 18)"/><ellipse cx="18" cy="18" rx="4.8" ry="2.9" transform="rotate(41 18 18)"/><circle cx="12" cy="12.3" r="1.3" fill="var(--paper)"/>',Daylight:'<circle cx="12" cy="12" r="5"/><path d="M12 1.3v3.3M12 19.4v3.3m10.7-10.7h-3.3M4.6 12H1.3M4.4 4.4l2.4 2.4m10.4 10.4 2.4 2.4m0-15.2-2.4 2.4M6.8 17.2l-2.4 2.4M8 2.5l.5 1.2M16 20.4l.5 1.2M2.4 16.2l1.1-.4m17-7.4 1.1-.5"/>',Lens:'<rect x="1.5" y="6.5" width="21" height="14.5" rx="2.4"/><circle cx="12" cy="13.9" r="5.1"/><path d="M9.3 13.9c0-1.6 1.2-2.8 2.7-2.8M7.4 6l1.7-3h5.8l1.7 3M4.2 4.5h1.5M19 9.3h.5"/>',Parcel:'<path d="M1.7 8.2H22.3v4.4H1.7zM3.5 13V21.5H20.5V13M11 8.2V21.5M13 8.2V21.5"/><path class="wash" d="M12 8.2c-1-5-4.4-7.1-6.4-5-2.4 2.6.3 5 6.4 5 1-5 4.4-7.1 6.4-5 2.4 2.6-.3 5-6.4 5Z"/>'},Do=Object.create(null);function Ir(i){return i?(Do[i]||(Do[i]=Qu[i]?`<svg xmlns="http://www.w3.org/2000/svg" class="engraved" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${Qu[i]}</svg>`:J_(ry[i]).outerHTML),Do[i]):""}function De(i,e,t="",n="",s=""){return`<button type="button" data-action="${Mt(i)}" class="${n}" aria-label="${Mt(e)}" title="${Mt(e)}" ${s}>${Ir(t)}<span>${Mt(e)}</span></button>`}const nn=(i,e,t,n="",s="")=>De(i,e,t,"ico "+n,s);function Qn(i,e,t,n,s,r,a=""){return`<label class="slide"><span>${e}</span><input aria-label="${e}" data-range="${i}" type="range" min="${t}" max="${n}" step="${s}" value="${r}"><output data-unit="${a}">${Number(r).toFixed(s<1?1:0)}${a}</output></label>`}const mi=(i,e,t)=>`<div class="choices" data-choices="${Mt(i)}">${Object.entries(e).map(([n,s])=>De(i+":"+n,s,"",n===String(t)?"chosen":"",'aria-pressed="'+(n===String(t))+'"')).join("")}</div>`,Pt=(...i)=>`<div class="row line">${i.join("")}</div>`,$t=i=>`<h3>${i}</h3>`,Ot=i=>`<p class="hint">${i}</p>`;function ju(i){const e=(i.valueAsNumber-Number(i.min))/(Number(i.max)-Number(i.min))*100;i.style.setProperty("--pct",e+"%")}function zf(i){const e=document.activeElement;return!i.contains(e)||!e.matches(":focus-visible")?null:e.dataset.action?["action",e.dataset.action]:e.dataset.range?["range",e.dataset.range]:null}function Bf(i,e){if(!e)return;const[t,n]=e;[...i.querySelectorAll("[data-"+t+"]")].find(r=>r.dataset[t]===n&&!r.disabled)?.focus({preventScroll:!0})}function ay(i,e,t=!1,{panel:n,side:s="right",onReady:r}={}){const a=ct("sheet"),o=!a.hidden&&a.dataset.panel===n,l=o&&t?a.querySelector(".paper")?.scrollTop:0,c=o&&t&&!!a.querySelector("details[open]"),u=o&&zf(a),f=!o&&document.activeElement.matches("button:focus-visible,summary:focus-visible");a.dataset.panel=n,a.dataset.side=s,a.classList.toggle("switching",!o&&!a.hidden),a.innerHTML=`<div class="sheetTop"><h2 id="panelTitle">${Mt(i)}</h2>${nn("close","关闭","X")}</div><div class="paper">${e}</div>`,a.hidden=!1;const h=a.querySelector(".paper"),d=a.querySelector("details");d&&(d.open=c,d.addEventListener("toggle",()=>{d.open&&h.scrollTop===0&&h.scrollHeight>h.clientHeight&&h.scrollTo({top:d.offsetTop-h.offsetTop,behavior:oy()?"auto":"smooth"})}));for(const m of a.querySelectorAll('input[type="range"]'))ju(m),m.addEventListener("input",()=>ju(m));r?.(h),h.scrollTop=l||0,f?a.querySelector('[data-action="close"]').focus({preventScroll:!0}):Bf(a,u)}function oy(){return ct("studio").classList.contains("still")||matchMedia("(prefers-reduced-motion: reduce)").matches}let eh;function lt(i,e=2200){clearTimeout(eh),ct("notice").textContent=i,ct("notice").classList.toggle("on",!!i),eh=setTimeout(()=>ct("notice").classList.remove("on"),e)}function th(i,e,t="确定"){const n=ct("confirm");return n.innerHTML=`<form method="dialog"><h2>${Mt(i)}</h2><p>${Mt(e)}</p><div class="row line"><button value="cancel">取消</button><button value="yes" class="primary">${t}</button></div></form>`,n.returnValue="",n.showModal(),new Promise(s=>{n.onclose=()=>s(n.returnValue==="yes")})}const nh=new WeakMap;function Ki(i,e){const t=ct(i);if(nh.get(t)===e)return;const n=zf(t);t.innerHTML=e,nh.set(t,e),Bf(t,n)}let ih=!1;function ly(){const i=ct("right").querySelector('[data-action="fullscreen"]');if(!i)return;const e=!!document.fullscreenElement,t=e?"退出全屏":"全屏";i.title=t,i.setAttribute("aria-label",t),i.innerHTML=Ir(e?"Minimize":"Maximize")+"<span>"+t+"</span>"}function cy({view:i,paperBackdrop:e=!1,panel:t,sound:n,h:s,clipping:r,reading:a,spinning:o,hidden:l,canFull:c,motion:u=!0,fine:f=!1,pieces:h=0}){const d=i==="edit"||i==="white",m=i==="room",v=i==="photo",g=ct("studio");c&&!ih&&(ih=!0,document.addEventListener("fullscreenchange",ly));for(const[M,b]of[["undo",s.canUndo],["redo",s.canRedo]]){const w=ct("actions").querySelector('[data-action="'+M+'"]');w&&w.disabled===b&&(w.disabled=!b)}g.dataset.view=i,g.dataset.panel=t||"";for(const[M,b]of Object.entries({quiet:l,dark:m||v&&!e,clipping:r,reading:a,still:!u}))g.classList.toggle(M,!!b);const p=M=>M===t?"chosen":"",_=(M,b)=>De("view:"+M,b,"",M===i?"current":"",'aria-pressed="'+(M===i)+'"');Ki("views",a?"":v?De("back","退出摄影","ArrowLeft"):_("edit","插花")+_("white","纯白")+_("room","花房")),Ki("actions",(d&&!a?nn("undo","撤销","Undo2","undo",s.canUndo?"":"disabled")+nn("redo","重做","Redo2","redo",s.canRedo?"":"disabled")+"<i></i>":"")+nn("sound",n?"关闭声音":"打开声音",n?"Volume2":"VolumeX")+(a?"":nn("save","保存作品","Bookmark",p("save"))+De("library","作品集","LibraryBig","library "+p("library")))),Ki("left",a?"":d&&i==="edit"?nn("prev","上一页","ChevronLeft")+'<span id="pageNo"></span>'+nn("next","下一页","ChevronRight")+"<i></i>"+nn("upload","从照片摘花","ImagePlus"):m||v?nn("home","复位视角","Focus"):""),Ki("right",(a?"":nn("help","使用指南","CircleHelp",p("help")))+nn("quiet",l?"显示操作":"隐藏操作",l?"Eye":"EyeOff")+(c?nn("fullscreen",document.fullscreenElement?"退出全屏":"全屏",document.fullscreenElement?"Minimize":"Maximize"):""));const y=(M,b,w,x)=>De(M,b,w,x??p(M));Ki("dock",a?De("return","工作台","ArrowLeft")+De("spin",o?"暂停":"旋转",o?"Pause":"Play")+De("openCard","读贺卡","MailOpen")+De("receive","收藏花作","Heart","primary"):m?y("map","探索","Compass")+y("basket","花篮","Leaf")+y("light","环境","Daylight")+y("display","展台","House")+y("view:edit","回桌","Armchair"):v?y("camera","镜头","Aperture")+y("snapshot","拍照","Lens","primary")+y("video","录制环绕","Play"):y("flowers","花材","Sprig")+y("vessel","花器","Porcelain")+De("trim",r?"放回":"修剪","Shears",r?"chosen":"",'aria-pressed="'+!!r+'"')+"<i></i>"+y("light","环境","Daylight")+y("shoot","摄影","Lens")+y("gift","花礼","Parcel")),Ki("roomtools",m?`<div class="pad">${[["W","前进","ArrowUp"],["A","左移","ArrowLeft"],["S","后退","ArrowDown"],["D","右移","ArrowRight"]].map(([M,b,w])=>nn("move",b,w,"",`data-move="Key${M}"`)).join("")}</div>${De("interact","互动","Hand","interact")}`:""),Ki("modeTools",d&&!a?r?De("fine","精剪","Focus",f?"chosen":"",'aria-pressed="'+!!f+'"')+(h>0?De("sweep","清理","Brush"):""):nn("stems","花枝与构图","Leaf",p("stems"))+nn("home","复位视角","Focus")+nn("clear","重新创作","RotateCcw"):""),t||(ct("sheet").hidden=!0)}function Fr(i,e){if(!i)throw Error("导出失败，请降低分辨率后重试。");const t=document.createElement("a");t.download=e,t.href=URL.createObjectURL(i),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4)}async function uy(i,e=2560,t=!1){const{renderer:n,camera:s,scene:r,photo:a}=i,{width:o,height:l}=n.getSize(new ve),c=n.getPixelRatio(),u=r.background,f=e/Math.max(o,l),h=Math.round(o*f),d=Math.round(l*f),m=document.createElement("canvas");m.width=h,m.height=d;const v=m.getContext("2d",a.aperture?{colorType:"float16"}:{}),g=s.position.clone(),p=s.filmOffset,_=i.arrangement.localToWorld(a.anchor?.clone()??new H(0,a.focus,0)),y=Math.max(.05,_.sub(g).dot(s.getWorldDirection(new H))),M=a.aperture*32e-5,b=M?18:1;try{i.paused=!0,n.setPixelRatio(1),n.setSize(h,d,!1),t&&(r.background=null,n.setClearColor(0,0));for(let x=0;x<b;x++){const S=2.39996*x,R=M*Math.sqrt(x/b),T=Math.cos(S)*R,P=Math.sin(S)*R,N=d/(2*Math.tan(s.fov*Math.PI/360)*Math.max(.05,y));s.position.copy(g),s.translateX(T),s.translateY(P),s.setViewOffset(h,d,-T*N,P*N,h,d),n.render(r,s),v.globalCompositeOperation=t?"lighter":"source-over",v.globalAlpha=t?1/b:1/(x+1),v.drawImage(n.domElement,0,0,h,d)}}finally{s.position.copy(g),s.clearViewOffset(),s.filmOffset=p,r.background=u,n.setPixelRatio(c),n.setSize(o,l,!1),i.paused=!1}const w=await new Promise(x=>m.toBlob(x,"image/png"));Fr(w,"拾花-"+Date.now()+".png")}async function hy(i,e){if(!window.MediaRecorder||!i.renderer.domElement.captureStream)throw Error("此浏览器无法录制，请使用 Chrome 或 Edge。");const t=i.renderer.domElement.captureStream(30),n=["video/webm;codecs=vp9","video/webm","video/mp4"].find(l=>MediaRecorder.isTypeSupported(l)),s=new MediaRecorder(t,{mimeType:n||"",videoBitsPerSecond:9e6}),r=[],a=new Promise((l,c)=>{s.ondataavailable=u=>{u.data.size&&r.push(u.data)},s.onstop=l,s.onerror=c}),o=i.orbit.yaw;try{s.start();const l=performance.now();if(await new Promise(u=>{const f=h=>{const d=Math.min(1,(h-l)/8500);i.orbit.yaw=o+Math.PI*2*d,e(1-d),d===1||document.hidden?u():requestAnimationFrame(f)};requestAnimationFrame(f)}),s.stop(),await a,!r.length)throw Error("未录到画面。");const c=s.mimeType.includes("mp4")?"mp4":"webm";Fr(new Blob(r,{type:s.mimeType}),"拾花-环绕."+c)}finally{t.getTracks().forEach(l=>l.stop()),i.orbit.yaw=o}}const kf=["#e7d7ba","#ead1ce","#cbd7c2","#c8d4df"],Hf=["#9c4e4a","#5a7048","#866440","#4e6580"],fy="http://www.w3.org/2000/svg";function dy(i){const e=document.createElement("article");return e.className="greeting",e.innerHTML=`<small>${Mt(i.to||"给你")}</small><p>${Mt(i.message||"见花如面。")}</p><small>${Mt(i.from||"拾花")}</small>`,e.outerHTML}function Vf(i){const e=document.createElement("div");return e.className="parcel",e.style.setProperty("--wrap",kf[i.paper]),e.style.setProperty("--silk",Hf[i.ribbon]),e.innerHTML=`<div class="fold leftFold"></div><div class="fold rightFold"></div><div class="band"></div><svg class="bow" viewBox="0 0 200 120" xmlns="${fy}"><g fill="none" stroke="var(--silk)" stroke-width="14" stroke-linecap="round"><path d="M98 62C-15 -21 22 104 99 60C204 -28 180 108 98 60C69 66 71 103 37 101M99 60Q135 60 146 104"/></g><g stroke="#ffffff57" stroke-width="2" fill="none"><path d="M98 59C-15 -24 22 101 99 57C204 -31 180 105 98 57C69 63 71 100 37 98M99 57Q135 57 146 101"/></g><rect x="86" y="44" width="27" height="28" rx="9" fill="var(--silk)" stroke="#ffffff60"/></svg>`,e.outerHTML}function py(i,e,t=""){const n=(s,r,a,o)=>`<div class="row line">${r.map((l,c)=>De(s+":"+c,o[c],c===a?"Check":"","swatch",'style="background:'+l+'" aria-pressed="'+(c===a)+'"')).join("")}</div>`;return`<div class="giftPreview"><img src="${e}" alt="花礼预览">${i.wrapped?Vf(i):""}</div>`+mi("wrap",{yes:"包好花礼",no:"直接赏花"},i.wrapped?"yes":"no")+(i.wrapped?$t("包装纸")+n("paper",kf,i.paper,["牛皮","樱粉","浅绿","雾蓝"])+$t("缎带")+n("ribbon",Hf,i.ribbon,["枣红","苔绿","琥珀","海蓝"]):"")+$t("随花贺卡")+`<input type="text" data-card="to" aria-label="收件人" placeholder="写给谁" maxlength="30" value="${Mt(i.to)}"><textarea data-card="message" maxlength="160" aria-label="赠言" placeholder="想对对方说的话">${Mt(i.message)}</textarea><input type="text" data-card="from" placeholder="署名" maxlength="30" aria-label="署名" value="${Mt(i.from)}">`+Pt(De("pregift","预览","Eye"),De("share","生成链接","Share2","primary"))+Pt(De("webGift","导出独立花礼网页","Download","primary"))+(t?`<input type="text" id="giftURL" aria-label="分享链接" readonly value="${Mt(t)}">`+Pt(De("copylink","复制链接","Copy")):"")+Ot("仅包含花型、花色、布局和贺卡。个人照片和花枝笔记留在本机。"+(location.protocol==="file:"||/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?"链接仅限本机使用。将独立网页发给朋友，对方可用桌面浏览器直接打开。":"持有链接即可查看贺卡。"))+Pt(De("giftFile","保存 .hana","Download"),De("loadGift","打开 .hana","MailOpen"))}function my(i,e){const t=new URL(location.href);return t.search="",t.hash="gift="+Va(i,e),t.href}async function gy(i,e){const t=Va(i,e),n=globalThis.HANA_SHELL?globalThis.HANA_SHELL.replace("__HANA_RUN__",()=>document.getElementById("hana-run").textContent):await(await fetch("./拾花.html")).text();if(!n.includes('id="hana-run"')||!n.includes('<meta name="hana-gift" content="">'))throw Error("此版本没有离线网页包，请使用花礼文件。");const s=n.replace('<meta name="hana-gift" content="">','<meta name="hana-gift" content="'+t+'">');Fr(new Blob([s],{type:"text/html;charset=utf-8"}),"送你一束花.html")}function vy(i,e){Fr(new Blob([Va(i,e)],{type:"text/plain"}),"一束花.hana")}function Dl(i,e,t=!1){const n=document.createElement("dialog");n.className="present",n.innerHTML=`<div class="giftInner">${dy(i)}${!t&&i.wrapped?Vf(i):""}</div><div class="presentFoot"></div>`,document.body.append(n);let s=t||!i.wrapped;const r=()=>{n.querySelector(".presentFoot").innerHTML=s?De("open","欣赏花作","Flower2","primary"):De("unwrap","拉开缎带","Gift","primary")};r();function a(){s=!0,n.classList.add("revealed"),r(),n.querySelector("button").focus()}let o;n.onpointerdown=l=>{!s&&l.target.closest(".parcel")&&(o=l.clientX,n.setPointerCapture(l.pointerId))},n.onpointermove=l=>{!s&&o!==void 0&&Math.abs(l.clientX-o)>56&&(a(),o=void 0)},n.onpointerup=()=>o=void 0,n.onclick=l=>{const c=l.target.closest("button")?.dataset.action;c==="unwrap"&&a(),c==="open"&&n.close()},n.onclose=()=>{n.remove(),e()},n.showModal()}const xy={flowers:"花材",vessel:"花器与水",stems:"花枝与构图",light:"花房环境",stem:"修整花枝",source:"花的来处",gift:"寄一束花",save:"保存花作",library:"我的作品",help:"使用指南",credits:"摄影与制作",map:"探索花房",basket:"花篮",display:"花房展台",camera:"摄影"},_y={glass:"白昼玻璃",court:"借景庭院",arch:"南法拱窗"},My={sun:"晴天",cloud:"多云",overcast:"阴天",rain:"小雨",storm:"雷雨",snow:"落雪"},yy={spring:"疏枝",summer:"初夏",autumn:"暖秋",winter:"素雪"},sh={spring:[["bougainvillea",-.21,.44],["poppy",.204,.31],["grass",.41,.12]],summer:[["hydrangea",-.018,.285],["delphinium",.17,.43],["eucalyptus",-.17,.345],["daisy",.16,.236]],autumn:[["rose",.05,.315],["peony",-.094,.195],["tulip",.174,.418],["eucalyptus",-.15,.456]],winter:[["orchid",.089,.345],["poppy",-.12,.248],["grass",-.235,.12]]},Sy={spring:["poppy","peony","tulip","daisy","rose"],summer:["hydrangea","bougainvillea","delphinium","rose"],autumn:["eucalyptus","daisy","rose","bougainvillea","grass"],winter:["orchid","tulip","eucalyptus"]};function by({photos:i,custom:e,stars:t=[],rackFilter:n}){const s=(a,o)=>a.map((l,c)=>({item:l,i:c,origin:o,key:l.id||l.kind})),r=[...s(e,"custom"),...s(i,"photos")].sort((a,o)=>Number(n.priority.has(o.key))-Number(n.priority.has(a.key))).map(({item:a,i:o,origin:l,key:c})=>{const u=t.includes(c),f=l==="custom"?"custom":"add";return`<div class="rackEntry" data-kind="${Mt(a.kind)}" data-origin="${l}" data-starred="${u}">
     <button type="button" data-action="${f}:${o}" class="sample" aria-label="${Mt(a.name)}" title="${Mt(a.name)}">
       <img src="${Mt(a.photo)}" alt="" loading="lazy" draggable="false"><span>${Mt(a.name)}</span>
     </button>
     ${nn("star:"+c,(u?"取消收藏":"收藏")+a.name,"Bookmark","bookmark",'aria-pressed="'+u+'"')}
   </div>`}).join("");return`<div class="rackFilters">
    <div role="group" aria-label="花材来源">${[["all","全部"],["starred","收藏"],["custom","我的"]].map(([a,o])=>`<button type="button" data-filter="${a}" aria-pressed="${a==="all"}">${o}</button>`).join("")}</div>
    <label class="selectSeason"><select aria-label="季节">
       <option value="">四季</option><option value="spring">春日</option><option value="summer">盛夏</option>
       <option value="autumn">秋意</option><option value="winter">冬日</option>
     </select>${Ir("ChevronDown")}</label>
  </div>
  <div class="samples">${r}</div>
  <p hidden class="emptyRack hint" role="status"></p>`}function wy(i,e){(!e||!i.rackFilter)&&(i.rackFilter={source:"all",season:"",priority:new Set(i.stars)});const t=i.rackFilter;return n=>{const s=n.querySelectorAll("[data-filter]"),r=n.querySelector(".selectSeason select"),a=n.querySelectorAll(".rackEntry"),o=n.querySelector(".emptyRack"),l=()=>{let c=0;for(const u of s)u.setAttribute("aria-pressed",String(t.source===u.dataset.filter));for(const u of a){const{kind:f,origin:h,starred:d}=u.dataset,m=t.source==="all"||t.source===h||t.source==="starred"&&d==="true";u.hidden=!m||!!t.season&&!Sy[t.season].includes(f),u.hidden||c++}o.hidden=c>0,o.textContent=t.season?"这个季节没有匹配的花材。试试切回「四季」。":t.source==="custom"?"点「从照片摘花」，把喜欢的花收入相册。":"点花名旁的书签，即可收藏这枝花。"};r.value=t.season,r.onchange=()=>{t.season=r.value,l()};for(const c of s)c.onclick=()=>{t.source=c.dataset.filter,l()};l()}}function Ey(i){const e=(t,n,s,r)=>Qn("stem."+t,n,s,r,1,Math.round(i[t]*(t==="turn"?180/Math.PI:100)),t==="turn"?"°":"xyz".includes(t)?" cm":"%");return`<div class="stemTools">
   ${De("cut","剪短","Shears")}${De("source","来处","BookOpen")}${De("replace","换花","Sprig")}${De("dupe","复制","Copy")}${De("remove","拔出","Trash2")}
   </div>
   ${e("y","高度",12,72)}${e("turn","朝向",-180,180)}
   <details>
    <summary>${Ir("SlidersHorizontal")}精细调节${Ir("ChevronDown")}</summary>
    ${e("x","左右",-50,50)}${e("z","前后",-32,32)}${e("bend","弯曲",-100,100)}${e("scale","大小",50,160)}
    ${i.kind==="grass"?"":e("open","开放",0,100)+e("leaves","枝叶",0,100)}
    ${Pt(`<label class="row">花色　<input aria-label="花色" data-range="stem.color" type="color" value="${Mt(i.color||"#dd9988")}"></label>`,De("natural","恢复原色"),i.kind==="grass"?"":De("pluck","摘叶","Leaf"))}
    ${Pt(De("stems","所有花枝","ArrowLeft"),De("close","完成","Check","primary"))}
   </details>`}function Ty(i,e,t){const{h:n,s,g:r,photos:a,custom:o,works:l,basket:c,credits:u,stored:f,picked:h,replaceId:d,stand:m,edge:v}=e,g=n.value,p=g.stems.find(x=>x.id===h),_=x=>o.find(S=>S.id===x.source)?.name||Mi[x.kind],y=()=>Pt(De("preset:initial","初始花作","RotateCcw"),De("clear","清空花器","Trash2"));let M="",b=xy[i];const w={panel:i,side:["flowers","vessel","stems"].includes(i)&&s.view==="edit"?"left":"right"};switch(i){case"flowers":b=d?"替换花枝":"花材架",w.onReady=wy(e,t),M=Pt(De("upload","从照片摘花","ImagePlus","primary"),De("toGarden","去花园","Sprig"))+(d?Ot("选择新的花材，原有位置会保留。"):"")+by(e)+Pt(De("grass","线叶","Leaf"),De("basket","花篮 · "+c.length,"Hand"))+Pt(De("stems","花枝与构图","SlidersHorizontal"),De("credits","照片来源","Images"));break;case"stems":M=$t("花器里 · "+g.stems.length+" 枝")+(g.stems.length?g.stems.map((x,S)=>De("stem:"+x.id,S+1+"　"+_(x),"Leaf","wide")).join(""):Ot("打开相册，选择第一枝花。"))+$t("参考构图")+mi("preset",yy,"")+y()+Pt(De("flowers","添加花材","Plus"));break;case"stem":if(!p)return;if(b=_(p),!t||e.stemCard?.id!==p.id){const x=r.stemPos(p.id).x;e.stemCard={id:p.id,side:x>=innerWidth/2?"left":"right"}}w.side=e.stemCard.side,M=Ey(p);break;case"source":{if(!p)return;const x=o.find(S=>S.id===p.source)||a.find(S=>S.kind===p.kind);M=(x?`<img class="preview" src="${Mt(x.photo)}" alt="${Mt(_(p))}">`:"")+(x?.cut?`<img style="height:64px" src="${Mt(x.cut)}" alt="摘花选区">`:"")+$t(Mt(_(p))+"　·　"+(p.source==="garden"?"亲手采摘":x?.cut?"我的照片":"花材图鉴"))+Ot("写下时间、地点或想记住的瞬间。笔记只保存在本机。")+`<textarea id="memory" maxlength="320" aria-label="花枝笔记" placeholder="那天，花开在……">${Mt(p.memory)}</textarea>`+Pt(De("stem:"+p.id,"返回花枝","ArrowLeft"),De("remember","保存回忆","Heart","primary"));break}case"vessel":M=$t("器形")+mi("vase",mf,g.vessel)+Qn("work.size","大小",72,135,1,g.size*100,"%")+Pt(`<label class="row">器色　<input data-range="work.glaze" type="color" aria-label="器色" value="${g.glaze||"#fffaee"}"></label>`,De("unglaze","恢复釉色"))+$t("水面")+Qn("work.water","水位",0,100,1,g.water*100,"%")+Pt(De("pour","加水","Droplets"),De("drain","倒空"))+Ot("轻点水面可以拨动涟漪。拖动花器旋转，滚轮或双指缩放。");break;case"light":M=$t("空间")+mi("theme",_y,s.theme)+$t("天色")+mi("weather",My,s.weather)+Qn("setting.hour","时间",0,23.9,.1,s.hour," h")+Pt(De("realtime",s.realtime?"停止同步":"跟随本地时间","Sun",s.realtime?"chosen":""),De("window",s.windowOpen?"关窗":"开窗","Wind"))+Qn("setting.wind","风力",0,100,1,s.wind*100,"%")+$t("声音与动态")+Pt(De("sound",e.audio.enabled?"静音":"自然声","Volume2",e.audio.enabled?"chosen":""),De("music","音乐","Music",s.music?"chosen":""),De("motion",s.motion?"减少动态":"开启动态"))+Qn("setting.volume","音量",0,100,1,s.volume*100,"%")+$t("画质")+mi("quality",["流畅","中","高","极高","电影"],s.quality)+Ot("在花房中可看见完整的建筑、窗外天气与花园。桌前会随时刻与天气改变采光。");break;case"save":M=`<img class="preview" src="${r.snapshot()}" alt="当前花作">`+$t("作品名称")+`<input id="workTitle" type="text" aria-label="作品名称" maxlength="36" value="${Mt(g.title)}">`+Pt(De("saveAs","另存作品","Save",f?"":"primary"),f?De("overwrite","更新作品","Check","primary"):"")+Ot("作品与照片保存在当前浏览器。清除网站数据会移除本机收藏。");break;case"library":M=(l.length?l.map(x=>`<article><img class="preview" src="${x.cover}" alt=""><h3 class="workName">${Mt(x.work.title)}</h3>${Ot(new Date(x.at).toLocaleString("zh-CN")+"　·　"+x.work.stems.length+" 枝")}${Pt(De("load:"+x.id,"继续创作","PenLine"),De("place:"+x.id,"摆放","House"),nn("delete:"+x.id,"删除作品","Trash2"))}</article><hr>`).join(""):Ot("这里收藏你亲手完成的花作。点右上角书签即可保存。"))+Pt(De("save","保存花作","Bookmark"),De("loadGift","打开花礼文件","Gift"))+Pt(De("backUp","备份本机作品","Download"),De("restore","导入备份","Upload"));break;case"gift":M=py(e.card,r.snapshot(520),e.link);break;case"camera":M=$t("布景")+mi("background",{room:"花房",white:"白底",alpha:"透明 PNG"},r.photo.bg)+Qn("photo.fov","视野",20,66,1,r.photo.fov,"°")+Qn("photo.exposure","曝光",.4,2,.1,r.photo.exposure)+Qn("photo.focus","焦点高度",0,115,1,Math.round(r.photo.focus*100)," cm")+Qn("photo.aperture","景深虚化",0,100,1,r.photo.aperture,"%")+$t("图片长边")+mi("edge",{1920:"1920",2560:"2560",3840:"3840"},v)+Ot("点花枝对焦。拖动调整角度，滚轮缩放，按住 Shift 拖动平移。景深和透明背景用于导出的照片，录制保留实时画面。")+Pt(De("snapshot","导出照片","Camera","primary"),De("home","复位","Focus"));break;case"map":M=mi("goto",C_,e.stop)+Ot("拖动环视，WASD 或左下方向键走动。点物品互动，也可对准物品按 E。花园入口在工作台左侧。")+Pt(De("light","环境设置","Sun"));break;case"basket":M=(c.length?Ot("选择花枝带到工作台。采过的花材可以重复取用。")+c.map((x,S)=>De("plant:"+S,Mi[x.kind],"Leaf","wide")).join(""):Ot("走到花园，点击一枝花把它放进花篮。"))+Pt(De("toGarden","去花园","Compass"),De("plantAll","全部插入","Flower2","",c.length?"":"disabled"));break;case"display":M=Ot(m?"展台上正摆着「"+Mt(m.title)+"」。":"可以把正在创作的花摆到身后的展台。")+Pt(De("arrange","摆放当前作品","House"),De("standClear","收起展品","","",m?"":"disabled"))+Pt(De("library","从作品集选择","LibraryBig"));break;case"help":M=$t("从相册摘花")+Ot("点照片自动插入，或把照片中的花拖到浅盘上方。左右翻页，点相册旁的加号导入个人照片。花材架里的书签可以收藏花材，也可以按季节选花。")+$t("布置与修剪")+Ot("点一枝花调节高度和朝向，展开「精细调节」可改变前后位置、弯曲和花色。点水壶加水，点水面拨动涟漪。")+$t("连续修剪")+Ot("从桌上或底栏拖起剪刀，对准枝叶松手。也可以拿起后连续点剪。点「放回」、点鼠标右键或按 Esc 收起。")+Ot("「精剪」可剪外瓣和花头。点落在插花桌上的花头或侧枝可重插，点散叶可移除。桌上保留最近八件，误剪可撤销。")+$t("视角与快捷键")+Ot("拖动空白处旋转，滚轮或双指缩放，Shift 拖动平移。花房里用 WASD 移动，E 互动。Ctrl + Z 撤销，Ctrl + Y 重做。H 隐藏操作，Esc 返回。")+Pt(De("credits","来源与致谢","ExternalLink"),De("reset","恢复示例","RotateCcw"));break;case"credits":M=Ot('拾花 · 原创三维花艺工作室。摘花灵感来自 Renee Du 的 <a href="https://renee-du.github.io/bouquet/ikebana/" target="_blank" rel="noopener">Camera Roll Ikebana</a>。')+Ot("相册使用 Wikimedia Commons 摄影作品，转为 WebP，页面裁切显示。图片沿用下列各自的许可。远景含 AI 生成图，花材与空间为程序建模。")+u.map(x=>Ot(`<a href="${Mt(x.link)}" target="_blank" rel="noopener">${Mi[x.kind]}</a>　${Mt(x.author)} · <a href="${Mt(x.terms)}" target="_blank" rel="noopener">${Mt(x.license)}</a>`)).join("")+Ot("使用 Three.js、Lucide 与 fflate。")+Pt(De("help","使用指南"));break;default:return}ay(b,M,t,w)}function Ay(){let i,e,t,n,s,r=0,a=!1,o=0;const l=()=>i.currentTime;function c(v,g,p=.23){v.gain.setTargetAtTime(g,l(),p)}function u(v,g,p,_="bandpass"){const y=i.createBufferSource(),M=i.createBiquadFilter(),b=i.createGain();return y.buffer=t,y.loop=!0,M.type=_,M.frequency.value=v,M.Q.value=.7,y.connect(M).connect(b).connect(e),y.start(l(),Math.random()*2),b.gain.value=g,p&&(b.gain.exponentialRampToValueAtTime(1e-5,l()+p),y.stop(l()+p)),b}function f(v,g,p,_,y=0,M="sine"){const b=i.createOscillator(),w=i.createGain(),x=l()+y;b.type=M,b.frequency.setValueAtTime(v,x),b.frequency.exponentialRampToValueAtTime(g,x+p),w.gain.setValueAtTime(1e-5,x),w.gain.linearRampToValueAtTime(_,x+.008),w.gain.exponentialRampToValueAtTime(1e-5,x+p),b.connect(w).connect(e),b.start(x),b.stop(x+p+.02)}function h(v){if(!(!a||!i)){if(v==="pick"&&(f(1830,1760,.14,.022),f(3280,3050,.12,.008,.018)),v==="park"&&(u(540,.095,.135),f(1380,1050,.19,.024,.015)),v==="paper"&&(u(1020,.08,.42),u(4100,.042,.23)),v==="clip"&&(u(4800,.3,.093),f(3580,3140,.128,.02,.063),f(4100,4020,.152,.011,.071),f(2640,900,.112,.059,.049,"triangle")),v==="water"&&(f(490,1270,.19,.092),f(820,1310,.136,.04,.082),u(2600,.064,.36)),v==="dip"){const g=.96+.11*Math.random();u(3700,.032,.12),f(575*g,1090*g,.125,.048),f(1220*g,1620*g,.069,.012,.026)}if(v==="seat"&&(u(980,.073,.18),u(3650,.024,.081),f(240,154,.067,.022)),v==="pour"){u(2300,.085,2.3);for(let g=0;g<18;g++)f(400+Math.random()*320,1200,.115,.036,.42+g*.047)}v==="save"&&(f(659,659,1.1,.094),f(988,988,1.3,.065,.155)),v==="shoot"&&(u(1850,.38,.061),u(500,.22,.14))}}function d(v){if(!i&&v){i=new AudioContext,e=i.createGain(),e.gain.value=.35,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate*5,i.sampleRate);const g=t.getChannelData(0);for(let p=0;p<g.length;p++)g[p]=Math.random()*2-1;n=u(560,0,0,"lowpass"),s=u(3100,0,0)}a=v,i&&(v?i.resume():i.suspend()),v&&h("save")}function m(v){if(!a||i.state!=="running")return;const g=v.windowOpen?1:.48;if(c(e,v.volume),c(n,(.032+v.wind*.098)*g),c(s,({rain:.073,storm:.14,snow:.018}[v.weather]||0)*g),r<l()){if(r=l()+2.6+Math.random()*2.5,v.music){const p=[261.63,329.63,392,493.88,587.33,440,329.63,293.66][o++%8];f(p,p,3.8,.1),f(p*1.5,p*1.5,3,.041,.23),f(p*2,p*2,2.8,.02,.51)}v.hour>5&&v.hour<18&&v.weather==="sun"&&(f(2280,3380,.162,.026*g),f(2650,1950,.22,.02*g,.18)),v.weather==="storm"&&u(145,.38,3,"lowpass")}}return{toggle:d,play:h,update:m,get enabled(){return a},pause(){i?.suspend()},resume(){a&&i?.resume()}}}function Ry(i,e){const{g:t,s:n,audio:s}=i,r=ct("scene"),a=ct("hover"),o=C=>e.act(C).catch(e.error),l=new Map;let c=null,u=0,f,h=0;const d=t.album.pages.map(()=>{const C=document.createElement("div");return C.className="pick",ct("markers").append(C),C}),m=document.createElement("img");m.hidden=!0,m.className="photoCut",ct("markers").append(m);const v=new H,g=ct("studio");let p=performance.now(),_=!1,y=null,M=null;function b(){p=performance.now(),g.classList.contains("idle")&&g.classList.remove("idle")}for(const C of["pointerdown","pointermove","keydown","wheel","focusin"])document.addEventListener(C,b,{passive:!0,capture:!0});const w=document.createElement("div");w.style.cssText="position:fixed;pointer-events:none;transform:translate(-50%,-50%);width:14px;height:14px;border-radius:50%;border:1px solid #fff;box-shadow:0 0 0 1px #27413299, 0 1px 5px #1c291e42;z-index:2",g.append(w),w.hidden=!0;function x(){M=null,w.hidden=!0,_&&(a.hidden=!0,delete a.dataset.cut),_=!1,y=null}function S(C,z,U){const q=t.aimCut(C,z,U,i.fine);if(t.shears.move(C,z,q),r.style.cursor="none",_=!0,y=q,w.hidden=a.hidden=!q,!q){if(i.h.value.scraps?.length){const B=t.pick(C,z);B?.action==="scrap"&&(a.hidden=!1,a.textContent=B.label,a.style.left=gt(C,98,innerWidth-98)+"px",a.style.top=Math.max(66,z-24)+"px")}return}a.dataset.cut=q.blocked?"safe":q.type,a.textContent=q.label,a.style.left=gt(q.x,112,innerWidth-112)+"px",a.style.top=gt(q.y-(U?52:29),64,innerHeight-88)+"px",w.style.left=q.x+"px",w.style.top=q.y+"px",w.style.background=q.blocked?"#efe8df8c":"#7a9d7630"}function R(C,z,U,q){q&&o("trim"),c={action:q?"take":"clip",id:C.pointerId,x:z,y:U,startX:z,startY:U,moved:!1},S(z,U,C.pointerType==="touch")}let T=null;g.addEventListener("click",C=>{T===null||C.detail===0||!C.target.closest('[data-action="trim"]')||C.pointerId!=null&&C.pointerId!==T||(T=null,C.preventDefault(),C.stopPropagation())},!0),g.addEventListener("pointerdown",C=>{T=null,C.target.closest('[data-action="trim"]')&&!i.block&&!i.reading&&!i.clip&&C.button===0&&!c&&(C.preventDefault(),T=C.pointerId,l.set(C.pointerId,{x:C.clientX,y:C.clientY}),r.setPointerCapture(C.pointerId),R(C,C.clientX,C.clientY,!0))});function P(){if(M&&i.clip&&!c&&S(...M),M=null,i.clip||(_&&x(),r.style.cursor==="none"&&(r.style.cursor="")),!i.clip&&c&&["clip","take"].includes(c.action)&&N(),!i.panel&&!i.hidden&&!i.clip&&!i.block&&!c&&!i.reading&&n.view!=="room"&&performance.now()-p>7200&&!document.querySelector("dialog[open]")&&(g.classList.contains("idle")||(g.classList.add("idle"),a.hidden=!0)),d.forEach((C,z)=>{if(C.hidden=n.view!=="edit"||!!c||i.hidden||i.clip,C.hidden)return;const U=t.album.pages[z],q=t.project(U.localToWorld(v.set(z===0?-.114:.114,.042,0)));C.style.left=q.x+"px",C.style.top=q.y+"px",(q.hidden||q.y<100||q.y>innerHeight-80)&&(C.hidden=!0)}),f&&c){const C=f;f=null,C()}}function N(){c?.preview&&(i.h.cancel(),t.holdFrame(!1),t.sync(i.h.value)),t.clearGhost(),x(),t.shears.hover(!1),c=null,f=null,a.hidden=m.hidden=!0,m.style.opacity="",r.style.cursor=""}function F(C,z,U){t.shears.hover(C?.action==="scissors"),r.style.cursor=i.clip?"crosshair":C?.action==="page"||C?.action==="stem"?"grab":C?"pointer":"";const q=C?.label||(C?.action==="stem"?(i.clip?"修剪":"")+Mi[i.h.value.stems.find(B=>B.id===C.id)?.kind]:"");a.hidden=!q||!!i.hidden||!!i.reading||!!i.panel,!a.hidden&&(a.textContent=q,a.style.left=gt(z,90,innerWidth-90)+"px",a.style.top=Math.max(55,U-8)+"px")}function L(){const[C,z]=[...l.values()];return Math.hypot(C.x-z.x,C.y-z.y)}r.onpointerdown=C=>{if(i.block||C.button>2)return;const{clientX:z,clientY:U,pointerId:q}=C;if(l.set(q,{x:z,y:U}),r.setPointerCapture(q),l.size>1){N(),u=L();return}if(a.hidden=!0,i.reading&&t.orbit.auto&&o("spin"),i.clip&&C.button===2){l.delete(q),o("trim");return}const B=i.reading||i.hidden&&!["edit","white"].includes(n.view)?null:t.pick(z,U);if(i.clip&&(B?.action!=="scrap"||t.aimCut(z,U,C.pointerType==="touch",i.fine))){R(C,z,U,!1);return}if(i.panel&&!["stem","camera"].includes(i.panel)&&(e.open(),!B||n.view==="room"))return;const ee=C.shiftKey||C.button!==0;if(!ee&&B?.action==="scissors"){R(C,z,U,!0);return}if(c={x:z,y:U,id:q,startX:z,startY:U,hit:B,action:ee?"pan":n.view==="room"?"look":B?.action||"orbit",pan:ee,moved:!1},c.action==="page"){const fe=B.entry=S_(B);fe.cut&&(m.src=fe.cut,m.hidden=!1,m.style.left=z+"px",m.style.top=U+"px"),s.play("paper")}if(c.action==="stem"){const fe=t.stemPos(B.id);c.dx=fe.x-z,c.dy=fe.y-U,c.depth=fe.depth}r.style.cursor="grabbing"},r.onpointermove=C=>{const{clientX:z,clientY:U,pointerId:q}=C;if(l.has(q)&&l.set(q,{x:z,y:U}),l.size>1){const ee=L();ee>5&&u>5&&t.zoom(Math.log(u/ee)*900),u=ee;return}if(!c){if(i.clip){M=[z,U,C.pointerType==="touch"];return}C.pointerType==="mouse"&&performance.now()-h>32&&(h=performance.now(),F(t.pick(z,U),z,U));return}if(q!==c.id)return;const B=c;if(Math.hypot(z-B.startX,U-B.startY)>5&&(B.moved=!0),!!B.moved){if(B.action==="clip"||B.action==="take")f=()=>S(z,U,C.pointerType==="touch");else if(B.action==="scrap")B.hit.reusable&&(f=()=>t.showGhost(B.hit.entry,z,U));else if(B.action==="page"){const ee=Math.hypot(z-B.startX,U-B.startY),fe=gt(innerWidth*.22,118,248);f=()=>t.showGhost(B.hit.entry,z,U,gt(ee/fe,0,1)),B.hit.entry.cut&&(m.style.left=z+"px",m.style.top=U+"px",m.style.opacity=gt(1-ee/(fe*.45),0,1))}else B.action==="stem"&&!i.clip?f=()=>{const ee=t.position(z+B.dx,U+B.dy,B.hit.id,B.depth);ee&&(B.preview||t.holdFrame(!0),B.preview=!0,i.h.preview(fe=>yi(fe,B.hit.id,ee)),t.sync(i.h.value))}:t.rotate(z-B.x,U-B.y,B.pan);B.x=z,B.y=U}};function O(C){if(l.delete(C.pointerId),!c||C.pointerId!==c.id)return;if(C.type!=="pointerup"){N();return}f&&(f(),f=null);const z=c,{hit:U}=z;c=null;const q=t.liftedPoint;if((!q||!["page","scrap"].includes(z.action))&&t.clearGhost(),r.style.cursor="",m.hidden=!0,m.style.opacity="",z.action==="clip"||z.action==="take"){if(!i.clip)return;z.action==="take"&&!z.moved&&t.shears.move(gt(z.x,74,innerWidth-135),Math.min(z.y-46,innerHeight-165),null),(z.action==="clip"||z.moved)&&(S(C.clientX,C.clientY,C.pointerType==="touch"),y&&!y.blocked?e.cut(y):y?.blocked&&lt(y.label,1250)),x(),r.style.cursor="none";return}if(i.hidden&&(!U||i.reading)){z.moved||o("quiet");return}if(!i.reading){if(z.action==="scrap"){(!z.moved||U.reusable)&&e.rescue(U,z.moved?t.position(C.clientX,C.clientY,i.h.value.nextId)||{}:{},q),t.clearGhost();return}if(z.action==="page"){const B=C.clientX,ee=C.clientY;if(z.moved){const fe=t.project(t.arrangement.localToWorld(v.set(0,.03,0)));if(!(Math.abs(B-fe.x)<innerWidth*.39&&ee<fe.y+innerHeight*.14)||t.pick(B,ee)?.action==="page"){t.clearGhost(),lt("将花拖到花器上方再松手");return}}e.add(U.entry,z.moved?t.position(B,ee,i.h.value.nextId)||{}:{},z.moved?q:U.point),t.clearGhost()}else z.preview?(t.holdFrame(!1),i.h.preview(B=>Ur(B,U.id)),i.h.finish(),i.picked=U.id,e.finish(),t.reseat(U.id)):z.moved||(n.view==="photo"&&t.autofocus(z.x,z.y)?(e.paint(!0),lt("已对焦 · "+Math.round(t.photo.focus*100)+" cm",1150)):n.view==="room"?e.handleRoom(U).catch(e.error):U?.action==="stem"?i.clip||e.edit(U.id):U?.action==="pour"?o("pour"):U?.action==="scissors"?o("trim"):U?.action==="pot"?o("vessel"):U?.action==="water"?(t.touchWater(U),s.play("water")):i.panel&&e.open())}}r.onpointerup=r.onpointercancel=r.onlostpointercapture=O,r.oncontextmenu=C=>C.preventDefault(),r.onpointerleave=()=>{t.shears.hover(!1),a.hidden=!0,c||x()},r.onwheel=C=>{C.preventDefault(),!(i.block||n.view==="room"||c)&&(t.pick(C.clientX,C.clientY)?.action==="page"&&!i.reading&&!i.clip?performance.now()-h>330&&(o(C.deltaY>0?"next":"prev"),h=performance.now()):t.zoom(C.deltaY))},document.addEventListener("keydown",C=>{if(!(i.block||document.querySelector("dialog[open]"))){if(C.code==="Escape"){if(i.clip){N(),o("trim");return}if(c){N();return}if(i.hidden){o("quiet");return}i.panel||i.clip?e.open():!i.reading&&n.view!=="edit"&&o(n.view==="photo"?"back":"view:edit");return}if(!/INPUT|TEXTAREA|SELECT/.test(C.target.tagName)){if(C.code==="KeyH"&&!C.ctrlKey)return o("quiet");if(!i.reading){if(C.ctrlKey||C.metaKey){const z=C.key.toLowerCase();["s","y","z"].includes(z)&&(C.preventDefault(),o(z==="s"?"save":z==="y"||C.shiftKey?"redo":"undo"));return}if(n.view==="room"){if(C.code==="KeyE"&&!C.repeat)return o("interact");t.keys.add(C.code)}else(C.code==="ArrowLeft"||C.code==="ArrowRight")&&t.rotate(C.code==="ArrowLeft"?-10:10,0),(C.code==="ArrowUp"||C.code==="ArrowDown")&&t.rotate(0,C.code==="ArrowUp"?-10:10),C.code==="Delete"&&i.panel==="stem"&&o("remove")}}}}),addEventListener("keyup",C=>t.keys.delete(C.code)),addEventListener("blur",()=>{N(),l.clear(),t.keys.clear()}),ct("roomtools").onpointerdown=C=>{const z=C.target.closest("[data-move]");z&&(C.preventDefault(),z.setPointerCapture(C.pointerId),t.keys.add(z.dataset.move))};const W=C=>{const z=C.target.closest("[data-move]");z&&t.keys.delete(z.dataset.move)};return ct("roomtools").onpointerup=ct("roomtools").onpointercancel=ct("roomtools").onlostpointercapture=W,{update:P}}const Cy=ct("scene"),Dr=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2),Q={s:{theme:"glass",weather:"sun",hour:9,wind:.36,quality:innerWidth<700?1:3,windowOpen:!0,view:"edit",motion:!matchMedia("(prefers-reduced-motion: reduce)").matches,volume:.38,music:!1,realtime:!1},panel:"",picked:null,page:0,photos:cs,custom:[],works:[],credits:[],basket:[],card:{paper:0,ribbon:0,message:"",to:"",from:"",wrapped:!0},link:"",edge:2560,stop:"table",audio:Ay(),clip:!1,fine:!1,stars:[],hidden:!1,reading:!1},{s:At,audio:Bt}=Q;let wn,He,Ke,Gf="edit",rh=!1,No=0;const Nl=()=>Ke.value.stems.find(i=>i.id===Q.picked);function Pn(){!wn||Q.reading||wn.put("desk",{id:"current",work:Ke.value,settings:{...At,view:"edit"},stand:Q.stand||null,basket:Q.basket,stars:Q.stars,stored:Q.stored||""}).catch(()=>{rh||(rh=!0,lt("本机空间不足，请及时导出备份。"))})}function Wf(i=0){const e=[...cs,...Q.custom],t=Math.ceil(e.length/2);Q.page=(Q.page+i+t)%t;const n=Q.page*2;ct("pageNo")&&(ct("pageNo").textContent=String(Q.page+1).padStart(2,"0")+" / "+String(t).padStart(2,"0"));const s=e[n+1]||e[0];(i||He.album.pages[0].userData.entry!==e[n]||He.album.pages[1].userData.entry!==s)&&He.album.show([e[n],s],At.motion?i:0)}function Xt(i=!1){Q.panel==="stem"&&!Nl()&&(Q.panel=""),He.shears.set(Q.clip),cy({view:At.view,paperBackdrop:He.photo.bg!=="room",panel:Q.panel,sound:Bt.enabled,h:Ke,clipping:Q.clip,fine:Q.fine,pieces:Ke.value.scraps?.length||0,motion:At.motion,reading:Q.reading,spinning:!!He.orbit.auto,hidden:Q.hidden,canFull:document.fullscreenEnabled}),Wf(),Q.panel&&Ty(Q.panel,Q,i),ct("studio").classList.toggle("editing",Q.panel==="stem")}function pn(i="",e=!1){i!=="flowers"&&(Q.replaceId=null),i!=="gift"&&(Q.link=""),Q.panel=i,i&&(Q.hidden=!1),Q.clip=!1,Q.fine=!1,Xt(e)}function bi(i,e=!0){Q.link="",He.sync(Ke.value,i),Xt(e),Pn()}function pi(i){Ke.commit(i),bi()}async function xn(i,e="table"){["edit","room","white","photo"].includes(i)&&((i==="room"||i==="photo")&&(await He.loadRoom(),Q.stand&&!Q.hasDisplay&&(He.showStand(Q.stand),Q.hasDisplay=!0)),He.transition(),i==="room"&&(Q.stop=He.place(e)),i==="photo"&&(Gf=At.view,He.photo.anchor=null),At.view=i,Q.hidden=!1,He.keys.clear(),He.reset(),He.sync(Ke.value),pn(),i==="room"&&lt("拖动环视 · 点击物品互动"))}function vc(){if(!wn)throw Error("当前浏览器限制了本机存储。请开启网站存储权限。")}function mr(i,e={},t=null){const n=Q.replaceId,s={color:i.color||"",source:i.id||"",kind:i.kind,...e};let r;return!n&&Ke.value.stems.length>=Vs?(lt("花器已有 24 枝，请先取出一枝。"),!1):(Ke.commit(a=>{r=(n?yi(a,n,{...s,memory:"",pruned:[],fragment:""}):ti(a,i.kind,s))?.id,Ur(a,r)}),Q.picked=r,Q.replaceId=null,Q.panel=n?"stem":"",He.launch(t),bi(r,!1),(n||!At.motion)&&lt(n?"已替换花材":"已插入"+Mi[i.kind],1200),!0)}function Ul(i){Q.picked=i,pn("stem")}function Xf(i){if(!(!i||i.blocked||!Ke.value.stems.some(e=>e.id===i.id))){if(!Ke.commit(e=>g1(e,i))){lt("花枝已到最短长度");return}He.cuttings.drop(i.point||He.stemCutPoint(i.id,i.ratio)),He.tools.clip(),He.shears.strike(i.point?i:null),bi(),He.recoil(i.id),Bt.play("clip"),i.type==="bloom"||i.type==="branch"?lt(At.view==="white"?"已放在桌上，切回「插花」可拾取":"点落下的花枝可重新插入",2200):Q.clip||lt("已剪短",950)}}function Py(i,e={},t=null){if(i.reusable&&Ke.value.stems.length>=Vs){lt("花器已满");return}let n;Ke.commit(s=>{i.reusable?n=v1(s,i.key,e)?.id:s.scraps=s.scraps.filter(r=>r.key!==i.key)}),n&&He.launch(t||i.point),bi(n),n||Bt.play("paper")}async function qf(i){if(!i){lt("请对准要操作的物件");return}const{action:e}=i;if(e==="table")return xn("edit");if(e==="garden")return xn("room","garden");if(e==="pick"){if(Q.basket.some(t=>t.kind===i.kind)){lt("花篮里已有"+Mi[i.kind]+"，可以重复取用");return}if(Q.basket.length>=24){lt("花篮已满");return}Q.basket.push({kind:i.kind,id:"garden"}),i.object.visible=!1,Bt.play("clip"),lt(Mi[i.kind]+" 已放进花篮"),Xt(),Pn();return}if(e==="window"){At.windowOpen=!At.windowOpen,lt(At.windowOpen?"已打开窗户":"已关窗"),Pn();return}if(e==="sink"){Bt.play("water"),Ke.commit(t=>t.water=1),bi(),lt("水已接满");return}if(e==="display")return pn("display");(e==="rack"||e==="vases")&&(await xn("edit"),pn(e==="rack"?"flowers":"vessel"))}function ah(i){return new Promise(e=>{const t=document.createElement("input");t.type="file",t.accept=i,t.oncancel=()=>e(null),t.onchange=()=>e(t.files[0]),t.click()})}function Ia(i){return structuredClone({...i,scraps:[]})}async function oh(i=!1,e=!1){vc();const t=e?"收到的花":ct("workTitle")?.value.trim()||"未命名花作";e||Ke.commit(r=>r.title=t);const n=i&&Q.stored?Q.stored:Dr(),s={id:n,at:Date.now(),work:Ia(Ke.value),cover:He.snapshot(680)};if(await wn.put("works",s),Q.works=[s,...Q.works.filter(r=>r.id!==n)],e){lt("已收藏，可回到工作台查看");return}Q.stored=n,Pn(),Bt.play("save"),pn(),lt("已保存到本机作品集")}function Yf(){return{id:Dr(),at:Date.now(),work:Ia(Ke.value),cover:He.snapshot(640)}}async function lh(i,e){if(!Q.works.some(n=>JSON.stringify(Ia(n.work))===JSON.stringify(Ia(Ke.value)))&&JSON.stringify(Ke.value)!==JSON.stringify(Ar())&&Ke.value.stems.length&&wn){const n=Yf();n.work.title=("草稿 · "+n.work.title).slice(0,36),await wn.put("works",n),Q.works.unshift(n)}Q.card={paper:0,ribbon:0,message:"",to:"",from:"",wrapped:!0},Q.link="",Q.picked=null,Q.stored=e,Q.panel="",Q.clip=!1,e?Ke=Q.h=Aa(structuredClone(i)):Ke.replace(i),He.reset(),bi()}async function $f(i){Q.reading=!0,Q.received=i.card,Q.previous=Ke,Ke=Q.h=Aa(i.work),await xn("white"),He.orbit.auto=At.motion?.16:0,Xt(),Dl(i.card,()=>{Bt.play("paper")})}function Ly(){ct("upload").onchange=async e=>{const t=e.target.files[0];if(e.target.value="",!!t)try{vc();const{openPhotoLab:n}=await ch(async()=>{const{openPhotoLab:a}=await import("./photoLab-pD4unLSo.js");return{openPhotoLab:a}},[],import.meta.url),s=await n(t);if(!s)return;const r={...s,id:Dr()};if(await wn.put("pictures",r),Q.custom.push(r),Q.page=Math.floor((cs.length+Q.custom.length-1)/2),Q.replaceId)return mr(r);At.view!=="edit"&&await xn("edit"),pn(),Bt.play("paper"),lt("已放入相册，点照片或拖出花枝")}catch(n){Da(n)}},document.addEventListener("click",e=>{const t=e.target.closest("button[data-action]");t&&ct("studio").contains(t)&&!t.disabled&&Zf(t.dataset.action).catch(Da)});const i=e=>{const t=e.dataset.range;if(!t)return;const[n,s]=t.split("."),r=e.type==="color"?e.value:Number(e.value),a=e.nextElementSibling;if(a&&(a.textContent=r+a.dataset.unit),n==="stem"||n==="work"){const o=typeof r=="string"?r:s==="turn"?r*Math.PI/180:r/100;Ke.preview(l=>{n==="stem"?yi(l,Q.picked,{[s]:o}):l[s]=o}),He.sync(Ke.value)}else n==="setting"?(At[s]=s==="hour"?r:r/100,s==="hour"&&(At.realtime=!1)):n==="photo"&&(s==="focus"&&(He.photo.anchor=null),He.photo[s]=s==="focus"?r/100:r)};ct("sheet").addEventListener("input",e=>{const t=e.target;t.dataset.card?(Q.card[t.dataset.card]=t.value,Q.link="",ct("giftURL")&&(ct("giftURL").nextElementSibling?.remove(),ct("giftURL").remove())):i(t)}),ct("sheet").addEventListener("change",e=>{e.target.dataset.range&&(Ke.finish()&&(He.sync(Ke.value),Iy()),e.target.dataset.range==="setting.hour"&&Xt(!0),Pn())}),addEventListener("pagehide",Pn),addEventListener("resize",He.resize),document.addEventListener("visibilitychange",()=>{document.hidden?(He.keys.clear(),Bt.pause(),Pn()):Bt.resume()})}function Iy(){for(const[i,e]of[["undo",Ke.canUndo],["redo",Ke.canRedo]]){const t=document.querySelector('[data-action="'+i+'"]');t&&(t.disabled=!e)}}async function Zf(i){const[e,t]=i.split(":");if(!(Q.block||Q.reading&&!["return","sound","openCard","receive","quiet","fullscreen","spin"].includes(e))){if(["flowers","vessel","light","stems","gift","help","library","map","basket","display","camera","save","credits"].includes(e)){if(e==="gift"&&!Ke.value.stems.length){lt("请先插一枝花");return}pn(Q.panel===e?"":e);return}switch(e){case"close":pn();break;case"view":await xn(t);break;case"back":await xn(Gf);break;case"goto":await xn("room",t);break;case"toGarden":await xn("room","garden");break;case"interact":await qf(He.pick(innerWidth/2,innerHeight/2));break;case"quiet":Q.hidden=!Q.hidden,pn();break;case"fullscreen":document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen();break;case"home":At.view==="room"&&(Q.stop=He.place()),He.reset();break;case"next":case"prev":Wf(e==="next"?1:-1),Bt.play("paper"),pn();break;case"upload":ct("upload").click();break;case"sound":Bt.toggle(!Bt.enabled),Xt(!0);break;case"undo":case"redo":Ke[e](),He.shears.move(null,null,null),bi();break;case"trim":if(Q.clip){lt(""),Bt.play("park"),pn();break}Q.panel="",Q.replaceId=null,Q.fine=!1,Q.clip=!0,Bt.play("pick"),Xt(),lt("对准枝叶 · 点击或松手剪下",1600);break;case"fine":Q.fine=!Q.fine,Xt(),lt(Q.fine?"精剪 · 花瓣或花心":"普通修剪 · 保护花朵",1200);break;case"sweep":pi(n=>n.scraps=[]),Bt.play("paper");break;case"star":if(![...cs,...Q.custom].some(n=>(n.id||n.kind)===t))return;Q.stars=Q.stars.includes(t)?Q.stars.filter(n=>n!==t):[...Q.stars,t],Pn(),Xt(!0);break;case"cut":Xf({id:Q.picked,type:"stem",ratio:.82});break;case"pluck":pi(n=>yi(n,Q.picked,{leaves:Nl().leaves-.25})),Bt.play("clip");break;case"remove":Q.panel="",pi(n=>n.stems=n.stems.filter(s=>s.id!==Q.picked));break;case"replace":Q.replaceId=Q.picked,pn("flowers");break;case"dupe":{const n=Nl();mr(n,{...n,x:n.x+.07,z:n.z+.065});break}case"natural":pi(n=>yi(n,Q.picked,{color:""}));break;case"remember":{const n=ct("memory").value;pi(s=>yi(s,Q.picked,{memory:n})),Ul(Q.picked),lt("已记下");break}case"source":pn("source");break;case"stem":Ul(+t);break;case"add":case"custom":mr((e==="custom"?Q.custom:cs)[+t]);break;case"grass":mr({kind:"grass"},{x:.34,y:.12,z:.12});break;case"window":case"music":case"motion":case"realtime":{const n=e==="window"?"windowOpen":e;At[n]=!At[n],At.music&&n==="music"&&Bt.toggle(!0),Xt(!0),Pn();break}case"quality":case"weather":case"theme":At[e]=e==="quality"?+t:t,He.resize(),He.sync(Ke.value),Xt(!0),Pn();break;case"vase":pi(n=>{n.vessel=t,n.glaze=""});break;case"unglaze":pi(n=>n.glaze="");break;case"pour":He.nextPour(!0),He.tools.pour(),Bt.play("pour"),pi(n=>n.water=gt(n.water+.28,0,1)),setTimeout(()=>He.splash(),580),lt("水位 "+Math.round(Ke.value.water*100)+"%");break;case"drain":He.nextPour(),pi(n=>n.water=0);break;case"plant":case"plantAll":{if(!Q.basket.length)return;if(Ke.value.stems.length>=Vs){lt("请先取出一枝花");return}const n=e==="plant"?1:Math.min(Q.basket.length,Vs-Ke.value.stems.length),s=e==="plant"?[Q.basket[+t]]:Q.basket.slice(0,n);await xn("edit"),Ke.commit(r=>s.forEach(a=>Ur(r,ti(r,a.kind,{source:"garden"}).id))),bi(Ke.value.stems.slice(-s.length).map(r=>r.id));break}case"reset":case"clear":case"preset":{const n=e==="clear";if(Ke.value.stems.length&&!await th(n?"清空花器？":"切换构图？","可以通过撤销找回当前花枝。","继续"))return;const s=Ar(!n&&(!t||t==="initial"));if(sh[t])for(const[r,a,o]of sh[t])ti(s,r,{x:a,y:o});await lh(s,"");break}case"saveAs":case"overwrite":await oh(e==="overwrite");break;case"load":{const n=Q.works.find(s=>s.id===t);await xn("edit"),await lh(n.work,t);break}case"delete":await th("移除这件作品？","这会删除作品集中的本机副本。","删除")&&(await wn.remove("works",t),Q.works=Q.works.filter(n=>n.id!==t),Q.stored===t&&(Q.stored=""),Xt(!0),Pn());break;case"place":case"arrange":case"standClear":{Q.stand=e==="standClear"?null:structuredClone(e==="arrange"?Ke.value:Q.works.find(n=>n.id===t).work),await xn("room","display"),He.showStand(Q.stand),Q.hasDisplay=!!Q.stand,Pn();break}case"backUp":Fr(new Blob([JSON.stringify({version:1,works:[Yf(),...Q.works],pictures:Q.custom})],{type:"application/json"}),"拾花-含个人照片备份.json");break;case"restore":{vc();const n=await ah(".json");if(!n)return;if(n.size>15e7)throw Error("备份文件过大");const{works:s,pictures:r}=Z_(await n.text()),a=new Map;for(const o of r){const l=Dr();a.set(o.id,l),o.id=l,await wn.put("pictures",o),Q.custom.push(o)}for(const o of s)o.id=Dr(),o.work.stems.forEach(l=>{l.source&&l.source!=="garden"&&(l.source=a.get(l.source)||"")}),await wn.put("works",o),Q.works.push(o);Xt(),lt("已导入 "+s.length+" 件作品");break}case"shoot":await xn("photo"),pn("camera");break;case"background":He.photo.bg==="room"!=(t==="room")&&He.transition(),He.photo.bg=t,Xt(!0);break;case"edge":Q.edge=+t,Xt(!0);break;case"snapshot":case"video":{Q.block=!0,pn(),He.step(0);try{e==="snapshot"?(Bt.play("shoot"),await uy(He,Q.edge,He.photo.bg==="alpha"),lt("照片已导出")):(await hy(He,n=>lt("正在录制 · "+Math.ceil(n*8.5)+" 秒")),lt("环绕视频已导出"))}finally{Q.block=!1}break}case"wrap":case"paper":case"ribbon":Q.link="",e==="wrap"?Q.card.wrapped=t==="yes":Q.card[e]=+t,Xt(!0),Bt.play("paper");break;case"share":Q.link=my(Ke.value,Q.card),Xt(!0),ct("giftURL").select();break;case"copylink":try{await navigator.clipboard.writeText(Q.link),lt("已复制花礼链接")}catch{ct("giftURL").select(),lt("链接已选中，可手动复制")}break;case"webGift":await gy(Ke.value,Q.card);break;case"giftFile":vy(Ke.value,Q.card);break;case"loadGift":{const n=await ah(".hana");if(!n)return;if(n.size>12e3)throw Error("花礼文件过大");await $f(gc((await n.text()).trim()));break}case"pregift":Dl(Q.card,()=>lt("这是收礼人看到的贺卡"));break;case"spin":He.orbit.auto=He.orbit.auto?0:.16,Xt();break;case"openCard":Dl(Q.received,()=>{},!0);break;case"receive":await oh(!1,!0);break;case"return":Q.reading=!1,Ke=Q.h=Q.previous,Jf(),await xn("edit");break}}}function Jf(){const i=new URL(location.href);i.hash="",window.history.replaceState(null,"",i.href)}function Da(i){console.error(i),lt(i.message||"操作没有完成，请重试。",4100)}async function Dy(){try{wn=await $_();const a=await wn.get("desk","current");Q.custom=await wn.all("pictures"),Q.works=(await wn.all("works")).sort((o,l)=>l.at-o.at),a&&(Object.assign(At,a.settings),Q.stand=a.stand,Q.basket=a.basket||[],Q.stars=Array.isArray(a.stars)?a.stars:[],Q.stored=a.stored),Ke=Q.h=Aa(a?.work||Ar())}catch{Ke=Q.h=Aa(Ar()),lt("浏览器存储不可用，本次仅临时创作。")}He=Q.g=L_(Cy,At),He.onSeat(Bt.play),He.sync(Ke.value),Ly();const i=Ry(Q,{open:pn,act:Zf,finish:bi,persist:Pn,handleRoom:qf,edit:Ul,add:mr,cut:Xf,rescue:Py,error:Da,paint:Xt});Xt(),fetch(globalThis.HANA_FILES?.credits||"./photos/credits.json").then(a=>a.json()).then(a=>Q.credits=a).catch(Da);const e=location.hash.startsWith("#gift=")?location.hash.slice(6):document.querySelector("meta[name=hana-gift]")?.content;if(e)try{await $f(gc(e))}catch{lt("没有读到完整的花礼，已回到工作台。"),Jf()}let t=performance.now(),n=0,s=0;function r(a){const o=Math.max(0,a-t)/1e3;if(t=Math.max(t,a),At.realtime){const l=new Date;At.hour=l.getHours()+l.getMinutes()/60}i.update(),He.step(o),n++,a-s>320&&(Bt.update(At),s=a),a-No>1e3&&(location.search.includes("inspect=1")&&(window.__THREE_GAME_DIAGNOSTICS__={renderer:He.metrics(),fps:n*1e3/(a-No),stems:Ke.value.stems.length,view:At.view}),n=0,No=a),requestAnimationFrame(r)}r(t),ct("splash").hidden=!0}const Fl=Dy();location.search.includes("inspect=1")&&(window.__THREE_GAME_TEST_HOOKS__={desk(){return{...He.inspect(),held:Q.clip,fine:Q.fine,motion:At.motion,page:Q.page}},knife(i,e,t=!1){const n=He.aimCut(i,e,t,Q.fine);return n?{id:n.id,type:n.type,blocked:n.blocked,part:n.part,label:n.label}:null},async setState(i){if(await Fl,!["room","edit","white","garden"].includes(i))throw Error("Unknown view");return await xn(i==="garden"?"room":i,i==="garden"?"garden":"table"),lt(""),He.step(0),window.__THREE_GAME_DIAGNOSTICS__={renderer:He.metrics(),stems:Ke.value.stems.length,view:At.view},{state:i}},async setPausedForScreenshot(i){await Fl,He.paused=i},setReducedMotion(i){At.motion=!i}});Fl.catch(i=>{console.error(i),ct("splash").querySelector("p").textContent="需要启用 WebGL 2。请在支持硬件加速的浏览器中打开并刷新。"});export{Ny as A,on as B,nc as C,_n as D,ic as E,yt as F,bn as G,m0 as H,Ql as I,g_ as J,zy as K,sc as L,kt as M,lr as N,Kt as O,Gi as P,_a as Q,dc as R,Xh as S,ac as T,__ as U,H as V,ni as a,Yn as b,Mi as c,ve as d,je as e,pt as f,Jl as g,fs as h,Si as i,Yt as j,ks as k,Oy as l,is as m,Kh as n,M_ as o,Jh as p,Nh as q,d_ as r,vu as s,v0 as t,Uy as u,Vo as v,Sn as w,Bi as x,Mn as y,Qh as z};
