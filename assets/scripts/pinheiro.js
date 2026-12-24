window.makeTree=function(v,st,sn,Li,ZD,YD,panel){/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sw="188",qM=0,Bd=1,kM=2,Hg=1,RM=2,Rr=3,na=0,an=1,li=2,Do=0,Nr=1,Vu=2,ud=3,wd=4,GM=5,fo=100,LM=101,NM=102,TM=103,YM=104,ZM=200,PM=201,xM=202,WM=203,PD=204,xD=205,OM=206,HM=207,zM=208,XM=209,jM=210,_M=211,$M=212,AU=213,tU=214,bu=0,qu=1,ku=2,Zr=3,Ru=4,Gu=5,Lu=6,Nu=7,WD=0,eU=1,nU=2,Ni=0,OD=1,HD=2,zD=3,XD=4,jD=5,_D=6,$D=7,AE=300,Is=301,ia=302,zg=303,Xg=304,Tu=1e3,Ri=1001,Yu=1002,fe=1003,XB=1004,fd=1005,nn=1006,iU=1007,Mo=1008,mn=1009,tE=1010,eE=1011,Pr=1012,Fw=1013,Ci=1014,xn=1015,Bi=1016,Kw=1017,vw=1018,Uo=1020,nE=35902,iE=35899,sE=1021,aE=1022,gi=1023,Yi=1026,qi=1027,oE=1028,yw=1029,sa=1030,Jw=1031,Vw=1033,jg=33776,_g=33777,$g=33778,Ac=33779,Zu=35840,Pu=35841,xu=35842,Wu=35843,Ou=36196,Hu=37492,zu=37496,Xu=37488,ju=37489,ec=37490,_u=37491,$u=37808,Aw=37809,tw=37810,ew=37811,nw=37812,iw=37813,sw=37814,aw=37815,ow=37816,rw=37817,lw=37818,gw=37819,cw=37820,Cw=37821,Bw=36492,uw=36494,ww=36495,fw=36283,Qw=36284,nc=36285,hw=36286,sU=3200,mw=0,aU=1,Ms="",Jn="srgb",ic="srgb-linear",sc="linear",_t="srgb",jB=7680,oU=519,rU=512,lU=513,gU=514,rE=515,cU=516,CU=517,lE=518,gE=519,cE=35044,Qd="300 es",Wn=2e3,xr=2001;function BU(a){for(let A=a.length-1;A>=0;--A)if(a[A]>=65535)return!0;return!1}function ac(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function uU(){const a=ac("canvas");return a.style.display="block",a}const hd={};function oc(...a){const A="THREE."+a.shift();console.log(A,...a)}function CE(a){const A=a[0];if(typeof A=="string"&&A.startsWith("TSL:")){const n=a[1];n&&n.isStackTrace?a[0]+=" "+n.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function ht(...a){a=CE(a);const A="THREE."+a.shift();{const n=a[0];n&&n.isStackTrace?console.warn(n.getError(A)):console.warn(A,...a)}}function Yt(...a){a=CE(a);const A="THREE."+a.shift();{const n=a[0];n&&n.isStackTrace?console.error(n.getError(A)):console.error(A,...a)}}function Gi(...a){const A=a.join(" ");A in hd||(hd[A]=!0,ht(...a))}function wU(a,A,n){return new Promise(function(s,r){function l(){switch(a.clientWaitSync(A,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:r();break;case a.TIMEOUT_EXPIRED:setTimeout(l,n);break;default:s()}}setTimeout(l,n)})}const fU={[bu]:bu,[ku]:Lu,[Ru]:Ru,[Zr]:Gu,[qu]:qu,[Lu]:ku,[Nu]:Nu,[Gu]:Zr};class ra{addEventListener(A,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[A]===void 0&&(s[A]=[]),s[A].indexOf(n)===-1&&s[A].push(n)}hasEventListener(A,n){const s=this._listeners;return s===void 0?!1:s[A]!==void 0&&s[A].indexOf(n)!==-1}removeEventListener(A,n){const s=this._listeners;if(s===void 0)return;const r=s[A];if(r!==void 0){const l=r.indexOf(n);l!==-1&&r.splice(l,1)}}dispatchEvent(A){const n=this._listeners;if(n===void 0)return;const s=n[A.type];if(s!==void 0){A.target=this;const r=s.slice(0);for(let l=0,C=r.length;l<C;l++)r[l].call(this,A);A.target=null}}}const Te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_B=Math.PI/180,dw=180/Math.PI;function Fs(){const a=Math.random()*4294967295|0,A=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Te[a&255]+Te[a>>8&255]+Te[a>>16&255]+Te[a>>24&255]+"-"+Te[A&255]+Te[A>>8&255]+"-"+Te[A>>16&15|64]+Te[A>>24&255]+"-"+Te[n&63|128]+Te[n>>8&255]+"-"+Te[n>>16&255]+Te[n>>24&255]+Te[s&255]+Te[s>>8&255]+Te[s>>16&255]+Te[s>>24&255]).toLowerCase()}function yt(a,A,n){return Math.max(A,Math.min(n,a))}function QU(a,A){return(a%A+A)%A}function $B(a,A,n){return(1-n)*a+n*A}function Dw(a){return Math.pow(2,Math.floor(Math.log2(a)))}function wc(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function BE(a,A){if(A.constructor===Float32Array||typeof Float16Array<"u"&&A.constructor===Float16Array)return a;const n=wc(A);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/n,-1)}function uE(a,A){if(A.constructor===Float32Array||typeof Float16Array<"u"&&A.constructor===Float16Array)return a;const n=wc(A);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*n)}const xw=class xw{constructor(A=0,n=0){this.x=A,this.y=n}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,n){return this.x=A,this.y=n,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,n){switch(A){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,n){return this.x=A.x+n.x,this.y=A.y+n.y,this}addScaledVector(A,n){return this.x+=A.x*n,this.y+=A.y*n,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,n){return this.x=A.x-n.x,this.y=A.y-n.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){const n=this.x,s=this.y,r=A.elements;return this.x=r[0]*n+r[3]*s+r[6],this.y=r[1]*n+r[4]*s+r[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,n){return this.x=yt(this.x,A.x,n.x),this.y=yt(this.y,A.y,n.y),this}clampScalar(A,n){return this.x=yt(this.x,A,n),this.y=yt(this.y,A,n),this}clampLength(A,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,A,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){const n=Math.sqrt(this.lengthSq()*A.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(A)/n;return Math.acos(yt(s,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){const n=this.x-A.x,s=this.y-A.y;return n*n+s*s}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,n){return this.x+=(A.x-this.x)*n,this.y+=(A.y-this.y)*n,this}lerpVectors(A,n,s){return this.x=A.x+(n.x-A.x)*s,this.y=A.y+(n.y-A.y)*s,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,n=0){return this.x=A[n],this.y=A[n+1],this}toArray(A=[],n=0){return A[n]=this.x,A[n+1]=this.y,A}fromBufferAttribute(A,n){return this.x=A.getX(n),this.y=A.getY(n),this}rotateAround(A,n){const s=Math.cos(n),r=Math.sin(n),l=this.x-A.x,C=this.y-A.y;return this.x=l*s-C*r+A.x,this.y=l*r+C*s+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xw.prototype.isVector2=!0;let bA=xw;class Ko{constructor(A=0,n=0,s=0,r=1){this.isQuaternion=!0,this._x=A,this._y=n,this._z=s,this._w=r}static slerpFlat(A,n,s,r,l,C,B){let u=s[r+0],w=s[r+1],Q=s[r+2],f=s[r+3],m=l[C+0],p=l[C+1],M=l[C+2],J=l[C+3];if(f!==J||u!==m||w!==p||Q!==M){let D=u*m+w*p+Q*M+f*J;D<0&&(m=-m,p=-p,M=-M,J=-J,D=-D);let E=1-B;if(D<.9995){const V=Math.acos(D),q=Math.sin(V);E=Math.sin(E*V)/q,B=Math.sin(B*V)/q,u=u*E+m*B,w=w*E+p*B,Q=Q*E+M*B,f=f*E+J*B}else{u=u*E+m*B,w=w*E+p*B,Q=Q*E+M*B,f=f*E+J*B;const V=1/Math.sqrt(u*u+w*w+Q*Q+f*f);u*=V,w*=V,Q*=V,f*=V}}A[n]=u,A[n+1]=w,A[n+2]=Q,A[n+3]=f}static multiplyQuaternionsFlat(A,n,s,r,l,C){const B=s[r],u=s[r+1],w=s[r+2],Q=s[r+3],f=l[C],m=l[C+1],p=l[C+2],M=l[C+3];return A[n]=B*M+Q*f+u*p-w*m,A[n+1]=u*M+Q*m+w*f-B*p,A[n+2]=w*M+Q*p+B*m-u*f,A[n+3]=Q*M-B*f-u*m-w*p,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,n,s,r){return this._x=A,this._y=n,this._z=s,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,n=!0){const s=A._x,r=A._y,l=A._z,C=A._order,B=Math.cos,u=Math.sin,w=B(s/2),Q=B(r/2),f=B(l/2),m=u(s/2),p=u(r/2),M=u(l/2);switch(C){case"XYZ":this._x=m*Q*f+w*p*M,this._y=w*p*f-m*Q*M,this._z=w*Q*M+m*p*f,this._w=w*Q*f-m*p*M;break;case"YXZ":this._x=m*Q*f+w*p*M,this._y=w*p*f-m*Q*M,this._z=w*Q*M-m*p*f,this._w=w*Q*f+m*p*M;break;case"ZXY":this._x=m*Q*f-w*p*M,this._y=w*p*f+m*Q*M,this._z=w*Q*M+m*p*f,this._w=w*Q*f-m*p*M;break;case"ZYX":this._x=m*Q*f-w*p*M,this._y=w*p*f+m*Q*M,this._z=w*Q*M-m*p*f,this._w=w*Q*f+m*p*M;break;case"YZX":this._x=m*Q*f+w*p*M,this._y=w*p*f+m*Q*M,this._z=w*Q*M-m*p*f,this._w=w*Q*f-m*p*M;break;case"XZY":this._x=m*Q*f-w*p*M,this._y=w*p*f-m*Q*M,this._z=w*Q*M+m*p*f,this._w=w*Q*f+m*p*M;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+C)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,n){const s=n/2,r=Math.sin(s);return this._x=A.x*r,this._y=A.y*r,this._z=A.z*r,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(A){const n=A.elements,s=n[0],r=n[4],l=n[8],C=n[1],B=n[5],u=n[9],w=n[2],Q=n[6],f=n[10],m=s+B+f;if(m>0){const p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(Q-u)*p,this._y=(l-w)*p,this._z=(C-r)*p}else if(s>B&&s>f){const p=2*Math.sqrt(1+s-B-f);this._w=(Q-u)/p,this._x=.25*p,this._y=(r+C)/p,this._z=(l+w)/p}else if(B>f){const p=2*Math.sqrt(1+B-s-f);this._w=(l-w)/p,this._x=(r+C)/p,this._y=.25*p,this._z=(u+Q)/p}else{const p=2*Math.sqrt(1+f-s-B);this._w=(C-r)/p,this._x=(l+w)/p,this._y=(u+Q)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(A,n){let s=A.dot(n)+1;return s<1e-8?(s=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=s):(this._x=0,this._y=-A.z,this._z=A.y,this._w=s)):(this._x=A.y*n.z-A.z*n.y,this._y=A.z*n.x-A.x*n.z,this._z=A.x*n.y-A.y*n.x,this._w=s),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(yt(this.dot(A),-1,1)))}rotateTowards(A,n){const s=this.angleTo(A);if(s===0)return this;const r=Math.min(1,n/s);return this.slerp(A,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,n){const s=A._x,r=A._y,l=A._z,C=A._w,B=n._x,u=n._y,w=n._z,Q=n._w;return this._x=s*Q+C*B+r*w-l*u,this._y=r*Q+C*u+l*B-s*w,this._z=l*Q+C*w+s*u-r*B,this._w=C*Q-s*B-r*u-l*w,this._onChangeCallback(),this}slerp(A,n){let s=A._x,r=A._y,l=A._z,C=A._w,B=this.dot(A);B<0&&(s=-s,r=-r,l=-l,C=-C,B=-B);let u=1-n;if(B<.9995){const w=Math.acos(B),Q=Math.sin(w);u=Math.sin(u*w)/Q,n=Math.sin(n*w)/Q,this._x=this._x*u+s*n,this._y=this._y*u+r*n,this._z=this._z*u+l*n,this._w=this._w*u+C*n,this._onChangeCallback()}else this._x=this._x*u+s*n,this._y=this._y*u+r*n,this._z=this._z*u+l*n,this._w=this._w*u+C*n,this.normalize();return this}slerpQuaternions(A,n,s){return this.copy(A).slerp(n,s)}random(){const A=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),r=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(r*Math.sin(A),r*Math.cos(A),l*Math.sin(n),l*Math.cos(n))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,n=0){return this._x=A[n],this._y=A[n+1],this._z=A[n+2],this._w=A[n+3],this._onChangeCallback(),this}toArray(A=[],n=0){return A[n]=this._x,A[n+1]=this._y,A[n+2]=this._z,A[n+3]=this._w,A}fromBufferAttribute(A,n){return this._x=A.getX(n),this._y=A.getY(n),this._z=A.getZ(n),this._w=A.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ww=class Ww{constructor(A=0,n=0,s=0){this.x=A,this.y=n,this.z=s}set(A,n,s){return s===void 0&&(s=this.z),this.x=A,this.y=n,this.z=s,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,n){switch(A){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,n){return this.x=A.x+n.x,this.y=A.y+n.y,this.z=A.z+n.z,this}addScaledVector(A,n){return this.x+=A.x*n,this.y+=A.y*n,this.z+=A.z*n,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,n){return this.x=A.x-n.x,this.y=A.y-n.y,this.z=A.z-n.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,n){return this.x=A.x*n.x,this.y=A.y*n.y,this.z=A.z*n.z,this}applyEuler(A){return this.applyQuaternion(md.setFromEuler(A))}applyAxisAngle(A,n){return this.applyQuaternion(md.setFromAxisAngle(A,n))}applyMatrix3(A){const n=this.x,s=this.y,r=this.z,l=A.elements;return this.x=l[0]*n+l[3]*s+l[6]*r,this.y=l[1]*n+l[4]*s+l[7]*r,this.z=l[2]*n+l[5]*s+l[8]*r,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){const n=this.x,s=this.y,r=this.z,l=A.elements,C=1/(l[3]*n+l[7]*s+l[11]*r+l[15]);return this.x=(l[0]*n+l[4]*s+l[8]*r+l[12])*C,this.y=(l[1]*n+l[5]*s+l[9]*r+l[13])*C,this.z=(l[2]*n+l[6]*s+l[10]*r+l[14])*C,this}applyQuaternion(A){const n=this.x,s=this.y,r=this.z,l=A.x,C=A.y,B=A.z,u=A.w,w=2*(C*r-B*s),Q=2*(B*n-l*r),f=2*(l*s-C*n);return this.x=n+u*w+C*f-B*Q,this.y=s+u*Q+B*w-l*f,this.z=r+u*f+l*Q-C*w,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){const n=this.x,s=this.y,r=this.z,l=A.elements;return this.x=l[0]*n+l[4]*s+l[8]*r,this.y=l[1]*n+l[5]*s+l[9]*r,this.z=l[2]*n+l[6]*s+l[10]*r,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,n){return this.x=yt(this.x,A.x,n.x),this.y=yt(this.y,A.y,n.y),this.z=yt(this.z,A.z,n.z),this}clampScalar(A,n){return this.x=yt(this.x,A,n),this.y=yt(this.y,A,n),this.z=yt(this.z,A,n),this}clampLength(A,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,A,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,n){return this.x+=(A.x-this.x)*n,this.y+=(A.y-this.y)*n,this.z+=(A.z-this.z)*n,this}lerpVectors(A,n,s){return this.x=A.x+(n.x-A.x)*s,this.y=A.y+(n.y-A.y)*s,this.z=A.z+(n.z-A.z)*s,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,n){const s=A.x,r=A.y,l=A.z,C=n.x,B=n.y,u=n.z;return this.x=r*u-l*B,this.y=l*C-s*u,this.z=s*B-r*C,this}projectOnVector(A){const n=A.lengthSq();if(n===0)return this.set(0,0,0);const s=A.dot(this)/n;return this.copy(A).multiplyScalar(s)}projectOnPlane(A){return Au.copy(this).projectOnVector(A),this.sub(Au)}reflect(A){return this.sub(Au.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){const n=Math.sqrt(this.lengthSq()*A.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(A)/n;return Math.acos(yt(s,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){const n=this.x-A.x,s=this.y-A.y,r=this.z-A.z;return n*n+s*s+r*r}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,n,s){const r=Math.sin(n)*A;return this.x=r*Math.sin(s),this.y=Math.cos(n)*A,this.z=r*Math.cos(s),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,n,s){return this.x=A*Math.sin(n),this.y=s,this.z=A*Math.cos(n),this}setFromMatrixPosition(A){const n=A.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(A){const n=this.setFromMatrixColumn(A,0).length(),s=this.setFromMatrixColumn(A,1).length(),r=this.setFromMatrixColumn(A,2).length();return this.x=n,this.y=s,this.z=r,this}setFromMatrixColumn(A,n){return this.fromArray(A.elements,n*4)}setFromMatrix3Column(A,n){return this.fromArray(A.elements,n*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,n=0){return this.x=A[n],this.y=A[n+1],this.z=A[n+2],this}toArray(A=[],n=0){return A[n]=this.x,A[n+1]=this.y,A[n+2]=this.z,A}fromBufferAttribute(A,n){return this.x=A.getX(n),this.y=A.getY(n),this.z=A.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const A=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(A),this.y=n,this.z=s*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ww.prototype.isVector3=!0;let z=Ww;const Au=new z,md=new Ko,Ow=class Ow{constructor(A,n,s,r,l,C,B,u,w){this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,n,s,r,l,C,B,u,w)}set(A,n,s,r,l,C,B,u,w){const Q=this.elements;return Q[0]=A,Q[1]=r,Q[2]=B,Q[3]=n,Q[4]=l,Q[5]=u,Q[6]=s,Q[7]=C,Q[8]=w,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){const n=this.elements,s=A.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(A,n,s){return A.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(A){const n=A.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,n){const s=A.elements,r=n.elements,l=this.elements,C=s[0],B=s[3],u=s[6],w=s[1],Q=s[4],f=s[7],m=s[2],p=s[5],M=s[8],J=r[0],D=r[3],E=r[6],V=r[1],q=r[4],K=r[7],k=r[2],y=r[5],h=r[8];return l[0]=C*J+B*V+u*k,l[3]=C*D+B*q+u*y,l[6]=C*E+B*K+u*h,l[1]=w*J+Q*V+f*k,l[4]=w*D+Q*q+f*y,l[7]=w*E+Q*K+f*h,l[2]=m*J+p*V+M*k,l[5]=m*D+p*q+M*y,l[8]=m*E+p*K+M*h,this}multiplyScalar(A){const n=this.elements;return n[0]*=A,n[3]*=A,n[6]*=A,n[1]*=A,n[4]*=A,n[7]*=A,n[2]*=A,n[5]*=A,n[8]*=A,this}determinant(){const A=this.elements,n=A[0],s=A[1],r=A[2],l=A[3],C=A[4],B=A[5],u=A[6],w=A[7],Q=A[8];return n*C*Q-n*B*w-s*l*Q+s*B*u+r*l*w-r*C*u}invert(){const A=this.elements,n=A[0],s=A[1],r=A[2],l=A[3],C=A[4],B=A[5],u=A[6],w=A[7],Q=A[8],f=Q*C-B*w,m=B*u-Q*l,p=w*l-C*u,M=n*f+s*m+r*p;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const J=1/M;return A[0]=f*J,A[1]=(r*w-Q*s)*J,A[2]=(B*s-r*C)*J,A[3]=m*J,A[4]=(Q*n-r*u)*J,A[5]=(r*l-B*n)*J,A[6]=p*J,A[7]=(s*u-w*n)*J,A[8]=(C*n-s*l)*J,this}transpose(){let A;const n=this.elements;return A=n[1],n[1]=n[3],n[3]=A,A=n[2],n[2]=n[6],n[6]=A,A=n[5],n[5]=n[7],n[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){const n=this.elements;return A[0]=n[0],A[1]=n[3],A[2]=n[6],A[3]=n[1],A[4]=n[4],A[5]=n[7],A[6]=n[2],A[7]=n[5],A[8]=n[8],this}setUvTransform(A,n,s,r,l,C,B){const u=Math.cos(l),w=Math.sin(l);return this.set(s*u,s*w,-s*(u*C+w*B)+C+A,-r*w,r*u,-r*(-w*C+u*B)+B+n,0,0,1),this}scale(A,n){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tu.makeScale(A,n)),this}rotate(A){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tu.makeRotation(-A)),this}translate(A,n){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tu.makeTranslation(A,n)),this}makeTranslation(A,n){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,n,0,0,1),this}makeRotation(A){const n=Math.cos(A),s=Math.sin(A);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(A,n){return this.set(A,0,0,0,n,0,0,0,1),this}equals(A){const n=this.elements,s=A.elements;for(let r=0;r<9;r++)if(n[r]!==s[r])return!1;return!0}fromArray(A,n=0){for(let s=0;s<9;s++)this.elements[s]=A[s+n];return this}toArray(A=[],n=0){const s=this.elements;return A[n]=s[0],A[n+1]=s[1],A[n+2]=s[2],A[n+3]=s[3],A[n+4]=s[4],A[n+5]=s[5],A[n+6]=s[6],A[n+7]=s[7],A[n+8]=s[8],A}clone(){return new this.constructor().fromArray(this.elements)}};Ow.prototype.isMatrix3=!0;let mt=Ow;const tu=new mt,dd=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hU(){const a={enabled:!0,workingColorSpace:ic,spaces:{},convert:function(r,l,C){return this.enabled===!1||l===C||!l||!C||(this.spaces[l].transfer===_t&&(r.r=Ti(r.r),r.g=Ti(r.g),r.b=Ti(r.b)),this.spaces[l].primaries!==this.spaces[C].primaries&&(r.applyMatrix3(this.spaces[l].toXYZ),r.applyMatrix3(this.spaces[C].fromXYZ)),this.spaces[C].transfer===_t&&(r.r=Eo(r.r),r.g=Eo(r.g),r.b=Eo(r.b))),r},workingToColorSpace:function(r,l){return this.convert(r,this.workingColorSpace,l)},colorSpaceToWorking:function(r,l){return this.convert(r,l,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ms?sc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,l=this.workingColorSpace){return r.fromArray(this.spaces[l].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,l,C){return r.copy(this.spaces[C].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},A=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[ic]:{primaries:A,whitePoint:s,transfer:sc,toXYZ:dd,fromXYZ:Dd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:A,whitePoint:s,transfer:_t,toXYZ:dd,fromXYZ:Dd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),a}const Gt=hU();function Ti(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Eo(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ao;class mU{static getDataURL(A,n="image/png"){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let s;if(A instanceof HTMLCanvasElement)s=A;else{Ao===void 0&&(Ao=ac("canvas")),Ao.width=A.width,Ao.height=A.height;const r=Ao.getContext("2d");A instanceof ImageData?r.putImageData(A,0,0):r.drawImage(A,0,0,A.width,A.height),s=Ao}return s.toDataURL(n)}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){const n=ac("canvas");n.width=A.width,n.height=A.height;const s=n.getContext("2d");s.drawImage(A,0,0,A.width,A.height);const r=s.getImageData(0,0,A.width,A.height),l=r.data;for(let C=0;C<l.length;C++)l[C]=Ti(l[C]/255)*255;return s.putImageData(r,0,0),n}else if(A.data){const n=A.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(Ti(n[s]/255)*255):n[s]=Ti(n[s]);return{data:n,width:A.width,height:A.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}}let dU=0;class bw{constructor(A=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dU++}),this.uuid=Fs(),this.data=A,this.dataReady=!0,this.version=0}getSize(A){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?A.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?A.set(n.displayWidth,n.displayHeight,0):n!==null?A.set(n.width||0,n.height||0,n.depth||0):A.set(0,0,0),A}set needsUpdate(A){A===!0&&this.version++}toJSON(A){const n=A===void 0||typeof A=="string";if(!n&&A.images[this.uuid]!==void 0)return A.images[this.uuid];const s={uuid:this.uuid,url:""},r=this.data;if(r!==null){let l;if(Array.isArray(r)){l=[];for(let C=0,B=r.length;C<B;C++)r[C].isDataTexture?l.push(eu(r[C].image)):l.push(eu(r[C]))}else l=eu(r);s.url=l}return n||(A.images[this.uuid]=s),s}}function eu(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?mU.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}let DU=0;const nu=new z;class Ze extends ra{constructor(A=Ze.DEFAULT_IMAGE,n=Ze.DEFAULT_MAPPING,s=Ri,r=Ri,l=nn,C=Mo,B=gi,u=mn,w=Ze.DEFAULT_ANISOTROPY,Q=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DU++}),this.uuid=Fs(),this.name="",this.source=new bw(A),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=r,this.magFilter=l,this.minFilter=C,this.anisotropy=w,this.format=B,this.internalFormat=null,this.type=u,this.offset=new bA(0,0),this.repeat=new bA(1,1),this.center=new bA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=Q,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(A&&A.depth&&A.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(A){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(A,n){this.updateRanges.push({start:A,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.normalized=A.normalized,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.mipmapsAutoUpdate=A.mipmapsAutoUpdate,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.renderTarget=A.renderTarget,this.isRenderTargetTexture=A.isRenderTargetTexture,this.isPMREMTexture=A.isPMREMTexture,this.isArrayTexture=A.isArrayTexture,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}setValues(A){for(const n in A){const s=A[n];if(s===void 0){ht(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ht(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&s&&r.isVector2&&s.isVector2||r&&s&&r.isVector3&&s.isVector3||r&&s&&r.isMatrix3&&s.isMatrix3?r.copy(s):this[n]=s}}toJSON(A){const n=A===void 0||typeof A=="string";if(!n&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(A.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==AE)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Tu:A.x=A.x-Math.floor(A.x);break;case Ri:A.x=A.x<0?0:1;break;case Yu:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Tu:A.y=A.y-Math.floor(A.y);break;case Ri:A.y=A.y<0?0:1;break;case Yu:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=AE;Ze.DEFAULT_ANISOTROPY=1;const Hw=class Hw{constructor(A=0,n=0,s=0,r=1){this.x=A,this.y=n,this.z=s,this.w=r}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,n,s,r){return this.x=A,this.y=n,this.z=s,this.w=r,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,n){switch(A){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,n){return this.x=A.x+n.x,this.y=A.y+n.y,this.z=A.z+n.z,this.w=A.w+n.w,this}addScaledVector(A,n){return this.x+=A.x*n,this.y+=A.y*n,this.z+=A.z*n,this.w+=A.w*n,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,n){return this.x=A.x-n.x,this.y=A.y-n.y,this.z=A.z-n.z,this.w=A.w-n.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){const n=this.x,s=this.y,r=this.z,l=this.w,C=A.elements;return this.x=C[0]*n+C[4]*s+C[8]*r+C[12]*l,this.y=C[1]*n+C[5]*s+C[9]*r+C[13]*l,this.z=C[2]*n+C[6]*s+C[10]*r+C[14]*l,this.w=C[3]*n+C[7]*s+C[11]*r+C[15]*l,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){const n=yt(A.w,-1,1);this.w=2*Math.acos(n);const s=Math.sqrt(1-n*n);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/s,this.y=A.y/s,this.z=A.z/s),this}setAxisAngleFromRotationMatrix(A){let n,s,r,l;const u=A.elements,w=u[0],Q=u[4],f=u[8],m=u[1],p=u[5],M=u[9],J=u[2],D=u[6],E=u[10];if(Math.abs(Q-m)<.01&&Math.abs(f-J)<.01&&Math.abs(M-D)<.01){if(Math.abs(Q+m)<.1&&Math.abs(f+J)<.1&&Math.abs(M+D)<.1&&Math.abs(w+p+E-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const q=(w+1)/2,K=(p+1)/2,k=(E+1)/2,y=(Q+m)/4,h=(f+J)/4,U=(M+D)/4;return q>K&&q>k?q<.01?(s=0,r=.707106781,l=.707106781):(s=Math.sqrt(q),r=y/s,l=h/s):K>k?K<.01?(s=.707106781,r=0,l=.707106781):(r=Math.sqrt(K),s=y/r,l=U/r):k<.01?(s=.707106781,r=.707106781,l=0):(l=Math.sqrt(k),s=h/l,r=U/l),this.set(s,r,l,n),this}let V=Math.sqrt((D-M)*(D-M)+(f-J)*(f-J)+(m-Q)*(m-Q));return Math.abs(V)<.001&&(V=1),this.x=(D-M)/V,this.y=(f-J)/V,this.z=(m-Q)/V,this.w=Math.acos((w+p+E-1)/2),this}setFromMatrixPosition(A){const n=A.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,n){return this.x=yt(this.x,A.x,n.x),this.y=yt(this.y,A.y,n.y),this.z=yt(this.z,A.z,n.z),this.w=yt(this.w,A.w,n.w),this}clampScalar(A,n){return this.x=yt(this.x,A,n),this.y=yt(this.y,A,n),this.z=yt(this.z,A,n),this.w=yt(this.w,A,n),this}clampLength(A,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,A,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,n){return this.x+=(A.x-this.x)*n,this.y+=(A.y-this.y)*n,this.z+=(A.z-this.z)*n,this.w+=(A.w-this.w)*n,this}lerpVectors(A,n,s){return this.x=A.x+(n.x-A.x)*s,this.y=A.y+(n.y-A.y)*s,this.z=A.z+(n.z-A.z)*s,this.w=A.w+(n.w-A.w)*s,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,n=0){return this.x=A[n],this.y=A[n+1],this.z=A[n+2],this.w=A[n+3],this}toArray(A=[],n=0){return A[n]=this.x,A[n+1]=this.y,A[n+2]=this.z,A[n+3]=this.w,A}fromBufferAttribute(A,n){return this.x=A.getX(n),this.y=A.getY(n),this.z=A.getZ(n),this.w=A.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hw.prototype.isVector4=!0;let ae=Hw;class EU extends ra{constructor(A=1,n=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=A,this.height=n,this.depth=s.depth,this.scissor=new ae(0,0,A,n),this.scissorTest=!1,this.viewport=new ae(0,0,A,n),this.textures=[];const r=s.count;for(let l=0;l<r;l++)this.textures[l]=new Ze({width:A,height:n,depth:s.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(A={}){const n={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};A.mapping!==void 0&&(n.mapping=A.mapping),A.wrapS!==void 0&&(n.wrapS=A.wrapS),A.wrapT!==void 0&&(n.wrapT=A.wrapT),A.wrapR!==void 0&&(n.wrapR=A.wrapR),A.magFilter!==void 0&&(n.magFilter=A.magFilter),A.minFilter!==void 0&&(n.minFilter=A.minFilter),A.format!==void 0&&(n.format=A.format),A.type!==void 0&&(n.type=A.type),A.anisotropy!==void 0&&(n.anisotropy=A.anisotropy),A.colorSpace!==void 0&&(n.colorSpace=A.colorSpace),A.flipY!==void 0&&(n.flipY=A.flipY),A.generateMipmaps!==void 0&&(n.generateMipmaps=A.generateMipmaps),A.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=A.mipmapsAutoUpdate),A.internalFormat!==void 0&&(n.internalFormat=A.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(n)}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}set depthTexture(A){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),A!==null&&A.renderTarget===null&&(A.renderTarget=this),this._depthTexture=A}get depthTexture(){return this._depthTexture}setSize(A,n,s=1){if(this.width!==A||this.height!==n||this.depth!==s){this.width=A,this.height=n,this.depth=s;for(let l=0,C=this.textures.length;l<C;l++){const B=this.textures[l],u=B.images?B.images[0]:B.image;u.width=A,u.height=n,u.depth=s,B.isData3DTexture!==!0&&(B.isArrayTexture=u.depth>1)}const r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=A,r.image.height=n,r.image.depth=s),this.dispose()}this.viewport.set(0,0,A,n),this.scissor.set(0,0,A,n)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let n=0,s=A.textures.length;n<s;n++){this.textures[n]=A.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},A.textures[n].image);this.textures[n].source=new bw(r)}if(this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,A.depthTexture!==null)if(A.depthTexture.renderTarget===A){const n=A.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=A.depthTexture;else this.depthTexture=null;return this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends EU{constructor(A=1,n=1,s={}){super(A,n,s),this.isWebGLRenderTarget=!0}}class wE extends Ze{constructor(A=null,n=1,s=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:n,height:s,depth:r},this.magFilter=fe,this.minFilter=fe,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}}class pU extends Ze{constructor(A=null,n=1,s=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:n,height:s,depth:r},this.magFilter=fe,this.minFilter=fe,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(A){return super.copy(A),this.wrapR=A.wrapR,this}}const Bc=class Bc{constructor(A,n,s,r,l,C,B,u,w,Q,f,m,p,M,J,D){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,n,s,r,l,C,B,u,w,Q,f,m,p,M,J,D)}set(A,n,s,r,l,C,B,u,w,Q,f,m,p,M,J,D){const E=this.elements;return E[0]=A,E[4]=n,E[8]=s,E[12]=r,E[1]=l,E[5]=C,E[9]=B,E[13]=u,E[2]=w,E[6]=Q,E[10]=f,E[14]=m,E[3]=p,E[7]=M,E[11]=J,E[15]=D,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bc().fromArray(this.elements)}copy(A){const n=this.elements,s=A.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(A){const n=this.elements,s=A.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(A){const n=A.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(A,n,s){return this.determinantAffine()===0?(A.set(1,0,0),n.set(0,1,0),s.set(0,0,1),this):(A.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(A,n,s){return this.set(A.x,n.x,s.x,0,A.y,n.y,s.y,0,A.z,n.z,s.z,0,0,0,0,1),this}extractRotation(A){if(A.determinantAffine()===0)return this.identity();const n=this.elements,s=A.elements,r=1/to.setFromMatrixColumn(A,0).length(),l=1/to.setFromMatrixColumn(A,1).length(),C=1/to.setFromMatrixColumn(A,2).length();return n[0]=s[0]*r,n[1]=s[1]*r,n[2]=s[2]*r,n[3]=0,n[4]=s[4]*l,n[5]=s[5]*l,n[6]=s[6]*l,n[7]=0,n[8]=s[8]*C,n[9]=s[9]*C,n[10]=s[10]*C,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(A){const n=this.elements,s=A.x,r=A.y,l=A.z,C=Math.cos(s),B=Math.sin(s),u=Math.cos(r),w=Math.sin(r),Q=Math.cos(l),f=Math.sin(l);if(A.order==="XYZ"){const m=C*Q,p=C*f,M=B*Q,J=B*f;n[0]=u*Q,n[4]=-u*f,n[8]=w,n[1]=p+M*w,n[5]=m-J*w,n[9]=-B*u,n[2]=J-m*w,n[6]=M+p*w,n[10]=C*u}else if(A.order==="YXZ"){const m=u*Q,p=u*f,M=w*Q,J=w*f;n[0]=m+J*B,n[4]=M*B-p,n[8]=C*w,n[1]=C*f,n[5]=C*Q,n[9]=-B,n[2]=p*B-M,n[6]=J+m*B,n[10]=C*u}else if(A.order==="ZXY"){const m=u*Q,p=u*f,M=w*Q,J=w*f;n[0]=m-J*B,n[4]=-C*f,n[8]=M+p*B,n[1]=p+M*B,n[5]=C*Q,n[9]=J-m*B,n[2]=-C*w,n[6]=B,n[10]=C*u}else if(A.order==="ZYX"){const m=C*Q,p=C*f,M=B*Q,J=B*f;n[0]=u*Q,n[4]=M*w-p,n[8]=m*w+J,n[1]=u*f,n[5]=J*w+m,n[9]=p*w-M,n[2]=-w,n[6]=B*u,n[10]=C*u}else if(A.order==="YZX"){const m=C*u,p=C*w,M=B*u,J=B*w;n[0]=u*Q,n[4]=J-m*f,n[8]=M*f+p,n[1]=f,n[5]=C*Q,n[9]=-B*Q,n[2]=-w*Q,n[6]=p*f+M,n[10]=m-J*f}else if(A.order==="XZY"){const m=C*u,p=C*w,M=B*u,J=B*w;n[0]=u*Q,n[4]=-f,n[8]=w*Q,n[1]=m*f+J,n[5]=C*Q,n[9]=p*f-M,n[2]=M*f-p,n[6]=B*Q,n[10]=J*f+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(A){return this.compose(MU,A,UU)}lookAt(A,n,s){const r=this.elements;return Qn.subVectors(A,n),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ms.crossVectors(s,Qn),ms.lengthSq()===0&&(Math.abs(s.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ms.crossVectors(s,Qn)),ms.normalize(),hg.crossVectors(Qn,ms),r[0]=ms.x,r[4]=hg.x,r[8]=Qn.x,r[1]=ms.y,r[5]=hg.y,r[9]=Qn.y,r[2]=ms.z,r[6]=hg.z,r[10]=Qn.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,n){const s=A.elements,r=n.elements,l=this.elements,C=s[0],B=s[4],u=s[8],w=s[12],Q=s[1],f=s[5],m=s[9],p=s[13],M=s[2],J=s[6],D=s[10],E=s[14],V=s[3],q=s[7],K=s[11],k=s[15],y=r[0],h=r[4],U=r[8],N=r[12],G=r[1],Y=r[5],j=r[9],P=r[13],eA=r[2],_=r[6],H=r[10],Z=r[14],oA=r[3],iA=r[7],cA=r[11],KA=r[15];return l[0]=C*y+B*G+u*eA+w*oA,l[4]=C*h+B*Y+u*_+w*iA,l[8]=C*U+B*j+u*H+w*cA,l[12]=C*N+B*P+u*Z+w*KA,l[1]=Q*y+f*G+m*eA+p*oA,l[5]=Q*h+f*Y+m*_+p*iA,l[9]=Q*U+f*j+m*H+p*cA,l[13]=Q*N+f*P+m*Z+p*KA,l[2]=M*y+J*G+D*eA+E*oA,l[6]=M*h+J*Y+D*_+E*iA,l[10]=M*U+J*j+D*H+E*cA,l[14]=M*N+J*P+D*Z+E*KA,l[3]=V*y+q*G+K*eA+k*oA,l[7]=V*h+q*Y+K*_+k*iA,l[11]=V*U+q*j+K*H+k*cA,l[15]=V*N+q*P+K*Z+k*KA,this}multiplyScalar(A){const n=this.elements;return n[0]*=A,n[4]*=A,n[8]*=A,n[12]*=A,n[1]*=A,n[5]*=A,n[9]*=A,n[13]*=A,n[2]*=A,n[6]*=A,n[10]*=A,n[14]*=A,n[3]*=A,n[7]*=A,n[11]*=A,n[15]*=A,this}determinant(){const A=this.elements,n=A[0],s=A[4],r=A[8],l=A[12],C=A[1],B=A[5],u=A[9],w=A[13],Q=A[2],f=A[6],m=A[10],p=A[14],M=A[3],J=A[7],D=A[11],E=A[15],V=u*p-w*m,q=B*p-w*f,K=B*m-u*f,k=C*p-w*Q,y=C*m-u*Q,h=C*f-B*Q;return n*(J*V-D*q+E*K)-s*(M*V-D*k+E*y)+r*(M*q-J*k+E*h)-l*(M*K-J*y+D*h)}determinantAffine(){const A=this.elements,n=A[0],s=A[4],r=A[8],l=A[1],C=A[5],B=A[9],u=A[2],w=A[6],Q=A[10];return n*(C*Q-B*w)-s*(l*Q-B*u)+r*(l*w-C*u)}transpose(){const A=this.elements;let n;return n=A[1],A[1]=A[4],A[4]=n,n=A[2],A[2]=A[8],A[8]=n,n=A[6],A[6]=A[9],A[9]=n,n=A[3],A[3]=A[12],A[12]=n,n=A[7],A[7]=A[13],A[13]=n,n=A[11],A[11]=A[14],A[14]=n,this}setPosition(A,n,s){const r=this.elements;return A.isVector3?(r[12]=A.x,r[13]=A.y,r[14]=A.z):(r[12]=A,r[13]=n,r[14]=s),this}invert(){const A=this.elements,n=A[0],s=A[1],r=A[2],l=A[3],C=A[4],B=A[5],u=A[6],w=A[7],Q=A[8],f=A[9],m=A[10],p=A[11],M=A[12],J=A[13],D=A[14],E=A[15],V=n*B-s*C,q=n*u-r*C,K=n*w-l*C,k=s*u-r*B,y=s*w-l*B,h=r*w-l*u,U=Q*J-f*M,N=Q*D-m*M,G=Q*E-p*M,Y=f*D-m*J,j=f*E-p*J,P=m*E-p*D,eA=V*P-q*j+K*Y+k*G-y*N+h*U;if(eA===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const _=1/eA;return A[0]=(B*P-u*j+w*Y)*_,A[1]=(r*j-s*P-l*Y)*_,A[2]=(J*h-D*y+E*k)*_,A[3]=(m*y-f*h-p*k)*_,A[4]=(u*G-C*P-w*N)*_,A[5]=(n*P-r*G+l*N)*_,A[6]=(D*K-M*h-E*q)*_,A[7]=(Q*h-m*K+p*q)*_,A[8]=(C*j-B*G+w*U)*_,A[9]=(s*G-n*j-l*U)*_,A[10]=(M*y-J*K+E*V)*_,A[11]=(f*K-Q*y-p*V)*_,A[12]=(B*N-C*Y-u*U)*_,A[13]=(n*Y-s*N+r*U)*_,A[14]=(J*q-M*k-D*V)*_,A[15]=(Q*k-f*q+m*V)*_,this}scale(A){const n=this.elements,s=A.x,r=A.y,l=A.z;return n[0]*=s,n[4]*=r,n[8]*=l,n[1]*=s,n[5]*=r,n[9]*=l,n[2]*=s,n[6]*=r,n[10]*=l,n[3]*=s,n[7]*=r,n[11]*=l,this}getMaxScaleOnAxis(){const A=this.elements,n=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],s=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],r=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(n,s,r))}makeTranslation(A,n,s){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(A){const n=Math.cos(A),s=Math.sin(A);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(A){const n=Math.cos(A),s=Math.sin(A);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(A){const n=Math.cos(A),s=Math.sin(A);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,n){const s=Math.cos(n),r=Math.sin(n),l=1-s,C=A.x,B=A.y,u=A.z,w=l*C,Q=l*B;return this.set(w*C+s,w*B-r*u,w*u+r*B,0,w*B+r*u,Q*B+s,Q*u-r*C,0,w*u-r*B,Q*u+r*C,l*u*u+s,0,0,0,0,1),this}makeScale(A,n,s){return this.set(A,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(A,n,s,r,l,C){return this.set(1,s,l,0,A,1,C,0,n,r,1,0,0,0,0,1),this}compose(A,n,s){const r=this.elements,l=n._x,C=n._y,B=n._z,u=n._w,w=l+l,Q=C+C,f=B+B,m=l*w,p=l*Q,M=l*f,J=C*Q,D=C*f,E=B*f,V=u*w,q=u*Q,K=u*f,k=s.x,y=s.y,h=s.z;return r[0]=(1-(J+E))*k,r[1]=(p+K)*k,r[2]=(M-q)*k,r[3]=0,r[4]=(p-K)*y,r[5]=(1-(m+E))*y,r[6]=(D+V)*y,r[7]=0,r[8]=(M+q)*h,r[9]=(D-V)*h,r[10]=(1-(m+J))*h,r[11]=0,r[12]=A.x,r[13]=A.y,r[14]=A.z,r[15]=1,this}decompose(A,n,s){const r=this.elements;A.x=r[12],A.y=r[13],A.z=r[14];const l=this.determinantAffine();if(l===0)return s.set(1,1,1),n.identity(),this;let C=to.set(r[0],r[1],r[2]).length();const B=to.set(r[4],r[5],r[6]).length(),u=to.set(r[8],r[9],r[10]).length();l<0&&(C=-C),Tn.copy(this);const w=1/C,Q=1/B,f=1/u;return Tn.elements[0]*=w,Tn.elements[1]*=w,Tn.elements[2]*=w,Tn.elements[4]*=Q,Tn.elements[5]*=Q,Tn.elements[6]*=Q,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,n.setFromRotationMatrix(Tn),s.x=C,s.y=B,s.z=u,this}makePerspective(A,n,s,r,l,C,B=Wn,u=!1){const w=this.elements,Q=2*l/(n-A),f=2*l/(s-r),m=(n+A)/(n-A),p=(s+r)/(s-r);let M,J;if(u)M=l/(C-l),J=C*l/(C-l);else if(B===Wn)M=-(C+l)/(C-l),J=-2*C*l/(C-l);else if(B===xr)M=-C/(C-l),J=-C*l/(C-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+B);return w[0]=Q,w[4]=0,w[8]=m,w[12]=0,w[1]=0,w[5]=f,w[9]=p,w[13]=0,w[2]=0,w[6]=0,w[10]=M,w[14]=J,w[3]=0,w[7]=0,w[11]=-1,w[15]=0,this}makeOrthographic(A,n,s,r,l,C,B=Wn,u=!1){const w=this.elements,Q=2/(n-A),f=2/(s-r),m=-(n+A)/(n-A),p=-(s+r)/(s-r);let M,J;if(u)M=1/(C-l),J=C/(C-l);else if(B===Wn)M=-2/(C-l),J=-(C+l)/(C-l);else if(B===xr)M=-1/(C-l),J=-l/(C-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+B);return w[0]=Q,w[4]=0,w[8]=0,w[12]=m,w[1]=0,w[5]=f,w[9]=0,w[13]=p,w[2]=0,w[6]=0,w[10]=M,w[14]=J,w[3]=0,w[7]=0,w[11]=0,w[15]=1,this}equals(A){const n=this.elements,s=A.elements;for(let r=0;r<16;r++)if(n[r]!==s[r])return!1;return!0}fromArray(A,n=0){for(let s=0;s<16;s++)this.elements[s]=A[s+n];return this}toArray(A=[],n=0){const s=this.elements;return A[n]=s[0],A[n+1]=s[1],A[n+2]=s[2],A[n+3]=s[3],A[n+4]=s[4],A[n+5]=s[5],A[n+6]=s[6],A[n+7]=s[7],A[n+8]=s[8],A[n+9]=s[9],A[n+10]=s[10],A[n+11]=s[11],A[n+12]=s[12],A[n+13]=s[13],A[n+14]=s[14],A[n+15]=s[15],A}};Bc.prototype.isMatrix4=!0;let oe=Bc;const to=new z,Tn=new oe,MU=new z(0,0,0),UU=new z(1,1,1),ms=new z,hg=new z,Qn=new z,Ed=new oe,pd=new Ko;class Ss{constructor(A=0,n=0,s=0,r=Ss.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=n,this._z=s,this._order=r}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,n,s,r=this._order){return this._x=A,this._y=n,this._z=s,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,n=this._order,s=!0){const r=A.elements,l=r[0],C=r[4],B=r[8],u=r[1],w=r[5],Q=r[9],f=r[2],m=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(yt(B,-1,1)),Math.abs(B)<.9999999?(this._x=Math.atan2(-Q,p),this._z=Math.atan2(-C,l)):(this._x=Math.atan2(m,w),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(Q,-1,1)),Math.abs(Q)<.9999999?(this._y=Math.atan2(B,p),this._z=Math.atan2(u,w)):(this._y=Math.atan2(-f,l),this._z=0);break;case"ZXY":this._x=Math.asin(yt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-C,w)):(this._y=0,this._z=Math.atan2(u,l));break;case"ZYX":this._y=Math.asin(-yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(u,l)):(this._x=0,this._z=Math.atan2(-C,w));break;case"YZX":this._z=Math.asin(yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-Q,w),this._y=Math.atan2(-f,l)):(this._x=0,this._y=Math.atan2(B,p));break;case"XZY":this._z=Math.asin(-yt(C,-1,1)),Math.abs(C)<.9999999?(this._x=Math.atan2(m,w),this._y=Math.atan2(B,l)):(this._x=Math.atan2(-Q,p),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(A,n,s){return Ed.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Ed,n,s)}setFromVector3(A,n=this._order){return this.set(A.x,A.y,A.z,n)}reorder(A){return pd.setFromEuler(this),this.setFromQuaternion(pd,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],n=0){return A[n]=this._x,A[n+1]=this._y,A[n+2]=this._z,A[n+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ss.DEFAULT_ORDER="XYZ";class fE{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}}let IU=0;const Md=new z,eo=new Ko,vi=new oe,mg=new z,Kr=new z,SU=new z,FU=new Ko,Ud=new z(1,0,0),Id=new z(0,1,0),Sd=new z(0,0,1),Fd={type:"added"},KU={type:"removed"},no={type:"childadded",child:null},iu={type:"childremoved",child:null};let su=!0,au=!0;class on extends ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:IU++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const A=new z,n=new Ss,s=new Ko,r=new z(1,1,1);function l(){s.setFromEuler(n,!1)}function C(){n.setFromQuaternion(s,void 0,!1)}n._onChange(l),s._onChange(C),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new oe},normalMatrix:{value:new mt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=su,this.matrixWorldAutoUpdate=au,this.matrixWorldNeedsUpdate=!1,this.layers=new fE,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,n){this.quaternion.setFromAxisAngle(A,n)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,n){return eo.setFromAxisAngle(A,n),this.quaternion.multiply(eo),this}rotateOnWorldAxis(A,n){return eo.setFromAxisAngle(A,n),this.quaternion.premultiply(eo),this}rotateX(A){return this.rotateOnAxis(Ud,A)}rotateY(A){return this.rotateOnAxis(Id,A)}rotateZ(A){return this.rotateOnAxis(Sd,A)}translateOnAxis(A,n){return Md.copy(A).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(n)),this}translateX(A){return this.translateOnAxis(Ud,A)}translateY(A){return this.translateOnAxis(Id,A)}translateZ(A){return this.translateOnAxis(Sd,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(A,n,s){A.isVector3?mg.copy(A):mg.set(A,n,s);const r=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Kr,mg,this.up):vi.lookAt(mg,Kr,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),eo.setFromRotationMatrix(vi),this.quaternion.premultiply(eo.invert()))}add(A){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return A===this?(Yt("Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Fd),no.child=A,this.dispatchEvent(no),no.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(A);return n!==-1&&(A.parent=null,this.children.splice(n,1),A.dispatchEvent(KU),iu.child=A,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){const A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),vi.multiply(A.parent.matrixWorld)),A.applyMatrix4(vi),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Fd),no.child=A,this.dispatchEvent(no),no.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,n){if(this[A]===n)return this;for(let s=0,r=this.children.length;s<r;s++){const C=this.children[s].getObjectByProperty(A,n);if(C!==void 0)return C}}getObjectsByProperty(A,n,s=[]){this[A]===n&&s.push(this);const r=this.children;for(let l=0,C=r.length;l<C;l++)r[l].getObjectsByProperty(A,n,s);return s}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,A,SU),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,FU,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return A.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(A){A(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].traverseVisible(A)}traverseAncestors(A){const n=this.parent;n!==null&&(A(n),n.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const A=this.pivot;if(A!==null){const n=A.x,s=A.y,r=A.z,l=this.matrix.elements;l[12]+=n-l[0]*n-l[4]*s-l[8]*r,l[13]+=s-l[1]*n-l[5]*s-l[9]*r,l[14]+=r-l[2]*n-l[6]*s-l[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateMatrixWorld(A)}updateWorldMatrix(A,n,s=!1){const r=this.parent;if(A===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),n===!0){const l=this.children;for(let C=0,B=l.length;C<B;C++)l[C].updateWorldMatrix(!1,!0,s)}return s}toJSON(A){const n=A===void 0||typeof A=="string",s={};n&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(A))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(B=>({...B,boundingBox:B.boundingBox?B.boundingBox.toJSON():void 0,boundingSphere:B.boundingSphere?B.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(B=>({...B})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(A),r.indirectTexture=this._indirectTexture.toJSON(A),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function l(B,u){return B[u.uuid]===void 0&&(B[u.uuid]=u.toJSON(A)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=l(A.geometries,this.geometry);const B=this.geometry.parameters;if(B!==void 0&&B.shapes!==void 0){const u=B.shapes;if(Array.isArray(u))for(let w=0,Q=u.length;w<Q;w++){const f=u[w];l(A.shapes,f)}else l(A.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(A.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const B=[];for(let u=0,w=this.material.length;u<w;u++)B.push(l(A.materials,this.material[u]));r.material=B}else r.material=l(A.materials,this.material);if(this.children.length>0){r.children=[];for(let B=0;B<this.children.length;B++)r.children.push(this.children[B].toJSON(A).object)}if(this.animations.length>0){r.animations=[];for(let B=0;B<this.animations.length;B++){const u=this.animations[B];r.animations.push(l(A.animations,u))}}if(n){const B=C(A.geometries),u=C(A.materials),w=C(A.textures),Q=C(A.images),f=C(A.shapes),m=C(A.skeletons),p=C(A.animations),M=C(A.nodes);B.length>0&&(s.geometries=B),u.length>0&&(s.materials=u),w.length>0&&(s.textures=w),Q.length>0&&(s.images=Q),f.length>0&&(s.shapes=f),m.length>0&&(s.skeletons=m),p.length>0&&(s.animations=p),M.length>0&&(s.nodes=M)}return s.object=r,s;function C(B){const u=[];for(const w in B){const Q=B[w];delete Q.metadata,u.push(Q)}return u}}clone(A){return new this.constructor().copy(this,A)}copy(A,n=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.pivot=A.pivot!==null?A.pivot.clone():null,this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.static=A.static,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),n===!0)for(let s=0;s<A.children.length;s++){const r=A.children[s];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),su}static set DEFAULT_MATRIX_AUTO_UPDATE(A){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),su=A}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(A){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),au=A}}on.DEFAULT_UP=new z(0,1,0);class ho extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vU={type:"move"};class ou{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){const n=this._hand;if(n)for(const s of A.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,n,s){let r=null,l=null,C=null;const B=this._targetRay,u=this._grip,w=this._hand;if(A&&n.session.visibilityState!=="visible-blurred"){if(w&&A.hand){C=!0;for(const J of A.hand.values()){const D=n.getJointPose(J,s),E=this._getHandJoint(w,J);D!==null&&(E.matrix.fromArray(D.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=D.radius),E.visible=D!==null}const Q=w.joints["index-finger-tip"],f=w.joints["thumb-tip"],m=Q.position.distanceTo(f.position),p=.02,M=.005;w.inputState.pinching&&m>p+M?(w.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!w.inputState.pinching&&m<=p-M&&(w.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else u!==null&&A.gripSpace&&(l=n.getPose(A.gripSpace,s),l!==null&&(u.matrix.fromArray(l.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,l.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(l.linearVelocity)):u.hasLinearVelocity=!1,l.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(l.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:A,target:this})));B!==null&&(r=n.getPose(A.targetRaySpace,s),r===null&&l!==null&&(r=l),r!==null&&(B.matrix.fromArray(r.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.matrixWorldNeedsUpdate=!0,r.linearVelocity?(B.hasLinearVelocity=!0,B.linearVelocity.copy(r.linearVelocity)):B.hasLinearVelocity=!1,r.angularVelocity?(B.hasAngularVelocity=!0,B.angularVelocity.copy(r.angularVelocity)):B.hasAngularVelocity=!1,this.dispatchEvent(vU)))}return B!==null&&(B.visible=r!==null),u!==null&&(u.visible=l!==null),w!==null&&(w.visible=C!==null),this}_getHandJoint(A,n){if(A.joints[n.jointName]===void 0){const s=new ho;s.matrixAutoUpdate=!1,s.visible=!1,A.joints[n.jointName]=s,A.add(s)}return A.joints[n.jointName]}}const QE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},js={h:0,s:0,l:0};function ru(a,A,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?a+(A-a)*6*n:n<1/2?A:n<2/3?a+(A-a)*6*(2/3-n):a}class Lt{constructor(A,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,n,s)}set(A,n,s){if(n===void 0&&s===void 0){const r=A;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(A,n,s);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,n=Jn){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,Gt.colorSpaceToWorking(this,n),this}setRGB(A,n,s,r=Gt.workingColorSpace){return this.r=A,this.g=n,this.b=s,Gt.colorSpaceToWorking(this,r),this}setHSL(A,n,s,r=Gt.workingColorSpace){if(A=QU(A,1),n=yt(n,0,1),s=yt(s,0,1),n===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+n):s+n-s*n,C=2*s-l;this.r=ru(C,l,A+1/3),this.g=ru(C,l,A),this.b=ru(C,l,A-1/3)}return Gt.colorSpaceToWorking(this,r),this}setStyle(A,n=Jn){function s(l){l!==void 0&&parseFloat(l)<1&&ht("Color: Alpha component of "+A+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(A)){let l;const C=r[1],B=r[2];switch(C){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(B))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,n);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(B))return s(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,n);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(B))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,n);break;default:ht("Color: Unknown color model "+A)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(A)){const l=r[1],C=l.length;if(C===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,n);if(C===6)return this.setHex(parseInt(l,16),n);ht("Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,n);return this}setColorName(A,n=Jn){const s=QE[A.toLowerCase()];return s!==void 0?this.setHex(s,n):ht("Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=Ti(A.r),this.g=Ti(A.g),this.b=Ti(A.b),this}copyLinearToSRGB(A){return this.r=Eo(A.r),this.g=Eo(A.g),this.b=Eo(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=Jn){return Gt.workingToColorSpace(Ye.copy(this),A),Math.round(yt(Ye.r*255,0,255))*65536+Math.round(yt(Ye.g*255,0,255))*256+Math.round(yt(Ye.b*255,0,255))}getHexString(A=Jn){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,n=Gt.workingColorSpace){Gt.workingToColorSpace(Ye.copy(this),n);const s=Ye.r,r=Ye.g,l=Ye.b,C=Math.max(s,r,l),B=Math.min(s,r,l);let u,w;const Q=(B+C)/2;if(B===C)u=0,w=0;else{const f=C-B;switch(w=Q<=.5?f/(C+B):f/(2-C-B),C){case s:u=(r-l)/f+(r<l?6:0);break;case r:u=(l-s)/f+2;break;case l:u=(s-r)/f+4;break}u/=6}return A.h=u,A.s=w,A.l=Q,A}getRGB(A,n=Gt.workingColorSpace){return Gt.workingToColorSpace(Ye.copy(this),n),A.r=Ye.r,A.g=Ye.g,A.b=Ye.b,A}getStyle(A=Jn){Gt.workingToColorSpace(Ye.copy(this),A);const n=Ye.r,s=Ye.g,r=Ye.b;return A!==Jn?`color(${A} ${n.toFixed(3)} ${s.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(r*255)})`}offsetHSL(A,n,s){return this.getHSL(Yn),this.setHSL(Yn.h+A,Yn.s+n,Yn.l+s)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,n){return this.r=A.r+n.r,this.g=A.g+n.g,this.b=A.b+n.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,n){return this.r+=(A.r-this.r)*n,this.g+=(A.g-this.g)*n,this.b+=(A.b-this.b)*n,this}lerpColors(A,n,s){return this.r=A.r+(n.r-A.r)*s,this.g=A.g+(n.g-A.g)*s,this.b=A.b+(n.b-A.b)*s,this}lerpHSL(A,n){this.getHSL(Yn),A.getHSL(js),Yn.s===0&&(Yn.h=js.h),js.s===0&&(js.h=Yn.h);const s=$B(Yn.h,js.h,n),r=$B(Yn.s,js.s,n),l=$B(Yn.l,js.l,n);return this.setHSL(s,r,l),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){const n=this.r,s=this.g,r=this.b,l=A.elements;return this.r=l[0]*n+l[3]*s+l[6]*r,this.g=l[1]*n+l[4]*s+l[7]*r,this.b=l[2]*n+l[5]*s+l[8]*r,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,n=0){return this.r=A[n],this.g=A[n+1],this.b=A[n+2],this}toArray(A=[],n=0){return A[n]=this.r,A[n+1]=this.g,A[n+2]=this.b,A}fromBufferAttribute(A,n){return this.r=A.getX(n),this.g=A.getY(n),this.b=A.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Lt;Lt.NAMES=QE;class yU extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ss,this.environmentIntensity=1,this.environmentRotation=new Ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,n){return super.copy(A,n),this.background=A.background!==null?A.background.clone():null,this.environment=A.environment!==null?A.environment.clone():null,this.fog=A.fog!==null?A.fog.clone():null,this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),this.overrideMaterial=A.overrideMaterial!==null?A.overrideMaterial.clone():null,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){const n=super.toJSON(A);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Zn=new z,yi=new z,lu=new z,Ji=new z,io=new z,so=new z,Kd=new z,gu=new z,cu=new z,Cu=new z,Bu=new ae,uu=new ae,wu=new ae;class ki{constructor(A=new z,n=new z,s=new z){this.a=A,this.b=n,this.c=s}static getNormal(A,n,s,r){r.subVectors(s,n),Zn.subVectors(A,n),r.cross(Zn);const l=r.lengthSq();return l>0?r.multiplyScalar(1/Math.sqrt(l)):r.set(0,0,0)}static getBarycoord(A,n,s,r,l){Zn.subVectors(r,n),yi.subVectors(s,n),lu.subVectors(A,n);const C=Zn.dot(Zn),B=Zn.dot(yi),u=Zn.dot(lu),w=yi.dot(yi),Q=yi.dot(lu),f=C*w-B*B;if(f===0)return l.set(0,0,0),null;const m=1/f,p=(w*u-B*Q)*m,M=(C*Q-B*u)*m;return l.set(1-p-M,M,p)}static containsPoint(A,n,s,r){return this.getBarycoord(A,n,s,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(A,n,s,r,l,C,B,u){return this.getBarycoord(A,n,s,r,Ji)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(l,Ji.x),u.addScaledVector(C,Ji.y),u.addScaledVector(B,Ji.z),u)}static getInterpolatedAttribute(A,n,s,r,l,C){return Bu.setScalar(0),uu.setScalar(0),wu.setScalar(0),Bu.fromBufferAttribute(A,n),uu.fromBufferAttribute(A,s),wu.fromBufferAttribute(A,r),C.setScalar(0),C.addScaledVector(Bu,l.x),C.addScaledVector(uu,l.y),C.addScaledVector(wu,l.z),C}static isFrontFacing(A,n,s,r){return Zn.subVectors(s,n),yi.subVectors(A,n),Zn.cross(yi).dot(r)<0}set(A,n,s){return this.a.copy(A),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(A,n,s,r){return this.a.copy(A[n]),this.b.copy(A[s]),this.c.copy(A[r]),this}setFromAttributeAndIndices(A,n,s,r){return this.a.fromBufferAttribute(A,n),this.b.fromBufferAttribute(A,s),this.c.fromBufferAttribute(A,r),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return Zn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Zn.cross(yi).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return ki.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,n){return ki.getBarycoord(A,this.a,this.b,this.c,n)}getInterpolation(A,n,s,r,l){return ki.getInterpolation(A,this.a,this.b,this.c,n,s,r,l)}containsPoint(A){return ki.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return ki.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,n){const s=this.a,r=this.b,l=this.c;let C,B;io.subVectors(r,s),so.subVectors(l,s),gu.subVectors(A,s);const u=io.dot(gu),w=so.dot(gu);if(u<=0&&w<=0)return n.copy(s);cu.subVectors(A,r);const Q=io.dot(cu),f=so.dot(cu);if(Q>=0&&f<=Q)return n.copy(r);const m=u*f-Q*w;if(m<=0&&u>=0&&Q<=0&&u-Q>0)return C=u/(u-Q),n.copy(s).addScaledVector(io,C);Cu.subVectors(A,l);const p=io.dot(Cu),M=so.dot(Cu);if(M>=0&&p<=M)return n.copy(l);const J=p*w-u*M;if(J<=0&&w>=0&&M<=0)return B=w/(w-M),n.copy(s).addScaledVector(so,B);const D=Q*M-p*f;if(D<=0&&f-Q>=0&&p-M>=0)return Kd.subVectors(l,r),B=(f-Q)/(f-Q+(p-M)),n.copy(r).addScaledVector(Kd,B);const E=1/(D+J+m);return C=J*E,B=m*E,n.copy(s).addScaledVector(io,C).addScaledVector(so,B)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}}class jr{constructor(A=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=n}set(A,n){return this.min.copy(A),this.max.copy(n),this}setFromArray(A){this.makeEmpty();for(let n=0,s=A.length;n<s;n+=3)this.expandByPoint(Pn.fromArray(A,n));return this}setFromBufferAttribute(A){this.makeEmpty();for(let n=0,s=A.count;n<s;n++)this.expandByPoint(Pn.fromBufferAttribute(A,n));return this}setFromPoints(A){this.makeEmpty();for(let n=0,s=A.length;n<s;n++)this.expandByPoint(A[n]);return this}setFromCenterAndSize(A,n){const s=Pn.copy(n).multiplyScalar(.5);return this.min.copy(A).sub(s),this.max.copy(A).add(s),this}setFromObject(A,n=!1){return this.makeEmpty(),this.expandByObject(A,n)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,n=!1){A.updateWorldMatrix(!1,!1);const s=A.geometry;if(s!==void 0){const l=s.getAttribute("position");if(n===!0&&l!==void 0&&A.isInstancedMesh!==!0&&A.isBatchedMesh!==!0)for(let C=0,B=l.count;C<B;C++)A.isMesh===!0?A.getVertexPosition(C,Pn):Pn.fromBufferAttribute(l,C),Pn.applyMatrix4(A.matrixWorld),this.expandByPoint(Pn);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),dg.copy(A.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),dg.copy(s.boundingBox)),dg.applyMatrix4(A.matrixWorld),this.union(dg)}const r=A.children;for(let l=0,C=r.length;l<C;l++)this.expandByObject(r[l],n);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,n){return n.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return A.isEmpty()?!1:(this.clampPoint(A.center,Pn),Pn.distanceToSquared(A.center)<=A.radius*A.radius)}intersectsPlane(A){let n,s;return A.normal.x>0?(n=A.normal.x*this.min.x,s=A.normal.x*this.max.x):(n=A.normal.x*this.max.x,s=A.normal.x*this.min.x),A.normal.y>0?(n+=A.normal.y*this.min.y,s+=A.normal.y*this.max.y):(n+=A.normal.y*this.max.y,s+=A.normal.y*this.min.y),A.normal.z>0?(n+=A.normal.z*this.min.z,s+=A.normal.z*this.max.z):(n+=A.normal.z*this.max.z,s+=A.normal.z*this.min.z),n<=-A.constant&&s>=-A.constant}intersectsTriangle(A){if(this.isEmpty()||(this.getCenter(vr),Dg.subVectors(this.max,vr),ao.subVectors(A.a,vr),oo.subVectors(A.b,vr),ro.subVectors(A.c,vr),!fu(JU,ao,oo,ro,Dg)))return!1;ds.subVectors(oo,ao),Ds.subVectors(ro,oo),_s.subVectors(ao,ro);let n=[0,-ds.z,ds.y,0,-Ds.z,Ds.y,0,-_s.z,_s.y,ds.z,0,-ds.x,Ds.z,0,-Ds.x,_s.z,0,-_s.x,-ds.y,ds.x,0,-Ds.y,Ds.x,0,-_s.y,_s.x,0];return fu(n,ao,oo,ro,Dg)?(Eg.crossVectors(ds,Ds),n=[Eg.x,Eg.y,Eg.z],fu(n,ao,oo,ro,Dg)):!1}clampPoint(A,n){return n.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,Pn).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(Pn).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(Vi),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(A){return this.min.fromArray(A.min),this.max.fromArray(A.max),this}}const Vi=[new z,new z,new z,new z,new z,new z,new z,new z],Pn=new z,dg=new jr,ao=new z,oo=new z,ro=new z,ds=new z,Ds=new z,_s=new z,vr=new z,Dg=new z,Eg=new z,$s=new z,JU=[1,0,0,0,1,0,0,0,1];function fu(a,A,n,s,r){for(let l=0,C=a.length-3;l<=C;l+=3){$s.fromArray(a,l);const B=r.x*Math.abs($s.x)+r.y*Math.abs($s.y)+r.z*Math.abs($s.z),u=A.dot($s),w=n.dot($s),Q=s.dot($s);if(Math.max(-Math.max(u,w,Q),Math.min(u,w,Q))>B)return!1}return!0}const pe=new z,pg=new bA;let VU=0;class Us extends ra{constructor(A,n,s=!1){if(super(),Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:VU++}),this.name="",this.array=A,this.itemSize=n,this.count=A!==void 0?A.length/n:0,this.normalized=s,this.usage=cE,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=A!==void 0?wc(A):void 0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,n){this.updateRanges.push({start:A,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this._normalizationScale=A._normalizationScale,this}copyAt(A,n,s){A*=this.itemSize,s*=n.itemSize;for(let r=0,l=this.itemSize;r<l;r++)this.array[A+r]=n.array[s+r];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)pg.fromBufferAttribute(this,n),pg.applyMatrix3(A),this.setXY(n,pg.x,pg.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)pe.fromBufferAttribute(this,n),pe.applyMatrix3(A),this.setXYZ(n,pe.x,pe.y,pe.z);return this}applyMatrix4(A){for(let n=0,s=this.count;n<s;n++)pe.fromBufferAttribute(this,n),pe.applyMatrix4(A),this.setXYZ(n,pe.x,pe.y,pe.z);return this}applyNormalMatrix(A){for(let n=0,s=this.count;n<s;n++)pe.fromBufferAttribute(this,n),pe.applyNormalMatrix(A),this.setXYZ(n,pe.x,pe.y,pe.z);return this}transformDirection(A){for(let n=0,s=this.count;n<s;n++)pe.fromBufferAttribute(this,n),pe.transformDirection(A),this.setXYZ(n,pe.x,pe.y,pe.z);return this}set(A,n=0){return this.array.set(A,n),this}getComponent(A,n){let s=this.array[A*this.itemSize+n];return this.normalized&&(s=this._denormalize(s)),s}setComponent(A,n,s){return this.normalized&&(s=this._normalize(s)),this.array[A*this.itemSize+n]=s,this}getX(A){let n=this.array[A*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(A,n){return this.normalized&&(n=this._normalize(n)),this.array[A*this.itemSize]=n,this}getY(A){let n=this.array[A*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(A,n){return this.normalized&&(n=this._normalize(n)),this.array[A*this.itemSize+1]=n,this}getZ(A){let n=this.array[A*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(A,n){return this.normalized&&(n=this._normalize(n)),this.array[A*this.itemSize+2]=n,this}getW(A){let n=this.array[A*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(A,n){return this.normalized&&(n=this._normalize(n)),this.array[A*this.itemSize+3]=n,this}setXY(A,n,s){return A*=this.itemSize,this.normalized&&(n=this._normalize(n),s=this._normalize(s)),this.array[A+0]=n,this.array[A+1]=s,this}setXYZ(A,n,s,r){return A*=this.itemSize,this.normalized&&(n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[A+0]=n,this.array[A+1]=s,this.array[A+2]=r,this}setXYZW(A,n,s,r,l){return A*=this.itemSize,this.normalized&&(n=this._normalize(n),s=this._normalize(s),r=this._normalize(r),l=this._normalize(l)),this.array[A+0]=n,this.array[A+1]=s,this.array[A+2]=r,this.array[A+3]=l,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return A.name=this.name,A.usage=this.usage,A.gpuType=this.gpuType,A}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(A){const n=this._normalizationScale;return n!==void 0?Math.max(A/n,-1):BE(A,this.array)}_normalize(A){const n=this._normalizationScale;return n!==void 0?Math.round(A*n):uE(A,this.array)}}class hE extends Us{constructor(A,n,s){super(new Uint16Array(A),n,s)}}class mE extends Us{constructor(A,n,s){super(new Uint32Array(A),n,s)}}class he extends Us{constructor(A,n,s){super(new Float32Array(A),n,s)}}const bU=new jr,yr=new z,Qu=new z;class qw{constructor(A=new z,n=-1){this.isSphere=!0,this.center=A,this.radius=n}set(A,n){return this.center.copy(A),this.radius=n,this}setFromPoints(A,n){const s=this.center;n!==void 0?s.copy(n):bU.setFromPoints(A).getCenter(s);let r=0;for(let l=0,C=A.length;l<C;l++)r=Math.max(r,s.distanceToSquared(A[l]));return this.radius=Math.sqrt(r),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return this.radius>=0&&A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){if(this.isEmpty()||A.isEmpty())return!1;const n=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=n*n}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,n){const s=this.center.distanceToSquared(A);return n.copy(A),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;yr.subVectors(A,this.center);const n=yr.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),r=(s-this.radius)*.5;this.center.addScaledVector(yr,r/s),this.radius+=r}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(Qu.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(yr.copy(A.center).add(Qu)),this.expandByPoint(yr.copy(A.center).sub(Qu))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(A){return this.radius=A.radius,this.center.fromArray(A.center),this}}let qU=0;const yn=new oe,hu=new on,lo=new z,hn=new jr,Jr=new jr,ii=new z,Mg=new z,Ug=new z;class dn extends ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qU++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(BU(A)?mE:hE)(A,1):this.index=A,this}setIndirect(A,n=0){return this.indirect=A,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,n){return this.attributes[A]=n,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,n,s=0){this.groups.push({start:A,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(A,n){this.drawRange.start=A,this.drawRange.count=n}applyMatrix4(A){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(A),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new mt().getNormalMatrix(A);s.applyNormalMatrix(l),s.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(A),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(A){return yn.makeRotationFromQuaternion(A),this.applyMatrix4(yn),this}rotateX(A){return yn.makeRotationX(A),this.applyMatrix4(yn),this}rotateY(A){return yn.makeRotationY(A),this.applyMatrix4(yn),this}rotateZ(A){return yn.makeRotationZ(A),this.applyMatrix4(yn),this}translate(A,n,s){return yn.makeTranslation(A,n,s),this.applyMatrix4(yn),this}scale(A,n,s){return yn.makeScale(A,n,s),this.applyMatrix4(yn),this}lookAt(A){return hu.lookAt(A),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(A){const n=this.getAttribute("position");if(n===void 0){const s=[];for(let r=0,l=A.length;r<l;r++){const C=A[r];s.push(C.x,C.y,C.z||0)}this.setAttribute("position",new he(s,3))}else{const s=Math.min(A.length,n.count);for(let r=0;r<s;r++){const l=A[r];n.setXYZ(r,l.x,l.y,l.z||0)}A.length>n.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const A=this.attributes.position,n=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),n)for(let s=0,r=n.length;s<r;s++){const l=n[s];hn.setFromBufferAttribute(l),this.morphTargetsRelative?(Mg.addVectors(this.boundingBox.min,hn.min),Ug.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Mg),this.boundingBox.expandByPoint(Ug)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qw);const A=this.attributes.position,n=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(A){const s=this.boundingSphere.center;if(hn.setFromBufferAttribute(A),n)for(let l=0,C=n.length;l<C;l++){const B=n[l];Jr.setFromBufferAttribute(B),this.morphTargetsRelative?(Mg.addVectors(hn.min,Jr.min),Ug.addVectors(hn.max,Jr.max),hn.expandByPoint(Mg),hn.expandByPoint(Ug)):(hn.expandByPoint(Jr.min),hn.expandByPoint(Jr.max))}hn.getCenter(s);let r=0;for(let l=0,C=A.count;l<C;l++)ii.fromBufferAttribute(A,l),r=Math.max(r,s.distanceToSquared(ii));if(n)for(let l=0,C=n.length;l<C;l++){const B=n[l],u=this.morphTargetsRelative;for(let w=0,Q=B.count;w<Q;w++)ii.fromBufferAttribute(B,w),u&&(lo.fromBufferAttribute(A,w),ii.add(lo)),r=Math.max(r,s.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const A=this.index,n=this.attributes;if(A===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=n.position,r=n.normal,l=n.uv;let C=this.getAttribute("tangent");(C===void 0||C.count!==s.count)&&(C=new Us(new Float32Array(4*s.count),4),this.setAttribute("tangent",C));const B=[],u=[],w=new Uint8Array(s.count);for(let N=0;N<s.count;N++)B[N]=new z,u[N]=new z;const Q=new z,f=new z,m=new z,p=new bA,M=new bA,J=new bA,D=new z,E=new z;function V(N,G,Y){w[N]=w[G]=w[Y]=1,Q.fromBufferAttribute(s,N),f.fromBufferAttribute(s,G),m.fromBufferAttribute(s,Y),p.fromBufferAttribute(l,N),M.fromBufferAttribute(l,G),J.fromBufferAttribute(l,Y),f.sub(Q),m.sub(Q),M.sub(p),J.sub(p);const j=1/(M.x*J.y-J.x*M.y);isFinite(j)&&(D.copy(f).multiplyScalar(J.y).addScaledVector(m,-M.y).multiplyScalar(j),E.copy(m).multiplyScalar(M.x).addScaledVector(f,-J.x).multiplyScalar(j),B[N].add(D),B[G].add(D),B[Y].add(D),u[N].add(E),u[G].add(E),u[Y].add(E))}let q=this.groups;q.length===0&&(q=[{start:0,count:A.count}]);for(let N=0,G=q.length;N<G;++N){const Y=q[N],j=Y.start,P=Y.count;for(let eA=j,_=Math.min(A.count,j+P);eA<_;eA+=3)V(A.getX(eA+0),A.getX(eA+1),A.getX(eA+2))}const K=new z,k=new z,y=new z,h=new z;function U(N){y.fromBufferAttribute(r,N),h.copy(y);const G=B[N];K.copy(G),K.sub(y.multiplyScalar(y.dot(G))).normalize(),K.lengthSq()===0&&(Math.abs(h.x)<.9?K.set(1,0,0):K.set(0,1,0),K.crossVectors(h,K).normalize()),k.crossVectors(h,G);const j=k.dot(u[N])<0?-1:1;C.setXYZW(N,K.x,K.y,K.z,j)}for(let N=0,G=s.count;N<G;++N)w[N]&&U(N);this._transformed=!0}computeVertexNormals(){const A=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==n.count)s=new Us(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let m=0,p=s.count;m<p;m++)s.setXYZ(m,0,0,0);const r=new z,l=new z,C=new z,B=new z,u=new z,w=new z,Q=new z,f=new z;if(A)for(let m=0,p=A.count;m<p;m+=3){const M=A.getX(m+0),J=A.getX(m+1),D=A.getX(m+2);r.fromBufferAttribute(n,M),l.fromBufferAttribute(n,J),C.fromBufferAttribute(n,D),Q.subVectors(C,l),f.subVectors(r,l),Q.cross(f),B.fromBufferAttribute(s,M),u.fromBufferAttribute(s,J),w.fromBufferAttribute(s,D),B.add(Q),u.add(Q),w.add(Q),s.setXYZ(M,B.x,B.y,B.z),s.setXYZ(J,u.x,u.y,u.z),s.setXYZ(D,w.x,w.y,w.z)}else for(let m=0,p=n.count;m<p;m+=3)r.fromBufferAttribute(n,m+0),l.fromBufferAttribute(n,m+1),C.fromBufferAttribute(n,m+2),Q.subVectors(C,l),f.subVectors(r,l),Q.cross(f),s.setXYZ(m+0,Q.x,Q.y,Q.z),s.setXYZ(m+1,Q.x,Q.y,Q.z),s.setXYZ(m+2,Q.x,Q.y,Q.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const A=this.attributes.normal;for(let n=0,s=A.count;n<s;n++)ii.fromBufferAttribute(A,n),ii.normalize(),A.setXYZ(n,ii.x,ii.y,ii.z)}toNonIndexed(){function A(B,u){const w=B.array,Q=B.itemSize,f=B.normalized,m=new w.constructor(u.length*Q);let p=0,M=0;for(let J=0,D=u.length;J<D;J++){B.isInterleavedBufferAttribute?p=u[J]*B.data.stride+B.offset:p=u[J]*Q;for(let E=0;E<Q;E++)m[M++]=w[p++]}return new Us(m,Q,f)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new dn,s=this.index.array,r=this.attributes;for(const B in r){const u=r[B],w=A(u,s);n.setAttribute(B,w)}const l=this.morphAttributes;for(const B in l){const u=[],w=l[B];for(let Q=0,f=w.length;Q<f;Q++){const m=w[Q],p=A(m,s);u.push(p)}n.morphAttributes[B]=u}n.morphTargetsRelative=this.morphTargetsRelative;const C=this.groups;for(let B=0,u=C.length;B<u;B++){const w=C[B];n.addGroup(w.start,w.count,w.materialIndex)}return n}toJSON(){const A={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,A.name=this.name,Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const u=this.parameters;for(const w in u)u[w]!==void 0&&(A[w]=u[w]);return A}A.data={attributes:{}};const n=this.index;n!==null&&(A.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const u in s){const w=s[u];A.data.attributes[u]=w.toJSON(A.data)}const r={};let l=!1;for(const u in this.morphAttributes){const w=this.morphAttributes[u],Q=[];for(let f=0,m=w.length;f<m;f++){const p=w[f];Q.push(p.toJSON(A.data))}Q.length>0&&(r[u]=Q,l=!0)}l&&(A.data.morphAttributes=r,A.data.morphTargetsRelative=this.morphTargetsRelative);const C=this.groups;C.length>0&&(A.data.groups=JSON.parse(JSON.stringify(C)));const B=this.boundingSphere;return B!==null&&(A.data.boundingSphere=B.toJSON()),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=A.name;const s=A.index;s!==null&&this.setIndex(s.clone());const r=A.attributes;for(const w in r){const Q=r[w];this.setAttribute(w,Q.clone(n))}const l=A.morphAttributes;for(const w in l){const Q=[],f=l[w];for(let m=0,p=f.length;m<p;m++)Q.push(f[m].clone(n));this.morphAttributes[w]=Q}this.morphTargetsRelative=A.morphTargetsRelative;const C=A.groups;for(let w=0,Q=C.length;w<Q;w++){const f=C[w];this.addGroup(f.start,f.count,f.materialIndex)}const B=A.boundingBox;B!==null&&(this.boundingBox=B.clone());const u=A.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this._transformed=A._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kU{constructor(A,n){this.isInterleavedBuffer=!0,this.array=A,this.stride=n,this.count=A!==void 0?A.length/n:0,this.usage=cE,this.updateRanges=[],this.version=0,this.uuid=Fs()}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,n){this.updateRanges.push({start:A,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,n,s){A*=this.stride,s*=n.stride;for(let r=0,l=this.stride;r<l;r++)this.array[A+r]=n.array[s+r];return this}set(A,n=0){return this.array.set(A,n),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});const n=vd(this.array);A.arrayBuffers[n]===void 0&&(A.arrayBuffers[n]=this.array.slice(0).buffer);const s=new this.array.constructor(A.arrayBuffers[n]),r=new this.constructor(s,this.stride);return r.setUsage(this.usage),r}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){A.arrayBuffers===void 0&&(A.arrayBuffers={});const n=vd(this.array);A.arrayBuffers[n]===void 0&&(A.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const s={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return s.usage=this.usage,s}}function vd(a){return a.buffer._uuid===void 0&&(a.buffer._uuid=Fs()),a.byteOffset===0&&a.byteLength===a.buffer.byteLength?a.buffer._uuid:a.buffer._uuid+":"+a.byteOffset+":"+a.byteLength}const He=new z;class rc{constructor(A,n,s,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=A,this.itemSize=n,this.offset=s,this.normalized=r,this._normalizationScale=A!==void 0?wc(A.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let n=0,s=this.data.count;n<s;n++)He.fromBufferAttribute(this,n),He.applyMatrix4(A),this.setXYZ(n,He.x,He.y,He.z);return this}applyNormalMatrix(A){for(let n=0,s=this.count;n<s;n++)He.fromBufferAttribute(this,n),He.applyNormalMatrix(A),this.setXYZ(n,He.x,He.y,He.z);return this}transformDirection(A){for(let n=0,s=this.count;n<s;n++)He.fromBufferAttribute(this,n),He.transformDirection(A),this.setXYZ(n,He.x,He.y,He.z);return this}getComponent(A,n){let s=this.array[A*this.data.stride+this.offset+n];return this.normalized&&(s=this._denormalize(s)),s}setComponent(A,n,s){return this.normalized&&(s=this._normalize(s)),this.data.array[A*this.data.stride+this.offset+n]=s,this}setX(A,n){return this.normalized&&(n=this._normalize(n)),this.data.array[A*this.data.stride+this.offset]=n,this}setY(A,n){return this.normalized&&(n=this._normalize(n)),this.data.array[A*this.data.stride+this.offset+1]=n,this}setZ(A,n){return this.normalized&&(n=this._normalize(n)),this.data.array[A*this.data.stride+this.offset+2]=n,this}setW(A,n){return this.normalized&&(n=this._normalize(n)),this.data.array[A*this.data.stride+this.offset+3]=n,this}getX(A){let n=this.data.array[A*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(A){let n=this.data.array[A*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(A){let n=this.data.array[A*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(A){let n=this.data.array[A*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(A,n,s){return A=A*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),s=this._normalize(s)),this.data.array[A+0]=n,this.data.array[A+1]=s,this}setXYZ(A,n,s,r){return A=A*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[A+0]=n,this.data.array[A+1]=s,this.data.array[A+2]=r,this}setXYZW(A,n,s,r,l){return A=A*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),s=this._normalize(s),r=this._normalize(r),l=this._normalize(l)),this.data.array[A+0]=n,this.data.array[A+1]=s,this.data.array[A+2]=r,this.data.array[A+3]=l,this}clone(A){if(A===void 0){oc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let s=0;s<this.count;s++){const r=s*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)n.push(this.data.array[r+l])}return new Us(new this.array.constructor(n),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new rc(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){oc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let s=0;s<this.count;s++){const r=s*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)n.push(this.data.array[r+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(A){const n=this._normalizationScale;return n!==void 0?Math.max(A/n,-1):BE(A,this.data.array)}_normalize(A){const n=this._normalizationScale;return n!==void 0?Math.round(A*n):uE(A,this.data.array)}}const mu=new z,RU=new z,GU=new mt;class ps{constructor(A=new z(1,0,0),n=0){this.isPlane=!0,this.normal=A,this.constant=n}set(A,n){return this.normal.copy(A),this.constant=n,this}setComponents(A,n,s,r){return this.normal.set(A,n,s),this.constant=r,this}setFromNormalAndCoplanarPoint(A,n){return this.normal.copy(A),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(A,n,s){const r=mu.subVectors(s,n).cross(RU.subVectors(A,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){const A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,n){return n.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,n,s=!0){const r=A.delta(mu),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(A.start)===0?n.copy(A.start):null;const C=-(A.start.dot(this.normal)+this.constant)/l;return s===!0&&(C<0||C>1)?null:n.copy(A.start).addScaledVector(r,C)}intersectsLine(A){const n=this.distanceToPoint(A.start),s=this.distanceToPoint(A.end);return n<0&&s>0||s<0&&n>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,n){const s=n||GU.getNormalMatrix(A),r=this.coplanarPoint(mu).applyMatrix4(A),l=this.normal.applyMatrix3(s).normalize();return this.constant=-r.dot(l),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(A){return this.normal.fromArray(A.normal),this.constant=A.constant,this}}let LU=0;class vo extends ra{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:LU++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=Nr,this.side=na,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=PD,this.blendDst=xD,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oU,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jB,this.stencilZFail=jB,this.stencilZPass=jB,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(const n in A){const s=A[n];if(s===void 0){ht(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){ht(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(s):r&&r.isVector2&&s&&s.isVector2||r&&r.isEuler&&s&&s.isEuler||r&&r.isVector3&&s&&s.isVector3?r.copy(s):this[n]=s}}toJSON(A){const n=A===void 0||typeof A=="string";n&&(A={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(A).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(A).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(A).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(A).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(A).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(A).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(A).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(A).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function r(l){const C=[];for(const B in l){const u=l[B];delete u.metadata,C.push(u)}return C}if(n){const l=r(A.textures),C=r(A.images);l.length>0&&(s.textures=l),C.length>0&&(s.images=C)}return s}fromJSON(A,n){if(A.uuid!==void 0&&(this.uuid=A.uuid),A.name!==void 0&&(this.name=A.name),A.color!==void 0&&this.color!==void 0&&this.color.setHex(A.color),A.roughness!==void 0&&(this.roughness=A.roughness),A.metalness!==void 0&&(this.metalness=A.metalness),A.sheen!==void 0&&(this.sheen=A.sheen),A.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(A.sheenColor)),A.sheenRoughness!==void 0&&(this.sheenRoughness=A.sheenRoughness),A.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(A.emissive),A.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(A.specular),A.specularIntensity!==void 0&&(this.specularIntensity=A.specularIntensity),A.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(A.specularColor),A.shininess!==void 0&&(this.shininess=A.shininess),A.clearcoat!==void 0&&(this.clearcoat=A.clearcoat),A.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=A.clearcoatRoughness),A.diffuseRoughness!==void 0&&(this.diffuseRoughness=A.diffuseRoughness),A.dispersion!==void 0&&(this.dispersion=A.dispersion),A.retroreflectivity!==void 0&&(this.retroreflectivity=A.retroreflectivity),A.iridescence!==void 0&&(this.iridescence=A.iridescence),A.iridescenceIOR!==void 0&&(this.iridescenceIOR=A.iridescenceIOR),A.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessMinimum),A.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=A.iridescenceThicknessMaximum),A.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=A.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=A.iridescenceThicknessRange[1]),A.transmission!==void 0&&(this.transmission=A.transmission),A.thickness!==void 0&&(this.thickness=A.thickness),A.attenuationDistance!==void 0&&(this.attenuationDistance=A.attenuationDistance===null?1/0:A.attenuationDistance),A.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(A.attenuationColor),A.anisotropy!==void 0&&(this.anisotropy=A.anisotropy),A.anisotropyRotation!==void 0&&(this.anisotropyRotation=A.anisotropyRotation),A.fog!==void 0&&(this.fog=A.fog),A.flatShading!==void 0&&(this.flatShading=A.flatShading),A.blending!==void 0&&(this.blending=A.blending),A.combine!==void 0&&(this.combine=A.combine),A.side!==void 0&&(this.side=A.side),A.shadowSide!==void 0&&(this.shadowSide=A.shadowSide),A.opacity!==void 0&&(this.opacity=A.opacity),A.transparent!==void 0&&(this.transparent=A.transparent),A.alphaTest!==void 0&&(this.alphaTest=A.alphaTest),A.alphaHash!==void 0&&(this.alphaHash=A.alphaHash),A.depthFunc!==void 0&&(this.depthFunc=A.depthFunc),A.depthTest!==void 0&&(this.depthTest=A.depthTest),A.depthWrite!==void 0&&(this.depthWrite=A.depthWrite),A.colorWrite!==void 0&&(this.colorWrite=A.colorWrite),A.clippingPlanes!==void 0&&(this.clippingPlanes=A.clippingPlanes.map(s=>new ps().fromJSON(s))),A.clipIntersection!==void 0&&(this.clipIntersection=A.clipIntersection),A.clipShadows!==void 0&&(this.clipShadows=A.clipShadows),A.depthPacking!==void 0&&(this.depthPacking=A.depthPacking),A.blendSrc!==void 0&&(this.blendSrc=A.blendSrc),A.blendDst!==void 0&&(this.blendDst=A.blendDst),A.blendEquation!==void 0&&(this.blendEquation=A.blendEquation),A.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=A.blendSrcAlpha),A.blendDstAlpha!==void 0&&(this.blendDstAlpha=A.blendDstAlpha),A.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=A.blendEquationAlpha),A.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(A.blendColor),A.blendAlpha!==void 0&&(this.blendAlpha=A.blendAlpha),A.stencilWriteMask!==void 0&&(this.stencilWriteMask=A.stencilWriteMask),A.stencilFunc!==void 0&&(this.stencilFunc=A.stencilFunc),A.stencilRef!==void 0&&(this.stencilRef=A.stencilRef),A.stencilFuncMask!==void 0&&(this.stencilFuncMask=A.stencilFuncMask),A.stencilFail!==void 0&&(this.stencilFail=A.stencilFail),A.stencilZFail!==void 0&&(this.stencilZFail=A.stencilZFail),A.stencilZPass!==void 0&&(this.stencilZPass=A.stencilZPass),A.stencilWrite!==void 0&&(this.stencilWrite=A.stencilWrite),A.wireframe!==void 0&&(this.wireframe=A.wireframe),A.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=A.wireframeLinewidth),A.wireframeLinecap!==void 0&&(this.wireframeLinecap=A.wireframeLinecap),A.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=A.wireframeLinejoin),A.rotation!==void 0&&(this.rotation=A.rotation),A.linewidth!==void 0&&(this.linewidth=A.linewidth),A.linecap!==void 0&&(this.linecap=A.linecap),A.linejoin!==void 0&&(this.linejoin=A.linejoin),A.dashSize!==void 0&&(this.dashSize=A.dashSize),A.gapSize!==void 0&&(this.gapSize=A.gapSize),A.scale!==void 0&&(this.scale=A.scale),A.polygonOffset!==void 0&&(this.polygonOffset=A.polygonOffset),A.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=A.polygonOffsetFactor),A.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=A.polygonOffsetUnits),A.dithering!==void 0&&(this.dithering=A.dithering),A.alphaToCoverage!==void 0&&(this.alphaToCoverage=A.alphaToCoverage),A.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=A.premultipliedAlpha),A.forceSinglePass!==void 0&&(this.forceSinglePass=A.forceSinglePass),A.allowOverride!==void 0&&(this.allowOverride=A.allowOverride),A.visible!==void 0&&(this.visible=A.visible),A.toneMapped!==void 0&&(this.toneMapped=A.toneMapped),A.userData!==void 0&&(this.userData=A.userData),A.vertexColors!==void 0&&(typeof A.vertexColors=="number"?this.vertexColors=A.vertexColors>0:this.vertexColors=A.vertexColors),A.size!==void 0&&(this.size=A.size),A.sizeAttenuation!==void 0&&(this.sizeAttenuation=A.sizeAttenuation),A.map!==void 0&&(this.map=n[A.map]||null),A.matcap!==void 0&&(this.matcap=n[A.matcap]||null),A.alphaMap!==void 0&&(this.alphaMap=n[A.alphaMap]||null),A.bumpMap!==void 0&&(this.bumpMap=n[A.bumpMap]||null),A.bumpScale!==void 0&&(this.bumpScale=A.bumpScale),A.normalMap!==void 0&&(this.normalMap=n[A.normalMap]||null),A.normalMapType!==void 0&&(this.normalMapType=A.normalMapType),A.normalScale!==void 0){let s=A.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new bA().fromArray(s)}return A.displacementMap!==void 0&&(this.displacementMap=n[A.displacementMap]||null),A.displacementScale!==void 0&&(this.displacementScale=A.displacementScale),A.displacementBias!==void 0&&(this.displacementBias=A.displacementBias),A.roughnessMap!==void 0&&(this.roughnessMap=n[A.roughnessMap]||null),A.metalnessMap!==void 0&&(this.metalnessMap=n[A.metalnessMap]||null),A.emissiveMap!==void 0&&(this.emissiveMap=n[A.emissiveMap]||null),A.emissiveIntensity!==void 0&&(this.emissiveIntensity=A.emissiveIntensity),A.specularMap!==void 0&&(this.specularMap=n[A.specularMap]||null),A.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[A.specularIntensityMap]||null),A.specularColorMap!==void 0&&(this.specularColorMap=n[A.specularColorMap]||null),A.envMap!==void 0&&(this.envMap=n[A.envMap]||null),A.envMapRotation!==void 0&&this.envMapRotation.fromArray(A.envMapRotation),A.envMapIntensity!==void 0&&(this.envMapIntensity=A.envMapIntensity),A.reflectivity!==void 0&&(this.reflectivity=A.reflectivity),A.refractionRatio!==void 0&&(this.refractionRatio=A.refractionRatio),A.lightMap!==void 0&&(this.lightMap=n[A.lightMap]||null),A.lightMapIntensity!==void 0&&(this.lightMapIntensity=A.lightMapIntensity),A.aoMap!==void 0&&(this.aoMap=n[A.aoMap]||null),A.aoMapIntensity!==void 0&&(this.aoMapIntensity=A.aoMapIntensity),A.gradientMap!==void 0&&(this.gradientMap=n[A.gradientMap]||null),A.clearcoatMap!==void 0&&(this.clearcoatMap=n[A.clearcoatMap]||null),A.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[A.clearcoatRoughnessMap]||null),A.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[A.clearcoatNormalMap]||null),A.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bA().fromArray(A.clearcoatNormalScale)),A.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[A.diffuseRoughnessMap]||null),A.iridescenceMap!==void 0&&(this.iridescenceMap=n[A.iridescenceMap]||null),A.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[A.iridescenceThicknessMap]||null),A.transmissionMap!==void 0&&(this.transmissionMap=n[A.transmissionMap]||null),A.thicknessMap!==void 0&&(this.thicknessMap=n[A.thicknessMap]||null),A.anisotropyMap!==void 0&&(this.anisotropyMap=n[A.anisotropyMap]||null),A.sheenColorMap!==void 0&&(this.sheenColorMap=n[A.sheenColorMap]||null),A.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[A.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;const n=A.clippingPlanes;let s=null;if(n!==null){const r=n.length;s=new Array(r);for(let l=0;l!==r;++l)s[l]=n[l].clone()}return this.clippingPlanes=s,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.allowOverride=A.allowOverride,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}}class dE extends vo{constructor(A){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this.fog=A.fog,this}}let go;const Vr=new z,co=new z,Co=new z,Bo=new bA,br=new bA,DE=new oe,Ig=new z,qr=new z,Sg=new z,yd=new bA,du=new bA,Jd=new bA;class EE extends on{constructor(A=new dE){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new dn;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new kU(n,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new rc(s,3,0,!1)),go.setAttribute("uv",new rc(s,2,3,!1))}this.geometry=go,this.material=A,this.center=new bA(.5,.5),this.count=1}intersectsFrustum(A){return A.intersectsSprite(this)}raycast(A,n){A.camera===null&&Yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),DE.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),Co.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-Co.z);const s=this.material.rotation;let r,l;s!==0&&(l=Math.cos(s),r=Math.sin(s));const C=this.center;Fg(Ig.set(-.5,-.5,0),Co,C,co,r,l),Fg(qr.set(.5,-.5,0),Co,C,co,r,l),Fg(Sg.set(.5,.5,0),Co,C,co,r,l),yd.set(0,0),du.set(1,0),Jd.set(1,1);let B=A.ray.intersectTriangle(Ig,qr,Sg,!1,Vr);if(B===null&&(Fg(qr.set(-.5,.5,0),Co,C,co,r,l),du.set(0,1),B=A.ray.intersectTriangle(Ig,Sg,qr,!1,Vr),B===null))return;const u=A.ray.origin.distanceTo(Vr);u<A.near||u>A.far||n.push({distance:u,point:Vr.clone(),uv:ki.getInterpolation(Vr,Ig,qr,Sg,yd,du,Jd,new bA),face:null,object:this})}copy(A,n){return super.copy(A,n),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this.count=A.count,this}toJSON(A){const n=super.toJSON(A);return n.object.center=this.center.toArray(),n.object.count=this.count,n}}function Fg(a,A,n,s,r,l){Bo.subVectors(a,n).addScalar(.5).multiply(s),r!==void 0?(br.x=l*Bo.x-r*Bo.y,br.y=r*Bo.x+l*Bo.y):br.copy(Bo),a.copy(A),a.x+=br.x,a.y+=br.y,a.applyMatrix4(DE)}const bi=new z,Du=new z,Kg=new z,vg=new z;class NU{constructor(A=new z,n=new z(0,0,-1)){this.origin=A,this.direction=n}set(A,n){return this.origin.copy(A),this.direction.copy(n),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,n){return n.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,bi)),this}closestPointToPoint(A,n){n.subVectors(A,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){const n=bi.subVectors(A,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(A):(bi.copy(this.origin).addScaledVector(this.direction,n),bi.distanceToSquared(A))}distanceSqToSegment(A,n,s,r){Du.copy(A).add(n).multiplyScalar(.5),Kg.copy(n).sub(A).normalize(),vg.copy(this.origin).sub(Du);const l=A.distanceTo(n)*.5,C=-this.direction.dot(Kg),B=vg.dot(this.direction),u=-vg.dot(Kg),w=vg.lengthSq(),Q=Math.abs(1-C*C);let f,m,p,M;if(Q>0)if(f=C*u-B,m=C*B-u,M=l*Q,f>=0)if(m>=-M)if(m<=M){const J=1/Q;f*=J,m*=J,p=f*(f+C*m+2*B)+m*(C*f+m+2*u)+w}else m=l,f=Math.max(0,-(C*m+B)),p=-f*f+m*(m+2*u)+w;else m=-l,f=Math.max(0,-(C*m+B)),p=-f*f+m*(m+2*u)+w;else m<=-M?(f=Math.max(0,-(-C*l+B)),m=f>0?-l:Math.min(Math.max(-l,-u),l),p=-f*f+m*(m+2*u)+w):m<=M?(f=0,m=Math.min(Math.max(-l,-u),l),p=m*(m+2*u)+w):(f=Math.max(0,-(C*l+B)),m=f>0?l:Math.min(Math.max(-l,-u),l),p=-f*f+m*(m+2*u)+w);else m=C>0?-l:l,f=Math.max(0,-(C*m+B)),p=-f*f+m*(m+2*u)+w;return s&&s.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Du).addScaledVector(Kg,m),p}intersectSphere(A,n){if(A.radius<0)return null;bi.subVectors(A.center,this.origin);const s=bi.dot(this.direction),r=bi.dot(bi)-s*s,l=A.radius*A.radius;if(r>l)return null;const C=Math.sqrt(l-r),B=s-C,u=s+C;return u<0?null:B<0?this.at(u,n):this.at(B,n)}intersectsSphere(A){return A.radius<0?!1:this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){const n=A.normal.dot(this.direction);if(n===0)return A.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(A.normal)+A.constant)/n;return s>=0?s:null}intersectPlane(A,n){const s=this.distanceToPlane(A);return s===null?null:this.at(s,n)}intersectsPlane(A){const n=A.distanceToPoint(this.origin);return n===0||A.normal.dot(this.direction)*n<0}intersectBox(A,n){let s,r,l,C,B,u;const w=1/this.direction.x,Q=1/this.direction.y,f=1/this.direction.z,m=this.origin;return w>=0?(s=(A.min.x-m.x)*w,r=(A.max.x-m.x)*w):(s=(A.max.x-m.x)*w,r=(A.min.x-m.x)*w),Q>=0?(l=(A.min.y-m.y)*Q,C=(A.max.y-m.y)*Q):(l=(A.max.y-m.y)*Q,C=(A.min.y-m.y)*Q),s>C||l>r||((l>s||isNaN(s))&&(s=l),(C<r||isNaN(r))&&(r=C),f>=0?(B=(A.min.z-m.z)*f,u=(A.max.z-m.z)*f):(B=(A.max.z-m.z)*f,u=(A.min.z-m.z)*f),s>u||B>r)||((B>s||s!==s)&&(s=B),(u<r||r!==r)&&(r=u),r<0)?null:this.at(s>=0?s:r,n)}intersectsBox(A){return this.intersectBox(A,bi)!==null}intersectTriangle(A,n,s,r,l){const C=this.origin,B=this.direction,u=B.x,w=B.y,Q=B.z,f=A.x-C.x,m=A.y-C.y,p=A.z-C.z,M=n.x-C.x,J=n.y-C.y,D=n.z-C.z,E=s.x-C.x,V=s.y-C.y,q=s.z-C.z,K=Math.abs(u),k=Math.abs(w),y=Math.abs(Q);let h,U,N,G,Y,j,P,eA,_,H,Z,oA;if(K>=k&&K>=y?(N=u,j=f,_=M,oA=E,u>=0?(h=w,U=Q,G=m,Y=p,P=J,eA=D,H=V,Z=q):(h=Q,U=w,G=p,Y=m,P=D,eA=J,H=q,Z=V)):k>=y?(N=w,j=m,_=J,oA=V,w>=0?(h=Q,U=u,G=p,Y=f,P=D,eA=M,H=q,Z=E):(h=u,U=Q,G=f,Y=p,P=M,eA=D,H=E,Z=q)):(N=Q,j=p,_=D,oA=q,Q>=0?(h=u,U=w,G=f,Y=m,P=M,eA=J,H=E,Z=V):(h=w,U=u,G=m,Y=f,P=J,eA=M,H=V,Z=E)),N===0)return null;const iA=h/N,cA=U/N,KA=1/N,WA=G-iA*j,Ct=Y-cA*j,b=P-iA*_,tA=eA-cA*_,mA=H-iA*oA,MA=Z-cA*oA,DA=mA*tA-MA*b,qA=WA*MA-Ct*mA,at=b*Ct-tA*WA;if(r){if(DA<0||qA<0||at<0)return null}else if((DA<0||qA<0||at<0)&&(DA>0||qA>0||at>0))return null;const EA=DA+qA+at;if(EA===0)return null;const kA=KA*(DA*j+qA*_+at*oA);return(EA>0?kA<0:kA>0)?null:this.at(kA/EA,l)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pE extends vo{constructor(A){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.combine=WD,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}}const Vd=new oe,Aa=new NU,yg=new qw,bd=new z,Jg=new z,Vg=new z,bg=new z,qd=new z,kd=new z,Rd=new z,qg=new bA,kg=new bA,Rg=new bA,Eu=new ae,Gg=new ae,Gd=new z,Lg=new z;class Zi extends on{constructor(A=new dn,n=new pE){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(A,n){return super.copy(A,n),A.morphTargetInfluences!==void 0?this.morphTargetInfluences=A.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,A.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this.count=A.count,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const r=n[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,C=r.length;l<C;l++){const B=r[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[B]=l}}}}getVertexPosition(A,n){return this.getVertexAttribute("position",A,n)}getVertexAttribute(A,n,s){const r=this.geometry,l=r.attributes[A],C=r.morphAttributes[A],B=r.morphTargetsRelative;s.fromBufferAttribute(l,n);const u=this.morphTargetInfluences;if(C&&u){Gg.setScalar(0);for(let w=0,Q=C.length;w<Q;w++){const f=u[w];f!==0&&(Eu.fromBufferAttribute(C[w],n),B?Gg.addScaledVector(Eu,f):Gg.addScaledVector(Eu.sub(s),f))}s.add(Gg)}return s}intersectsFrustum(A){return A.intersectsObject(this)}raycast(A,n){const s=this.geometry,r=this.material,l=this.matrixWorld;r!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),yg.copy(s.boundingSphere),yg.applyMatrix4(l),Aa.copy(A.ray).recast(A.near),!(yg.containsPoint(Aa.origin)===!1&&(Aa.intersectSphere(yg,bd)===null||Aa.origin.distanceToSquared(bd)>(A.far-A.near)**2))&&(Vd.copy(l).invert(),Aa.copy(A.ray).applyMatrix4(Vd),!(s.boundingBox!==null&&Aa.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(A,n,Aa)))}_computeIntersections(A,n,s){let r;const l=this.geometry,C=this.material,B=l.index,u=l.attributes.position,w=l.attributes.uv,Q=l.attributes.uv1,f=l.attributes.normal,m=l.groups,p=l.drawRange;if(B!==null)if(Array.isArray(C))for(let M=0,J=m.length;M<J;M++){const D=m[M],E=C[D.materialIndex],V=Math.max(D.start,p.start),q=Math.min(B.count,Math.min(D.start+D.count,p.start+p.count));for(let K=V,k=q;K<k;K+=3){const y=B.getX(K),h=B.getX(K+1),U=B.getX(K+2);r=Ng(this,E,A,s,w,Q,f,y,h,U),r&&(r.faceIndex=Math.floor(K/3),r.face.materialIndex=D.materialIndex,n.push(r))}}else{const M=Math.max(0,p.start),J=Math.min(B.count,p.start+p.count);for(let D=M,E=J;D<E;D+=3){const V=B.getX(D),q=B.getX(D+1),K=B.getX(D+2);r=Ng(this,C,A,s,w,Q,f,V,q,K),r&&(r.faceIndex=Math.floor(D/3),n.push(r))}}else if(u!==void 0)if(Array.isArray(C))for(let M=0,J=m.length;M<J;M++){const D=m[M],E=C[D.materialIndex],V=Math.max(D.start,p.start),q=Math.min(u.count,Math.min(D.start+D.count,p.start+p.count));for(let K=V,k=q;K<k;K+=3){const y=K,h=K+1,U=K+2;r=Ng(this,E,A,s,w,Q,f,y,h,U),r&&(r.faceIndex=Math.floor(K/3),r.face.materialIndex=D.materialIndex,n.push(r))}}else{const M=Math.max(0,p.start),J=Math.min(u.count,p.start+p.count);for(let D=M,E=J;D<E;D+=3){const V=D,q=D+1,K=D+2;r=Ng(this,C,A,s,w,Q,f,V,q,K),r&&(r.faceIndex=Math.floor(D/3),n.push(r))}}}}function TU(a,A,n,s,r,l,C,B){let u;if(A.side===an?u=s.intersectTriangle(C,l,r,!0,B):u=s.intersectTriangle(r,l,C,A.side===na,B),u===null)return null;Lg.copy(B),Lg.applyMatrix4(a.matrixWorld);const w=n.ray.origin.distanceTo(Lg);return w<n.near||w>n.far?null:{distance:w,point:Lg.clone(),object:a}}function Ng(a,A,n,s,r,l,C,B,u,w){a.getVertexAttribute("position",B,Jg),a.getVertexAttribute("position",u,Vg),a.getVertexAttribute("position",w,bg);const Q=TU(a,A,n,s,Jg,Vg,bg,Gd);if(Q){const f=new z;ki.getBarycoord(Gd,Jg,Vg,bg,f),r&&(a.getVertexAttribute("uv",B,qg),a.getVertexAttribute("uv",u,kg),a.getVertexAttribute("uv",w,Rg),Q.uv=new bA().addScaledVector(qg,f.x).addScaledVector(kg,f.y).addScaledVector(Rg,f.z)),l&&(a.getVertexAttribute("uv1",B,qg),a.getVertexAttribute("uv1",u,kg),a.getVertexAttribute("uv1",w,Rg),Q.uv1=new bA().addScaledVector(qg,f.x).addScaledVector(kg,f.y).addScaledVector(Rg,f.z)),C&&(a.getVertexAttribute("normal",B,qd),a.getVertexAttribute("normal",u,kd),a.getVertexAttribute("normal",w,Rd),Q.normal=new z().addScaledVector(qd,f.x).addScaledVector(kd,f.y).addScaledVector(Rd,f.z),Q.normal.dot(s.direction)>0&&Q.normal.multiplyScalar(-1));const m={a:B,b:u,c:w,normal:new z,materialIndex:0};ki.getNormal(Jg,Vg,bg,m.normal),Q.face=m,Q.barycoord=f}return Q}class YU extends Ze{constructor(A=null,n=1,s=1,r,l,C,B,u,w=fe,Q=fe,f,m){super(null,C,B,u,w,Q,r,l,f,m),this.isDataTexture=!0,this.image={data:A,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ta=new qw,ZU=new bA(.5,.5),Tg=new z;class Wr{constructor(A=new ps,n=new ps,s=new ps,r=new ps,l=new ps,C=new ps){this.planes=[A,n,s,r,l,C]}set(A,n,s,r,l,C){const B=this.planes;return B[0].copy(A),B[1].copy(n),B[2].copy(s),B[3].copy(r),B[4].copy(l),B[5].copy(C),this}copy(A){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(A.planes[s]);return this}setFromProjectionMatrix(A,n=Wn,s=!1){const r=this.planes,l=A.elements,C=l[0],B=l[1],u=l[2],w=l[3],Q=l[4],f=l[5],m=l[6],p=l[7],M=l[8],J=l[9],D=l[10],E=l[11],V=l[12],q=l[13],K=l[14],k=l[15];if(r[0].setComponents(w-C,p-Q,E-M,k-V).normalize(),r[1].setComponents(w+C,p+Q,E+M,k+V).normalize(),r[2].setComponents(w+B,p+f,E+J,k+q).normalize(),r[3].setComponents(w-B,p-f,E-J,k-q).normalize(),s)r[4].setComponents(u,m,D,K).normalize(),r[5].setComponents(w-u,p-m,E-D,k-K).normalize();else if(r[4].setComponents(w-u,p-m,E-D,k-K).normalize(),n===Wn)r[5].setComponents(w+u,p+m,E+D,k+K).normalize();else if(n===xr)r[5].setComponents(u,m,D,K).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),ta.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{const n=A.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(ta)}intersectsSprite(A){ta.center.set(0,0,0);const n=ZU.distanceTo(A.center);return ta.radius=.7071067811865476+n,ta.applyMatrix4(A.matrixWorld),this.intersectsSphere(ta)}intersectsSphere(A){const n=this.planes,s=A.center,r=-A.radius;for(let l=0;l<6;l++)if(n[l].distanceToPoint(s)<r)return!1;return!0}intersectsBox(A){const n=this.planes;for(let s=0;s<6;s++){const r=n[s];if(Tg.x=r.normal.x>0?A.max.x:A.min.x,Tg.y=r.normal.y>0?A.max.y:A.min.y,Tg.z=r.normal.z>0?A.max.z:A.min.z,r.distanceToPoint(Tg)<0)return!1}return!0}containsPoint(A){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ld=new oe;class kw{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(A){const n=A.cameras,s=this._frustums;for(let r=0;r<n.length;r++){const l=n[r];Ld.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),s[r]===void 0&&(s[r]=new Wr),s[r].setFromProjectionMatrix(Ld,l.coordinateSystem,l.reversedDepth)}return this._count=n.length,this}getFrustum(A){return this._frustums[A]}intersectsObject(A){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].intersectsObject(A))return!0;return!1}intersectsSprite(A){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].intersectsSprite(A))return!0;return!1}intersectsSphere(A){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].intersectsSphere(A))return!0;return!1}intersectsBox(A){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].intersectsBox(A))return!0;return!1}containsPoint(A){const n=this._frustums;for(let s=0;s<this._count;s++)if(n[s].containsPoint(A))return!0;return!1}copy(A){this.coordinateSystem=A.coordinateSystem;const n=this._frustums,s=A._frustums;for(let r=0;r<A._count;r++)n[r]===void 0&&(n[r]=new Wr),n[r].copy(s[r]);return this._count=A._count,this}clone(){return new kw().copy(this)}}class ME extends Ze{constructor(A=[],n=Is,s,r,l,C,B,u,w,Q){super(A,n,s,r,l,C,B,u,w,Q),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}}class PU extends Ze{constructor(A,n,s,r,l,C,B,u,w){super(A,n,s,r,l,C,B,u,w),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Io extends Ze{constructor(A,n,s=Ci,r,l,C,B=fe,u=fe,w,Q=Yi,f=1){if(Q!==Yi&&Q!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:A,height:n,depth:f};super(m,r,l,C,B,u,Q,s,w),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.source=new bw(Object.assign({},A.image)),this.compareFunction=A.compareFunction,this}toJSON(A){const n=super.toJSON(A);return n.compareFunction=this.compareFunction,n}}class UE extends Io{constructor(A,n=Ci,s=Is,r,l,C=fe,B=fe,u,w=Yi){const Q={width:A,height:A,depth:1},f=[Q,Q,Q,Q,Q,Q];super(A,A,n,s,r,l,C,B,u,w),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(A){this.image=A}}class IE extends Ze{constructor(A=null){super(),this.sourceTexture=A,this.isExternalTexture=!0}copy(A){return super.copy(A),this.sourceTexture=A.sourceTexture,this}}class yo extends dn{constructor(A=1,n=1,s=1,r=1,l=1,C=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:n,depth:s,widthSegments:r,heightSegments:l,depthSegments:C};const B=this;r=Math.floor(r),l=Math.floor(l),C=Math.floor(C);const u=[],w=[],Q=[],f=[];let m=0,p=0;M("z","y","x",-1,-1,s,n,A,C,l,0),M("z","y","x",1,-1,s,n,-A,C,l,1),M("x","z","y",1,1,A,s,n,r,C,2),M("x","z","y",1,-1,A,s,-n,r,C,3),M("x","y","z",1,-1,A,n,s,r,l,4),M("x","y","z",-1,-1,A,n,-s,r,l,5),this.setIndex(u),this.setAttribute("position",new he(w,3)),this.setAttribute("normal",new he(Q,3)),this.setAttribute("uv",new he(f,2));function M(J,D,E,V,q,K,k,y,h,U,N){const G=K/h,Y=k/U,j=K/2,P=k/2,eA=y/2,_=h+1,H=U+1;let Z=0,oA=0;const iA=new z;for(let cA=0;cA<H;cA++){const KA=cA*Y-P;for(let WA=0;WA<_;WA++){const Ct=WA*G-j;iA[J]=Ct*V,iA[D]=KA*q,iA[E]=eA,w.push(iA.x,iA.y,iA.z),iA[J]=0,iA[D]=0,iA[E]=y>0?1:-1,Q.push(iA.x,iA.y,iA.z),f.push(WA/h),f.push(1-cA/U),Z+=1}}for(let cA=0;cA<U;cA++)for(let KA=0;KA<h;KA++){const WA=m+KA+_*cA,Ct=m+KA+_*(cA+1),b=m+(KA+1)+_*(cA+1),tA=m+(KA+1)+_*cA;u.push(WA,Ct,tA),u.push(Ct,b,tA),oA+=6}B.addGroup(p,oA,N),p+=oA,m+=Z}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new yo(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}}class ea extends dn{constructor(A=1,n=1,s=1,r=32,l=1,C=!1,B=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:n,height:s,radialSegments:r,heightSegments:l,openEnded:C,thetaStart:B,thetaLength:u};const w=this;r=Math.floor(r),l=Math.floor(l);const Q=[],f=[],m=[],p=[];let M=0;const J=[],D=s/2;let E=0;V(),C===!1&&(A>0&&q(!0),n>0&&q(!1)),this.setIndex(Q),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(m,3)),this.setAttribute("uv",new he(p,2));function V(){const K=new z,k=new z;let y=0;const h=(n-A)/s;for(let U=0;U<=l;U++){const N=[],G=U/l,Y=G*(n-A)+A;for(let j=0;j<=r;j++){const P=j/r,eA=P*u+B,_=Math.sin(eA),H=Math.cos(eA);k.x=Y*_,k.y=-G*s+D,k.z=Y*H,f.push(k.x,k.y,k.z),K.set(_,h,H).normalize(),m.push(K.x,K.y,K.z),p.push(P,1-G),N.push(M++)}J.push(N)}for(let U=0;U<r;U++)for(let N=0;N<l;N++){const G=J[N][U],Y=J[N+1][U],j=J[N+1][U+1],P=J[N][U+1];(A>0||N!==0)&&(Q.push(G,Y,P),y+=3),(n>0||N!==l-1)&&(Q.push(Y,j,P),y+=3)}w.addGroup(E,y,0),E+=y}function q(K){const k=M,y=new bA,h=new z;let U=0;const N=K===!0?A:n,G=K===!0?1:-1;for(let j=1;j<=r;j++)f.push(0,D*G,0),m.push(0,G,0),p.push(.5,.5),M++;const Y=M;for(let j=0;j<=r;j++){const eA=j/r*u+B,_=Math.cos(eA),H=Math.sin(eA);h.x=N*H,h.y=D*G,h.z=N*_,f.push(h.x,h.y,h.z),m.push(0,G,0),y.x=_*.5+.5,y.y=H*.5*G+.5,p.push(y.x,y.y),M++}for(let j=0;j<r;j++){const P=k+j,eA=Y+j;K===!0?Q.push(eA,eA+1,P):Q.push(eA+1,eA,P),U+=3}w.addGroup(E,U,K===!0?1:2),E+=U}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new ea(A.radiusTop,A.radiusBottom,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}}class lc extends ea{constructor(A=1,n=1,s=32,r=1,l=!1,C=0,B=Math.PI*2){super(0,A,n,s,r,l,C,B),this.type="ConeGeometry",this.parameters={radius:A,height:n,radialSegments:s,heightSegments:r,openEnded:l,thetaStart:C,thetaLength:B}}static fromJSON(A){return new lc(A.radius,A.height,A.radialSegments,A.heightSegments,A.openEnded,A.thetaStart,A.thetaLength)}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(A,n){const s=this.getUtoTmapping(A);return this.getPoint(s,n)}getPoints(A=5){const n=[];for(let s=0;s<=A;s++)n.push(this.getPoint(s/A));return n}getSpacedPoints(A=5){const n=[];for(let s=0;s<=A;s++)n.push(this.getPointAt(s/A));return n}getLength(){const A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let s,r=this.getPoint(0),l=0;n.push(0);for(let C=1;C<=A;C++)s=this.getPoint(C/A),l+=s.distanceTo(r),n.push(l),r=s;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,n=null){const s=this.getLengths();let r=0;const l=s.length;let C;n?C=n:C=A*s[l-1];let B=0,u=l-1,w;for(;B<=u;)if(r=Math.floor(B+(u-B)/2),w=s[r]-C,w<0)B=r+1;else if(w>0)u=r-1;else{u=r;break}if(r=u,s[r]===C)return r/(l-1);const Q=s[r],m=s[r+1]-Q,p=(C-Q)/m;return(r+p)/(l-1)}getTangent(A,n){let r=A-1e-4,l=A+1e-4;r<0&&(r=0),l>1&&(l=1);const C=this.getPoint(r),B=this.getPoint(l),u=n||(C.isVector2?new bA:new z);return u.copy(B).sub(C).normalize(),u}getTangentAt(A,n){const s=this.getUtoTmapping(A);return this.getTangent(s,n)}computeFrenetFrames(A,n=!1){const s=new z,r=[],l=[],C=[],B=new z,u=new oe;for(let p=0;p<=A;p++){const M=p/A;r[p]=this.getTangentAt(M,new z)}l[0]=new z,C[0]=new z;let w=Number.MAX_VALUE;const Q=Math.abs(r[0].x),f=Math.abs(r[0].y),m=Math.abs(r[0].z);Q<=w&&(w=Q,s.set(1,0,0)),f<=w&&(w=f,s.set(0,1,0)),m<=w&&s.set(0,0,1),B.crossVectors(r[0],s).normalize(),l[0].crossVectors(r[0],B),C[0].crossVectors(r[0],l[0]);for(let p=1;p<=A;p++){if(l[p]=l[p-1].clone(),C[p]=C[p-1].clone(),B.crossVectors(r[p-1],r[p]),B.length()>Number.EPSILON){B.normalize();const M=Math.acos(yt(r[p-1].dot(r[p]),-1,1));l[p].applyMatrix4(u.makeRotationAxis(B,M))}C[p].crossVectors(r[p],l[p])}if(n===!0){let p=Math.acos(yt(l[0].dot(l[A]),-1,1));p/=A,r[0].dot(B.crossVectors(l[0],l[A]))>0&&(p=-p);for(let M=1;M<=A;M++)l[M].applyMatrix4(u.makeRotationAxis(r[M],p*M)),C[M].crossVectors(r[M],l[M])}return{tangents:r,normals:l,binormals:C}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const A={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this.cacheArcLengths=null,this}}class Rw extends ui{constructor(A=0,n=0,s=1,r=1,l=0,C=Math.PI*2,B=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=A,this.aY=n,this.xRadius=s,this.yRadius=r,this.aStartAngle=l,this.aEndAngle=C,this.aClockwise=B,this.aRotation=u}getPoint(A,n=new bA){const s=n,r=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const C=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=r;for(;l>r;)l-=r;l<Number.EPSILON&&(C?l=0:l=r),this.aClockwise===!0&&!C&&(l===r?l=-r:l=l-r);const B=this.aStartAngle+A*l;let u=this.aX+this.xRadius*Math.cos(B),w=this.aY+this.yRadius*Math.sin(B);if(this.aRotation!==0){const Q=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=u-this.aX,p=w-this.aY;u=m*Q-p*f+this.aX,w=m*f+p*Q+this.aY}return s.set(u,w)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){const A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}}class xU extends Rw{constructor(A,n,s,r,l,C){super(A,n,s,s,r,l,C),this.isArcCurve=!0,this.type="ArcCurve"}}function Gw(){let a=0,A=0,n=0,s=0;function r(l,C,B,u){a=l,A=B,n=-3*l+3*C-2*B-u,s=2*l-2*C+B+u}return{initCatmullRom:function(l,C,B,u,w){r(C,B,w*(B-l),w*(u-C))},initNonuniformCatmullRom:function(l,C,B,u,w,Q,f){let m=(C-l)/w-(B-l)/(w+Q)+(B-C)/Q,p=(B-C)/Q-(u-C)/(Q+f)+(u-B)/f;m*=Q,p*=Q,r(C,B,m,p)},calc:function(l){const C=l*l,B=C*l;return a+A*l+n*C+s*B}}}const Nd=new z,Td=new z,pu=new Gw,Mu=new Gw,Uu=new Gw;class SE extends ui{constructor(A=[],n=!1,s="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=n,this.curveType=s,this.tension=r}getPoint(A,n=new z){const s=n,r=this.points,l=r.length,C=(l-(this.closed?0:1))*A;let B=Math.floor(C),u=C-B;this.closed?B+=B>0?0:(Math.floor(Math.abs(B)/l)+1)*l:u===0&&B===l-1&&(B=l-2,u=1);let w,Q;this.closed||B>0?w=r[(B-1)%l]:(Td.subVectors(r[0],r[1]).add(r[0]),w=Td);const f=r[B%l],m=r[(B+1)%l];if(this.closed||B+2<l?Q=r[(B+2)%l]:(Nd.subVectors(r[l-1],r[l-2]).add(r[l-1]),Q=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let M=Math.pow(w.distanceToSquared(f),p),J=Math.pow(f.distanceToSquared(m),p),D=Math.pow(m.distanceToSquared(Q),p);J<1e-4&&(J=1),M<1e-4&&(M=J),D<1e-4&&(D=J),pu.initNonuniformCatmullRom(w.x,f.x,m.x,Q.x,M,J,D),Mu.initNonuniformCatmullRom(w.y,f.y,m.y,Q.y,M,J,D),Uu.initNonuniformCatmullRom(w.z,f.z,m.z,Q.z,M,J,D)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(w.x,f.x,m.x,Q.x,this.tension),Mu.initCatmullRom(w.y,f.y,m.y,Q.y,this.tension),Uu.initCatmullRom(w.z,f.z,m.z,Q.z,this.tension));return s.set(pu.calc(u),Mu.calc(u),Uu.calc(u)),s}copy(A){super.copy(A),this.points=[];for(let n=0,s=A.points.length;n<s;n++){const r=A.points[n];this.points.push(r.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){const A=super.toJSON();A.points=[];for(let n=0,s=this.points.length;n<s;n++){const r=this.points[n];A.points.push(r.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let n=0,s=A.points.length;n<s;n++){const r=A.points[n];this.points.push(new z().fromArray(r))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}}function Yd(a,A,n,s,r){const l=(s-A)*.5,C=(r-n)*.5,B=a*a,u=a*B;return(2*n-2*s+l+C)*u+(-3*n+3*s-2*l-C)*B+l*a+n}function WU(a,A){const n=1-a;return n*n*A}function OU(a,A){return 2*(1-a)*a*A}function HU(a,A){return a*a*A}function Tr(a,A,n,s){return WU(a,A)+OU(a,n)+HU(a,s)}function zU(a,A){const n=1-a;return n*n*n*A}function XU(a,A){const n=1-a;return 3*n*n*a*A}function jU(a,A){return 3*(1-a)*a*a*A}function _U(a,A){return a*a*a*A}function Yr(a,A,n,s,r){return zU(a,A)+XU(a,n)+jU(a,s)+_U(a,r)}class FE extends ui{constructor(A=new bA,n=new bA,s=new bA,r=new bA){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=A,this.v1=n,this.v2=s,this.v3=r}getPoint(A,n=new bA){const s=n,r=this.v0,l=this.v1,C=this.v2,B=this.v3;return s.set(Yr(A,r.x,l.x,C.x,B.x),Yr(A,r.y,l.y,C.y,B.y)),s}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){const A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}}class $U extends ui{constructor(A=new z,n=new z,s=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=A,this.v1=n,this.v2=s,this.v3=r}getPoint(A,n=new z){const s=n,r=this.v0,l=this.v1,C=this.v2,B=this.v3;return s.set(Yr(A,r.x,l.x,C.x,B.x),Yr(A,r.y,l.y,C.y,B.y),Yr(A,r.z,l.z,C.z,B.z)),s}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){const A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}}class KE extends ui{constructor(A=new bA,n=new bA){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=A,this.v2=n}getPoint(A,n=new bA){const s=n;return A===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(A).add(this.v1)),s}getPointAt(A,n){return this.getPoint(A,n)}getTangent(A,n=new bA){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,n){return this.getTangent(A,n)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){const A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}}class AI extends ui{constructor(A=new z,n=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=A,this.v2=n}getPoint(A,n=new z){const s=n;return A===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(A).add(this.v1)),s}getPointAt(A,n){return this.getPoint(A,n)}getTangent(A,n=new z){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(A,n){return this.getTangent(A,n)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){const A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}}class vE extends ui{constructor(A=new bA,n=new bA,s=new bA){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=A,this.v1=n,this.v2=s}getPoint(A,n=new bA){const s=n,r=this.v0,l=this.v1,C=this.v2;return s.set(Tr(A,r.x,l.x,C.x),Tr(A,r.y,l.y,C.y)),s}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){const A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}}class yE extends ui{constructor(A=new z,n=new z,s=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=A,this.v1=n,this.v2=s}getPoint(A,n=new z){const s=n,r=this.v0,l=this.v1,C=this.v2;return s.set(Tr(A,r.x,l.x,C.x),Tr(A,r.y,l.y,C.y),Tr(A,r.z,l.z,C.z)),s}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){const A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}}class JE extends ui{constructor(A=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=A}getPoint(A,n=new bA){const s=n,r=this.points,l=(r.length-1)*A,C=Math.floor(l),B=l-C,u=r[C===0?C:C-1],w=r[C],Q=r[C>r.length-2?r.length-1:C+1],f=r[C>r.length-3?r.length-1:C+2];return s.set(Yd(B,u.x,w.x,Q.x,f.x),Yd(B,u.y,w.y,Q.y,f.y)),s}copy(A){super.copy(A),this.points=[];for(let n=0,s=A.points.length;n<s;n++){const r=A.points[n];this.points.push(r.clone())}return this}toJSON(){const A=super.toJSON();A.points=[];for(let n=0,s=this.points.length;n<s;n++){const r=this.points[n];A.points.push(r.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let n=0,s=A.points.length;n<s;n++){const r=A.points[n];this.points.push(new bA().fromArray(r))}return this}}var gc=Object.freeze({__proto__:null,ArcCurve:xU,CatmullRomCurve3:SE,CubicBezierCurve:FE,CubicBezierCurve3:$U,EllipseCurve:Rw,LineCurve:KE,LineCurve3:AI,QuadraticBezierCurve:vE,QuadraticBezierCurve3:yE,SplineCurve:JE});class tI extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(A){this.curves.push(A)}closePath(){const A=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!A.equals(n)){const s=A.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[s](n,A))}return this}getPoint(A,n){const s=A*this.getLength(),r=this.getCurveLengths();let l=0;for(;l<r.length;){if(r[l]>=s){const C=r[l]-s,B=this.curves[l],u=B.getLength(),w=u===0?0:1-C/u;return B.getPointAt(w,n)}l++}return null}getLength(){const A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const A=[];let n=0;for(let s=0,r=this.curves.length;s<r;s++)n+=this.curves[s].getLength(),A.push(n);return this.cacheLengths=A,A}getSpacedPoints(A=40){const n=[];for(let s=0;s<=A;s++)n.push(this.getPoint(s/A));return this.autoClose&&n.push(n[0]),n}getPoints(A=12){const n=[];let s;for(let r=0,l=this.curves;r<l.length;r++){const C=l[r],B=C.isEllipseCurve?A*2:C.isLineCurve||C.isLineCurve3?1:C.isSplineCurve?A*C.points.length:A,u=C.getPoints(B);for(let w=0;w<u.length;w++){const Q=u[w];s&&s.equals(Q)||(n.push(Q),s=Q)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(A){super.copy(A),this.curves=[];for(let n=0,s=A.curves.length;n<s;n++){const r=A.curves[n];this.curves.push(r.clone())}return this.autoClose=A.autoClose,this.cacheLengths=null,this}toJSON(){const A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let n=0,s=this.curves.length;n<s;n++){const r=this.curves[n];A.curves.push(r.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let n=0,s=A.curves.length;n<s;n++){const r=A.curves[n];this.curves.push(new gc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Zd extends tI{constructor(A){super(),this.type="Path",this.currentPoint=new bA,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let n=1,s=A.length;n<s;n++)this.lineTo(A[n].x,A[n].y);return this}moveTo(A,n){return this.currentPoint.set(A,n),this}lineTo(A,n){const s=new KE(this.currentPoint.clone(),new bA(A,n));return this.curves.push(s),this.currentPoint.set(A,n),this}quadraticCurveTo(A,n,s,r){const l=new vE(this.currentPoint.clone(),new bA(A,n),new bA(s,r));return this.curves.push(l),this.currentPoint.set(s,r),this}bezierCurveTo(A,n,s,r,l,C){const B=new FE(this.currentPoint.clone(),new bA(A,n),new bA(s,r),new bA(l,C));return this.curves.push(B),this.currentPoint.set(l,C),this}splineThru(A){const n=[this.currentPoint.clone()].concat(A),s=new JE(n);return this.curves.push(s),this.currentPoint.copy(A[A.length-1]),this}arc(A,n,s,r,l,C){const B=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(A+B,n+u,s,r,l,C),this}absarc(A,n,s,r,l,C){return this.absellipse(A,n,s,s,r,l,C),this}ellipse(A,n,s,r,l,C,B,u){const w=this.currentPoint.x,Q=this.currentPoint.y;return this.absellipse(A+w,n+Q,s,r,l,C,B,u),this}absellipse(A,n,s,r,l,C,B,u){const w=new Rw(A,n,s,r,l,C,B,u);if(this.curves.length>0){const f=w.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(w);const Q=w.getPoint(1);return this.currentPoint.copy(Q),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){const A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}}class VE extends Zd{constructor(A){super(A),this.uuid=Fs(),this.type="Shape",this.holes=[]}getPointsHoles(A){const n=[];for(let s=0,r=this.holes.length;s<r;s++)n[s]=this.holes[s].getPoints(A);return n}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let n=0,s=A.holes.length;n<s;n++){const r=A.holes[n];this.holes.push(r.clone())}return this}toJSON(){const A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let n=0,s=this.holes.length;n<s;n++){const r=this.holes[n];A.holes.push(r.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let n=0,s=A.holes.length;n<s;n++){const r=A.holes[n];this.holes.push(new Zd().fromJSON(r))}return this}}function eI(a,A,n=2){const s=A&&A.length,r=s?A[0]*n:a.length;let l=bE(a,0,r,n,!0);const C=[];if(!l||l.next===l.prev)return C;let B,u,w;if(s&&(l=oI(a,A,l,n)),a.length>80*n){B=a[0],u=a[1];let Q=B,f=u;for(let m=n;m<r;m+=n){const p=a[m],M=a[m+1];p<B&&(B=p),M<u&&(u=M),p>Q&&(Q=p),M>f&&(f=M)}w=Math.max(Q-B,f-u),w=w!==0?32767/w:0}return Or(l,C,n,B,u,w,0),C}function bE(a,A,n,s,r){let l;if(r===hI(a,A,n,s)>0)for(let C=A;C<n;C+=s)l=Pd(C/s|0,a[C],a[C+1],l);else for(let C=n-s;C>=A;C-=s)l=Pd(C/s|0,a[C],a[C+1],l);return l&&So(l,l.next)&&(zr(l),l=l.next),l}function aa(a,A){if(!a)return a;A||(A=a);let n=a,s;do if(s=!1,!n.steiner&&(So(n,n.next)||Be(n.prev,n,n.next)===0)){if(zr(n),n=A=n.prev,n===n.next)break;s=!0}else n=n.next;while(s||n!==A);return A}function Or(a,A,n,s,r,l,C){if(!a)return;!C&&l&&CI(a,s,r,l);let B=a;for(;a.prev!==a.next;){const u=a.prev,w=a.next;if(l?iI(a,s,r,l):nI(a)){A.push(u.i,a.i,w.i),zr(a),a=w.next,B=w.next;continue}if(a=w,a===B){C?C===1?(a=sI(aa(a),A),Or(a,A,n,s,r,l,2)):C===2&&aI(a,A,n,s,r,l):Or(aa(a),A,n,s,r,l,1);break}}}function nI(a){const A=a.prev,n=a,s=a.next;if(Be(A,n,s)>=0)return!1;const r=A.x,l=n.x,C=s.x,B=A.y,u=n.y,w=s.y,Q=Math.min(r,l,C),f=Math.min(B,u,w),m=Math.max(r,l,C),p=Math.max(B,u,w);let M=s.next;for(;M!==A;){if(M.x>=Q&&M.x<=m&&M.y>=f&&M.y<=p&&Gr(r,B,l,u,C,w,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function iI(a,A,n,s){const r=a.prev,l=a,C=a.next;if(Be(r,l,C)>=0)return!1;const B=r.x,u=l.x,w=C.x,Q=r.y,f=l.y,m=C.y,p=Math.min(B,u,w),M=Math.min(Q,f,m),J=Math.max(B,u,w),D=Math.max(Q,f,m),E=Ew(p,M,A,n,s),V=Ew(J,D,A,n,s);let q=a.prevZ,K=a.nextZ;for(;q&&q.z>=E&&K&&K.z<=V;){if(q.x>=p&&q.x<=J&&q.y>=M&&q.y<=D&&q!==r&&q!==C&&Gr(B,Q,u,f,w,m,q.x,q.y)&&Be(q.prev,q,q.next)>=0||(q=q.prevZ,K.x>=p&&K.x<=J&&K.y>=M&&K.y<=D&&K!==r&&K!==C&&Gr(B,Q,u,f,w,m,K.x,K.y)&&Be(K.prev,K,K.next)>=0))return!1;K=K.nextZ}for(;q&&q.z>=E;){if(q.x>=p&&q.x<=J&&q.y>=M&&q.y<=D&&q!==r&&q!==C&&Gr(B,Q,u,f,w,m,q.x,q.y)&&Be(q.prev,q,q.next)>=0)return!1;q=q.prevZ}for(;K&&K.z<=V;){if(K.x>=p&&K.x<=J&&K.y>=M&&K.y<=D&&K!==r&&K!==C&&Gr(B,Q,u,f,w,m,K.x,K.y)&&Be(K.prev,K,K.next)>=0)return!1;K=K.nextZ}return!0}function sI(a,A){let n=a;do{const s=n.prev,r=n.next.next;!So(s,r)&&kE(s,n,n.next,r)&&Hr(s,r)&&Hr(r,s)&&(A.push(s.i,n.i,r.i),zr(n),zr(n.next),n=a=r),n=n.next}while(n!==a);return aa(n)}function aI(a,A,n,s,r,l){let C=a;do{let B=C.next.next;for(;B!==C.prev;){if(C.i!==B.i&&wI(C,B)){let u=RE(C,B);C=aa(C,C.next),u=aa(u,u.next),Or(C,A,n,s,r,l,0),Or(u,A,n,s,r,l,0);return}B=B.next}C=C.next}while(C!==a)}function oI(a,A,n,s){const r=[];for(let l=0,C=A.length;l<C;l++){const B=A[l]*s,u=l<C-1?A[l+1]*s:a.length,w=bE(a,B,u,s,!1);w===w.next&&(w.steiner=!0),r.push(uI(w))}r.sort(rI);for(let l=0;l<r.length;l++)n=lI(r[l],n);return n}function rI(a,A){let n=a.x-A.x;if(n===0&&(n=a.y-A.y,n===0)){const s=(a.next.y-a.y)/(a.next.x-a.x),r=(A.next.y-A.y)/(A.next.x-A.x);n=s-r}return n}function lI(a,A){const n=gI(a,A);if(!n)return A;const s=RE(n,a);return aa(s,s.next),aa(n,n.next)}function gI(a,A){let n=A;const s=a.x,r=a.y;let l=-1/0,C;if(So(a,n))return n;do{if(So(a,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){const f=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(f<=s&&f>l&&(l=f,C=n.x<n.next.x?n:n.next,f===s))return C}n=n.next}while(n!==A);if(!C)return null;const B=C,u=C.x,w=C.y;let Q=1/0;n=C;do{if(s>=n.x&&n.x>=u&&s!==n.x&&qE(r<w?s:l,r,u,w,r<w?l:s,r,n.x,n.y)){const f=Math.abs(r-n.y)/(s-n.x);Hr(n,a)&&(f<Q||f===Q&&(n.x>C.x||n.x===C.x&&cI(C,n)))&&(C=n,Q=f)}n=n.next}while(n!==B);return C}function cI(a,A){return Be(a.prev,a,A.prev)<0&&Be(A.next,a,a.next)<0}function CI(a,A,n,s){let r=a;do r.z===0&&(r.z=Ew(r.x,r.y,A,n,s)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==a);r.prevZ.nextZ=null,r.prevZ=null,BI(r)}function BI(a){let A,n=1;do{let s=a,r;a=null;let l=null;for(A=0;s;){A++;let C=s,B=0;for(let w=0;w<n&&(B++,C=C.nextZ,!!C);w++);let u=n;for(;B>0||u>0&&C;)B!==0&&(u===0||!C||s.z<=C.z)?(r=s,s=s.nextZ,B--):(r=C,C=C.nextZ,u--),l?l.nextZ=r:a=r,r.prevZ=l,l=r;s=C}l.nextZ=null,n*=2}while(A>1);return a}function Ew(a,A,n,s,r){return a=(a-n)*r|0,A=(A-s)*r|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,a|A<<1}function uI(a){let A=a,n=a;do(A.x<n.x||A.x===n.x&&A.y<n.y)&&(n=A),A=A.next;while(A!==a);return n}function qE(a,A,n,s,r,l,C,B){return(r-C)*(A-B)>=(a-C)*(l-B)&&(a-C)*(s-B)>=(n-C)*(A-B)&&(n-C)*(l-B)>=(r-C)*(s-B)}function Gr(a,A,n,s,r,l,C,B){return!(a===C&&A===B)&&qE(a,A,n,s,r,l,C,B)}function wI(a,A){return a.next.i!==A.i&&a.prev.i!==A.i&&!fI(a,A)&&(Hr(a,A)&&Hr(A,a)&&QI(a,A)&&(Be(a.prev,a,A.prev)||Be(a,A.prev,A))||So(a,A)&&Be(a.prev,a,a.next)>0&&Be(A.prev,A,A.next)>0)}function Be(a,A,n){return(A.y-a.y)*(n.x-A.x)-(A.x-a.x)*(n.y-A.y)}function So(a,A){return a.x===A.x&&a.y===A.y}function kE(a,A,n,s){const r=Zg(Be(a,A,n)),l=Zg(Be(a,A,s)),C=Zg(Be(n,s,a)),B=Zg(Be(n,s,A));return!!(r!==l&&C!==B||r===0&&Yg(a,n,A)||l===0&&Yg(a,s,A)||C===0&&Yg(n,a,s)||B===0&&Yg(n,A,s))}function Yg(a,A,n){return A.x<=Math.max(a.x,n.x)&&A.x>=Math.min(a.x,n.x)&&A.y<=Math.max(a.y,n.y)&&A.y>=Math.min(a.y,n.y)}function Zg(a){return a>0?1:a<0?-1:0}function fI(a,A){let n=a;do{if(n.i!==a.i&&n.next.i!==a.i&&n.i!==A.i&&n.next.i!==A.i&&kE(n,n.next,a,A))return!0;n=n.next}while(n!==a);return!1}function Hr(a,A){return Be(a.prev,a,a.next)<0?Be(a,A,a.next)>=0&&Be(a,a.prev,A)>=0:Be(a,A,a.prev)<0||Be(a,a.next,A)<0}function QI(a,A){let n=a,s=!1;const r=(a.x+A.x)/2,l=(a.y+A.y)/2;do n.y>l!=n.next.y>l&&n.next.y!==n.y&&r<(n.next.x-n.x)*(l-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==a);return s}function RE(a,A){const n=pw(a.i,a.x,a.y),s=pw(A.i,A.x,A.y),r=a.next,l=A.prev;return a.next=A,A.prev=a,n.next=r,r.prev=n,s.next=n,n.prev=s,l.next=s,s.prev=l,s}function Pd(a,A,n,s){const r=pw(a,A,n);return s?(r.next=s.next,r.prev=s,s.next.prev=r,s.next=r):(r.prev=r,r.next=r),r}function zr(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function pw(a,A,n){return{i:a,x:A,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function hI(a,A,n,s){let r=0;for(let l=A,C=n-s;l<n;l+=s)r+=(a[C]-a[l])*(a[l+1]+a[C+1]),C=l;return r}class mI{static triangulate(A,n,s=2){return eI(A,n,s)}}class mo{static area(A){const n=A.length;let s=0;for(let r=n-1,l=0;l<n;r=l++)s+=A[r].x*A[l].y-A[l].x*A[r].y;return s*.5}static isClockWise(A){return mo.area(A)<0}static triangulateShape(A,n){const s=[],r=[],l=[];xd(A),Wd(s,A);let C=A.length;n.forEach(xd);for(let u=0;u<n.length;u++)r.push(C),C+=n[u].length,Wd(s,n[u]);const B=mI.triangulate(s,r);for(let u=0;u<B.length;u+=3)l.push(B.slice(u,u+3));return l}}function xd(a){const A=a.length;A>2&&a[A-1].equals(a[0])&&a.pop()}function Wd(a,A){for(let n=0;n<A.length;n++)a.push(A[n].x),a.push(A[n].y)}class Lw extends dn{constructor(A=new VE([new bA(.5,.5),new bA(-.5,.5),new bA(-.5,-.5),new bA(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:A,options:n},A=Array.isArray(A)?A:[A];const s=this,r=[],l=[];for(let B=0,u=A.length;B<u;B++){const w=A[B];C(w)}this.setAttribute("position",new he(r,3)),this.setAttribute("uv",new he(l,2)),this.computeVertexNormals();function C(B){const u=[],w=n.curveSegments!==void 0?n.curveSegments:12,Q=n.steps!==void 0?n.steps:1,f=n.depth!==void 0?n.depth:1;let m=n.bevelEnabled!==void 0?n.bevelEnabled:!0,p=n.bevelThickness!==void 0?n.bevelThickness:.2,M=n.bevelSize!==void 0?n.bevelSize:p-.1,J=n.bevelOffset!==void 0?n.bevelOffset:0,D=n.bevelSegments!==void 0?n.bevelSegments:3;const E=n.extrudePath,V=n.UVGenerator!==void 0?n.UVGenerator:dI;let q,K=!1,k,y,h,U;if(E){q=E.getSpacedPoints(Q),K=!0,m=!1;const dA=E.isCatmullRomCurve3?E.closed:!1;k=E.computeFrenetFrames(Q,dA),y=new z,h=new z,U=new z}m||(D=0,p=0,M=0,J=0);const N=B.extractPoints(w);let G=N.shape;const Y=N.holes;!mo.isClockWise(G)&&(G=G.reverse());for(let dA=0,yA=Y.length;dA<yA;dA++){const FA=Y[dA];mo.isClockWise(FA)&&(Y[dA]=FA.reverse())}function P(dA){const FA=10000000000000001e-36;let NA=dA[0];for(let UA=1;UA<=dA.length;UA++){const rt=UA%dA.length,tt=dA[rt],ft=tt.x-NA.x,St=tt.y-NA.y,Jt=ft*ft+St*St,x=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(NA.x),Math.abs(NA.y)),re=FA*x*x;if(Jt<=re){dA.splice(rt,1),UA--;continue}NA=tt}}P(G),Y.forEach(P);const eA=Y.length,_=G;for(let dA=0;dA<eA;dA++){const yA=Y[dA];G=G.concat(yA)}function H(dA,yA,FA){return yA||Yt("ExtrudeGeometry: vec does not exist"),dA.clone().addScaledVector(yA,FA)}const Z=G.length;function oA(dA,yA,FA){let NA,UA,rt;const tt=dA.x-yA.x,ft=dA.y-yA.y,St=FA.x-dA.x,Jt=FA.y-dA.y,x=tt*tt+ft*ft,re=tt*Jt-ft*St;if(Math.abs(re)>Number.EPSILON){const Dt=Math.sqrt(x),Pt=Math.sqrt(St*St+Jt*Jt),JA=yA.x-ft/Dt,xt=yA.y+tt/Dt,lt=FA.x-Jt/Pt,Bt=FA.y+St/Pt,R=((lt-JA)*Jt-(Bt-xt)*St)/(tt*Jt-ft*St);NA=JA+tt*R-dA.x,UA=xt+ft*R-dA.y;const I=NA*NA+UA*UA;if(I<=2)return new bA(NA,UA);rt=Math.sqrt(I/2)}else{let Dt=!1;tt>Number.EPSILON?St>Number.EPSILON&&(Dt=!0):tt<-Number.EPSILON?St<-Number.EPSILON&&(Dt=!0):Math.sign(ft)===Math.sign(Jt)&&(Dt=!0),Dt?(NA=-ft,UA=tt,rt=Math.sqrt(x)):(NA=tt,UA=ft,rt=Math.sqrt(x/2))}return new bA(NA/rt,UA/rt)}const iA=[];for(let dA=0,yA=_.length,FA=yA-1,NA=dA+1;dA<yA;dA++,FA++,NA++)FA===yA&&(FA=0),NA===yA&&(NA=0),iA[dA]=oA(_[dA],_[FA],_[NA]);const cA=[];let KA,WA=iA.concat();for(let dA=0,yA=eA;dA<yA;dA++){const FA=Y[dA];KA=[];for(let NA=0,UA=FA.length,rt=UA-1,tt=NA+1;NA<UA;NA++,rt++,tt++)rt===UA&&(rt=0),tt===UA&&(tt=0),KA[NA]=oA(FA[NA],FA[rt],FA[tt]);cA.push(KA),WA=WA.concat(KA)}let Ct;if(D===0)Ct=mo.triangulateShape(_,Y);else{const dA=[],yA=[];for(let FA=0;FA<D;FA++){const NA=FA/D,UA=p*Math.cos(NA*Math.PI/2),rt=M*Math.sin(NA*Math.PI/2)+J;for(let tt=0,ft=_.length;tt<ft;tt++){const St=H(_[tt],iA[tt],rt);qA(St.x,St.y,-UA),NA===0&&dA.push(St)}for(let tt=0,ft=eA;tt<ft;tt++){const St=Y[tt];KA=cA[tt];const Jt=[];for(let x=0,re=St.length;x<re;x++){const Dt=H(St[x],KA[x],rt);qA(Dt.x,Dt.y,-UA),NA===0&&Jt.push(Dt)}NA===0&&yA.push(Jt)}}Ct=mo.triangulateShape(dA,yA)}const b=Ct.length,tA=M+J;for(let dA=0;dA<Z;dA++){const yA=m?H(G[dA],WA[dA],tA):G[dA];K?(h.copy(k.normals[0]).multiplyScalar(yA.x),y.copy(k.binormals[0]).multiplyScalar(yA.y),U.copy(q[0]).add(h).add(y),qA(U.x,U.y,U.z)):qA(yA.x,yA.y,0)}for(let dA=1;dA<=Q;dA++)for(let yA=0;yA<Z;yA++){const FA=m?H(G[yA],WA[yA],tA):G[yA];K?(h.copy(k.normals[dA]).multiplyScalar(FA.x),y.copy(k.binormals[dA]).multiplyScalar(FA.y),U.copy(q[dA]).add(h).add(y),qA(U.x,U.y,U.z)):qA(FA.x,FA.y,f/Q*dA)}for(let dA=D-1;dA>=0;dA--){const yA=dA/D,FA=p*Math.cos(yA*Math.PI/2),NA=M*Math.sin(yA*Math.PI/2)+J;for(let UA=0,rt=_.length;UA<rt;UA++){const tt=H(_[UA],iA[UA],NA);qA(tt.x,tt.y,f+FA)}for(let UA=0,rt=Y.length;UA<rt;UA++){const tt=Y[UA];KA=cA[UA];for(let ft=0,St=tt.length;ft<St;ft++){const Jt=H(tt[ft],KA[ft],NA);K?qA(Jt.x,Jt.y+q[Q-1].y,q[Q-1].x+FA):qA(Jt.x,Jt.y,f+FA)}}}mA(),MA();function mA(){const dA=r.length/3;if(m){let yA=0,FA=Z*yA;for(let NA=0;NA<b;NA++){const UA=Ct[NA];at(UA[2]+FA,UA[1]+FA,UA[0]+FA)}yA=Q+D*2,FA=Z*yA;for(let NA=0;NA<b;NA++){const UA=Ct[NA];at(UA[0]+FA,UA[1]+FA,UA[2]+FA)}}else{for(let yA=0;yA<b;yA++){const FA=Ct[yA];at(FA[2],FA[1],FA[0])}for(let yA=0;yA<b;yA++){const FA=Ct[yA];at(FA[0]+Z*Q,FA[1]+Z*Q,FA[2]+Z*Q)}}s.addGroup(dA,r.length/3-dA,0)}function MA(){const dA=r.length/3;let yA=0;DA(_,yA),yA+=_.length;for(let FA=0,NA=Y.length;FA<NA;FA++){const UA=Y[FA];DA(UA,yA),yA+=UA.length}s.addGroup(dA,r.length/3-dA,1)}function DA(dA,yA){let FA=dA.length;for(;--FA>=0;){const NA=FA;let UA=FA-1;UA<0&&(UA=dA.length-1);for(let rt=0,tt=Q+D*2;rt<tt;rt++){const ft=Z*rt,St=Z*(rt+1),Jt=yA+NA+ft,x=yA+UA+ft,re=yA+UA+St,Dt=yA+NA+St;EA(Jt,x,re,Dt)}}}function qA(dA,yA,FA){u.push(dA),u.push(yA),u.push(FA)}function at(dA,yA,FA){kA(dA),kA(yA),kA(FA);const NA=r.length/3,UA=V.generateTopUV(s,r,NA-3,NA-2,NA-1);dt(UA[0]),dt(UA[1]),dt(UA[2])}function EA(dA,yA,FA,NA){kA(dA),kA(yA),kA(NA),kA(yA),kA(FA),kA(NA);const UA=r.length/3,rt=V.generateSideWallUV(s,r,UA-6,UA-3,UA-2,UA-1);dt(rt[0]),dt(rt[1]),dt(rt[3]),dt(rt[1]),dt(rt[2]),dt(rt[3])}function kA(dA){r.push(u[dA*3+0]),r.push(u[dA*3+1]),r.push(u[dA*3+2])}function dt(dA){l.push(dA.x),l.push(dA.y)}}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}toJSON(){const A=super.toJSON(),n=this.parameters.shapes,s=this.parameters.options;return DI(n,s,A)}static fromJSON(A,n){const s=[];for(let l=0,C=A.shapes.length;l<C;l++){const B=n[A.shapes[l]];s.push(B)}const r=A.options.extrudePath;return r!==void 0&&(A.options.extrudePath=new gc[r.type]().fromJSON(r)),new Lw(s,A.options)}}const dI={generateTopUV:function(a,A,n,s,r){const l=A[n*3],C=A[n*3+1],B=A[s*3],u=A[s*3+1],w=A[r*3],Q=A[r*3+1];return[new bA(l,C),new bA(B,u),new bA(w,Q)]},generateSideWallUV:function(a,A,n,s,r,l){const C=A[n*3],B=A[n*3+1],u=A[n*3+2],w=A[s*3],Q=A[s*3+1],f=A[s*3+2],m=A[r*3],p=A[r*3+1],M=A[r*3+2],J=A[l*3],D=A[l*3+1],E=A[l*3+2];return Math.abs(B-Q)<Math.abs(C-w)?[new bA(C,1-u),new bA(w,1-f),new bA(m,1-M),new bA(J,1-E)]:[new bA(B,1-u),new bA(Q,1-f),new bA(p,1-M),new bA(D,1-E)]}};function DI(a,A,n){if(n.shapes=[],Array.isArray(a))for(let s=0,r=a.length;s<r;s++){const l=a[s];n.shapes.push(l.uuid)}else n.shapes.push(a.uuid);return n.options=Object.assign({},A),A.extrudePath!==void 0&&(n.options.extrudePath=A.extrudePath.toJSON()),n}class fc extends dn{constructor(A=1,n=1,s=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:n,widthSegments:s,heightSegments:r};const l=A/2,C=n/2,B=Math.floor(s),u=Math.floor(r),w=B+1,Q=u+1,f=A/B,m=n/u,p=[],M=[],J=[],D=[];for(let E=0;E<Q;E++){const V=E*m-C;for(let q=0;q<w;q++){const K=q*f-l;M.push(K,-V,0),J.push(0,0,1),D.push(q/B),D.push(1-E/u)}}for(let E=0;E<u;E++)for(let V=0;V<B;V++){const q=V+w*E,K=V+w*(E+1),k=V+1+w*(E+1),y=V+1+w*E;p.push(q,K,y),p.push(K,k,y)}this.setIndex(p),this.setAttribute("position",new he(M,3)),this.setAttribute("normal",new he(J,3)),this.setAttribute("uv",new he(D,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new fc(A.width,A.height,A.widthSegments,A.heightSegments)}}class Nw extends dn{constructor(A=1,n=32,s=16,r=0,l=Math.PI*2,C=0,B=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:n,heightSegments:s,phiStart:r,phiLength:l,thetaStart:C,thetaLength:B},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));const u=Math.min(C+B,Math.PI);let w=0;const Q=[],f=new z,m=new z,p=[],M=[],J=[],D=[];for(let E=0;E<=s;E++){const V=[],q=E/s,K=C+q*B,k=A*Math.cos(K),y=Math.sqrt(A*A-k*k);let h=0;E===0&&C===0?h=.5/n:E===s&&u===Math.PI&&(h=-.5/n);for(let U=0;U<=n;U++){const N=U/n,G=r+N*l;f.x=-y*Math.cos(G),f.y=k,f.z=y*Math.sin(G),M.push(f.x,f.y,f.z),m.copy(f).normalize(),J.push(m.x,m.y,m.z),D.push(N+h,1-q),V.push(w++)}Q.push(V)}for(let E=0;E<s;E++)for(let V=0;V<n;V++){const q=Q[E][V+1],K=Q[E][V],k=Q[E+1][V],y=Q[E+1][V+1];(E!==0||C>0)&&p.push(q,K,y),(E!==s-1||u<Math.PI)&&p.push(K,k,y)}this.setIndex(p),this.setAttribute("position",new he(M,3)),this.setAttribute("normal",new he(J,3)),this.setAttribute("uv",new he(D,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new Nw(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}}class Tw extends dn{constructor(A=new yE(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),n=64,s=1,r=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:A,tubularSegments:n,radius:s,radialSegments:r,closed:l};const C=A.computeFrenetFrames(n,l);this.tangents=C.tangents,this.normals=C.normals,this.binormals=C.binormals;const B=new z,u=new z,w=new bA;let Q=new z;const f=[],m=[],p=[],M=[];J(),this.setIndex(M),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(m,3)),this.setAttribute("uv",new he(p,2));function J(){for(let q=0;q<n;q++)D(q);D(l===!1?n:0),V(),E()}function D(q){Q=A.getPointAt(q/n,Q);const K=C.normals[q],k=C.binormals[q];for(let y=0;y<=r;y++){const h=y/r*Math.PI*2,U=Math.sin(h),N=-Math.cos(h);u.x=N*K.x+U*k.x,u.y=N*K.y+U*k.y,u.z=N*K.z+U*k.z,u.normalize(),m.push(u.x,u.y,u.z),B.x=Q.x+s*u.x,B.y=Q.y+s*u.y,B.z=Q.z+s*u.z,f.push(B.x,B.y,B.z)}}function E(){for(let q=1;q<=n;q++)for(let K=1;K<=r;K++){const k=(r+1)*(q-1)+(K-1),y=(r+1)*q+(K-1),h=(r+1)*q+K,U=(r+1)*(q-1)+K;M.push(k,y,U),M.push(y,h,U)}}function V(){for(let q=0;q<=n;q++)for(let K=0;K<=r;K++)w.x=q/n,w.y=K/r,p.push(w.x,w.y)}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this.tangents=A.tangents,this.normals=A.normals,this.binormals=A.binormals,this}toJSON(){const A=super.toJSON();return A.path=this.parameters.path.toJSON(),A}static fromJSON(A){return new Tw(new gc[A.path.type]().fromJSON(A.path),A.tubularSegments,A.radius,A.radialSegments,A.closed)}}function Fo(a){const A={};for(const n in a){A[n]={};for(const s in a[n]){const r=a[n][s];if(Od(r))r.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[n][s]=null):A[n][s]=r.clone();else if(Array.isArray(r))if(Od(r[0])){const l=[];for(let C=0,B=r.length;C<B;C++)l[C]=r[C].clone();A[n][s]=l}else A[n][s]=r.slice();else A[n][s]=r}}return A}function ze(a){const A={};for(let n=0;n<a.length;n++){const s=Fo(a[n]);for(const r in s)A[r]=s[r]}return A}function Od(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function EI(a){const A=[];for(let n=0;n<a.length;n++)A.push(a[n].clone());return A}function GE(a){const A=a.getRenderTarget();return A===null?a.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gt.workingColorSpace}const pI={clone:Fo,merge:ze};var MI=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UI=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oa extends vo{constructor(A){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=MI,this.fragmentShader=UI,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=Fo(A.uniforms),this.uniformsGroups=EI(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.linewidth=A.linewidth,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this.defaultAttributeValues=Object.assign({},A.defaultAttributeValues),this.index0AttributeName=A.index0AttributeName,this.uniformsNeedUpdate=A.uniformsNeedUpdate,this}toJSON(A){const n=super.toJSON(A);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const C=this.uniforms[r].value;C&&C.isTexture?n.uniforms[r]={type:"t",value:C.toJSON(A).uuid}:C&&C.isColor?n.uniforms[r]={type:"c",value:C.getHex()}:C&&C.isVector2?n.uniforms[r]={type:"v2",value:C.toArray()}:C&&C.isVector3?n.uniforms[r]={type:"v3",value:C.toArray()}:C&&C.isVector4?n.uniforms[r]={type:"v4",value:C.toArray()}:C&&C.isMatrix3?n.uniforms[r]={type:"m3",value:C.toArray()}:C&&C.isMatrix4?n.uniforms[r]={type:"m4",value:C.toArray()}:n.uniforms[r]={value:C}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const s={};for(const r in this.extensions)this.extensions[r]===!0&&(s[r]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}fromJSON(A,n){if(super.fromJSON(A,n),A.uniforms!==void 0)for(const s in A.uniforms){const r=A.uniforms[s];switch(this.uniforms[s]={},r.type){case"t":this.uniforms[s].value=n[r.value]||null;break;case"c":this.uniforms[s].value=new Lt().setHex(r.value);break;case"v2":this.uniforms[s].value=new bA().fromArray(r.value);break;case"v3":this.uniforms[s].value=new z().fromArray(r.value);break;case"v4":this.uniforms[s].value=new ae().fromArray(r.value);break;case"m3":this.uniforms[s].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[s].value=new oe().fromArray(r.value);break;default:this.uniforms[s].value=r.value}}if(A.defines!==void 0&&(this.defines=A.defines),A.vertexShader!==void 0&&(this.vertexShader=A.vertexShader),A.fragmentShader!==void 0&&(this.fragmentShader=A.fragmentShader),A.glslVersion!==void 0&&(this.glslVersion=A.glslVersion),A.extensions!==void 0)for(const s in A.extensions)this.extensions[s]=A.extensions[s];return A.lights!==void 0&&(this.lights=A.lights),A.clipping!==void 0&&(this.clipping=A.clipping),this}}class II extends oa{constructor(A){super(A),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Iu extends vo{constructor(A){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mw,this.normalScale=new bA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}}class SI extends vo{constructor(A){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sU,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}}class FI extends vo{constructor(A){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}}class LE extends on{static registerNode(A){this.prototype._lightNode=A}constructor(A,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(A),this.intensity=n}copy(A,n){return super.copy(A,n),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){const n=super.toJSON(A);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class KI extends LE{constructor(A,n,s){super(A,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(n)}copy(A,n){return super.copy(A,n),this.groundColor.copy(A.groundColor),this}toJSON(A){const n=super.toJSON(A);return n.object.groundColor=this.groundColor.getHex(),n}}const Su=new oe,Hd=new z,zd=new z;class vI{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bA(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new bA(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(A){const n=this.camera;Hd.setFromMatrixPosition(A.matrixWorld),n.position.copy(Hd),zd.setFromMatrixPosition(A.target.matrixWorld),n.lookAt(zd),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(A,n,s,r){Su.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),s.setFromProjectionMatrix(Su,A.coordinateSystem,A.reversedDepth);const l=this._frameExtents,C=r?r.z/l.x:1,B=r?r.w/l.y:1,u=r?r.x/l.x:0,w=r?r.y/l.y:0;A.coordinateSystem===xr||A.reversedDepth?n.set(.5*C,0,0,.5*C+u,0,.5*B,0,.5*B+w,0,0,1,0,0,0,0,1):n.set(.5*C,0,0,.5*C+u,0,.5*B,0,.5*B+w,0,0,.5,.5,0,0,0,1),n.multiply(Su)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.autoUpdate=A.autoUpdate,this.needsUpdate=A.needsUpdate,this.normalBias=A.normalBias,this.blurSamples=A.blurSamples,this.mapSize.copy(A.mapSize),this.mapType=A.mapType,this.biasNode=A.biasNode,this.filterNode=A.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const A={};return A.intensity=this.intensity,A.bias=this.bias,A.normalBias=this.normalBias,A.radius=this.radius,A.autoUpdate=this.autoUpdate,A.blurSamples=this.blurSamples,A.mapSize=this.mapSize.toArray(),A.mapType=this.mapType,A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}}const Pg=new z,xg=new Ko,si=new z;class NE extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(A,n){return super.copy(A,n),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorld.decompose(Pg,xg,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pg,xg,si.set(1,1,1)).invert()}updateWorldMatrix(A,n,s=!1){const r=super.updateWorldMatrix(A,n,s);return this.matrixWorld.decompose(Pg,xg,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pg,xg,si.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}}const Es=new z,Xd=new bA,jd=new bA;class oi extends NE{constructor(A=50,n=1,s=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=s,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,n){return super.copy(A,n),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){const n=.5*this.getFilmHeight()/A;this.fov=dw*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const A=Math.tan(_B*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return dw*2*Math.atan(Math.tan(_B*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,n,s){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-A/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Es.x,Es.y).multiplyScalar(-A/Es.z)}getViewSize(A,n){return this.getViewBounds(A,Xd,jd),n.subVectors(jd,Xd)}setViewOffset(A,n,s,r,l,C){this.aspect=A/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=r,this.view.width=l,this.view.height=C,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const A=this.near;let n=A*Math.tan(_B*.5*this.fov)/this.zoom,s=2*n,r=this.aspect*s,l=-.5*r;const C=this.view;if(this.view!==null&&this.view.enabled){const u=C.fullWidth,w=C.fullHeight;l+=C.offsetX*r/u,n-=C.offsetY*s/w,r*=C.width/u,s*=C.height/w}const B=this.filmOffset;B!==0&&(l+=A*B/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+r,n,n-s,A,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){const n=super.toJSON(A);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Yw extends NE{constructor(A=-1,n=1,s=1,r=-1,l=.1,C=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=n,this.top=s,this.bottom=r,this.near=l,this.far=C,this.updateProjectionMatrix()}copy(A,n){return super.copy(A,n),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,n,s,r,l,C){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=r,this.view.width=l,this.view.height=C,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const A=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let l=s-A,C=s+A,B=r+n,u=r-n;if(this.view!==null&&this.view.enabled){const w=(this.right-this.left)/this.view.fullWidth/this.zoom,Q=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=w*this.view.offsetX,C=l+w*this.view.width,B-=Q*this.view.offsetY,u=B-Q*this.view.height}this.projectionMatrix.makeOrthographic(l,C,B,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){const n=super.toJSON(A);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class yI extends vI{constructor(){super(new Yw(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class JI extends LE{constructor(A,n){super(A,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new yI}dispose(){super.dispose(),this.shadow.dispose()}copy(A,n){return super.copy(A,n),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}toJSON(A){const n=super.toJSON(A);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const uo=-90,wo=1;class Zw extends on{constructor(A,n,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new oi(uo,wo,A,n);r.layers=this.layers,this.add(r);const l=new oi(uo,wo,A,n);l.layers=this.layers,this.add(l);const C=new oi(uo,wo,A,n);C.layers=this.layers,this.add(C);const B=new oi(uo,wo,A,n);B.layers=this.layers,this.add(B);const u=new oi(uo,wo,A,n);u.layers=this.layers,this.add(u);const w=new oi(uo,wo,A,n);w.layers=this.layers,this.add(w)}updateCoordinateSystem(){const A=this.coordinateSystem,n=this.children.concat(),[s,r,l,C,B,u]=n;for(const w of n)this.remove(w);if(A===Wn)s.up.set(0,1,0),s.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),C.up.set(0,0,1),C.lookAt(0,-1,0),B.up.set(0,1,0),B.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(A===xr)s.up.set(0,-1,0),s.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),C.up.set(0,0,-1),C.lookAt(0,-1,0),B.up.set(0,-1,0),B.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(const w of n)this.add(w),w.updateMatrixWorld()}update(A,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:r}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());const[l,C,B,u,w,Q]=this.children,f=A.getRenderTarget(),m=A.getActiveCubeFace(),p=A.getActiveMipmapLevel(),M=A.xr.enabled;A.xr.enabled=!1;const J=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let D=!1;A.isWebGLRenderer===!0?D=A.state.buffers.depth.getReversed():D=A.reversedDepthBuffer,A.setRenderTarget(s,0,r),D&&A.autoClear===!1&&A.clearDepth(),A.render(n,l),A.setRenderTarget(s,1,r),D&&A.autoClear===!1&&A.clearDepth(),A.render(n,C),A.setRenderTarget(s,2,r),D&&A.autoClear===!1&&A.clearDepth(),A.render(n,B),A.setRenderTarget(s,3,r),D&&A.autoClear===!1&&A.clearDepth(),A.render(n,u),A.setRenderTarget(s,4,r),D&&A.autoClear===!1&&A.clearDepth(),A.render(n,w),s.texture.mipmapsAutoUpdate=J,A.setRenderTarget(s,5,r),D&&A.autoClear===!1&&A.clearDepth(),A.render(n,Q),A.setRenderTarget(f,m,p),A.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class VI extends oi{constructor(A=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=A,this.perCameraFrustumCulled=!1}}function _d(a,A,n,s){const r=bI(s);switch(n){case sE:return a*A;case oE:return a*A/r.components*r.byteLength;case yw:return a*A/r.components*r.byteLength;case sa:return a*A*2/r.components*r.byteLength;case Jw:return a*A*2/r.components*r.byteLength;case aE:return a*A*3/r.components*r.byteLength;case gi:return a*A*4/r.components*r.byteLength;case Vw:return a*A*4/r.components*r.byteLength;case jg:case _g:return Math.floor((a+3)/4)*Math.floor((A+3)/4)*8;case $g:case Ac:return Math.floor((a+3)/4)*Math.floor((A+3)/4)*16;case Pu:case Wu:return Math.max(a,16)*Math.max(A,8)/4;case Zu:case xu:return Math.max(a,8)*Math.max(A,8)/2;case Ou:case Hu:case Xu:case ju:return Math.floor((a+3)/4)*Math.floor((A+3)/4)*8;case zu:case ec:case _u:return Math.floor((a+3)/4)*Math.floor((A+3)/4)*16;case $u:return Math.floor((a+3)/4)*Math.floor((A+3)/4)*16;case Aw:return Math.floor((a+4)/5)*Math.floor((A+3)/4)*16;case tw:return Math.floor((a+4)/5)*Math.floor((A+4)/5)*16;case ew:return Math.floor((a+5)/6)*Math.floor((A+4)/5)*16;case nw:return Math.floor((a+5)/6)*Math.floor((A+5)/6)*16;case iw:return Math.floor((a+7)/8)*Math.floor((A+4)/5)*16;case sw:return Math.floor((a+7)/8)*Math.floor((A+5)/6)*16;case aw:return Math.floor((a+7)/8)*Math.floor((A+7)/8)*16;case ow:return Math.floor((a+9)/10)*Math.floor((A+4)/5)*16;case rw:return Math.floor((a+9)/10)*Math.floor((A+5)/6)*16;case lw:return Math.floor((a+9)/10)*Math.floor((A+7)/8)*16;case gw:return Math.floor((a+9)/10)*Math.floor((A+9)/10)*16;case cw:return Math.floor((a+11)/12)*Math.floor((A+9)/10)*16;case Cw:return Math.floor((a+11)/12)*Math.floor((A+11)/12)*16;case Bw:case uw:case ww:return Math.ceil(a/4)*Math.ceil(A/4)*16;case fw:case Qw:return Math.ceil(a/4)*Math.ceil(A/4)*8;case nc:case hw:return Math.ceil(a/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function bI(a){switch(a){case mn:case tE:return{byteLength:1,components:1};case Pr:case eE:case Bi:return{byteLength:2,components:1};case Kw:case vw:return{byteLength:2,components:4};case Ci:case Fw:case xn:return{byteLength:4,components:1};case nE:case iE:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sw}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sw);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function TE(){let a=null,A=!1,n=null,s=null;function r(l,C){s=a.requestAnimationFrame(r),n(l,C)}return{start:function(){A!==!0&&n!==null&&a!==null&&(s=a.requestAnimationFrame(r),A=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(s),A=!1},setAnimationLoop:function(l){n=l},setContext:function(l){a=l}}}function qI(a){const A=new WeakMap;function n(u,w){const Q=u.array,f=u.usage,m=Q.byteLength,p=a.createBuffer();a.bindBuffer(w,p),a.bufferData(w,Q,f),u.onUploadCallback();let M;if(Q instanceof Float32Array)M=a.FLOAT;else if(typeof Float16Array<"u"&&Q instanceof Float16Array)M=a.HALF_FLOAT;else if(Q instanceof Uint16Array)M=a.UNSIGNED_SHORT;else if(Q instanceof Int16Array)M=a.SHORT;else if(Q instanceof Uint32Array)M=a.UNSIGNED_INT;else if(Q instanceof Int32Array)M=a.INT;else if(Q instanceof Int8Array)M=a.BYTE;else if(Q instanceof Uint8Array)M=a.UNSIGNED_BYTE;else if(Q instanceof Uint8ClampedArray)M=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+Q);return{buffer:p,type:M,bytesPerElement:Q.BYTES_PER_ELEMENT,version:u.version,size:m}}function s(u,w,Q){const f=w.array,m=w.updateRanges;if(a.bindBuffer(Q,u),m.length===0)a.bufferSubData(Q,0,f);else{m.sort(r);let p=0;for(let M=1;M<m.length;M++){const J=m[p],D=m[M];D.start<=J.start+J.count+1?J.count=Math.max(J.count,D.start+D.count-J.start):(++p,m[p]=D)}m.length=p+1;for(let M=0,J=m.length;M<J;M++){const D=m[M];a.bufferSubData(Q,D.start*f.BYTES_PER_ELEMENT,f,D.start,D.count)}w.clearUpdateRanges()}w.onUploadCallback()}function r(u,w){return u.start-w.start}function l(u){return u.isInterleavedBufferAttribute&&(u=u.data),A.get(u)}function C(u){u.isInterleavedBufferAttribute&&(u=u.data);const w=A.get(u);w&&(a.deleteBuffer(w.buffer),A.delete(u))}function B(u,w){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const f=A.get(u);(!f||f.version<u.version)&&A.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const Q=A.get(u);if(Q===void 0)A.set(u,n(u,w));else if(Q.version<u.version){if(Q.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(Q.buffer,u,w),Q.version=u.version}}return{get:l,remove:C,update:B}}var kI=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,RI=`#ifdef USE_ALPHAHASH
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
#endif`,GI=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,LI=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,NI=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,TI=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YI=`#ifdef USE_AOMAP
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
#endif`,ZI=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PI=`#ifdef USE_BATCHING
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
#endif`,xI=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WI=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OI=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HI=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zI=`#ifdef USE_IRIDESCENCE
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
#endif`,XI=`#ifdef USE_BUMPMAP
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
#endif`,jI=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_I=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$I=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,AS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sS=`#define PI 3.141592653589793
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
} // validated`,aS=`vec3 transformedNormal = objectNormal;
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
#endif`,oS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cS="gl_FragColor = linearToOutputTexel( gl_FragColor );",CS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BS=`#ifdef USE_ENVMAP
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
#endif`,uS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wS=`#ifdef USE_ENVMAP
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
#endif`,fS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,QS=`#ifdef USE_ENVMAP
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
#endif`,hS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ES=`#ifdef USE_GRADIENTMAP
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
}`,pS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,US=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,SS=`#ifdef USE_ANISOTROPY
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
#endif`,FS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,KS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,JS=`PhysicalMaterial material;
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
#endif`,VS=`uniform sampler2D dfgLUT;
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
}`,bS=`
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
#endif`,qS=`#if defined( RE_IndirectDiffuse )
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
#endif`,kS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,GS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,LS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,YS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ZS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xS=`#if defined( USE_POINTS_UV )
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
#endif`,WS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zS=`#if defined( USE_MORPHCOLORS )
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
#endif`,XS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jS=`#ifdef USE_MORPHTARGETS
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
#endif`,_S=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$S=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,AF=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tF=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eF=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nF=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iF=`#ifdef USE_NORMALMAP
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
#endif`,sF=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aF=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oF=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rF=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lF=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gF=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cF=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CF=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BF=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uF=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wF=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fF=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,QF=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hF=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mF=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dF=`float getShadowMask() {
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
}`,DF=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,EF=`#ifdef USE_SKINNING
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
#endif`,pF=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,MF=`#ifdef USE_SKINNING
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
#endif`,UF=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IF=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SF=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FF=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KF=`#ifdef USE_TRANSMISSION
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
#endif`,vF=`#ifdef USE_TRANSMISSION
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
#endif`,yF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VF=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bF=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qF=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kF=`uniform sampler2D t2D;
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
}`,RF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GF=`uniform float backgroundBlurriness;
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
}`,LF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NF=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TF=`#include <common>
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
}`,YF=`#if DEPTH_PACKING == 3200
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
}`,ZF=`#define DISTANCE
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
}`,PF=`#define DISTANCE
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
}`,xF=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WF=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OF=`uniform float scale;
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
}`,HF=`uniform vec3 diffuse;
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
}`,zF=`#include <common>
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
}`,XF=`uniform vec3 diffuse;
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
}`,jF=`#define LAMBERT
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
}`,_F=`#define LAMBERT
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
}`,$F=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,o1=`#define TOON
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
}`,r1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,C1=`uniform vec3 color;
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
}`,B1=`uniform float rotation;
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
}`,u1=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:kI,alphahash_pars_fragment:RI,alphamap_fragment:GI,alphamap_pars_fragment:LI,alphatest_fragment:NI,alphatest_pars_fragment:TI,aomap_fragment:YI,aomap_pars_fragment:ZI,batching_pars_vertex:PI,batching_vertex:xI,begin_vertex:WI,beginnormal_vertex:OI,bsdfs:HI,iridescence_fragment:zI,bumpmap_pars_fragment:XI,clipping_planes_fragment:jI,clipping_planes_pars_fragment:_I,clipping_planes_pars_vertex:$I,clipping_planes_vertex:AS,color_fragment:tS,color_pars_fragment:eS,color_pars_vertex:nS,color_vertex:iS,common:sS,defaultnormal_vertex:aS,displacementmap_pars_vertex:oS,displacementmap_vertex:rS,emissivemap_fragment:lS,emissivemap_pars_fragment:gS,colorspace_fragment:cS,colorspace_pars_fragment:CS,envmap_fragment:BS,envmap_common_pars_fragment:uS,envmap_pars_fragment:wS,envmap_pars_vertex:fS,envmap_physical_pars_fragment:SS,envmap_vertex:QS,fog_vertex:hS,fog_pars_vertex:mS,fog_fragment:dS,fog_pars_fragment:DS,gradientmap_pars_fragment:ES,lightmap_pars_fragment:pS,lights_lambert_fragment:MS,lights_lambert_pars_fragment:US,lights_pars_begin:IS,lights_toon_fragment:FS,lights_toon_pars_fragment:KS,lights_phong_fragment:vS,lights_phong_pars_fragment:yS,lights_physical_fragment:JS,lights_physical_pars_fragment:VS,lights_fragment_begin:bS,lights_fragment_maps:qS,lights_fragment_end:kS,lightprobes_pars_fragment:RS,logdepthbuf_fragment:GS,logdepthbuf_pars_fragment:LS,logdepthbuf_pars_vertex:NS,logdepthbuf_vertex:TS,map_fragment:YS,map_pars_fragment:ZS,map_particle_fragment:PS,map_particle_pars_fragment:xS,metalnessmap_fragment:WS,metalnessmap_pars_fragment:OS,morphinstance_vertex:HS,morphcolor_vertex:zS,morphnormal_vertex:XS,morphtarget_pars_vertex:jS,morphtarget_vertex:_S,normal_fragment_begin:$S,normal_fragment_maps:AF,normal_pars_fragment:tF,normal_pars_vertex:eF,normal_vertex:nF,normalmap_pars_fragment:iF,clearcoat_normal_fragment_begin:sF,clearcoat_normal_fragment_maps:aF,clearcoat_pars_fragment:oF,iridescence_pars_fragment:rF,opaque_fragment:lF,packing:gF,premultiplied_alpha_fragment:cF,project_vertex:CF,dithering_fragment:BF,dithering_pars_fragment:uF,roughnessmap_fragment:wF,roughnessmap_pars_fragment:fF,shadowmap_pars_fragment:QF,shadowmap_pars_vertex:hF,shadowmap_vertex:mF,shadowmask_pars_fragment:dF,skinbase_vertex:DF,skinning_pars_vertex:EF,skinning_vertex:pF,skinnormal_vertex:MF,specularmap_fragment:UF,specularmap_pars_fragment:IF,tonemapping_fragment:SF,tonemapping_pars_fragment:FF,transmission_fragment:KF,transmission_pars_fragment:vF,uv_pars_fragment:yF,uv_pars_vertex:JF,uv_vertex:VF,worldpos_vertex:bF,background_vert:qF,background_frag:kF,backgroundCube_vert:RF,backgroundCube_frag:GF,cube_vert:LF,cube_frag:NF,depth_vert:TF,depth_frag:YF,distance_vert:ZF,distance_frag:PF,equirect_vert:xF,equirect_frag:WF,linedashed_vert:OF,linedashed_frag:HF,meshbasic_vert:zF,meshbasic_frag:XF,meshlambert_vert:jF,meshlambert_frag:_F,meshmatcap_vert:$F,meshmatcap_frag:A1,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:s1,meshphysical_frag:a1,meshtoon_vert:o1,meshtoon_frag:r1,points_vert:l1,points_frag:g1,shadow_vert:c1,shadow_frag:C1,sprite_vert:B1,sprite_frag:u1};class Pw extends ci{constructor(A=1,n={}){super(A,A,n),this.isWebGLCubeRenderTarget=!0;const s={width:A,height:A,depth:1},r=[s,s,s,s,s,s];this.texture=new ME(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(A,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yo(5,5,5),l=new oa({name:"CubemapFromEquirect",uniforms:Fo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:an,blending:Do});l.uniforms.tEquirect.value=n;const C=new Zi(r,l),B=n.minFilter;return n.minFilter===Mo&&(n.minFilter=nn),new Zw(1,10,this).update(A,C),n.minFilter=B,C.geometry.dispose(),C.material.dispose(),this}clear(A,n=!0,s=!0,r=!0){const l=A.getRenderTarget();for(let C=0;C<6;C++)A.setRenderTarget(this,C),A.clear(n,s,r);A.setRenderTarget(l)}}class YE{constructor(A,n){this._renderer=A,this._name=n,this._cubeCamera=new Zw(1,10,null),this._boxMesh=new Zi(new yo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(A,n){let s;return A.mapping===Is||A.mapping===ia?(this._cubemapMaterial===null&&(this._cubemapMaterial=AD(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=A,this.render(n,0,s),n}render(A,n,s){const r=this._boxMesh,l=this._cubeCamera;r.material=s,l.renderTarget=A,l.activeMipmapLevel=n;const C=A.width>>n;A.viewport.set(0,0,C,C),l.update(this._renderer,r),A.viewport.set(0,0,A.width,A.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=AD(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(A){this._boxMesh.material=A,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function cc(a,A,n){return new Pw(a,{minFilter:Mo,generateMipmaps:A,type:Bi,colorSpace:ic,depthBuffer:n})}function Jo(a,A,n){return new oa({name:a,uniforms:A,vertexShader:Kt.cube_vert,fragmentShader:n,side:an,blending:Do,depthTest:!1,depthWrite:!1})}function $d(a){return Jo(a+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function AD(a){return Jo(a+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const w1=256,tD=256,f1=512;class Q1{constructor(A){this._cubeMapGenerator=new YE(A,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(A,n,s=null){const r=n*9-1,l=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,C=Math.min(Math.max(Dw(6/l),16),w1),B=Math.min(2*C,tD),u=2/B,w=2/C,Q=Math.max(Math.sqrt(Math.max(l*l-w*w/3-u*u/6,0)),.25*w);s!==null&&s.width!==C&&(s.dispose(),s=null),s===null&&(s=cc(C,!1,!1),s.texture.minFilter=nn);const f=this._getSourceTarget(A);this._blurMaterial===null&&(this._blurMaterial=h1());const m=this._blurMaterial.uniforms;return m.envMap.value=f.texture,m.falloff.value=-.5/(Q*Q),m.level.value=Math.log2(f.width/B),m.sourceSize.value=B,m.radius.value=C>16?Math.ceil(4*Q/u):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(A){const n=A.image,r=A.mapping===Is||A.mapping===ia?n[0].width||n[0].image.width:n.width/8,l=Math.min(Math.max(Dw(r),tD),f1);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cc(l,!0,!1)),this._cubeMapGenerator.fromTexture(A,this._sourceTarget),this._sourceTarget}}function h1(){return Jo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const zA={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new bA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new bA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},ri={basic:{uniforms:ze([zA.common,zA.specularmap,zA.envmap,zA.aomap,zA.lightmap,zA.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:ze([zA.common,zA.specularmap,zA.envmap,zA.aomap,zA.lightmap,zA.emissivemap,zA.bumpmap,zA.normalmap,zA.displacementmap,zA.fog,zA.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:ze([zA.common,zA.specularmap,zA.envmap,zA.aomap,zA.lightmap,zA.emissivemap,zA.bumpmap,zA.normalmap,zA.displacementmap,zA.fog,zA.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:ze([zA.common,zA.envmap,zA.aomap,zA.lightmap,zA.emissivemap,zA.bumpmap,zA.normalmap,zA.displacementmap,zA.roughnessmap,zA.metalnessmap,zA.fog,zA.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:ze([zA.common,zA.aomap,zA.lightmap,zA.emissivemap,zA.bumpmap,zA.normalmap,zA.displacementmap,zA.gradientmap,zA.fog,zA.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:ze([zA.common,zA.bumpmap,zA.normalmap,zA.displacementmap,zA.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:ze([zA.points,zA.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:ze([zA.common,zA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:ze([zA.common,zA.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:ze([zA.common,zA.bumpmap,zA.normalmap,zA.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:ze([zA.sprite,zA.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:ze([zA.common,zA.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:ze([zA.lights,zA.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};ri.physical={uniforms:ze([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new bA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new bA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new bA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Wg={r:0,b:0,g:0},m1=new oe,ZE=new mt;ZE.set(-1,0,0,0,1,0,0,0,1);function d1(a,A,n,s,r,l){const C=new Lt(0);let B=r===!0?0:1,u,w,Q=null,f=0,m=null,p=new WeakMap,M=null;function J(k){let y=k.isScene===!0?k.background:null;if(y&&y.isTexture){const h=y.mapping;(h===Is||h===ia||h===zg||h===Xg)&&k.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=D(k):y=A.get(y)}return y}function D(k){const y=k.background;let h=p.get(k);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},p.set(k,h));const U=k.backgroundBlurriness;if(h.texture!==y||h.version!==y.pmremVersion||h.blurriness!==U){const N=y.image;if(!(N&&(y.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;M===null&&(M=new Q1(a)),h.renderTarget=M.fromTexture(y,U,h.renderTarget),h.texture!==y&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),y.addEventListener("dispose",h.onTextureDispose),h.texture=y),h.version=y.pmremVersion,h.blurriness=U}return h.renderTarget.texture}function E(k){let y=!1;const h=J(k);h===null?q(C,B):h&&h.isColor&&(q(h,1),y=!0);const U=a.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,l):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(a.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function V(k,y){const h=J(y);h&&h.isCubeTexture?(w===void 0&&(w=new Zi(new yo(1,1,1),new oa({name:"BackgroundCubeMaterial",uniforms:Fo(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),w.geometry.deleteAttribute("normal"),w.geometry.deleteAttribute("uv"),w.onBeforeRender=function(U,N,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(w.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(w)),w.material.uniforms.envMap.value=h,w.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,w.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,w.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(y.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&w.material.uniforms.backgroundRotation.value.premultiply(ZE),w.material.toneMapped=Gt.getTransfer(h.colorSpace)!==_t,(Q!==h||f!==h.version||m!==a.toneMapping)&&(w.material.needsUpdate=!0,Q=h,f=h.version,m=a.toneMapping),w.layers.enableAll(),k.unshift(w,w.geometry,w.material,0,0,null)):h&&h.isTexture&&(u===void 0&&(u=new Zi(new fc(2,2),new oa({name:"BackgroundMaterial",uniforms:Fo(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:na,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=h,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=Gt.getTransfer(h.colorSpace)!==_t,h.matrixAutoUpdate===!0&&h.updateMatrix(),u.material.uniforms.uvTransform.value.copy(h.matrix),(Q!==h||f!==h.version||m!==a.toneMapping)&&(u.material.needsUpdate=!0,Q=h,f=h.version,m=a.toneMapping),u.layers.enableAll(),k.unshift(u,u.geometry,u.material,0,0,null))}function q(k,y){k.getRGB(Wg,GE(a)),n.buffers.color.setClear(Wg.r,Wg.g,Wg.b,y,l)}function K(){w!==void 0&&(w.geometry.dispose(),w.material.dispose(),w=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),p=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return C},setClearColor:function(k,y=1){C.set(k),B=y,q(C,B)},getClearAlpha:function(){return B},setClearAlpha:function(k){B=k,q(C,B)},render:E,addToRenderList:V,dispose:K}}function D1(a,A){const n=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},r=m(null);let l=r,C=!1;function B(Y,j,P,eA,_){let H=!1;const Z=f(Y,eA,P,j);l!==Z&&(l=Z,w(l.object)),H=p(Y,eA,P,_),H&&M(Y,eA,P,_),_!==null&&A.update(_,a.ELEMENT_ARRAY_BUFFER),(H||C)&&(C=!1,K(Y,j,P,eA),_!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,A.get(_).buffer))}function u(){return a.createVertexArray()}function w(Y){return a.bindVertexArray(Y)}function Q(Y){return a.deleteVertexArray(Y)}function f(Y,j,P,eA){const _=eA.wireframe===!0;let H=s[j.id];H===void 0&&(H={},s[j.id]=H);const Z=Y.isInstancedMesh===!0?Y.id:0;let oA=H[Z];oA===void 0&&(oA={},H[Z]=oA);let iA=oA[P.id];iA===void 0&&(iA={},oA[P.id]=iA);let cA=iA[_];return cA===void 0&&(cA=m(u()),iA[_]=cA),cA}function m(Y){const j=[],P=[],eA=[];for(let _=0;_<n;_++)j[_]=0,P[_]=0,eA[_]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:P,attributeDivisors:eA,object:Y,attributes:{},index:null}}function p(Y,j,P,eA){const _=l.attributes,H=j.attributes;let Z=0;const oA=P.getAttributes();for(const iA in oA)if(oA[iA].location>=0){const KA=_[iA];let WA=H[iA];if(WA===void 0&&(iA==="instanceMatrix"&&Y.instanceMatrix&&(WA=Y.instanceMatrix),iA==="instanceColor"&&Y.instanceColor&&(WA=Y.instanceColor)),KA===void 0||KA.attribute!==WA||WA&&KA.data!==WA.data)return!0;Z++}return l.attributesNum!==Z||l.index!==eA}function M(Y,j,P,eA){const _={},H=j.attributes;let Z=0;const oA=P.getAttributes();for(const iA in oA)if(oA[iA].location>=0){let KA=H[iA];KA===void 0&&(iA==="instanceMatrix"&&Y.instanceMatrix&&(KA=Y.instanceMatrix),iA==="instanceColor"&&Y.instanceColor&&(KA=Y.instanceColor));const WA={};WA.attribute=KA,KA&&KA.data&&(WA.data=KA.data),_[iA]=WA,Z++}l.attributes=_,l.attributesNum=Z,l.index=eA}function J(){const Y=l.newAttributes;for(let j=0,P=Y.length;j<P;j++)Y[j]=0}function D(Y){E(Y,0)}function E(Y,j){const P=l.newAttributes,eA=l.enabledAttributes,_=l.attributeDivisors;P[Y]=1,eA[Y]===0&&(a.enableVertexAttribArray(Y),eA[Y]=1),_[Y]!==j&&(a.vertexAttribDivisor(Y,j),_[Y]=j)}function V(){const Y=l.newAttributes,j=l.enabledAttributes;for(let P=0,eA=j.length;P<eA;P++)j[P]!==Y[P]&&(a.disableVertexAttribArray(P),j[P]=0)}function q(Y,j,P,eA,_,H,Z){Z===!0?a.vertexAttribIPointer(Y,j,P,_,H):a.vertexAttribPointer(Y,j,P,eA,_,H)}function K(Y,j,P,eA){J();const _=eA.attributes,H=P.getAttributes(),Z=j.defaultAttributeValues;for(const oA in H){const iA=H[oA];if(iA.location>=0){let cA=_[oA];if(cA===void 0&&(oA==="instanceMatrix"&&Y.instanceMatrix&&(cA=Y.instanceMatrix),oA==="instanceColor"&&Y.instanceColor&&(cA=Y.instanceColor)),cA!==void 0){const KA=cA.normalized,WA=cA.itemSize,Ct=A.get(cA);if(Ct===void 0)continue;const b=Ct.buffer,tA=Ct.type,mA=Ct.bytesPerElement,MA=tA===a.INT||tA===a.UNSIGNED_INT||cA.gpuType===Fw;if(cA.isInterleavedBufferAttribute){const DA=cA.data,qA=DA.isInterleavedBuffer===!0?DA.stride:DA.itemSize,at=cA.offset;if(DA.isInstancedInterleavedBuffer||DA.isInstancedBufferAttribute){for(let EA=0;EA<iA.locationSize;EA++)E(iA.location+EA,DA.meshPerAttribute);Y.isInstancedMesh!==!0&&eA._maxInstanceCount===void 0&&(eA._maxInstanceCount=DA.meshPerAttribute*DA.count)}else for(let EA=0;EA<iA.locationSize;EA++)D(iA.location+EA);a.bindBuffer(a.ARRAY_BUFFER,b);for(let EA=0;EA<iA.locationSize;EA++)q(iA.location+EA,WA/iA.locationSize,tA,KA,qA*mA,(at+WA/iA.locationSize*EA)*mA,MA)}else{if(cA.isInstancedBufferAttribute){for(let DA=0;DA<iA.locationSize;DA++)E(iA.location+DA,cA.meshPerAttribute);Y.isInstancedMesh!==!0&&eA._maxInstanceCount===void 0&&(eA._maxInstanceCount=cA.meshPerAttribute*cA.count)}else for(let DA=0;DA<iA.locationSize;DA++)D(iA.location+DA);a.bindBuffer(a.ARRAY_BUFFER,b);for(let DA=0;DA<iA.locationSize;DA++)q(iA.location+DA,WA/iA.locationSize,tA,KA,WA*mA,WA/iA.locationSize*DA*mA,MA)}}else if(Z!==void 0){const KA=Z[oA];if(KA!==void 0)switch(KA.length){case 2:a.vertexAttrib2fv(iA.location,KA);break;case 3:a.vertexAttrib3fv(iA.location,KA);break;case 4:a.vertexAttrib4fv(iA.location,KA);break;default:a.vertexAttrib1fv(iA.location,KA)}}}}V()}function k(){N();for(const Y in s){const j=s[Y];for(const P in j){const eA=j[P];for(const _ in eA){const H=eA[_];for(const Z in H)Q(H[Z].object),delete H[Z];delete eA[_]}}delete s[Y]}}function y(Y){if(s[Y.id]===void 0)return;const j=s[Y.id];for(const P in j){const eA=j[P];for(const _ in eA){const H=eA[_];for(const Z in H)Q(H[Z].object),delete H[Z];delete eA[_]}}delete s[Y.id]}function h(Y){for(const j in s){const P=s[j];for(const eA in P){const _=P[eA];if(_[Y.id]===void 0)continue;const H=_[Y.id];for(const Z in H)Q(H[Z].object),delete H[Z];delete _[Y.id]}}}function U(Y){for(const j in s){const P=s[j],eA=Y.isInstancedMesh===!0?Y.id:0,_=P[eA];if(_!==void 0){for(const H in _){const Z=_[H];for(const oA in Z)Q(Z[oA].object),delete Z[oA];delete _[H]}delete P[eA],Object.keys(P).length===0&&delete s[j]}}}function N(){G(),C=!0,l!==r&&(l=r,w(l.object))}function G(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:B,reset:N,resetDefaultState:G,dispose:k,releaseStatesOfGeometry:y,releaseStatesOfObject:U,releaseStatesOfProgram:h,initAttributes:J,enableAttribute:D,disableUnusedAttributes:V}}function E1(a,A,n){let s;function r(u){s=u}function l(u,w){a.drawArrays(s,u,w),n.update(w,s,1)}function C(u,w,Q){Q!==0&&(a.drawArraysInstanced(s,u,w,Q),n.update(w,s,Q))}function B(u,w,Q){if(Q===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,u,0,w,0,Q);let m=0;for(let p=0;p<Q;p++)m+=w[p];n.update(m,s,1)}this.setMode=r,this.render=l,this.renderInstances=C,this.renderMultiDraw=B}function p1(a,A,n,s){let r;function l(){if(r!==void 0)return r;if(A.has("EXT_texture_filter_anisotropic")===!0){const h=A.get("EXT_texture_filter_anisotropic");r=a.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function C(h){return!(h!==gi&&s.convert(h)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function B(h){const U=h===Bi&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(h!==mn&&h!==xn&&!U&&s.convert(h)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function u(h){if(h==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let w=n.precision!==void 0?n.precision:"highp";const Q=u(w);Q!==w&&(ht("WebGLRenderer:",w,"not supported, using",Q,"instead."),w=Q);const f=n.reversedDepthBuffer===!0&&A.has("EXT_clip_control"),m=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),M=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),J=a.getParameter(a.MAX_TEXTURE_SIZE),D=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),E=a.getParameter(a.MAX_VERTEX_ATTRIBS),V=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),q=a.getParameter(a.MAX_VARYING_VECTORS),K=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),k=a.getParameter(a.MAX_SAMPLES),y=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:u,textureFormatReadable:C,textureTypeReadable:B,precision:w,logarithmicDepthBuffer:m,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:M,maxTextureSize:J,maxCubemapSize:D,maxAttributes:E,maxVertexUniforms:V,maxVaryings:q,maxFragmentUniforms:K,maxSamples:k,samples:y}}function M1(a){const A=this;let n=null,s=0,r=!1,l=!1;const C=new ps,B=new mt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){const p=f.length!==0||m||s!==0||r;return r=m,s=f.length,p},this.beginShadows=function(){l=!0,Q(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(f,m){n=Q(f,m,0)},this.setState=function(f,m,p){const M=f.clippingPlanes,J=f.clipIntersection,D=f.clipShadows,E=a.get(f);if(!r||M===null||M.length===0||l&&!D)l?Q(null):w();else{const V=l?0:s,q=V*4;let K=E.clippingState||null;u.value=K,K=Q(M,m,q,p);for(let k=0;k!==q;++k)K[k]=n[k];E.clippingState=K,this.numIntersection=J?this.numPlanes:0,this.numPlanes+=V}};function w(){u.value!==n&&(u.value=n,u.needsUpdate=s>0),A.numPlanes=s,A.numIntersection=0}function Q(f,m,p,M){const J=f!==null?f.length:0;let D=null;if(J!==0){if(D=u.value,M!==!0||D===null){const E=p+J*4,V=m.matrixWorldInverse;B.getNormalMatrix(V),(D===null||D.length<E)&&(D=new Float32Array(E));for(let q=0,K=p;q!==J;++q,K+=4)C.copy(f[q]).applyMatrix4(V,B),C.normal.toArray(D,K),D[K+3]=C.constant}u.value=D,u.needsUpdate=!0}return A.numPlanes=J,A.numIntersection=0,D}}const eD=256,U1=3,I1=20,PE=256,xE=16,S1=3,F1=new z,K1=new Lt;class Cc{constructor(A){this._renderer=A,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new YE(A,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(A,n=0,s=.1,r=100,l={}){const{size:C=256,position:B=F1}=l,u=this._renderer;this._setSize(C);const w=this._allocateTarget(),Q=this._getSourceTarget(!0);n>0&&(Q.texture.mipmapsAutoUpdate=!1);const f=u.autoClear,m=u.autoClearColor,p=u.autoClearDepth,M=u.autoClearStencil,J=A.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,J===null&&(A.background=u.getClearColor(K1));const D=new Zw(s,r,Q);return D.position.copy(B),D.update(u,A),u.autoClear=f,u.autoClearColor=m,u.autoClearDepth=p,u.autoClearStencil=M,A.background=J,n>0&&(Q.texture.mipmapsAutoUpdate=!0,this._blur(w,n)),this._applyPMREM(w),w}fromEquirectangular(A,n=null){return this._fromTexture(A,n)}fromCubemap(A,n=null){return this._fromTexture(A,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(A,n){return n>0?1-Math.sqrt(1-A/n):0}_setSize(A){this._cubeSize=Math.max(eD,Dw(A))}_fromTexture(A,n){A.mapping===Is||A.mapping===ia?this._setSize(A.image.length===0?eD:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4);const s=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(A,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const A=this._cubeSize,n=cc(A,!1,!1),s=Math.log2(A)-U1;for(let r=0;r<=s;r++)n.texture.mipmaps.push({width:A>>r,height:A>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(A=!1){const n=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==n||A&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=cc(n,!0,A)),this._sourceTarget}_applyPMREM(A){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=y1());const n=this._cubeSize,s=A.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(n/xE);for(let C=0;C<=s;C++){const B=Cc.lodToRoughness(C,s);if(C>s-S1)l.roughness.value=B,this._cubeMapGenerator.render(A,C,this._integrationMaterial);else{const u=B>0?Math.log2(n)+.5*Math.log2(6/(PE*Math.pow(B,4)))+.5:0;r.roughness.value=B,r.lodBias.value=u,this._cubeMapGenerator.render(A,C,this._ggxMaterial)}}}_blur(A,n){this._blurMaterial===null&&(this._blurMaterial=J1());const s=this._blurMaterial,r=s.uniforms,l=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=l.texture,this._cubeMapGenerator.render(A,0,s),r.envMap.value=A.texture,this._cubeMapGenerator.render(l,0,s)}}function v1(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${PE}u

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
	`)}function y1(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xE}},`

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
	`)}function J1(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I1}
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
	`)}function V1(a){let A=new WeakMap,n=new WeakMap,s=null;function r(m,p=!1){return m==null?null:p?C(m):l(m)}function l(m){if(m&&m.isTexture){const p=m.mapping;if(p===zg||p===Xg)if(A.has(m)){const M=A.get(m).texture;return B(M,m.mapping)}else{const M=m.image;if(M&&M.height>0){const J=new Pw(M.height);return J.fromEquirectangularTexture(a,m),A.set(m,J),m.addEventListener("dispose",w),B(J.texture,m.mapping)}else return null}}return m}function C(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const p=m.mapping,M=p===zg||p===Xg,J=p===Is||p===ia;if(M||J){let D=n.get(m);const E=D!==void 0?D.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==E)return s===null&&(s=new Cc(a)),D=M?s.fromEquirectangular(m,D):s.fromCubemap(m,D),D.texture.pmremVersion=m.pmremVersion,n.set(m,D),D.texture;if(D!==void 0)return D.texture;{const V=m.image;return M&&V&&V.height>0||J&&V&&u(V)?(s===null&&(s=new Cc(a)),D=M?s.fromEquirectangular(m):s.fromCubemap(m),D.texture.pmremVersion=m.pmremVersion,n.set(m,D),m.addEventListener("dispose",Q),D.texture):null}}}return m}function B(m,p){return p===zg?m.mapping=Is:p===Xg&&(m.mapping=ia),m}function u(m){let p=0;const M=6;for(let J=0;J<M;J++)m[J]!==void 0&&p++;return p===M}function w(m){const p=m.target;p.removeEventListener("dispose",w);const M=A.get(p);M!==void 0&&(A.delete(p),M.dispose())}function Q(m){const p=m.target;p.removeEventListener("dispose",Q);const M=n.get(p);M!==void 0&&(n.delete(p),M.dispose())}function f(){A=new WeakMap,n=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:r,dispose:f}}function b1(a){const A={};function n(s){if(A[s]!==void 0)return A[s];const r=a.getExtension(s);return A[s]=r,r}return{has:function(s){return n(s)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(s){const r=n(s);return r===null&&Gi("WebGLRenderer: "+s+" extension not supported."),r}}}function q1(a,A,n,s){const r={},l=new WeakMap,C=new FinalizationRegistry(M=>delete r[M]);function B(M){u(M.target)}function u(M){M.index!==null&&A.remove(M.index);for(const D in M.attributes)A.remove(M.attributes[D]);M.removeEventListener("dispose",B),delete r[M.id],C.unregister(M);const J=l.get(M);J&&(A.remove(J),l.delete(M)),s.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,n.memory.geometries--}function w(M,J){return r[J.id]!==void 0||(J.addEventListener("dispose",B),r[J.id]=new WeakRef(J),C.register(J,J.id,J),n.memory.geometries++),J}function Q(M){const J=M.attributes;for(const D in J)A.update(J[D],a.ARRAY_BUFFER)}function f(M){const J=M.index,D=M.attributes.position;let E=0;if(D===void 0)return;const V=J!==null?J.count:D.count-1,q=D.count>=65535?mE:hE,K=new q(Math.ceil(V/3)*6,1),k=K.array;if(J!==null){const h=J.array;E=J.version;for(let U=0,N=0;U<V;U+=3){const G=h[U+0],Y=h[U+1],j=h[U+2];k[N++]=G,k[N++]=Y,k[N++]=Y,k[N++]=j,k[N++]=j,k[N++]=G}}else{E=D.version;for(let h=0,U=0;h<V;h+=3){const N=h+0,G=h+1,Y=h+2;k[U++]=N,k[U++]=G,k[U++]=G,k[U++]=Y,k[U++]=Y,k[U++]=N}}K.version=E;const y=l.get(M);y&&A.remove(y),l.set(M,K)}function m(M){const J=l.get(M);if(J){const D=M.index;D!==null&&J.version<D.version&&f(M)}else f(M);return l.get(M)}function p(){for(const M in r){const J=r[M].deref();J!==void 0&&u(J)}}return{get:w,update:Q,getWireframeAttribute:m,dispose:p}}function k1(a,A,n){let s;function r(f){s=f}let l,C;function B(f){l=f.type,C=f.bytesPerElement}function u(f,m){a.drawElements(s,m,l,f*C),n.update(m,s,1)}function w(f,m,p){p!==0&&(a.drawElementsInstanced(s,m,l,f*C,p),n.update(m,s,p))}function Q(f,m,p){if(p===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,m,0,l,f,0,p);let J=0;for(let D=0;D<p;D++)J+=m[D];n.update(J,s,1)}this.setMode=r,this.setIndex=B,this.render=u,this.renderInstances=w,this.renderMultiDraw=Q}function R1(a){const A={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,C,B){switch(n.calls++,C){case a.TRIANGLES:n.triangles+=B*(l/3);break;case a.LINES:n.lines+=B*(l/2);break;case a.LINE_STRIP:n.lines+=B*(l-1);break;case a.LINE_LOOP:n.lines+=B*l;break;case a.POINTS:n.points+=B*l;break;default:Yt("WebGLInfo: Unknown draw mode:",C);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:A,render:n,programs:null,autoReset:!0,reset:r,update:s}}function G1(a,A,n){const s=new WeakMap,r=new ae;function l(C,B,u){const w=C.morphTargetInfluences,Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,f=Q!==void 0?Q.length:0;let m=s.get(B);if(m===void 0||m.count!==f){let G=function(){U.dispose(),s.delete(B),B.removeEventListener("dispose",G)};var p=G;m!==void 0&&m.texture.dispose();const M=B.morphAttributes.position!==void 0,J=B.morphAttributes.normal!==void 0,D=B.morphAttributes.color!==void 0,E=B.morphAttributes.position||[],V=B.morphAttributes.normal||[],q=B.morphAttributes.color||[];let K=0;M===!0&&(K=1),J===!0&&(K=2),D===!0&&(K=3);let k=B.attributes.position.count*K,y=1;k>A.maxTextureSize&&(y=Math.ceil(k/A.maxTextureSize),k=A.maxTextureSize);const h=new Float32Array(k*y*4*f),U=new wE(h,k,y,f);U.type=xn,U.needsUpdate=!0;const N=K*4;for(let Y=0;Y<f;Y++){const j=E[Y],P=V[Y],eA=q[Y],_=k*y*4*Y;for(let H=0;H<j.count;H++){const Z=H*N;M===!0&&(r.fromBufferAttribute(j,H),h[_+Z+0]=r.x,h[_+Z+1]=r.y,h[_+Z+2]=r.z,h[_+Z+3]=0),J===!0&&(r.fromBufferAttribute(P,H),h[_+Z+4]=r.x,h[_+Z+5]=r.y,h[_+Z+6]=r.z,h[_+Z+7]=0),D===!0&&(r.fromBufferAttribute(eA,H),h[_+Z+8]=r.x,h[_+Z+9]=r.y,h[_+Z+10]=r.z,h[_+Z+11]=eA.itemSize===4?r.w:1)}}m={count:f,texture:U,size:new bA(k,y)},s.set(B,m),B.addEventListener("dispose",G)}if(C.isInstancedMesh===!0&&C.morphTexture!==null)u.getUniforms().setValue(a,"morphTexture",C.morphTexture,n);else{let M=0;for(let D=0;D<w.length;D++)M+=w[D];const J=B.morphTargetsRelative?1:1-M;u.getUniforms().setValue(a,"morphTargetBaseInfluence",J),u.getUniforms().setValue(a,"morphTargetInfluences",w)}u.getUniforms().setValue(a,"morphTargetsTexture",m.texture,n),u.getUniforms().setValue(a,"morphTargetsTextureSize",m.size)}return{update:l}}function L1(a,A,n,s,r){let l=new WeakMap;function C(w){const Q=r.render.frame,f=w.geometry,m=A.get(w,f);if(l.get(m)!==Q&&(A.update(m),l.set(m,Q)),w.isInstancedMesh&&(w.hasEventListener("dispose",u)===!1&&w.addEventListener("dispose",u),l.get(w)!==Q&&(n.update(w.instanceMatrix,a.ARRAY_BUFFER),w.instanceColor!==null&&n.update(w.instanceColor,a.ARRAY_BUFFER),l.set(w,Q))),w.isSkinnedMesh){const p=w.skeleton;l.get(p)!==Q&&(p.update(),l.set(p,Q))}return m}function B(){l=new WeakMap}function u(w){const Q=w.target;Q.removeEventListener("dispose",u),s.releaseStatesOfObject(Q),n.remove(Q.instanceMatrix),Q.instanceColor!==null&&n.remove(Q.instanceColor)}return{update:C,dispose:B}}const N1={[OD]:"LINEAR_TONE_MAPPING",[HD]:"REINHARD_TONE_MAPPING",[zD]:"CINEON_TONE_MAPPING",[XD]:"ACES_FILMIC_TONE_MAPPING",[_D]:"AGX_TONE_MAPPING",[$D]:"NEUTRAL_TONE_MAPPING",[jD]:"CUSTOM_TONE_MAPPING"};function T1(a,A,n,s,r,l){const C=new ci(A,n,{type:a,depthBuffer:r,stencilBuffer:l,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let B=null,u=null,w=null;const Q=new dn;Q.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),Q.setAttribute("uv",new he([0,2,0,0,2,0],2));const f=new II({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Zi(Q,f),p=new Yw(-1,1,1,-1,0,1);let M=null,J=null,D=!1,E,V=null,q=[],K=!1,k=performance.now();this.setSize=function(y,h){C.setSize(y,h),B!==null&&B.setSize(y,h),u!==null&&u.setSize(y,h);for(let U=0;U<q.length;U++){const N=q[U];N.setSize&&N.setSize(y,h)}},this.setEffects=function(y){q=y,K=q.length>0&&q[0].isRenderPass===!0;const h=C.width,U=C.height;q.length>0&&B===null&&(B=new ci(h,U,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),u=new ci(h,U,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));const N=r===!0&&q.some(G=>G.needsDepthTexture===!0);N!==(C.depthTexture!==null)&&(N===!0&&w===null&&(w=new Io(h,U),l===!0&&(w.format=qi,w.type=Uo)),C.dispose(),C.depthTexture=N?w:null,C.resolveDepthBuffer=N,C.storeMultisampledDepthBuffer=N);for(let G=0;G<q.length;G++){const Y=q[G];Y.setSize&&Y.setSize(h,U),N&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(w)}},this.begin=function(y,h){if(D||y.toneMapping===Ni&&q.length===0)return!1;if(V=h,h!==null){const U=h.width,N=h.height;(C.width!==U||C.height!==N)&&this.setSize(U,N)}return K===!1&&y.setRenderTarget(C),E=y.toneMapping,y.toneMapping=Ni,!0},this.hasRenderPass=function(){return K},this.end=function(y){y.toneMapping=E,D=!0;const h=performance.now(),U=(h-k)/1e3;k=h;let N=C,G=B;for(let Y=0;Y<q.length;Y++){const j=q[Y];j.enabled!==!1&&(j.render(y,G,N,U),j.needsSwap!==!1&&(N=G,G=G===B?u:B))}if(M!==y.outputColorSpace||J!==y.toneMapping){M=y.outputColorSpace,J=y.toneMapping,f.defines={},Gt.getTransfer(M)===_t&&(f.defines.SRGB_TRANSFER="");const Y=N1[J];Y&&(f.defines[Y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,y.setRenderTarget(V),y.render(m,p),V=null,D=!1},this.isCompositing=function(){return D},this.dispose=function(){C.dispose(),B!==null&&B.dispose(),u!==null&&u.dispose(),w!==null&&w.dispose(),Q.dispose(),f.dispose()}}const WE=new Ze,OE=new Io(1,1),HE=new UE(1),zE=new wE,XE=new pU,jE=new ME,nD=[],iD=[],sD=new Float32Array(16),aD=new Float32Array(9),oD=new Float32Array(4);function Vo(a,A,n){const s=a[0];if(s<=0||s>0)return a;const r=A*n;let l=nD[r];if(l===void 0&&(l=new Float32Array(r),nD[r]=l),A!==0){s.toArray(l,0);for(let C=1,B=0;C!==A;++C)B+=n,a[C].toArray(l,B)}return l}function Ie(a,A){if(a.length!==A.length)return!1;for(let n=0,s=a.length;n<s;n++)if(a[n]!==A[n])return!1;return!0}function Se(a,A){for(let n=0,s=A.length;n<s;n++)a[n]=A[n]}function Qc(a,A){let n=iD[A];n===void 0&&(n=new Int32Array(A),iD[A]=n);for(let s=0;s!==A;++s)n[s]=a.allocateTextureUnit();return n}function Y1(a,A){const n=this.cache;n[0]!==A&&(a.uniform1f(this.addr,A),n[0]=A)}function Z1(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y)&&(a.uniform2f(this.addr,A.x,A.y),n[0]=A.x,n[1]=A.y);else{if(Ie(n,A))return;a.uniform2fv(this.addr,A),Se(n,A)}}function P1(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y||n[2]!==A.z)&&(a.uniform3f(this.addr,A.x,A.y,A.z),n[0]=A.x,n[1]=A.y,n[2]=A.z);else if(A.r!==void 0)(n[0]!==A.r||n[1]!==A.g||n[2]!==A.b)&&(a.uniform3f(this.addr,A.r,A.g,A.b),n[0]=A.r,n[1]=A.g,n[2]=A.b);else{if(Ie(n,A))return;a.uniform3fv(this.addr,A),Se(n,A)}}function x1(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y||n[2]!==A.z||n[3]!==A.w)&&(a.uniform4f(this.addr,A.x,A.y,A.z,A.w),n[0]=A.x,n[1]=A.y,n[2]=A.z,n[3]=A.w);else{if(Ie(n,A))return;a.uniform4fv(this.addr,A),Se(n,A)}}function W1(a,A){const n=this.cache,s=A.elements;if(s===void 0){if(Ie(n,A))return;a.uniformMatrix2fv(this.addr,!1,A),Se(n,A)}else{if(Ie(n,s))return;oD.set(s),a.uniformMatrix2fv(this.addr,!1,oD),Se(n,s)}}function O1(a,A){const n=this.cache,s=A.elements;if(s===void 0){if(Ie(n,A))return;a.uniformMatrix3fv(this.addr,!1,A),Se(n,A)}else{if(Ie(n,s))return;aD.set(s),a.uniformMatrix3fv(this.addr,!1,aD),Se(n,s)}}function H1(a,A){const n=this.cache,s=A.elements;if(s===void 0){if(Ie(n,A))return;a.uniformMatrix4fv(this.addr,!1,A),Se(n,A)}else{if(Ie(n,s))return;sD.set(s),a.uniformMatrix4fv(this.addr,!1,sD),Se(n,s)}}function z1(a,A){const n=this.cache;A=Number(A),n[0]!==A&&(a.uniform1i(this.addr,A),n[0]=A)}function X1(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y)&&(a.uniform2i(this.addr,A.x,A.y),n[0]=A.x,n[1]=A.y);else{if(Ie(n,A))return;a.uniform2iv(this.addr,A),Se(n,A)}}function j1(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y||n[2]!==A.z)&&(a.uniform3i(this.addr,A.x,A.y,A.z),n[0]=A.x,n[1]=A.y,n[2]=A.z);else{if(Ie(n,A))return;a.uniform3iv(this.addr,A),Se(n,A)}}function _1(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y||n[2]!==A.z||n[3]!==A.w)&&(a.uniform4i(this.addr,A.x,A.y,A.z,A.w),n[0]=A.x,n[1]=A.y,n[2]=A.z,n[3]=A.w);else{if(Ie(n,A))return;a.uniform4iv(this.addr,A),Se(n,A)}}function $1(a,A){const n=this.cache;n[0]!==A&&(a.uniform1ui(this.addr,A),n[0]=A)}function AK(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y)&&(a.uniform2ui(this.addr,A.x,A.y),n[0]=A.x,n[1]=A.y);else{if(Ie(n,A))return;a.uniform2uiv(this.addr,A),Se(n,A)}}function tK(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y||n[2]!==A.z)&&(a.uniform3ui(this.addr,A.x,A.y,A.z),n[0]=A.x,n[1]=A.y,n[2]=A.z);else{if(Ie(n,A))return;a.uniform3uiv(this.addr,A),Se(n,A)}}function eK(a,A){const n=this.cache;if(A.x!==void 0)(n[0]!==A.x||n[1]!==A.y||n[2]!==A.z||n[3]!==A.w)&&(a.uniform4ui(this.addr,A.x,A.y,A.z,A.w),n[0]=A.x,n[1]=A.y,n[2]=A.z,n[3]=A.w);else{if(Ie(n,A))return;a.uniform4uiv(this.addr,A),Se(n,A)}}function hc(a){return a.version===0&&(a.compareFunction=gE,a.needsUpdate=!0),a}function nK(a,A,n){const s=this.cache,r=n.allocateTextureUnit();s[0]!==r&&(a.uniform1i(this.addr,r),s[0]=r);let l;this.type===a.SAMPLER_2D_SHADOW?l=hc(OE):l=WE,n.setTexture2D(A||l,r)}function iK(a,A,n){const s=this.cache,r=n.allocateTextureUnit();s[0]!==r&&(a.uniform1i(this.addr,r),s[0]=r),n.setTexture3D(A||XE,r)}function sK(a,A,n){const s=this.cache,r=n.allocateTextureUnit();s[0]!==r&&(a.uniform1i(this.addr,r),s[0]=r);let l;this.type===a.SAMPLER_CUBE_SHADOW?l=hc(HE):l=jE,n.setTextureCube(A||l,r)}function aK(a,A,n){const s=this.cache,r=n.allocateTextureUnit();s[0]!==r&&(a.uniform1i(this.addr,r),s[0]=r),n.setTexture2DArray(A||zE,r)}function oK(a){switch(a){case 5126:return Y1;case 35664:return Z1;case 35665:return P1;case 35666:return x1;case 35674:return W1;case 35675:return O1;case 35676:return H1;case 5124:case 35670:return z1;case 35667:case 35671:return X1;case 35668:case 35672:return j1;case 35669:case 35673:return _1;case 5125:return $1;case 36294:return AK;case 36295:return tK;case 36296:return eK;case 35678:case 36198:case 36298:case 36306:case 35682:return nK;case 35679:case 36299:case 36307:return iK;case 35680:case 36300:case 36308:case 36293:return sK;case 36289:case 36303:case 36311:case 36292:return aK}}function rK(a,A){a.uniform1fv(this.addr,A)}function lK(a,A){const n=Vo(A,this.size,2);a.uniform2fv(this.addr,n)}function gK(a,A){const n=Vo(A,this.size,3);a.uniform3fv(this.addr,n)}function cK(a,A){const n=Vo(A,this.size,4);a.uniform4fv(this.addr,n)}function CK(a,A){const n=Vo(A,this.size,4);a.uniformMatrix2fv(this.addr,!1,n)}function BK(a,A){const n=Vo(A,this.size,9);a.uniformMatrix3fv(this.addr,!1,n)}function uK(a,A){const n=Vo(A,this.size,16);a.uniformMatrix4fv(this.addr,!1,n)}function wK(a,A){a.uniform1iv(this.addr,A)}function fK(a,A){a.uniform2iv(this.addr,A)}function QK(a,A){a.uniform3iv(this.addr,A)}function hK(a,A){a.uniform4iv(this.addr,A)}function mK(a,A){a.uniform1uiv(this.addr,A)}function dK(a,A){a.uniform2uiv(this.addr,A)}function DK(a,A){a.uniform3uiv(this.addr,A)}function EK(a,A){a.uniform4uiv(this.addr,A)}function pK(a,A,n){const s=this.cache,r=A.length,l=Qc(n,r);Ie(s,l)||(a.uniform1iv(this.addr,l),Se(s,l));let C;this.type===a.SAMPLER_2D_SHADOW?C=hc(OE):C=WE;for(let B=0;B!==r;++B)n.setTexture2D(A[B]||C,l[B])}function MK(a,A,n){const s=this.cache,r=A.length,l=Qc(n,r);Ie(s,l)||(a.uniform1iv(this.addr,l),Se(s,l));for(let C=0;C!==r;++C)n.setTexture3D(A[C]||XE,l[C])}function UK(a,A,n){const s=this.cache,r=A.length,l=Qc(n,r);Ie(s,l)||(a.uniform1iv(this.addr,l),Se(s,l));let C;this.type===a.SAMPLER_CUBE_SHADOW?C=hc(HE):C=jE;for(let B=0;B!==r;++B)n.setTextureCube(A[B]||C,l[B])}function IK(a,A,n){const s=this.cache,r=A.length,l=Qc(n,r);Ie(s,l)||(a.uniform1iv(this.addr,l),Se(s,l));for(let C=0;C!==r;++C)n.setTexture2DArray(A[C]||zE,l[C])}function SK(a){switch(a){case 5126:return rK;case 35664:return lK;case 35665:return gK;case 35666:return cK;case 35674:return CK;case 35675:return BK;case 35676:return uK;case 5124:case 35670:return wK;case 35667:case 35671:return fK;case 35668:case 35672:return QK;case 35669:case 35673:return hK;case 5125:return mK;case 36294:return dK;case 36295:return DK;case 36296:return EK;case 35678:case 36198:case 36298:case 36306:case 35682:return pK;case 35679:case 36299:case 36307:return MK;case 35680:case 36300:case 36308:case 36293:return UK;case 36289:case 36303:case 36311:case 36292:return IK}}class FK{constructor(A,n,s){this.id=A,this.addr=s,this.cache=[],this.type=n.type,this.setValue=oK(n.type)}}class KK{constructor(A,n,s){this.id=A,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=SK(n.type)}}class vK{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,n,s){const r=this.seq;for(let l=0,C=r.length;l!==C;++l){const B=r[l];B.setValue(A,n[B.id],s)}}}const Fu=/(\w+)(\])?(\[|\.)?/g;function rD(a,A){a.seq.push(A),a.map[A.id]=A}function yK(a,A,n){const s=a.name,r=s.length;for(Fu.lastIndex=0;;){const l=Fu.exec(s),C=Fu.lastIndex;let B=l[1];const u=l[2]==="]",w=l[3];if(u&&(B=B|0),w===void 0||w==="["&&C+2===r){rD(n,w===void 0?new FK(B,a,A):new KK(B,a,A));break}else{let f=n.map[B];f===void 0&&(f=new vK(B),rD(n,f)),n=f}}}class tc{constructor(A,n){this.seq=[],this.map={};const s=A.getProgramParameter(n,A.ACTIVE_UNIFORMS);for(let C=0;C<s;++C){const B=A.getActiveUniform(n,C),u=A.getUniformLocation(n,B.name);yK(B,u,this)}const r=[],l=[];for(const C of this.seq)C.type===A.SAMPLER_2D_SHADOW||C.type===A.SAMPLER_CUBE_SHADOW||C.type===A.SAMPLER_2D_ARRAY_SHADOW?r.push(C):l.push(C);r.length>0&&(this.seq=r.concat(l))}setValue(A,n,s,r){const l=this.map[n];l!==void 0&&l.setValue(A,s,r)}setOptional(A,n,s){const r=n[s];r!==void 0&&this.setValue(A,s,r)}static upload(A,n,s,r){for(let l=0,C=n.length;l!==C;++l){const B=n[l],u=s[B.id];u.needsUpdate!==!1&&B.setValue(A,u.value,r)}}static seqWithValue(A,n){const s=[];for(let r=0,l=A.length;r!==l;++r){const C=A[r];C.id in n&&s.push(C)}return s}}function lD(a,A,n){const s=a.createShader(A);return a.shaderSource(s,n),a.compileShader(s),s}const JK=37297;let VK=0;function bK(a,A){const n=a.split(`
`),s=[],r=Math.max(A-6,0),l=Math.min(A+6,n.length);for(let C=r;C<l;C++){const B=C+1;s.push(`${B===A?">":" "} ${B}: ${n[C]}`)}return s.join(`
`)}const gD=new mt;function qK(a){Gt._getMatrix(gD,Gt.workingColorSpace,a);const A=`mat3( ${gD.elements.map(n=>n.toFixed(4))} )`;switch(Gt.getTransfer(a)){case sc:return[A,"LinearTransferOETF"];case _t:return[A,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",a),[A,"LinearTransferOETF"]}}function cD(a,A,n){const s=a.getShaderParameter(A,a.COMPILE_STATUS),l=(a.getShaderInfoLog(A)||"").trim();if(s&&l==="")return"";const C=/ERROR: 0:(\d+)/.exec(l);if(C){const B=parseInt(C[1]);return n.toUpperCase()+`

`+l+`

`+bK(a.getShaderSource(A),B)}else return l}function kK(a,A){const n=qK(A);return[`vec4 ${a}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const RK={[OD]:"Linear",[HD]:"Reinhard",[zD]:"Cineon",[XD]:"ACESFilmic",[_D]:"AgX",[$D]:"Neutral",[jD]:"Custom"};function GK(a,A){const n=RK[A];return n===void 0?(ht("WebGLProgram: Unsupported toneMapping:",A),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Og=new z;function LK(){Gt.getLuminanceCoefficients(Og);const a=Og.x.toFixed(4),A=Og.y.toFixed(4),n=Og.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${A}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NK(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function TK(a){const A=[];for(const n in a){const s=a[n];s!==!1&&A.push("#define "+n+" "+s)}return A.join(`
`)}function YK(a,A){const n={},s=a.getProgramParameter(A,a.ACTIVE_ATTRIBUTES);for(let r=0;r<s;r++){const l=a.getActiveAttrib(A,r),C=l.name;let B=1;l.type===a.FLOAT_MAT2&&(B=2),l.type===a.FLOAT_MAT3&&(B=3),l.type===a.FLOAT_MAT4&&(B=4),n[C]={type:l.type,location:a.getAttribLocation(A,C),locationSize:B}}return n}function Lr(a){return a!==""}function CD(a,A){const n=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,A.numSunLights).replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,A.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,A.numLightProbeGrids)}function BD(a,A){return a.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}const ZK=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mw(a){return a.replace(ZK,PK)}function PK(a,A){const n=Kt[A];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+A+">");return Mw(n)}const xK=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uD(a){return a.replace(xK,WK)}function WK(a,A,n,s){let r="";for(let l=parseInt(A);l<parseInt(n);l++)r+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return r}function wD(a){let A=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?A+=`
#define HIGH_PRECISION`:a.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}const OK={[Hg]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function HK(a){return OK[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const zK={[ia]:"ENVMAP_MODE_REFRACTION"};function XK(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":zK[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const jK={[WD]:"ENVMAP_BLENDING_MULTIPLY",[eU]:"ENVMAP_BLENDING_MIX",[nU]:"ENVMAP_BLENDING_ADD"};function _K(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":jK[a.combine]||"ENVMAP_BLENDING_NONE"}function $K(a,A,n,s){const r=a.getContext(),l=n.defines;let C=n.vertexShader,B=n.fragmentShader;const u=HK(n),w=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",Q=XK(n),f=_K(n),m=NK(n),p=TK(l),M=r.createProgram();let J,D,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(J=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Lr).join(`
`),J.length>0&&(J+=`
`),D=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Lr).join(`
`),D.length>0&&(D+=`
`)):(J=[wD(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+Q:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),D=[wD(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+w:"",n.envMap?"#define "+Q:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+u:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ni?"#define TONE_MAPPING":"",n.toneMapping!==Ni?Kt.tonemapping_pars_fragment:"",n.toneMapping!==Ni?GK("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,kK("linearToOutputTexel",n.outputColorSpace),LK(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Lr).join(`
`)),C=Mw(C),C=CD(C,n),C=BD(C,n),B=Mw(B),B=CD(B,n),B=BD(B,n),C=uD(C),B=uD(B),n.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,J=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+J,D=["#define varying in",n.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+D);const V=E+J+C,q=E+D+B,K=lD(r,r.VERTEX_SHADER,V),k=lD(r,r.FRAGMENT_SHADER,q);r.attachShader(M,K),r.attachShader(M,k),n.index0AttributeName!==void 0?r.bindAttribLocation(M,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function y(G){if(a.debug.checkShaderErrors){const Y=r.getProgramInfoLog(M)||"",j=r.getShaderInfoLog(K)||"",P=r.getShaderInfoLog(k)||"",eA=Y.trim(),_=j.trim(),H=P.trim();let Z=!0,oA=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(Z=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(r,M,K,k);else{const iA=cD(r,K,"vertex"),cA=cD(r,k,"fragment");Yt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+eA+`
`+iA+`
`+cA)}else eA!==""?ht("WebGLProgram: Program Info Log:",eA):(_===""||H==="")&&(oA=!1);oA&&(G.diagnostics={runnable:Z,programLog:eA,vertexShader:{log:_,prefix:J},fragmentShader:{log:H,prefix:D}})}r.deleteShader(K),r.deleteShader(k),h=new tc(r,M),U=YK(r,M)}let h;this.getUniforms=function(){return h===void 0&&y(this),h};let U;this.getAttributes=function(){return U===void 0&&y(this),U};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(M,JK)),N},this.destroy=function(){s.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=VK++,this.cacheKey=A,this.usedTimes=1,this.program=M,this.vertexShader=K,this.fragmentShader=k,this}let Av=0;class tv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A,n,s){const r=this._getShaderCacheForMaterial(A);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(A){const n=this.materialCache.get(A);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(A),this}getVertexShaderStage(A){return this._getShaderStage(A.vertexShader)}getFragmentShaderStage(A){return this._getShaderStage(A.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){const n=this.materialCache;let s=n.get(A);return s===void 0&&(s=new Set,n.set(A,s)),s}_getShaderStage(A){const n=this.shaderCache;let s=n.get(A);return s===void 0&&(s=new ev(A),n.set(A,s)),s}}class ev{constructor(A){this.id=Av++,this.code=A,this.usedTimes=0}}function nv(a){return a===sa||a===ec||a===nc}function iv(a,A,n,s,r,l){const C=new fE,B=new tv,u=new Set,w=[],Q=new Map,f=s.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(h){return u.add(h),h===0?"uv":`uv${h}`}function M(h,U,N,G,Y,j){const P=G.fog,eA=Y.geometry,_=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?G.environment:null,H=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,Z=A.get(h.envMap||_,H),oA=m[h.type];let iA=s.precision;h.precision!==null&&(iA=s.getMaxPrecision(h.precision),iA!==h.precision&&ht("WebGLProgram.getParameters:",h.precision,"not supported, using",iA,"instead."));const cA=eA.morphAttributes.position||eA.morphAttributes.normal||eA.morphAttributes.color,KA=cA!==void 0?cA.length:0;let WA=0;eA.morphAttributes.position!==void 0&&(WA=1),eA.morphAttributes.normal!==void 0&&(WA=2),eA.morphAttributes.color!==void 0&&(WA=3);let Ct,b,tA,mA;if(oA){const HA=ri[oA];Ct=HA.vertexShader,b=HA.fragmentShader}else{Ct=h.vertexShader,b=h.fragmentShader;const HA=B.getVertexShaderStage(h),Mt=B.getFragmentShaderStage(h);B.update(h,HA,Mt),tA=HA.id,mA=Mt.id}const MA=a.getRenderTarget(),DA=a.state.buffers.depth.getReversed(),qA=Y.isInstancedMesh===!0,at=Y.isBatchedMesh===!0,EA=!!h.map,kA=!!h.matcap,dt=!!Z,dA=dt&&Z.isPMREMTexture===!0,yA=!!h.aoMap,FA=!!h.lightMap,NA=!!h.bumpMap&&h.wireframe===!1,UA=!!h.normalMap,rt=!!h.displacementMap,tt=!!h.emissiveMap,ft=!!h.metalnessMap,St=!!h.roughnessMap,Jt=h.anisotropy>0,x=h.clearcoat>0,re=h.diffuseRoughness>0,Dt=h.dispersion>0,Pt=h.retroreflectivity>0,JA=h.iridescence>0,xt=h.sheen>0,lt=h.transmission>0,Bt=Jt&&!!h.anisotropyMap,R=x&&!!h.clearcoatMap,I=x&&!!h.clearcoatNormalMap,sA=x&&!!h.clearcoatRoughnessMap,IA=re&&!!h.diffuseRoughnessMap,QA=JA&&!!h.iridescenceMap,RA=JA&&!!h.iridescenceThicknessMap,TA=xt&&!!h.sheenColorMap,BA=xt&&!!h.sheenRoughnessMap,wA=!!h.specularMap,GA=!!h.specularColorMap,_A=!!h.specularIntensityMap,T=lt&&!!h.transmissionMap,uA=lt&&!!h.thicknessMap,SA=!!h.gradientMap,vA=!!h.alphaMap,ZA=h.alphaTest>0,YA=!!h.alphaHash,et=!!h.extensions;let pA=Ni;h.toneMapped&&(MA===null||MA.isXRRenderTarget===!0)&&(pA=a.toneMapping);const gt=dA?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,nt={shaderID:oA,shaderType:h.type,shaderName:h.name,vertexShader:Ct,fragmentShader:b,defines:h.defines,customVertexShaderID:tA,customFragmentShaderID:mA,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:iA,batching:at,batchingColor:at&&Y._colorsTexture!==null,instancing:qA,instancingColor:qA&&Y.instanceColor!==null,instancingMorph:qA&&Y.morphTexture!==null,outputColorSpace:MA===null?a.outputColorSpace:MA.isXRRenderTarget===!0?MA.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:EA,matcap:kA,envMap:dt,envMapMode:dt&&Z.mapping,envMapPMREM:dA,envMapMaxLod:dA?gt.length-1:null,envMapSize:dA?gt[0].width:null,aoMap:yA,lightMap:FA,bumpMap:NA,normalMap:UA,displacementMap:rt,emissiveMap:tt,normalMapObjectSpace:UA&&h.normalMapType===aU,normalMapTangentSpace:UA&&h.normalMapType===mw,packedNormalMap:UA&&h.normalMapType===mw&&nv(h.normalMap.format),metalnessMap:ft,roughnessMap:St,anisotropy:Jt,anisotropyMap:Bt,clearcoat:x,clearcoatMap:R,clearcoatNormalMap:I,clearcoatRoughnessMap:sA,diffuseRoughness:re,diffuseRoughnessMap:IA,dispersion:Dt,retroreflection:Pt,iridescence:JA,iridescenceMap:QA,iridescenceThicknessMap:RA,sheen:xt,sheenColorMap:TA,sheenRoughnessMap:BA,specularMap:wA,specularColorMap:GA,specularIntensityMap:_A,transmission:lt,transmissionMap:T,thicknessMap:uA,gradientMap:SA,opaque:h.transparent===!1&&h.blending===Nr&&h.alphaToCoverage===!1,alphaMap:vA,alphaTest:ZA,alphaHash:YA,combine:h.combine,mapUv:EA&&p(h.map.channel),aoMapUv:yA&&p(h.aoMap.channel),lightMapUv:FA&&p(h.lightMap.channel),bumpMapUv:NA&&p(h.bumpMap.channel),normalMapUv:UA&&p(h.normalMap.channel),displacementMapUv:rt&&p(h.displacementMap.channel),emissiveMapUv:tt&&p(h.emissiveMap.channel),metalnessMapUv:ft&&p(h.metalnessMap.channel),roughnessMapUv:St&&p(h.roughnessMap.channel),anisotropyMapUv:Bt&&p(h.anisotropyMap.channel),clearcoatMapUv:R&&p(h.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:sA&&p(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:IA&&p(h.diffuseRoughnessMap.channel),iridescenceMapUv:QA&&p(h.iridescenceMap.channel),iridescenceThicknessMapUv:RA&&p(h.iridescenceThicknessMap.channel),sheenColorMapUv:TA&&p(h.sheenColorMap.channel),sheenRoughnessMapUv:BA&&p(h.sheenRoughnessMap.channel),specularMapUv:wA&&p(h.specularMap.channel),specularColorMapUv:GA&&p(h.specularColorMap.channel),specularIntensityMapUv:_A&&p(h.specularIntensityMap.channel),transmissionMapUv:T&&p(h.transmissionMap.channel),thicknessMapUv:uA&&p(h.thicknessMap.channel),alphaMapUv:vA&&p(h.alphaMap.channel),vertexTangents:!!eA.attributes.tangent&&(UA||Jt),vertexNormals:!!eA.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!eA.attributes.color&&eA.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!eA.attributes.uv&&(EA||vA),fog:!!P,useFog:h.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||eA.attributes.normal===void 0&&UA===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:DA,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:eA.attributes.position!==void 0,morphTargets:eA.morphAttributes.position!==void 0,morphNormals:eA.morphAttributes.normal!==void 0,morphColors:eA.morphAttributes.color!==void 0,morphTargetsCount:KA,morphTextureStride:WA,numSunLights:U.sun.length,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numSunLightShadows:U.sunShadowMap.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(HA=>HA.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:h.dithering,shadowMapEnabled:a.shadowMap.enabled&&N.length>0,shadowMapType:a.shadowMap.type,toneMapping:pA,decodeVideoTexture:EA&&h.map.isVideoTexture===!0&&Gt.getTransfer(h.map.colorSpace)===_t,decodeVideoTextureEmissive:tt&&h.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(h.emissiveMap.colorSpace)===_t,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===li,flipSided:h.side===an,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:et&&h.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&h.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return nt.vertexUv1s=u.has(1),nt.vertexUv2s=u.has(2),nt.vertexUv3s=u.has(3),u.clear(),nt}function J(h){const U=[];if(h.shaderID?U.push(h.shaderID):(U.push(h.customVertexShaderID),U.push(h.customFragmentShaderID)),h.defines!==void 0)for(const N in h.defines)U.push(N),U.push(h.defines[N]);return h.isRawShaderMaterial===!1&&(D(U,h),E(U,h)),U.push(h.customProgramCacheKey),U.join()}function D(h,U){h.push(U.precision),h.push(U.outputColorSpace),h.push(U.envMapMode),h.push(U.envMapPMREM),h.push(U.envMapMaxLod),h.push(U.envMapSize),h.push(U.mapUv),h.push(U.alphaMapUv),h.push(U.lightMapUv),h.push(U.aoMapUv),h.push(U.bumpMapUv),h.push(U.normalMapUv),h.push(U.displacementMapUv),h.push(U.emissiveMapUv),h.push(U.metalnessMapUv),h.push(U.roughnessMapUv),h.push(U.anisotropyMapUv),h.push(U.clearcoatMapUv),h.push(U.clearcoatNormalMapUv),h.push(U.clearcoatRoughnessMapUv),h.push(U.diffuseRoughnessMapUv),h.push(U.iridescenceMapUv),h.push(U.iridescenceThicknessMapUv),h.push(U.sheenColorMapUv),h.push(U.sheenRoughnessMapUv),h.push(U.specularMapUv),h.push(U.specularColorMapUv),h.push(U.specularIntensityMapUv),h.push(U.transmissionMapUv),h.push(U.thicknessMapUv),h.push(U.combine),h.push(U.fogExp2),h.push(U.sizeAttenuation),h.push(U.morphTargetsCount),h.push(U.numSunLights),h.push(U.numDirLights),h.push(U.numPointLights),h.push(U.numSpotLights),h.push(U.numSpotLightMaps),h.push(U.numHemiLights),h.push(U.numRectAreaLights),h.push(U.numSunLightShadows),h.push(U.numDirLightShadows),h.push(U.numPointLightShadows),h.push(U.numSpotLightShadows),h.push(U.numSpotLightShadowsWithMaps),h.push(U.numLightProbeGrids),h.push(U.shadowMapType),h.push(U.toneMapping),h.push(U.numClippingPlanes),h.push(U.numClipIntersection),h.push(U.depthPacking)}function E(h,U){C.disableAll(),U.instancing&&C.enable(0),U.instancingColor&&C.enable(1),U.instancingMorph&&C.enable(2),U.matcap&&C.enable(3),U.envMap&&C.enable(4),U.normalMapObjectSpace&&C.enable(5),U.normalMapTangentSpace&&C.enable(6),U.clearcoat&&C.enable(7),U.iridescence&&C.enable(8),U.alphaTest&&C.enable(9),U.vertexColors&&C.enable(10),U.vertexAlphas&&C.enable(11),U.vertexUv1s&&C.enable(12),U.vertexUv2s&&C.enable(13),U.vertexUv3s&&C.enable(14),U.vertexTangents&&C.enable(15),U.anisotropy&&C.enable(16),U.alphaHash&&C.enable(17),U.batching&&C.enable(18),U.dispersion&&C.enable(19),U.retroreflection&&C.enable(24),U.diffuseRoughness&&C.enable(25),U.batchingColor&&C.enable(20),U.gradientMap&&C.enable(21),U.packedNormalMap&&C.enable(22),U.vertexNormals&&C.enable(23),h.push(C.mask),C.disableAll(),U.fog&&C.enable(0),U.useFog&&C.enable(1),U.flatShading&&C.enable(2),U.logarithmicDepthBuffer&&C.enable(3),U.reversedDepthBuffer&&C.enable(4),U.skinning&&C.enable(5),U.morphTargets&&C.enable(6),U.morphNormals&&C.enable(7),U.morphColors&&C.enable(8),U.premultipliedAlpha&&C.enable(9),U.shadowMapEnabled&&C.enable(10),U.doubleSided&&C.enable(11),U.flipSided&&C.enable(12),U.useDepthPacking&&C.enable(13),U.dithering&&C.enable(14),U.transmission&&C.enable(15),U.sheen&&C.enable(16),U.opaque&&C.enable(17),U.pointsUvs&&C.enable(18),U.decodeVideoTexture&&C.enable(19),U.decodeVideoTextureEmissive&&C.enable(20),U.alphaToCoverage&&C.enable(21),U.numLightProbeGrids>0&&C.enable(22),U.hasPositionAttribute&&C.enable(23),h.push(C.mask)}function V(h){const U=m[h.type];let N;if(U){const G=ri[U];N=pI.clone(G.uniforms)}else N=h.uniforms;return N}function q(h,U){let N=Q.get(U);return N!==void 0?++N.usedTimes:(N=new $K(a,U,h,r),w.push(N),Q.set(U,N)),N}function K(h){if(--h.usedTimes===0){const U=w.indexOf(h);w[U]=w[w.length-1],w.pop(),Q.delete(h.cacheKey),h.destroy()}}function k(h){B.remove(h)}function y(){B.dispose()}return{getParameters:M,getProgramCacheKey:J,getUniforms:V,acquireProgram:q,releaseProgram:K,releaseShaderCache:k,programs:w,dispose:y}}function sv(){let a=new WeakMap;function A(C){return a.has(C)}function n(C){let B=a.get(C);return B===void 0&&(B={},a.set(C,B)),B}function s(C){a.delete(C)}function r(C,B,u){a.get(C)[B]=u}function l(){a=new WeakMap}return{has:A,get:n,remove:s,update:r,dispose:l}}function av(a,A){return a.groupOrder!==A.groupOrder?a.groupOrder-A.groupOrder:a.renderOrder!==A.renderOrder?a.renderOrder-A.renderOrder:a.material.id!==A.material.id?a.material.id-A.material.id:a.materialVariant!==A.materialVariant?a.materialVariant-A.materialVariant:a.z!==A.z?a.z-A.z:a.id-A.id}function fD(a,A){return a.groupOrder!==A.groupOrder?a.groupOrder-A.groupOrder:a.renderOrder!==A.renderOrder?a.renderOrder-A.renderOrder:a.z!==A.z?A.z-a.z:a.id-A.id}function QD(){const a=[];let A=0;const n=[],s=[],r=[];function l(){A=0,n.length=0,s.length=0,r.length=0}function C(m){let p=0;return m.isInstancedMesh&&(p+=2),m.isSkinnedMesh&&(p+=1),p}function B(m,p,M,J,D,E){let V=a[A];return V===void 0?(V={id:m.id,object:m,geometry:p,material:M,materialVariant:C(m),groupOrder:J,renderOrder:m.renderOrder,z:D,group:E},a[A]=V):(V.id=m.id,V.object=m,V.geometry=p,V.material=M,V.materialVariant=C(m),V.groupOrder=J,V.renderOrder=m.renderOrder,V.z=D,V.group=E),A++,V}function u(m,p,M,J,D,E,V){V.reversedDepth===!0&&(D=-D);const q=B(m,p,M,J,D,E);M.transmission>0?s.push(q):M.transparent===!0?r.push(q):n.push(q)}function w(m,p,M,J,D,E){const V=B(m,p,M,J,D,E);M.transmission>0?s.unshift(V):M.transparent===!0?r.unshift(V):n.unshift(V)}function Q(m,p){n.length>1&&n.sort(m||av),s.length>1&&s.sort(p||fD),r.length>1&&r.sort(p||fD)}function f(){for(let m=A,p=a.length;m<p;m++){const M=a[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:n,transmissive:s,transparent:r,init:l,push:u,unshift:w,finish:f,sort:Q}}function ov(){let a=new WeakMap;function A(s,r){const l=a.get(s);let C;return l===void 0?(C=new QD,a.set(s,[C])):r>=l.length?(C=new QD,l.push(C)):C=l[r],C}function n(){a=new WeakMap}return{get:A,dispose:n}}function rv(){const a={};return{get:function(A){if(a[A.id]!==void 0)return a[A.id];let n;switch(A.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Lt};break;case"SpotLight":n={position:new z,direction:new z,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":n={color:new Lt,position:new z,halfWidth:new z,halfHeight:new z};break}return a[A.id]=n,n}}}function lv(){const a={};return{get:function(A){if(a[A.id]!==void 0)return a[A.id];let n;switch(A.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bA};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bA};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bA,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[A.id]=n,n}}}let gv=0;function cv(a,A){return(A.castShadow?2:0)-(a.castShadow?2:0)+(A.map?1:0)-(a.map?1:0)}function Cv(a){const A=new rv,n=lv(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,l=new oe,C=new oe;function B(w){let Q=0,f=0,m=0,p=0,M=0,J=0,D=0,E=0,V=0,q=0,K=0,k=0,y=0,h=0,U=0,N=0;w.sort(cv);for(let Y=0,j=w.length;Y<j;Y++){const P=w[Y],eA=P.color,_=P.intensity,H=P.distance;let Z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===sa?Z=P.shadow.map.texture:Z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)Q+=eA.r*_,f+=eA.g*_,m+=eA.b*_;else if(P.isSunLight){const oA=A.get(P);if(oA.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const iA=P.shadow,cA=n.get(P);cA.shadowIntensity=iA.intensity,cA.shadowBias=iA.bias,cA.shadowNormalBias=iA.normalBias,cA.shadowRadius=iA.radius,cA.shadowMapSize.copy(iA.mapSize).multiply(iA.getFrameExtents()),s.sunShadow[M]=cA,s.sunShadowMap[M]=Z;const KA=iA.getViewportCount();for(let WA=0;WA<KA;WA++)s.sunShadowMatrix[J+WA]=iA.getMatrix(WA),s.sunShadowCascade[J+WA]=iA._cascadeData[WA];J+=KA,M++}s.sun[p]=oA,p++}else if(P.isDirectionalLight){const oA=A.get(P);if(oA.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const iA=P.shadow,cA=n.get(P);cA.shadowIntensity=iA.intensity,cA.shadowBias=iA.bias,cA.shadowNormalBias=iA.normalBias,cA.shadowRadius=iA.radius,cA.shadowMapSize=iA.mapSize,s.directionalShadow[D]=cA,s.directionalShadowMap[D]=Z,s.directionalShadowMatrix[D]=P.shadow.matrix,k++}s.directional[D]=oA,D++}else if(P.isSpotLight){const oA=A.get(P);oA.position.setFromMatrixPosition(P.matrixWorld),oA.color.copy(eA).multiplyScalar(_),oA.distance=H,oA.coneCos=Math.cos(P.angle),oA.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),oA.decay=P.decay,s.spot[V]=oA;const iA=P.shadow;if(P.map&&(s.spotLightMap[U]=P.map,U++,iA.updateMatrices(P),P.castShadow&&N++),s.spotLightMatrix[V]=iA.matrix,P.castShadow){const cA=n.get(P);cA.shadowIntensity=iA.intensity,cA.shadowBias=iA.bias,cA.shadowNormalBias=iA.normalBias,cA.shadowRadius=iA.radius,cA.shadowMapSize=iA.mapSize,s.spotShadow[V]=cA,s.spotShadowMap[V]=Z,h++}V++}else if(P.isRectAreaLight){const oA=A.get(P);oA.color.copy(eA).multiplyScalar(_),oA.halfWidth.set(P.width*.5,0,0),oA.halfHeight.set(0,P.height*.5,0),s.rectArea[q]=oA,q++}else if(P.isPointLight){const oA=A.get(P);if(oA.color.copy(P.color).multiplyScalar(P.intensity),oA.distance=P.distance,oA.decay=P.decay,P.castShadow){const iA=P.shadow,cA=n.get(P);cA.shadowIntensity=iA.intensity,cA.shadowBias=iA.bias,cA.shadowNormalBias=iA.normalBias,cA.shadowRadius=iA.radius,cA.shadowMapSize=iA.mapSize,cA.shadowCameraNear=iA.camera.near,cA.shadowCameraFar=iA.camera.far,s.pointShadow[E]=cA,s.pointShadowMap[E]=Z,s.pointShadowMatrix[E]=P.shadow.matrix,y++}s.point[E]=oA,E++}else if(P.isHemisphereLight){const oA=A.get(P);oA.skyColor.copy(P.color).multiplyScalar(_),oA.groundColor.copy(P.groundColor).multiplyScalar(_),s.hemi[K]=oA,K++}}q>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zA.LTC_FLOAT_1,s.rectAreaLTC2=zA.LTC_FLOAT_2):(s.rectAreaLTC1=zA.LTC_HALF_1,s.rectAreaLTC2=zA.LTC_HALF_2)),s.ambient[0]=Q,s.ambient[1]=f,s.ambient[2]=m;const G=s.hash;(G.sunLength!==p||G.directionalLength!==D||G.pointLength!==E||G.spotLength!==V||G.rectAreaLength!==q||G.hemiLength!==K||G.numSunShadows!==M||G.numDirectionalShadows!==k||G.numPointShadows!==y||G.numSpotShadows!==h||G.numSpotMaps!==U)&&(s.sun.length=p,s.directional.length=D,s.spot.length=V,s.rectArea.length=q,s.point.length=E,s.hemi.length=K,s.sunShadow.length=M,s.sunShadowMap.length=M,s.sunShadowMatrix.length=J,s.sunShadowCascade.length=J,s.directionalShadow.length=k,s.directionalShadowMap.length=k,s.directionalShadowMatrix.length=k,s.pointShadow.length=y,s.pointShadowMap.length=y,s.pointShadowMatrix.length=y,s.spotShadow.length=h,s.spotShadowMap.length=h,s.spotLightMatrix.length=h+U-N,s.spotLightMap.length=U,s.numSpotLightShadowsWithMaps=N,G.sunLength=p,G.directionalLength=D,G.pointLength=E,G.spotLength=V,G.rectAreaLength=q,G.hemiLength=K,G.numSunShadows=M,G.numDirectionalShadows=k,G.numPointShadows=y,G.numSpotShadows=h,G.numSpotMaps=U,s.version=gv++)}function u(w,Q){let f=0,m=0,p=0,M=0,J=0,D=0;const E=Q.matrixWorldInverse;for(let V=0,q=w.length;V<q;V++){const K=w[V];if(K.isSunLight){const k=s.sun[f];k.direction.setFromMatrixPosition(K.matrixWorld),k.direction.transformDirection(E),f++}else if(K.isDirectionalLight){const k=s.directional[m];k.direction.setFromMatrixPosition(K.matrixWorld),r.setFromMatrixPosition(K.target.matrixWorld),k.direction.sub(r),k.direction.transformDirection(E),m++}else if(K.isSpotLight){const k=s.spot[M];k.position.setFromMatrixPosition(K.matrixWorld),k.position.applyMatrix4(E),k.direction.setFromMatrixPosition(K.matrixWorld),r.setFromMatrixPosition(K.target.matrixWorld),k.direction.sub(r),k.direction.transformDirection(E),M++}else if(K.isRectAreaLight){const k=s.rectArea[J];k.position.setFromMatrixPosition(K.matrixWorld),k.position.applyMatrix4(E),C.identity(),l.copy(K.matrixWorld),l.premultiply(E),C.extractRotation(l),k.halfWidth.set(K.width*.5,0,0),k.halfHeight.set(0,K.height*.5,0),k.halfWidth.applyMatrix4(C),k.halfHeight.applyMatrix4(C),J++}else if(K.isPointLight){const k=s.point[p];k.position.setFromMatrixPosition(K.matrixWorld),k.position.applyMatrix4(E),p++}else if(K.isHemisphereLight){const k=s.hemi[D];k.direction.setFromMatrixPosition(K.matrixWorld),k.direction.transformDirection(E),D++}}}return{setup:B,setupView:u,state:s}}function hD(a){const A=new Cv(a),n=[],s=[],r=[];function l(f){Q.camera=f,n.length=0,s.length=0,r.length=0}function C(f){f.isLightProbeGrid?r.push(f):n.push(f)}function B(f){s.push(f)}function u(){A.setup(n),r.sort((f,m)=>f.priority-m.priority||f.id-m.id)}function w(f){A.setupView(n,f)}const Q={lightsArray:n,shadowsArray:s,lightProbeGridArray:r,camera:null,lights:A,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:Q,setupLights:u,setupLightsView:w,pushLight:C,pushShadow:B}}function Bv(a){let A=new WeakMap;function n(r,l=0){const C=A.get(r);let B;return C===void 0?(B=new hD(a),A.set(r,[B])):l>=C.length?(B=new hD(a),C.push(B)):B=C[l],B}function s(){A=new WeakMap}return{get:n,dispose:s}}const uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`,fv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Qv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],mD=new oe,kr=new z,Ku=new z;function hv(a,A,n){let s=new Wr;const r=new bA,l=new bA,C=new ae,B=new SI,u=new FI,w={},Q=n.maxTextureSize,f={[na]:an,[an]:na,[li]:li},m=new oa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bA},radius:{value:4}},vertexShader:uv,fragmentShader:wv}),p=m.clone();p.defines.HORIZONTAL_PASS=1;const M=new dn;M.setAttribute("position",new Us(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const J=new Zi(M,m),D=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hg;let E=this.type;this.render=function(y,h,U){if(D.enabled===!1||D.autoUpdate===!1&&D.needsUpdate===!1||y.length===0)return;this.type===RM&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hg);const N=a.getRenderTarget(),G=a.getActiveCubeFace(),Y=a.getActiveMipmapLevel(),j=a.state;j.setBlending(Do),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const P=E!==this.type;P&&h.traverse(function(eA){eA.material&&(Array.isArray(eA.material)?eA.material.forEach(_=>_.needsUpdate=!0):eA.material.needsUpdate=!0)});for(let eA=0,_=y.length;eA<_;eA++){const H=y[eA],Z=H.shadow;if(Z===void 0){ht("WebGLShadowMap:",H,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);const oA=Z.getFrameExtents();r.multiply(oA),l.copy(Z.mapSize),(r.x>Q||r.y>Q)&&(r.x>Q&&(l.x=Math.floor(Q/oA.x),r.x=l.x*oA.x,Z.mapSize.x=l.x),r.y>Q&&(l.y=Math.floor(Q/oA.y),r.y=l.y*oA.y,Z.mapSize.y=l.y));const iA=a.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=iA,Z.map===null||P===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Rr){if(H.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new ci(r.x,r.y,{format:sa,type:Bi,minFilter:nn,magFilter:nn,generateMipmaps:!1}),Z.map.texture.name=H.name+".shadowMap",Z.map.depthTexture=new Io(r.x,r.y,xn),Z.map.depthTexture.name=H.name+".shadowMapDepth",Z.map.depthTexture.format=Yi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=fe,Z.map.depthTexture.magFilter=fe}else H.isPointLight?(Z.map=new Pw(r.x),Z.map.depthTexture=new UE(r.x,Ci)):(Z.map=new ci(r.x,r.y),Z.map.depthTexture=new Io(r.x,r.y,Ci)),Z.map.depthTexture.name=H.name+".shadowMap",Z.map.depthTexture.format=Yi,this.type===Hg?(Z.map.depthTexture.compareFunction=iA?lE:rE,Z.map.depthTexture.minFilter=nn,Z.map.depthTexture.magFilter=nn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=fe,Z.map.depthTexture.magFilter=fe);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);const cA=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();H.isPointLight!==!0&&Z.updateMatrices(H,U);const KA=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:U.layers;for(let WA=0;WA<cA;WA++){const Ct=Z.getCamera(WA);if(H.isPointLight){const b=Z.camera,tA=Z.matrix,mA=H.distance||b.far;mA!==b.far&&(b.far=mA,b.updateProjectionMatrix()),kr.setFromMatrixPosition(H.matrixWorld),b.position.copy(kr),Ku.copy(b.position),Ku.add(fv[WA]),b.up.copy(Qv[WA]),b.lookAt(Ku),b.updateMatrixWorld(),tA.makeTranslation(-kr.x,-kr.y,-kr.z),mD.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(mD,b.coordinateSystem,b.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)a.setRenderTarget(Z.map,WA),a.clear();else{WA===0&&(a.setRenderTarget(Z.map),a.clear());const b=Z.getViewport(WA);C.set(l.x*b.x,l.y*b.y,l.x*b.z,l.y*b.w),j.viewport(C)}s=Z.getFrustum(WA),K(h,U,Ct,H,KA,this.type)}Z.isPointLightShadow!==!0&&this.type===Rr&&V(Z,U),Z.needsUpdate=!1}E=this.type,D.needsUpdate=!1,a.setRenderTarget(N,G,Y)};function V(y,h){const U=A.update(J);m.defines.VSM_SAMPLES!==y.blurSamples&&(m.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new ci(r.x,r.y,{format:sa,type:Bi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),m.uniforms.shadow_pass.value=y.map.depthTexture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,a.setRenderTarget(y.mapPass),a.clear(),a.renderBufferDirect(h,null,U,m,J,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,a.setRenderTarget(y.map),a.clear(),a.renderBufferDirect(h,null,U,p,J,null)}function q(y,h,U,N){let G=null;const Y=U.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(Y!==void 0)G=Y;else if(G=U.isPointLight===!0?u:B,a.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){const j=G.uuid,P=h.uuid;let eA=w[j];eA===void 0&&(eA={},w[j]=eA);let _=eA[P];_===void 0&&(_=G.clone(),eA[P]=_,h.addEventListener("dispose",k)),G=_}if(G.visible=h.visible,G.wireframe=h.wireframe,N===Rr?G.side=h.shadowSide!==null?h.shadowSide:h.side:G.side=h.shadowSide!==null?h.shadowSide:f[h.side],G.alphaMap=h.alphaMap,G.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,G.map=h.map,G.clipShadows=h.clipShadows,G.clippingPlanes=h.clippingPlanes,G.clipIntersection=h.clipIntersection,G.displacementMap=h.displacementMap,G.displacementScale=h.displacementScale,G.displacementBias=h.displacementBias,G.wireframeLinewidth=h.wireframeLinewidth,G.linewidth=h.linewidth,U.isPointLight===!0&&G.isMeshDistanceMaterial===!0){const j=a.properties.get(G);j.light=U}return G}function K(y,h,U,N,G,Y){if(y.visible===!1)return;if(y.layers.test(G)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&Y===Rr)&&(!y.frustumCulled||y.intersectsFrustum(s))){y.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,y.matrixWorld);const eA=A.update(y),_=y.material;if(Array.isArray(_)){const H=eA.groups;for(let Z=0,oA=H.length;Z<oA;Z++){const iA=H[Z],cA=_[iA.materialIndex];if(cA&&cA.visible){const KA=q(y,cA,N,Y);y.onBeforeShadow(a,y,h,U,eA,KA,iA),a.renderBufferDirect(U,null,eA,KA,y,iA),y.onAfterShadow(a,y,h,U,eA,KA,iA)}}}else if(_.visible){const H=q(y,_,N,Y);y.onBeforeShadow(a,y,h,U,eA,H,null),a.renderBufferDirect(U,null,eA,H,y,null),y.onAfterShadow(a,y,h,U,eA,H,null)}}const P=y.children;for(let eA=0,_=P.length;eA<_;eA++)K(P[eA],h,U,N,G,Y)}function k(y){y.target.removeEventListener("dispose",k);for(const U in w){const N=w[U],G=y.target.uuid;G in N&&(N[G].dispose(),delete N[G])}}}function mv(a,A){function n(){let T=!1;const uA=new ae;let SA=null;const vA=new ae(0,0,0,0);return{setMask:function(ZA){SA!==ZA&&!T&&(a.colorMask(ZA,ZA,ZA,ZA),SA=ZA)},setLocked:function(ZA){T=ZA},setClear:function(ZA,YA,et,pA,gt){gt===!0&&(ZA*=pA,YA*=pA,et*=pA),uA.set(ZA,YA,et,pA),vA.equals(uA)===!1&&(a.clearColor(ZA,YA,et,pA),vA.copy(uA))},reset:function(){T=!1,SA=null,vA.set(-1,0,0,0)}}}function s(){let T=!1,uA=!1,SA=null,vA=null,ZA=null;return{setReversed:function(YA){if(uA!==YA){const et=A.get("EXT_clip_control");YA?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),uA=YA;const pA=ZA;ZA=null,this.setClear(pA)}},getReversed:function(){return uA},setTest:function(YA){YA?DA(a.DEPTH_TEST):qA(a.DEPTH_TEST)},setMask:function(YA){SA!==YA&&!T&&(a.depthMask(YA),SA=YA)},setFunc:function(YA){if(uA&&(YA=fU[YA]),vA!==YA){switch(YA){case bu:a.depthFunc(a.NEVER);break;case qu:a.depthFunc(a.ALWAYS);break;case ku:a.depthFunc(a.LESS);break;case Zr:a.depthFunc(a.LEQUAL);break;case Ru:a.depthFunc(a.EQUAL);break;case Gu:a.depthFunc(a.GEQUAL);break;case Lu:a.depthFunc(a.GREATER);break;case Nu:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}vA=YA}},setLocked:function(YA){T=YA},setClear:function(YA){ZA!==YA&&(ZA=YA,uA&&(YA=1-YA),a.clearDepth(YA))},reset:function(){T=!1,SA=null,vA=null,ZA=null,uA=!1}}}function r(){let T=!1,uA=null,SA=null,vA=null,ZA=null,YA=null,et=null,pA=null,gt=null;return{setTest:function(nt){T||(nt?DA(a.STENCIL_TEST):qA(a.STENCIL_TEST))},setMask:function(nt){uA!==nt&&!T&&(a.stencilMask(nt),uA=nt)},setFunc:function(nt,HA,Mt){(SA!==nt||vA!==HA||ZA!==Mt)&&(a.stencilFunc(nt,HA,Mt),SA=nt,vA=HA,ZA=Mt)},setOp:function(nt,HA,Mt){(YA!==nt||et!==HA||pA!==Mt)&&(a.stencilOp(nt,HA,Mt),YA=nt,et=HA,pA=Mt)},setLocked:function(nt){T=nt},setClear:function(nt){gt!==nt&&(a.clearStencil(nt),gt=nt)},reset:function(){T=!1,uA=null,SA=null,vA=null,ZA=null,YA=null,et=null,pA=null,gt=null}}}const l=new n,C=new s,B=new r;let u={};const w=new WeakMap;let Q={},f={},m={},p=new WeakMap,M=[],J=null,D=!1,E=null,V=null,q=null,K=null,k=null,y=null,h=null,U=new Lt(0,0,0),N=0,G=!1,Y=null,j=null,P=null,eA=null,_=null;const H=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,oA=0;const iA=a.getParameter(a.VERSION);iA.indexOf("WebGL")!==-1?(oA=parseFloat(/^WebGL (\d)/.exec(iA)[1]),Z=oA>=1):iA.indexOf("OpenGL ES")!==-1&&(oA=parseFloat(/^OpenGL ES (\d)/.exec(iA)[1]),Z=oA>=2);let cA=null,KA={};const WA=a.getParameter(a.SCISSOR_BOX),Ct=a.getParameter(a.VIEWPORT),b=new ae().fromArray(WA),tA=new ae().fromArray(Ct);function mA(T,uA,SA,vA){const ZA=new Uint8Array(4),YA=a.createTexture();a.bindTexture(T,YA),a.texParameteri(T,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(T,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let et=0;et<SA;et++)T===a.TEXTURE_3D||T===a.TEXTURE_2D_ARRAY?a.texImage3D(uA,0,a.RGBA,1,1,vA,0,a.RGBA,a.UNSIGNED_BYTE,ZA):a.texImage2D(uA+et,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ZA);return YA}const MA={};MA[a.TEXTURE_2D]=mA(a.TEXTURE_2D,a.TEXTURE_2D,1),MA[a.TEXTURE_CUBE_MAP]=mA(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),MA[a.TEXTURE_2D_ARRAY]=mA(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),MA[a.TEXTURE_3D]=mA(a.TEXTURE_3D,a.TEXTURE_3D,1,1),l.setClear(0,0,0,1),C.setClear(1),B.setClear(0),DA(a.DEPTH_TEST),C.setFunc(Zr),UA(!1),rt(Bd),DA(a.CULL_FACE),FA(Do);function DA(T){Q[T]!==!0&&(a.enable(T),Q[T]=!0)}function qA(T){Q[T]!==!1&&(a.disable(T),Q[T]=!1)}function at(T,uA){return T===a.FRAMEBUFFER?m[a.DRAW_FRAMEBUFFER]===uA&&m[a.READ_FRAMEBUFFER]===uA?!1:(a.bindFramebuffer(a.FRAMEBUFFER,uA),m[a.DRAW_FRAMEBUFFER]=uA,m[a.READ_FRAMEBUFFER]=uA,!0):m[T]===uA?!1:(a.bindFramebuffer(T,uA),m[T]=uA,!0)}function EA(T){return T===a.FRAMEBUFFER&&(T=a.DRAW_FRAMEBUFFER),m[T]||null}function kA(T,uA){let SA=M,vA=!1;if(T){SA=p.get(uA),SA===void 0&&(SA=[],p.set(uA,SA));const ZA=T.textures;if(SA.length!==ZA.length||SA[0]!==a.COLOR_ATTACHMENT0){for(let YA=0,et=ZA.length;YA<et;YA++)SA[YA]=a.COLOR_ATTACHMENT0+YA;SA.length=ZA.length,vA=!0}}else SA[0]!==a.BACK&&(SA[0]=a.BACK,vA=!0);vA&&a.drawBuffers(SA)}function dt(T){return J!==T?(a.useProgram(T),J=T,!0):!1}const dA={[fo]:a.FUNC_ADD,[LM]:a.FUNC_SUBTRACT,[NM]:a.FUNC_REVERSE_SUBTRACT};dA[TM]=a.MIN,dA[YM]=a.MAX;const yA={[ZM]:a.ZERO,[PM]:a.ONE,[xM]:a.SRC_COLOR,[PD]:a.SRC_ALPHA,[jM]:a.SRC_ALPHA_SATURATE,[zM]:a.DST_COLOR,[OM]:a.DST_ALPHA,[WM]:a.ONE_MINUS_SRC_COLOR,[xD]:a.ONE_MINUS_SRC_ALPHA,[XM]:a.ONE_MINUS_DST_COLOR,[HM]:a.ONE_MINUS_DST_ALPHA,[_M]:a.CONSTANT_COLOR,[$M]:a.ONE_MINUS_CONSTANT_COLOR,[AU]:a.CONSTANT_ALPHA,[tU]:a.ONE_MINUS_CONSTANT_ALPHA};function FA(T,uA,SA,vA,ZA,YA,et,pA,gt,nt){if(T===Do){D===!0&&(qA(a.BLEND),D=!1);return}if(D===!1&&(DA(a.BLEND),D=!0),T!==GM){if(T!==E||nt!==G){if((V!==fo||k!==fo)&&(a.blendEquation(a.FUNC_ADD),V=fo,k=fo),nt)switch(T){case Nr:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Vu:a.blendFunc(a.ONE,a.ONE);break;case ud:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case wd:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Yt("WebGLState: Invalid blending: ",T);break}else switch(T){case Nr:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Vu:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case ud:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wd:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",T);break}q=null,K=null,y=null,h=null,U.set(0,0,0),N=0,E=T,G=nt}return}ZA=ZA||uA,YA=YA||SA,et=et||vA,(uA!==V||ZA!==k)&&(a.blendEquationSeparate(dA[uA],dA[ZA]),V=uA,k=ZA),(SA!==q||vA!==K||YA!==y||et!==h)&&(a.blendFuncSeparate(yA[SA],yA[vA],yA[YA],yA[et]),q=SA,K=vA,y=YA,h=et),(pA.equals(U)===!1||gt!==N)&&(a.blendColor(pA.r,pA.g,pA.b,gt),U.copy(pA),N=gt),E=T,G=!1}function NA(T,uA){T.side===li?qA(a.CULL_FACE):DA(a.CULL_FACE);let SA=T.side===an;uA&&(SA=!SA),UA(SA),T.blending===Nr&&T.transparent===!1?FA(Do):FA(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),C.setFunc(T.depthFunc),C.setTest(T.depthTest),C.setMask(T.depthWrite),l.setMask(T.colorWrite);const vA=T.stencilWrite;B.setTest(vA),vA&&(B.setMask(T.stencilWriteMask),B.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),B.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ft(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?DA(a.SAMPLE_ALPHA_TO_COVERAGE):qA(a.SAMPLE_ALPHA_TO_COVERAGE)}function UA(T){Y!==T&&(T?a.frontFace(a.CW):a.frontFace(a.CCW),Y=T)}function rt(T){T!==qM?(DA(a.CULL_FACE),T!==j&&(T===Bd?a.cullFace(a.BACK):T===kM?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):qA(a.CULL_FACE),j=T}function tt(T){T!==P&&(Z&&a.lineWidth(T),P=T)}function ft(T,uA,SA){T?(DA(a.POLYGON_OFFSET_FILL),(eA!==uA||_!==SA)&&(eA=uA,_=SA,C.getReversed()&&(uA=-uA,SA=-SA),a.polygonOffset(uA,SA))):qA(a.POLYGON_OFFSET_FILL)}function St(T){T?DA(a.SCISSOR_TEST):qA(a.SCISSOR_TEST)}function Jt(T){T===void 0&&(T=a.TEXTURE0+H-1),cA!==T&&(a.activeTexture(T),cA=T)}function x(T,uA,SA){SA===void 0&&(cA===null?SA=a.TEXTURE0+H-1:SA=cA);let vA=KA[SA];vA===void 0&&(vA={type:void 0,texture:void 0},KA[SA]=vA),(vA.type!==T||vA.texture!==uA)&&(cA!==SA&&(a.activeTexture(SA),cA=SA),a.bindTexture(T,uA||MA[T]),vA.type=T,vA.texture=uA)}function re(){const T=KA[cA];T!==void 0&&T.type!==void 0&&(a.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Dt(){try{a.compressedTexImage2D(...arguments)}catch(T){Yt("WebGLState:",T)}}function Pt(){try{a.compressedTexImage3D(...arguments)}catch(T){Yt("WebGLState:",T)}}function JA(){try{a.texSubImage2D(...arguments)}catch(T){Yt("WebGLState:",T)}}function xt(){try{a.texSubImage3D(...arguments)}catch(T){Yt("WebGLState:",T)}}function lt(){try{a.compressedTexSubImage2D(...arguments)}catch(T){Yt("WebGLState:",T)}}function Bt(){try{a.compressedTexSubImage3D(...arguments)}catch(T){Yt("WebGLState:",T)}}function R(){try{a.texStorage2D(...arguments)}catch(T){Yt("WebGLState:",T)}}function I(){try{a.texStorage3D(...arguments)}catch(T){Yt("WebGLState:",T)}}function sA(){try{a.texImage2D(...arguments)}catch(T){Yt("WebGLState:",T)}}function IA(){try{a.texImage3D(...arguments)}catch(T){Yt("WebGLState:",T)}}function QA(T){return f[T]!==void 0?f[T]:a.getParameter(T)}function RA(T,uA){f[T]!==uA&&(a.pixelStorei(T,uA),f[T]=uA)}function TA(T){b.equals(T)===!1&&(a.scissor(T.x,T.y,T.z,T.w),b.copy(T))}function BA(T){tA.equals(T)===!1&&(a.viewport(T.x,T.y,T.z,T.w),tA.copy(T))}function wA(T,uA){let SA=w.get(uA);SA===void 0&&(SA=new WeakMap,w.set(uA,SA));let vA=SA.get(T);vA===void 0&&(vA=a.getUniformBlockIndex(uA,T.name),a.uniformBlockBinding(uA,vA,vA),SA.set(T,vA))}function GA(T,uA,SA){const ZA=w.get(uA).get(T);u[ZA]!==SA&&(a.bindBufferBase(a.UNIFORM_BUFFER,ZA,SA),u[ZA]=SA)}function _A(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),C.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),Q={},f={},cA=null,KA={},m={},u={},p=new WeakMap,M=[],J=null,D=!1,E=null,V=null,q=null,K=null,k=null,y=null,h=null,U=new Lt(0,0,0),N=0,G=!1,Y=null,j=null,P=null,eA=null,_=null,b.set(0,0,a.canvas.width,a.canvas.height),tA.set(0,0,a.canvas.width,a.canvas.height),l.reset(),C.reset(),B.reset()}return{buffers:{color:l,depth:C,stencil:B},enable:DA,disable:qA,bindFramebuffer:at,getBoundFramebuffer:EA,drawBuffers:kA,useProgram:dt,setBlending:FA,setMaterial:NA,setFlipSided:UA,setCullFace:rt,setLineWidth:tt,setPolygonOffset:ft,setScissorTest:St,activeTexture:Jt,bindTexture:x,unbindTexture:re,compressedTexImage2D:Dt,compressedTexImage3D:Pt,texImage2D:sA,texImage3D:IA,pixelStorei:RA,getParameter:QA,updateUBOMapping:wA,uniformBlockBinding:GA,texStorage2D:R,texStorage3D:I,texSubImage2D:JA,texSubImage3D:xt,compressedTexSubImage2D:lt,compressedTexSubImage3D:Bt,scissor:TA,viewport:BA,reset:_A}}function dv(a,A,n,s,r,l,C){const B=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),w=new bA,Q=new WeakMap,f=new Set;let m;const p=new WeakMap,M=new Set,J=new FinalizationRegistry(R=>M.delete(R));let D=!1;try{D=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(R,I){return D?new OffscreenCanvas(R,I):ac("canvas")}function V(R,I,sA){let IA=1;const QA=Bt(R);if((QA.width>sA||QA.height>sA)&&(IA=sA/Math.max(QA.width,QA.height)),IA<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const RA=Math.floor(IA*QA.width),TA=Math.floor(IA*QA.height);m===void 0&&(m=E(RA,TA));const BA=I?E(RA,TA):m;return BA.width=RA,BA.height=TA,BA.getContext("2d").drawImage(R,0,0,RA,TA),ht("WebGLRenderer: Texture has been resized from ("+QA.width+"x"+QA.height+") to ("+RA+"x"+TA+")."),BA}else return"data"in R&&ht("WebGLRenderer: Image in DataTexture is too big ("+QA.width+"x"+QA.height+")."),R;return R}function q(R){return R.type===xn&&(A.has("OES_texture_float_linear")===!1||A.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function K(R){a.generateMipmap(R)}function k(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(R,I,sA,IA,QA,RA=!1){if(R!==null){if(a[R]!==void 0)return a[R];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let TA;IA&&(TA=A.get("EXT_texture_norm16"),TA||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let BA=I;if(I===a.RED&&(sA===a.FLOAT&&(BA=a.R32F),sA===a.HALF_FLOAT&&(BA=a.R16F),sA===a.UNSIGNED_BYTE&&(BA=a.R8),sA===a.UNSIGNED_SHORT&&TA&&(BA=TA.R16_EXT),sA===a.SHORT&&TA&&(BA=TA.R16_SNORM_EXT)),I===a.RED_INTEGER&&(sA===a.UNSIGNED_BYTE&&(BA=a.R8UI),sA===a.UNSIGNED_SHORT&&(BA=a.R16UI),sA===a.UNSIGNED_INT&&(BA=a.R32UI),sA===a.BYTE&&(BA=a.R8I),sA===a.SHORT&&(BA=a.R16I),sA===a.INT&&(BA=a.R32I)),I===a.RG&&(sA===a.FLOAT&&(BA=a.RG32F),sA===a.HALF_FLOAT&&(BA=a.RG16F),sA===a.UNSIGNED_BYTE&&(BA=a.RG8),sA===a.UNSIGNED_SHORT&&TA&&(BA=TA.RG16_EXT),sA===a.SHORT&&TA&&(BA=TA.RG16_SNORM_EXT)),I===a.RG_INTEGER&&(sA===a.UNSIGNED_BYTE&&(BA=a.RG8UI),sA===a.UNSIGNED_SHORT&&(BA=a.RG16UI),sA===a.UNSIGNED_INT&&(BA=a.RG32UI),sA===a.BYTE&&(BA=a.RG8I),sA===a.SHORT&&(BA=a.RG16I),sA===a.INT&&(BA=a.RG32I)),I===a.RGB_INTEGER&&(sA===a.UNSIGNED_BYTE&&(BA=a.RGB8UI),sA===a.UNSIGNED_SHORT&&(BA=a.RGB16UI),sA===a.UNSIGNED_INT&&(BA=a.RGB32UI),sA===a.BYTE&&(BA=a.RGB8I),sA===a.SHORT&&(BA=a.RGB16I),sA===a.INT&&(BA=a.RGB32I)),I===a.RGBA_INTEGER&&(sA===a.UNSIGNED_BYTE&&(BA=a.RGBA8UI),sA===a.UNSIGNED_SHORT&&(BA=a.RGBA16UI),sA===a.UNSIGNED_INT&&(BA=a.RGBA32UI),sA===a.BYTE&&(BA=a.RGBA8I),sA===a.SHORT&&(BA=a.RGBA16I),sA===a.INT&&(BA=a.RGBA32I)),I===a.RGB&&(sA===a.UNSIGNED_SHORT&&TA&&(BA=TA.RGB16_EXT),sA===a.SHORT&&TA&&(BA=TA.RGB16_SNORM_EXT),sA===a.UNSIGNED_INT_5_9_9_9_REV&&(BA=a.RGB9_E5),sA===a.UNSIGNED_INT_10F_11F_11F_REV&&(BA=a.R11F_G11F_B10F)),I===a.RGBA){const wA=RA?sc:Gt.getTransfer(QA);sA===a.FLOAT&&(BA=a.RGBA32F),sA===a.HALF_FLOAT&&(BA=a.RGBA16F),sA===a.UNSIGNED_BYTE&&(BA=wA===_t?a.SRGB8_ALPHA8:a.RGBA8),sA===a.UNSIGNED_SHORT&&TA&&(BA=TA.RGBA16_EXT),sA===a.SHORT&&TA&&(BA=TA.RGBA16_SNORM_EXT),sA===a.UNSIGNED_SHORT_4_4_4_4&&(BA=a.RGBA4),sA===a.UNSIGNED_SHORT_5_5_5_1&&(BA=a.RGB5_A1)}return(BA===a.R16F||BA===a.R32F||BA===a.RG16F||BA===a.RG32F||BA===a.RGBA16F||BA===a.RGBA32F)&&A.get("EXT_color_buffer_float"),BA}function h(R,I){let sA;return R?I===null||I===Ci||I===Uo?sA=a.DEPTH24_STENCIL8:I===xn?sA=a.DEPTH32F_STENCIL8:I===Pr&&(sA=a.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Ci||I===Uo?sA=a.DEPTH_COMPONENT24:I===xn?sA=a.DEPTH_COMPONENT32F:I===Pr&&(sA=a.DEPTH_COMPONENT16),sA}function U(R,I){return q(R)===!0||R.isFramebufferTexture&&R.minFilter!==fe&&R.minFilter!==nn?Math.log2(Math.max(I.width,I.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?I.mipmaps.length:1}function N(R){const I=new WeakRef(R);s.get(R).__ref=I,M.add(I),J.register(R,I,I)}function G(R){const I=s.get(R).__ref;I!==void 0&&(M.delete(I),J.unregister(I))}function Y(R){P(R.target)}function j(R){eA(R.target)}function P(R){R.removeEventListener("dispose",Y),G(R),H(R),R.isVideoTexture&&Q.delete(R),R.isHTMLTexture&&f.delete(R)}function eA(R){R.removeEventListener("dispose",j),G(R),oA(R)}function _(){for(const R of M){const I=R.deref();I!==void 0&&(I.isRenderTarget===!0?eA(I):P(I))}M.clear(),f.clear()}function H(R){const I=s.get(R);if(I.__webglInit===void 0)return;const sA=R.source,IA=p.get(sA);if(IA){const QA=IA[I.__cacheKey];QA.usedTimes--,QA.usedTimes===0&&Z(R),Object.keys(IA).length===0&&p.delete(sA)}s.remove(R)}function Z(R){const I=s.get(R);a.deleteTexture(I.__webglTexture);const sA=R.source,IA=p.get(sA);delete IA[I.__cacheKey],C.memory.textures--}function oA(R){const I=s.get(R);I.__depthDisposeCallback&&I.__depthDisposeCallback();const sA=R.depthTexture;if(sA&&sA.renderTarget===R&&P(sA),R.isWebGLCubeRenderTarget)for(let QA=0;QA<6;QA++){if(Array.isArray(I.__webglFramebuffer[QA]))for(let RA=0;RA<I.__webglFramebuffer[QA].length;RA++)a.deleteFramebuffer(I.__webglFramebuffer[QA][RA]);else a.deleteFramebuffer(I.__webglFramebuffer[QA]);I.__webglDepthbuffer&&a.deleteRenderbuffer(I.__webglDepthbuffer[QA])}else{if(Array.isArray(I.__webglFramebuffer))for(let QA=0;QA<I.__webglFramebuffer.length;QA++)a.deleteFramebuffer(I.__webglFramebuffer[QA]);else a.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&a.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&a.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let QA=0;QA<I.__webglColorRenderbuffer.length;QA++)I.__webglColorRenderbuffer[QA]&&a.deleteRenderbuffer(I.__webglColorRenderbuffer[QA]);I.__webglDepthRenderbuffer&&a.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const IA=R.textures;for(let QA=0,RA=IA.length;QA<RA;QA++){const TA=s.get(IA[QA]);TA.__webglTexture&&(a.deleteTexture(TA.__webglTexture),C.memory.textures--),s.remove(IA[QA])}s.remove(R)}let iA=0;function cA(){iA=0}function KA(){return iA}function WA(R){iA=R}function Ct(){const R=iA;return R>=r.maxTextures&&ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),iA+=1,R}function b(R){const I=[];return I.push(R.wrapS),I.push(R.wrapT),I.push(R.wrapR||0),I.push(R.magFilter),I.push(R.minFilter),I.push(R.anisotropy),I.push(R.internalFormat),I.push(R.format),I.push(R.type),I.push(R.generateMipmaps),I.push(R.mipmapsAutoUpdate),I.push(R.premultiplyAlpha),I.push(R.flipY),I.push(R.unpackAlignment),I.push(R.colorSpace),I.join()}function tA(R,I){const sA=s.get(R);if(R.isVideoTexture&&xt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&sA.__version!==R.version){const IA=R.image;if(IA===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(IA.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{FA(sA,R,I);return}}else R.isExternalTexture&&(sA.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(a.TEXTURE_2D,sA.__webglTexture,a.TEXTURE0+I)}function mA(R,I){const sA=s.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&sA.__version!==R.version){FA(sA,R,I);return}else R.isExternalTexture&&(sA.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(a.TEXTURE_2D_ARRAY,sA.__webglTexture,a.TEXTURE0+I)}function MA(R,I){const sA=s.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&sA.__version!==R.version){FA(sA,R,I);return}n.bindTexture(a.TEXTURE_3D,sA.__webglTexture,a.TEXTURE0+I)}function DA(R,I){const sA=s.get(R);if(R.version>0&&sA.__version!==R.version){NA(sA,R,I);return}n.bindTexture(a.TEXTURE_CUBE_MAP,sA.__webglTexture,a.TEXTURE0+I)}const qA={[Tu]:a.REPEAT,[Ri]:a.CLAMP_TO_EDGE,[Yu]:a.MIRRORED_REPEAT},at={[fe]:a.NEAREST,[XB]:a.NEAREST_MIPMAP_NEAREST,[fd]:a.NEAREST_MIPMAP_LINEAR,[nn]:a.LINEAR,[iU]:a.LINEAR_MIPMAP_NEAREST,[Mo]:a.LINEAR_MIPMAP_LINEAR},EA={[rU]:a.NEVER,[gE]:a.ALWAYS,[lU]:a.LESS,[rE]:a.LEQUAL,[gU]:a.EQUAL,[lE]:a.GEQUAL,[cU]:a.GREATER,[CU]:a.NOTEQUAL};function kA(R,I){let sA=I.magFilter,IA=I.minFilter;if(I.type===xn&&I.format!==Yi&&I.format!==qi&&A.has("OES_texture_float_linear")===!1&&((sA!==fe||IA!==fe&&IA!==XB)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),sA=fe,IA=IA!==fe&&IA!==nn&&I.mipmaps.length>0?XB:fe),a.texParameteri(R,a.TEXTURE_WRAP_S,qA[I.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,qA[I.wrapT]),(R===a.TEXTURE_3D||R===a.TEXTURE_2D_ARRAY)&&a.texParameteri(R,a.TEXTURE_WRAP_R,qA[I.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,at[sA]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,at[IA]),I.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,EA[I.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===fe||I.minFilter!==fd&&I.minFilter!==Mo||I.type===xn&&A.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||s.get(I).__currentAnisotropy){const QA=A.get("EXT_texture_filter_anisotropic");a.texParameterf(R,QA.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),s.get(I).__currentAnisotropy=I.anisotropy}}}function dt(R,I){let sA=!1;R.__webglInit===void 0&&(R.__webglInit=!0,I.addEventListener("dispose",Y),N(I));const IA=I.source;let QA=p.get(IA);QA===void 0&&(QA={},p.set(IA,QA));const RA=b(I);if(RA!==R.__cacheKey){QA[RA]===void 0&&(QA[RA]={texture:a.createTexture(),usedTimes:0},C.memory.textures++,sA=!0),QA[RA].usedTimes++;const TA=QA[R.__cacheKey];TA!==void 0&&(QA[R.__cacheKey].usedTimes--,TA.usedTimes===0&&Z(I)),R.__cacheKey=RA,R.__webglTexture=QA[RA].texture}return sA}function dA(R,I,sA){return Math.floor(Math.floor(R/sA)/I)}function yA(R,I,sA,IA){const RA=R.updateRanges;if(RA.length===0)n.texSubImage2D(a.TEXTURE_2D,0,0,0,I.width,I.height,sA,IA,I.data);else{RA.sort((_A,T)=>_A.start-T.start);let TA=0;for(let _A=1;_A<RA.length;_A++){const T=RA[TA],uA=RA[_A],SA=T.start+T.count,vA=dA(uA.start,I.width,4),ZA=dA(T.start,I.width,4);uA.start<=SA+1&&vA===ZA&&dA(uA.start+uA.count-1,I.width,4)===vA?T.count=Math.max(T.count,uA.start+uA.count-T.start):(++TA,RA[TA]=uA)}RA.length=TA+1;const BA=n.getParameter(a.UNPACK_ROW_LENGTH),wA=n.getParameter(a.UNPACK_SKIP_PIXELS),GA=n.getParameter(a.UNPACK_SKIP_ROWS);n.pixelStorei(a.UNPACK_ROW_LENGTH,I.width);for(let _A=0,T=RA.length;_A<T;_A++){const uA=RA[_A],SA=Math.floor(uA.start/4),vA=Math.ceil(uA.count/4),ZA=SA%I.width,YA=Math.floor(SA/I.width),et=vA,pA=1;n.pixelStorei(a.UNPACK_SKIP_PIXELS,ZA),n.pixelStorei(a.UNPACK_SKIP_ROWS,YA),n.texSubImage2D(a.TEXTURE_2D,0,ZA,YA,et,pA,sA,IA,I.data)}R.clearUpdateRanges(),n.pixelStorei(a.UNPACK_ROW_LENGTH,BA),n.pixelStorei(a.UNPACK_SKIP_PIXELS,wA),n.pixelStorei(a.UNPACK_SKIP_ROWS,GA)}}function FA(R,I,sA){let IA=a.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(IA=a.TEXTURE_2D_ARRAY),I.isData3DTexture&&(IA=a.TEXTURE_3D);const QA=dt(R,I),RA=I.source;n.bindTexture(IA,R.__webglTexture,a.TEXTURE0+sA);const TA=s.get(RA);if(RA.version!==TA.__version||QA===!0){if(n.activeTexture(a.TEXTURE0+sA),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){const pA=Gt.getPrimaries(Gt.workingColorSpace),gt=I.colorSpace===Ms?null:Gt.getPrimaries(I.colorSpace),nt=I.colorSpace===Ms||pA===gt?a.NONE:a.BROWSER_DEFAULT_WEBGL;n.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}n.pixelStorei(a.UNPACK_ALIGNMENT,I.unpackAlignment);let wA=V(I.image,!1,r.maxTextureSize);wA=lt(I,wA);const GA=l.convert(I.format,I.colorSpace),_A=l.convert(I.type);let T=y(I.internalFormat,GA,_A,I.normalized,I.colorSpace,I.isVideoTexture);kA(IA,I);let uA;const SA=I.mipmaps,vA=I.isVideoTexture!==!0,ZA=TA.__version===void 0||QA===!0,YA=RA.dataReady,et=U(I,wA);if(I.isDepthTexture)T=h(I.format===qi,I.type),ZA&&(vA?n.texStorage2D(a.TEXTURE_2D,1,T,wA.width,wA.height):n.texImage2D(a.TEXTURE_2D,0,T,wA.width,wA.height,0,GA,_A,null));else if(I.isDataTexture)if(SA.length>0){vA&&ZA&&n.texStorage2D(a.TEXTURE_2D,et,T,SA[0].width,SA[0].height);for(let pA=0,gt=SA.length;pA<gt;pA++)uA=SA[pA],vA?YA&&n.texSubImage2D(a.TEXTURE_2D,pA,0,0,uA.width,uA.height,GA,_A,uA.data):n.texImage2D(a.TEXTURE_2D,pA,T,uA.width,uA.height,0,GA,_A,uA.data);I.generateMipmaps=!1}else vA?(ZA&&n.texStorage2D(a.TEXTURE_2D,et,T,wA.width,wA.height),YA&&yA(I,wA,GA,_A)):n.texImage2D(a.TEXTURE_2D,0,T,wA.width,wA.height,0,GA,_A,wA.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){vA&&ZA&&n.texStorage3D(a.TEXTURE_2D_ARRAY,et,T,SA[0].width,SA[0].height,wA.depth);for(let pA=0,gt=SA.length;pA<gt;pA++)if(uA=SA[pA],I.format!==gi)if(GA!==null)if(vA){if(YA)if(I.layerUpdates.size>0){const nt=_d(uA.width,uA.height,I.format,I.type);for(const HA of I.layerUpdates){const Mt=uA.data.subarray(HA*nt/uA.data.BYTES_PER_ELEMENT,(HA+1)*nt/uA.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,pA,0,0,HA,uA.width,uA.height,1,GA,Mt)}}else n.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,pA,0,0,0,uA.width,uA.height,wA.depth,GA,uA.data)}else n.compressedTexImage3D(a.TEXTURE_2D_ARRAY,pA,T,uA.width,uA.height,wA.depth,0,uA.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vA?YA&&n.texSubImage3D(a.TEXTURE_2D_ARRAY,pA,0,0,0,uA.width,uA.height,wA.depth,GA,_A,uA.data):n.texImage3D(a.TEXTURE_2D_ARRAY,pA,T,uA.width,uA.height,wA.depth,0,GA,_A,uA.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{vA&&ZA&&n.texStorage2D(a.TEXTURE_2D,et,T,SA[0].width,SA[0].height);for(let pA=0,gt=SA.length;pA<gt;pA++)uA=SA[pA],I.format!==gi?GA!==null?vA?YA&&n.compressedTexSubImage2D(a.TEXTURE_2D,pA,0,0,uA.width,uA.height,GA,uA.data):n.compressedTexImage2D(a.TEXTURE_2D,pA,T,uA.width,uA.height,0,uA.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vA?YA&&n.texSubImage2D(a.TEXTURE_2D,pA,0,0,uA.width,uA.height,GA,_A,uA.data):n.texImage2D(a.TEXTURE_2D,pA,T,uA.width,uA.height,0,GA,_A,uA.data)}else if(I.isDataArrayTexture)if(vA){if(ZA&&n.texStorage3D(a.TEXTURE_2D_ARRAY,et,T,wA.width,wA.height,wA.depth),YA)if(I.layerUpdates.size>0){const pA=_d(wA.width,wA.height,I.format,I.type);for(const gt of I.layerUpdates){const nt=wA.data.subarray(gt*pA/wA.data.BYTES_PER_ELEMENT,(gt+1)*pA/wA.data.BYTES_PER_ELEMENT);n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,gt,wA.width,wA.height,1,GA,_A,nt)}I.clearLayerUpdates()}else n.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,wA.width,wA.height,wA.depth,GA,_A,wA.data)}else n.texImage3D(a.TEXTURE_2D_ARRAY,0,T,wA.width,wA.height,wA.depth,0,GA,_A,wA.data);else if(I.isData3DTexture)vA?(ZA&&n.texStorage3D(a.TEXTURE_3D,et,T,wA.width,wA.height,wA.depth),YA&&n.texSubImage3D(a.TEXTURE_3D,0,0,0,0,wA.width,wA.height,wA.depth,GA,_A,wA.data)):n.texImage3D(a.TEXTURE_3D,0,T,wA.width,wA.height,wA.depth,0,GA,_A,wA.data);else if(I.isFramebufferTexture){if(ZA)if(vA)n.texStorage2D(a.TEXTURE_2D,et,T,wA.width,wA.height);else{let pA=wA.width,gt=wA.height;for(let nt=0;nt<et;nt++)n.texImage2D(a.TEXTURE_2D,nt,T,pA,gt,0,GA,_A,null),pA>>=1,gt>>=1}}else if(I.isHTMLTexture){if(typeof a.texElementSubImage2D=="function"){const pA=a.canvas;if(pA.getAttribute("content")!=="drawable"&&pA.setAttribute("content","drawable"),wA.hasAttribute("drawable")||wA.setAttribute("drawable",""),wA.parentNode!==pA){pA.appendChild(wA),f.add(I),pA.onpaint=Mt=>{const ie=Mt.changedElements;for(const Le of f)ie.includes(Le.image)&&(Le.needsUpdate=!0)},pA.requestPaint();return}let gt;try{gt=pA.getElementImageDefaultSize(wA)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;pA.requestPaint();return}const nt=Math.ceil(gt.width),HA=Math.ceil(gt.height);if(nt===0||HA===0)return;(ZA||R.__width!==nt||R.__height!==HA)&&(n.texImage2D(a.TEXTURE_2D,0,a.RGBA8,nt,HA,0,a.RGBA,a.UNSIGNED_BYTE,null),R.__width=nt,R.__height=HA),a.texElementSubImage2D(a.TEXTURE_2D,0,0,0,wA,{width:nt,height:HA}),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(SA.length>0){if(vA&&ZA){const pA=Bt(SA[0]);n.texStorage2D(a.TEXTURE_2D,et,T,pA.width,pA.height)}for(let pA=0,gt=SA.length;pA<gt;pA++)uA=SA[pA],vA?YA&&n.texSubImage2D(a.TEXTURE_2D,pA,0,0,GA,_A,uA):n.texImage2D(a.TEXTURE_2D,pA,T,GA,_A,uA);I.generateMipmaps=!1}else if(vA){if(ZA){const pA=Bt(wA);n.texStorage2D(a.TEXTURE_2D,et,T,pA.width,pA.height)}YA&&n.texSubImage2D(a.TEXTURE_2D,0,0,0,GA,_A,wA)}else n.texImage2D(a.TEXTURE_2D,0,T,GA,_A,wA);q(I)&&I.mipmapsAutoUpdate===!0&&K(IA),TA.__version=RA.version,I.onUpdate&&I.onUpdate(I)}R.__version=I.version}function NA(R,I,sA){if(I.image.length!==6)return;const IA=dt(R,I),QA=I.source;n.bindTexture(a.TEXTURE_CUBE_MAP,R.__webglTexture,a.TEXTURE0+sA);const RA=s.get(QA);if(QA.version!==RA.__version||IA===!0){n.activeTexture(a.TEXTURE0+sA);const TA=Gt.getPrimaries(Gt.workingColorSpace),BA=I.colorSpace===Ms?null:Gt.getPrimaries(I.colorSpace),wA=I.colorSpace===Ms||TA===BA?a.NONE:a.BROWSER_DEFAULT_WEBGL;n.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(a.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,wA);const GA=I.isCompressedTexture||I.image[0].isCompressedTexture,_A=I.image[0]&&I.image[0].isDataTexture,T=[];for(let HA=0;HA<6;HA++)!GA&&!_A?T[HA]=V(I.image[HA],!0,r.maxCubemapSize):T[HA]=_A?I.image[HA].image:I.image[HA],T[HA]=lt(I,T[HA]);const uA=T[0],SA=l.convert(I.format,I.colorSpace),vA=l.convert(I.type);let ZA=y(I.internalFormat,SA,vA,I.normalized,I.colorSpace);const YA=I.isVideoTexture!==!0,et=RA.__version===void 0||IA===!0,pA=QA.dataReady;let gt=U(I,uA);kA(a.TEXTURE_CUBE_MAP,I);let nt;if(I.isDepthTexture){if(ZA=h(I.format===qi,I.type),et)if(YA)n.texStorage2D(a.TEXTURE_CUBE_MAP,1,ZA,uA.width,uA.height);else for(let HA=0;HA<6;HA++)n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,0,ZA,uA.width,uA.height,0,SA,vA,null)}else if(GA){YA&&et&&n.texStorage2D(a.TEXTURE_CUBE_MAP,gt,ZA,uA.width,uA.height);for(let HA=0;HA<6;HA++){nt=T[HA].mipmaps;for(let Mt=0;Mt<nt.length;Mt++){const ie=nt[Mt];I.format!==gi?SA!==null?YA?pA&&n.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,Mt,0,0,ie.width,ie.height,SA,ie.data):n.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,Mt,ZA,ie.width,ie.height,0,ie.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):YA?pA&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,Mt,0,0,ie.width,ie.height,SA,vA,ie.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,Mt,ZA,ie.width,ie.height,0,SA,vA,ie.data)}}}else{if(nt=I.mipmaps,YA&&et){nt.length>0&&gt++;const HA=Bt(T[0]);n.texStorage2D(a.TEXTURE_CUBE_MAP,gt,ZA,HA.width,HA.height)}for(let HA=0;HA<6;HA++)if(_A){YA?pA&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,0,0,0,T[HA].width,T[HA].height,SA,vA,T[HA].data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,0,ZA,T[HA].width,T[HA].height,0,SA,vA,T[HA].data);for(let Mt=0;Mt<nt.length;Mt++){const Le=nt[Mt].image[HA].image;YA?pA&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,Mt+1,0,0,Le.width,Le.height,SA,vA,Le.data):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,Mt+1,ZA,Le.width,Le.height,0,SA,vA,Le.data)}}else{YA?pA&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,0,0,0,SA,vA,T[HA]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,0,ZA,SA,vA,T[HA]);for(let Mt=0;Mt<nt.length;Mt++){const ie=nt[Mt];YA?pA&&n.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,Mt+1,0,0,SA,vA,ie.image[HA]):n.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+HA,Mt+1,ZA,SA,vA,ie.image[HA])}}}q(I)&&I.mipmapsAutoUpdate===!0&&K(a.TEXTURE_CUBE_MAP),RA.__version=QA.version,I.onUpdate&&I.onUpdate(I)}R.__version=I.version}function UA(R,I,sA,IA,QA,RA){const TA=l.convert(sA.format,sA.colorSpace),BA=l.convert(sA.type),wA=y(sA.internalFormat,TA,BA,sA.normalized,sA.colorSpace),GA=s.get(I),_A=s.get(sA);if(_A.__renderTarget=I,!GA.__hasExternalTextures){const T=Math.max(1,I.width>>RA),uA=Math.max(1,I.height>>RA);QA===a.TEXTURE_3D||QA===a.TEXTURE_2D_ARRAY?n.texImage3D(QA,RA,wA,T,uA,I.depth,0,TA,BA,null):n.texImage2D(QA,RA,wA,T,uA,0,TA,BA,null)}n.bindFramebuffer(a.FRAMEBUFFER,R),JA(I)?B.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,IA,QA,_A.__webglTexture,0,Pt(I)):(QA===a.TEXTURE_2D||QA>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&QA<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,IA,QA,_A.__webglTexture,RA),n.bindFramebuffer(a.FRAMEBUFFER,null)}function rt(R,I,sA){if(a.bindRenderbuffer(a.RENDERBUFFER,R),I.depthBuffer){const IA=I.depthTexture,QA=IA&&IA.isDepthTexture?IA.type:null,RA=h(I.stencilBuffer,QA),TA=I.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;JA(I)?B.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Pt(I),RA,I.width,I.height):sA?a.renderbufferStorageMultisample(a.RENDERBUFFER,Pt(I),RA,I.width,I.height):a.renderbufferStorage(a.RENDERBUFFER,RA,I.width,I.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,TA,a.RENDERBUFFER,R)}else{const IA=I.textures;for(let QA=0;QA<IA.length;QA++){const RA=IA[QA],TA=l.convert(RA.format,RA.colorSpace),BA=l.convert(RA.type),wA=y(RA.internalFormat,TA,BA,RA.normalized,RA.colorSpace);JA(I)?B.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Pt(I),wA,I.width,I.height):sA?a.renderbufferStorageMultisample(a.RENDERBUFFER,Pt(I),wA,I.width,I.height):a.renderbufferStorage(a.RENDERBUFFER,wA,I.width,I.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function tt(R,I,sA){const IA=I.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(a.FRAMEBUFFER,R),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const QA=s.get(I.depthTexture);QA.__renderTarget=I;const RA=IA?I.depthTexture.image[0]:I.depthTexture.image;(!QA.__webglTexture||RA.width!==I.width||RA.height!==I.height)&&(RA.width=I.width,RA.height=I.height,I.depthTexture.needsUpdate=!0),IA?DA(I.depthTexture,0):tA(I.depthTexture,0);const TA=QA.__webglTexture,BA=Pt(I),wA=IA?a.TEXTURE_CUBE_MAP_POSITIVE_X+sA:a.TEXTURE_2D,GA=I.depthTexture.format===qi?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(I.depthTexture.format===Yi)JA(I)?B.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,GA,wA,TA,0,BA):a.framebufferTexture2D(a.FRAMEBUFFER,GA,wA,TA,0);else if(I.depthTexture.format===qi)JA(I)?B.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,GA,wA,TA,0,BA):a.framebufferTexture2D(a.FRAMEBUFFER,GA,wA,TA,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ft(R){const I=s.get(R),sA=R.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==R.depthTexture){const IA=R.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),IA){const QA=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,IA.removeEventListener("dispose",QA)};IA.addEventListener("dispose",QA),I.__depthDisposeCallback=QA}I.__boundDepthTexture=IA}if(R.depthTexture&&!I.__autoAllocateDepthBuffer)if(sA)for(let IA=0;IA<6;IA++)tt(I.__webglFramebuffer[IA],R,IA);else R.texture.mipmaps.length>0?tt(I.__webglFramebuffer[0],R,0):tt(I.__webglFramebuffer,R,0);else if(sA){I.__webglDepthbuffer=[];for(let IA=0;IA<6;IA++)if(n.bindFramebuffer(a.FRAMEBUFFER,I.__webglFramebuffer[IA]),I.__webglDepthbuffer[IA]===void 0)I.__webglDepthbuffer[IA]=a.createRenderbuffer(),rt(I.__webglDepthbuffer[IA],R,!1);else{const QA=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,RA=I.__webglDepthbuffer[IA];a.bindRenderbuffer(a.RENDERBUFFER,RA),a.framebufferRenderbuffer(a.FRAMEBUFFER,QA,a.RENDERBUFFER,RA)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(a.FRAMEBUFFER,I.__webglFramebuffer[0]):n.bindFramebuffer(a.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=a.createRenderbuffer(),rt(I.__webglDepthbuffer,R,!1);else{const QA=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,RA=I.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,RA),a.framebufferRenderbuffer(a.FRAMEBUFFER,QA,a.RENDERBUFFER,RA)}n.bindFramebuffer(a.FRAMEBUFFER,null)}function St(R,I,sA){const IA=s.get(R);I!==void 0&&UA(IA.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),sA!==void 0&&ft(R)}function Jt(R){const I=R.texture,sA=s.get(R),IA=s.get(I);R.addEventListener("dispose",j),N(R);const QA=R.textures,RA=R.isWebGLCubeRenderTarget===!0,TA=QA.length>1;if(TA||(IA.__webglTexture===void 0&&(IA.__webglTexture=a.createTexture()),IA.__version=I.version,C.memory.textures++),RA){sA.__webglFramebuffer=[];for(let BA=0;BA<6;BA++)if(I.mipmaps.length>0){sA.__webglFramebuffer[BA]=[];for(let wA=0;wA<I.mipmaps.length;wA++)sA.__webglFramebuffer[BA][wA]=a.createFramebuffer()}else sA.__webglFramebuffer[BA]=a.createFramebuffer()}else{if(I.mipmaps.length>0){sA.__webglFramebuffer=[];for(let BA=0;BA<I.mipmaps.length;BA++)sA.__webglFramebuffer[BA]=a.createFramebuffer()}else sA.__webglFramebuffer=a.createFramebuffer();if(TA)for(let BA=0,wA=QA.length;BA<wA;BA++){const GA=s.get(QA[BA]);GA.__webglTexture===void 0&&(GA.__webglTexture=a.createTexture(),C.memory.textures++)}if(R.samples>0&&JA(R)===!1){sA.__webglMultisampledFramebuffer=a.createFramebuffer(),sA.__webglColorRenderbuffer=[],n.bindFramebuffer(a.FRAMEBUFFER,sA.__webglMultisampledFramebuffer);for(let BA=0;BA<QA.length;BA++){const wA=QA[BA];sA.__webglColorRenderbuffer[BA]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,sA.__webglColorRenderbuffer[BA]);const GA=l.convert(wA.format,wA.colorSpace),_A=l.convert(wA.type),T=y(wA.internalFormat,GA,_A,wA.normalized,wA.colorSpace,R.isXRRenderTarget===!0),uA=Pt(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,uA,T,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+BA,a.RENDERBUFFER,sA.__webglColorRenderbuffer[BA])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(sA.__webglDepthRenderbuffer=a.createRenderbuffer(),rt(sA.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(a.FRAMEBUFFER,null)}}if(RA){n.bindTexture(a.TEXTURE_CUBE_MAP,IA.__webglTexture),kA(a.TEXTURE_CUBE_MAP,I);for(let BA=0;BA<6;BA++)if(I.mipmaps.length>0)for(let wA=0;wA<I.mipmaps.length;wA++)UA(sA.__webglFramebuffer[BA][wA],R,I,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+BA,wA);else UA(sA.__webglFramebuffer[BA],R,I,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+BA,0);q(I)?K(a.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),n.unbindTexture()}else if(TA){for(let BA=0,wA=QA.length;BA<wA;BA++){const GA=QA[BA],_A=s.get(GA);let T=a.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(T=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(T,_A.__webglTexture),kA(T,GA),UA(sA.__webglFramebuffer,R,GA,a.COLOR_ATTACHMENT0+BA,T,0),q(GA)&&K(T)}n.unbindTexture()}else{let BA=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(BA=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),n.bindTexture(BA,IA.__webglTexture),kA(BA,I),I.mipmaps.length>0)for(let wA=0;wA<I.mipmaps.length;wA++)UA(sA.__webglFramebuffer[wA],R,I,a.COLOR_ATTACHMENT0,BA,wA);else UA(sA.__webglFramebuffer,R,I,a.COLOR_ATTACHMENT0,BA,0);q(I)?K(BA):I.mipmaps.length>0&&a.texParameteri(BA,a.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&ft(R)}function x(R){const I=R.textures;for(let sA=0,IA=I.length;sA<IA;sA++){const QA=I[sA];if(q(QA)&&QA.mipmapsAutoUpdate===!0){const RA=k(R),TA=s.get(QA).__webglTexture;n.bindTexture(RA,TA),K(RA),n.unbindTexture()}}}const re=[];function Dt(R){if(R.samples>0){if(JA(R)===!1){const I=R.textures,sA=R.width,IA=R.height;let QA=a.COLOR_BUFFER_BIT;const RA=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,TA=s.get(R),BA=I.length>1;if(BA)for(let GA=0;GA<I.length;GA++)n.bindFramebuffer(a.FRAMEBUFFER,TA.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+GA,a.RENDERBUFFER,null),n.bindFramebuffer(a.FRAMEBUFFER,TA.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+GA,a.TEXTURE_2D,null,0);n.bindFramebuffer(a.READ_FRAMEBUFFER,TA.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(a.DRAW_FRAMEBUFFER,TA.__webglFramebuffer[0]):n.bindFramebuffer(a.DRAW_FRAMEBUFFER,TA.__webglFramebuffer);for(let GA=0;GA<I.length;GA++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(QA|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(QA|=a.STENCIL_BUFFER_BIT)),BA){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,TA.__webglColorRenderbuffer[GA]);const _A=s.get(I[GA]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,_A,0)}a.blitFramebuffer(0,0,sA,IA,0,0,sA,IA,QA,a.NEAREST),u===!0&&(re.length=0,re.push(a.COLOR_ATTACHMENT0+GA),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&re.push(RA),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,re))}if(n.bindFramebuffer(a.READ_FRAMEBUFFER,null),n.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),BA)for(let GA=0;GA<I.length;GA++){n.bindFramebuffer(a.FRAMEBUFFER,TA.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+GA,a.RENDERBUFFER,TA.__webglColorRenderbuffer[GA]);const _A=s.get(I[GA]).__webglTexture;n.bindFramebuffer(a.FRAMEBUFFER,TA.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+GA,a.TEXTURE_2D,_A,0)}n.bindFramebuffer(a.DRAW_FRAMEBUFFER,TA.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&u){const I=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[I])}}}function Pt(R){return Math.min(r.maxSamples,R.samples)}function JA(R){const I=s.get(R);return R.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function xt(R){const I=C.render.frame;Q.get(R)!==I&&(Q.set(R,I),R.update())}function lt(R,I){const sA=R.colorSpace,IA=R.format,QA=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||sA!==ic&&sA!==Ms&&(Gt.getTransfer(sA)===_t?(IA!==gi||QA!==mn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",sA)),I}function Bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(w.width=R.naturalWidth||R.width,w.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(w.width=R.displayWidth,w.height=R.displayHeight):(w.width=R.width,w.height=R.height),w}this.allocateTextureUnit=Ct,this.resetTextureUnits=cA,this.getTextureUnits=KA,this.setTextureUnits=WA,this.setTexture2D=tA,this.setTexture2DArray=mA,this.setTexture3D=MA,this.setTextureCube=DA,this.rebindTextures=St,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=x,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=UA,this.useMultisampledRTT=JA,this.dispose=_}function Dv(a,A){function n(s,r=Ms){let l;const C=Gt.getTransfer(r);if(s===mn)return a.UNSIGNED_BYTE;if(s===Kw)return a.UNSIGNED_SHORT_4_4_4_4;if(s===vw)return a.UNSIGNED_SHORT_5_5_5_1;if(s===nE)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===iE)return a.UNSIGNED_INT_10F_11F_11F_REV;if(s===tE)return a.BYTE;if(s===eE)return a.SHORT;if(s===Pr)return a.UNSIGNED_SHORT;if(s===Fw)return a.INT;if(s===Ci)return a.UNSIGNED_INT;if(s===xn)return a.FLOAT;if(s===Bi)return a.HALF_FLOAT;if(s===sE)return a.ALPHA;if(s===aE)return a.RGB;if(s===gi)return a.RGBA;if(s===Yi)return a.DEPTH_COMPONENT;if(s===qi)return a.DEPTH_STENCIL;if(s===oE)return a.RED;if(s===yw)return a.RED_INTEGER;if(s===sa)return a.RG;if(s===Jw)return a.RG_INTEGER;if(s===Vw)return a.RGBA_INTEGER;if(s===jg||s===_g||s===$g||s===Ac)if(C===_t)if(l=A.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===jg)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===_g)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===$g)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=A.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===jg)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===_g)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===$g)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ac)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Zu||s===Pu||s===xu||s===Wu)if(l=A.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Zu)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Pu)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===xu)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Wu)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Ou||s===Hu||s===zu||s===Xu||s===ju||s===ec||s===_u)if(l=A.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Ou||s===Hu)return C===_t?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===zu)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===Xu)return l.COMPRESSED_R11_EAC;if(s===ju)return l.COMPRESSED_SIGNED_R11_EAC;if(s===ec)return l.COMPRESSED_RG11_EAC;if(s===_u)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===$u||s===Aw||s===tw||s===ew||s===nw||s===iw||s===sw||s===aw||s===ow||s===rw||s===lw||s===gw||s===cw||s===Cw)if(l=A.get("WEBGL_compressed_texture_astc"),l!==null){if(s===$u)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Aw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===tw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===ew)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===nw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===iw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===sw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===aw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ow)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===rw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===lw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===gw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===cw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Cw)return C===_t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Bw||s===uw||s===ww)if(l=A.get("EXT_texture_compression_bptc"),l!==null){if(s===Bw)return C===_t?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===uw)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ww)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===fw||s===Qw||s===nc||s===hw)if(l=A.get("EXT_texture_compression_rgtc"),l!==null){if(s===fw)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Qw)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===nc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===hw)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Uo?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:n}}const Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pv=`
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

}`;class Mv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,n){if(this.texture===null){const s=new IE(A.texture);(A.depthNear!==n.depthNear||A.depthFar!==n.depthFar)&&(this.depthNear=A.depthNear,this.depthFar=A.depthFar),this.texture=s}}getMesh(A){if(this.texture!==null&&this.mesh===null){const n=A.cameras[0].viewport,s=new oa({vertexShader:Ev,fragmentShader:pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Zi(new fc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Uv extends ra{constructor(A,n){super();const s=this;let r=null,l=1,C=null,B="local-floor",u=1,w=null,Q=null,f=null,m=null,p=null,M=null;const J=typeof XRWebGLBinding<"u",D=new Mv,E={},V=n.getContextAttributes();let q=null,K=null;const k=[],y=[],h=new bA;let U=null,N=null;const G=new oi;G.viewport=new ae;const Y=new oi;Y.viewport=new ae;const j=[G,Y],P=new VI;let eA=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(b){let tA=k[b];return tA===void 0&&(tA=new ou,k[b]=tA),tA.getTargetRaySpace()},this.getControllerGrip=function(b){let tA=k[b];return tA===void 0&&(tA=new ou,k[b]=tA),tA.getGripSpace()},this.getHand=function(b){let tA=k[b];return tA===void 0&&(tA=new ou,k[b]=tA),tA.getHandSpace()};function H(b){const tA=y.indexOf(b.inputSource);if(tA===-1)return;const mA=k[tA];mA!==void 0&&(mA.update(b.inputSource,b.frame,w||C),mA.dispatchEvent({type:b.type,data:b.inputSource}))}function Z(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",oA);for(let b=0;b<k.length;b++){const tA=y[b];tA!==null&&(y[b]=null,k[b].disconnect(tA))}eA=null,_=null,D.reset();for(const b in E)delete E[b];if(A.setRenderTarget(q),p=null,m=null,f=null,r=null,K=null,Ct.stop(),s.isPresenting=!1,A.setPixelRatio(U),A.setSize(h.width,h.height,!1),N!==null){const b=N.camera;b.fov=N.fov,b.zoom=N.zoom,b.updateProjectionMatrix(),N=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(b){l=b,s.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(b){B=b,s.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return w||C},this.setReferenceSpace=function(b){w=b},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f===null&&J&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(b){if(r=b,r!==null){if(q=A.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",oA),V.xrCompatible!==!0&&await n.makeXRCompatible(),U=A.getPixelRatio(),A.getSize(h),J&&"createProjectionLayer"in XRWebGLBinding.prototype){let mA=null,MA=null,DA=null;V.depth&&(DA=V.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,mA=V.stencil?qi:Yi,MA=V.stencil?Uo:Ci);const qA={colorFormat:n.RGBA8,depthFormat:DA,scaleFactor:l};f=this.getBinding(),m=f.createProjectionLayer(qA),r.updateRenderState({layers:[m]}),A.setPixelRatio(1),A.setSize(m.textureWidth,m.textureHeight,!1),K=new ci(m.textureWidth,m.textureHeight,{format:gi,type:mn,depthTexture:new Io(m.textureWidth,m.textureHeight,MA,void 0,void 0,void 0,void 0,void 0,void 0,mA),stencilBuffer:V.stencil,colorSpace:A.outputColorSpace,samples:V.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const mA={antialias:V.antialias,alpha:!0,depth:V.depth,stencil:V.stencil,framebufferScaleFactor:l};p=new XRWebGLLayer(r,n,mA),r.updateRenderState({baseLayer:p}),A.setPixelRatio(1),A.setSize(p.framebufferWidth,p.framebufferHeight,!1),K=new ci(p.framebufferWidth,p.framebufferHeight,{format:gi,type:mn,colorSpace:A.outputColorSpace,stencilBuffer:V.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}K.isXRRenderTarget=!0,this.setFoveation(u),w=null,C=await r.requestReferenceSpace(B),Ct.setContext(r),Ct.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function oA(b){for(let tA=0;tA<b.removed.length;tA++){const mA=b.removed[tA],MA=y.indexOf(mA);MA>=0&&(y[MA]=null,k[MA].disconnect(mA))}for(let tA=0;tA<b.added.length;tA++){const mA=b.added[tA];let MA=y.indexOf(mA);if(MA===-1){for(let qA=0;qA<k.length;qA++)if(qA>=y.length){y.push(mA),MA=qA;break}else if(y[qA]===null){y[qA]=mA,MA=qA;break}if(MA===-1)break}const DA=k[MA];DA&&DA.connect(mA)}}function iA(b,tA){tA===null?b.matrixWorld.copy(b.matrix):b.matrixWorld.multiplyMatrices(tA.matrixWorld,b.matrix),b.matrixWorldInverse.copy(b.matrixWorld).invert()}this.updateCamera=function(b){if(r===null)return;let tA=b.near,mA=b.far;D.texture!==null&&(D.depthNear>0&&(tA=D.depthNear),D.depthFar>0&&(mA=D.depthFar)),P.near=Y.near=G.near=tA,P.far=Y.far=G.far=mA,(eA!==P.near||_!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),eA=P.near,_=P.far),P.layers.mask=b.layers.mask|6,G.layers.mask=P.layers.mask&-5,Y.layers.mask=P.layers.mask&-3;const MA=b.parent,DA=P.cameras;iA(P,MA);for(let qA=0;qA<DA.length;qA++)iA(DA[qA],MA);P.projectionMatrix.copy(G.projectionMatrix),P.projectionMatrixInverse.copy(G.projectionMatrixInverse),N===null&&b.isPerspectiveCamera&&(N={camera:b,fov:b.fov,zoom:b.zoom}),cA(b,P,MA)};function cA(b,tA,mA){mA===null?b.matrix.copy(tA.matrixWorld):(b.matrix.copy(mA.matrixWorld),b.matrix.invert(),b.matrix.multiply(tA.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(tA.projectionMatrix),b.projectionMatrixInverse.copy(tA.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=dw*2*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(m===null&&p===null))return u},this.setFoveation=function(b){u=b,m!==null&&(m.fixedFoveation=b),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=b)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(P)},this.getCameraTexture=function(b){return E[b]};let KA=null;function WA(b,tA){if(Q=tA.getViewerPose(w||C),M=tA,Q!==null){const mA=Q.views;p!==null&&(A.setRenderTargetFramebuffer(K,p.framebuffer),A.setRenderTarget(K));let MA=!1;mA.length!==P.cameras.length&&(P.cameras.length=0,MA=!0);for(let EA=0;EA<mA.length;EA++){const kA=mA[EA];let dt=null;if(p!==null)dt=p.getViewport(kA);else{const yA=f.getViewSubImage(m,kA);dt=yA.viewport,EA===0&&(A.setRenderTargetTextures(K,yA.colorTexture,yA.depthStencilTexture),A.setRenderTarget(K))}let dA=j[EA];dA===void 0&&(dA=new oi,dA.layers.enable(EA),dA.viewport=new ae,j[EA]=dA),dA.matrix.fromArray(kA.transform.matrix),dA.matrix.decompose(dA.position,dA.quaternion,dA.scale),dA.projectionMatrix.fromArray(kA.projectionMatrix),dA.projectionMatrixInverse.copy(dA.projectionMatrix).invert(),dA.viewport.set(dt.x,dt.y,dt.width,dt.height),EA===0&&(P.matrix.copy(dA.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),MA===!0&&P.cameras.push(dA)}const DA=r.enabledFeatures;if(DA&&DA.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&J){f=s.getBinding();const EA=f.getDepthInformation(mA[0]);EA&&EA.isValid&&EA.texture&&D.init(EA,r.renderState)}if(DA&&DA.includes("camera-access")&&J){A.state.unbindTexture(),f=s.getBinding();for(let EA=0;EA<mA.length;EA++){const kA=mA[EA].camera;if(kA){let dt=E[kA];dt||(dt=new IE,E[kA]=dt);const dA=f.getCameraImage(kA);dt.sourceTexture=dA}}}}for(let mA=0;mA<k.length;mA++){const MA=y[mA],DA=k[mA];MA!==null&&DA!==void 0&&DA.update(MA,tA,w||C)}KA&&KA(b,tA),tA.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:tA}),M=null}const Ct=new TE;Ct.setAnimationLoop(WA),this.setAnimationLoop=function(b){KA=b},this.dispose=function(){}}}const Iv=new oe,_E=new mt;_E.set(-1,0,0,0,1,0,0,0,1);function Sv(a,A){function n(D,E){D.matrixAutoUpdate===!0&&D.updateMatrix(),E.value.copy(D.matrix)}function s(D,E){E.color.getRGB(D.fogColor.value,GE(a)),E.isFog?(D.fogNear.value=E.near,D.fogFar.value=E.far):E.isFogExp2&&(D.fogDensity.value=E.density)}function r(D,E,V,q,K){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?l(D,E):E.isMeshLambertMaterial?(l(D,E),E.envMap&&(D.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(l(D,E),f(D,E)):E.isMeshPhongMaterial?(l(D,E),Q(D,E),E.envMap&&(D.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(l(D,E),m(D,E),E.isMeshPhysicalMaterial&&p(D,E,K)):E.isMeshMatcapMaterial?(l(D,E),M(D,E)):E.isMeshDepthMaterial?l(D,E):E.isMeshDistanceMaterial?(l(D,E),J(D,E)):E.isMeshNormalMaterial?l(D,E):E.isLineBasicMaterial?(C(D,E),E.isLineDashedMaterial&&B(D,E)):E.isPointsMaterial?u(D,E,V,q):E.isSpriteMaterial?w(D,E):E.isShadowMaterial?(D.color.value.copy(E.color),D.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function l(D,E){D.opacity.value=E.opacity,E.color&&D.diffuse.value.copy(E.color),E.emissive&&D.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(D.map.value=E.map,n(E.map,D.mapTransform)),E.alphaMap&&(D.alphaMap.value=E.alphaMap,n(E.alphaMap,D.alphaMapTransform)),E.bumpMap&&(D.bumpMap.value=E.bumpMap,n(E.bumpMap,D.bumpMapTransform),D.bumpScale.value=E.bumpScale,E.side===an&&(D.bumpScale.value*=-1)),E.normalMap&&(D.normalMap.value=E.normalMap,n(E.normalMap,D.normalMapTransform),D.normalScale.value.copy(E.normalScale),E.side===an&&D.normalScale.value.negate()),E.displacementMap&&(D.displacementMap.value=E.displacementMap,n(E.displacementMap,D.displacementMapTransform),D.displacementScale.value=E.displacementScale,D.displacementBias.value=E.displacementBias),E.emissiveMap&&(D.emissiveMap.value=E.emissiveMap,n(E.emissiveMap,D.emissiveMapTransform)),E.specularMap&&(D.specularMap.value=E.specularMap,n(E.specularMap,D.specularMapTransform)),E.alphaTest>0&&(D.alphaTest.value=E.alphaTest);const V=A.get(E),q=V.envMap,K=V.envMapRotation;q&&(D.envMap.value=q,D.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(K)).transpose(),q.isCubeTexture&&q.isRenderTargetTexture===!1&&D.envMapRotation.value.premultiply(_E),D.reflectivity.value=E.reflectivity,D.ior.value=E.ior,D.refractionRatio.value=E.refractionRatio),E.lightMap&&(D.lightMap.value=E.lightMap,D.lightMapIntensity.value=E.lightMapIntensity,n(E.lightMap,D.lightMapTransform)),E.aoMap&&(D.aoMap.value=E.aoMap,D.aoMapIntensity.value=E.aoMapIntensity,n(E.aoMap,D.aoMapTransform))}function C(D,E){D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,E.map&&(D.map.value=E.map,n(E.map,D.mapTransform))}function B(D,E){D.dashSize.value=E.dashSize,D.totalSize.value=E.dashSize+E.gapSize,D.scale.value=E.scale}function u(D,E,V,q){D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.size.value=E.size*V,D.scale.value=q*.5,E.map&&(D.map.value=E.map,n(E.map,D.uvTransform)),E.alphaMap&&(D.alphaMap.value=E.alphaMap,n(E.alphaMap,D.alphaMapTransform)),E.alphaTest>0&&(D.alphaTest.value=E.alphaTest)}function w(D,E){D.diffuse.value.copy(E.color),D.opacity.value=E.opacity,D.rotation.value=E.rotation,E.map&&(D.map.value=E.map,n(E.map,D.mapTransform)),E.alphaMap&&(D.alphaMap.value=E.alphaMap,n(E.alphaMap,D.alphaMapTransform)),E.alphaTest>0&&(D.alphaTest.value=E.alphaTest)}function Q(D,E){D.specular.value.copy(E.specular),D.shininess.value=Math.max(E.shininess,1e-4)}function f(D,E){E.gradientMap&&(D.gradientMap.value=E.gradientMap)}function m(D,E){D.metalness.value=E.metalness,E.metalnessMap&&(D.metalnessMap.value=E.metalnessMap,n(E.metalnessMap,D.metalnessMapTransform)),D.roughness.value=E.roughness,E.roughnessMap&&(D.roughnessMap.value=E.roughnessMap,n(E.roughnessMap,D.roughnessMapTransform)),E.envMap&&(D.envMapIntensity.value=E.envMapIntensity)}function p(D,E,V){D.ior.value=E.ior,E.diffuseRoughness>0&&(D.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(D.diffuseRoughnessMap.value=E.diffuseRoughnessMap,n(E.diffuseRoughnessMap,D.diffuseRoughnessMapTransform))),E.sheen>0&&(D.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),D.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(D.sheenColorMap.value=E.sheenColorMap,n(E.sheenColorMap,D.sheenColorMapTransform)),E.sheenRoughnessMap&&(D.sheenRoughnessMap.value=E.sheenRoughnessMap,n(E.sheenRoughnessMap,D.sheenRoughnessMapTransform))),E.clearcoat>0&&(D.clearcoat.value=E.clearcoat,D.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(D.clearcoatMap.value=E.clearcoatMap,n(E.clearcoatMap,D.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(D.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,n(E.clearcoatRoughnessMap,D.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(D.clearcoatNormalMap.value=E.clearcoatNormalMap,n(E.clearcoatNormalMap,D.clearcoatNormalMapTransform),D.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===an&&D.clearcoatNormalScale.value.negate())),E.dispersion>0&&(D.dispersion.value=E.dispersion),E.retroreflectivity>0&&(D.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(D.iridescence.value=E.iridescence,D.iridescenceIOR.value=E.iridescenceIOR,D.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,D.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(D.iridescenceMap.value=E.iridescenceMap,n(E.iridescenceMap,D.iridescenceMapTransform)),E.iridescenceThicknessMap&&(D.iridescenceThicknessMap.value=E.iridescenceThicknessMap,n(E.iridescenceThicknessMap,D.iridescenceThicknessMapTransform))),E.transmission>0&&(D.transmission.value=E.transmission,D.transmissionSamplerMap.value=V.texture,D.transmissionSamplerSize.value.set(V.width,V.height),E.transmissionMap&&(D.transmissionMap.value=E.transmissionMap,n(E.transmissionMap,D.transmissionMapTransform)),D.thickness.value=E.thickness,E.thicknessMap&&(D.thicknessMap.value=E.thicknessMap,n(E.thicknessMap,D.thicknessMapTransform)),D.attenuationDistance.value=E.attenuationDistance,D.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(D.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(D.anisotropyMap.value=E.anisotropyMap,n(E.anisotropyMap,D.anisotropyMapTransform))),D.specularIntensity.value=E.specularIntensity,D.specularColor.value.copy(E.specularColor),E.specularColorMap&&(D.specularColorMap.value=E.specularColorMap,n(E.specularColorMap,D.specularColorMapTransform)),E.specularIntensityMap&&(D.specularIntensityMap.value=E.specularIntensityMap,n(E.specularIntensityMap,D.specularIntensityMapTransform))}function M(D,E){E.matcap&&(D.matcap.value=E.matcap)}function J(D,E){const V=A.get(E).light;D.referencePosition.value.setFromMatrixPosition(V.matrixWorld),D.nearDistance.value=V.shadow.camera.near,D.farDistance.value=V.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:r}}function Fv(a,A,n,s){let r={},l={};function C(V,q){const K=q.program;s.uniformBlockBinding(V,K,r[V.id])}function B(V,q){let K=r[V.id];K===void 0&&(M(V),K=u(V),r[V.id]=K,V.addEventListener("dispose",D));const k=q.program;s.updateUBOMapping(V,k);const y=A.render.frame;l[V.id]!==y&&(w(V),l[V.id]=y)}function u(V){const q=a.createBuffer(),K=V.__size,k=V.usage;return a.bindBuffer(a.UNIFORM_BUFFER,q),a.bufferData(a.UNIFORM_BUFFER,K,k),a.bindBuffer(a.UNIFORM_BUFFER,null),q}function w(V){const q=r[V.id],K=V.uniforms,k=V.__cache;a.bindBuffer(a.UNIFORM_BUFFER,q);for(let y=0,h=K.length;y<h;y++){const U=K[y];if(Array.isArray(U))for(let N=0,G=U.length;N<G;N++)Q(U[N],y,N,k);else Q(U,y,0,k)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function Q(V,q,K,k){if(m(V,q,K,k)===!0){const y=V.__offset,h=V.value;if(Array.isArray(h)){let U=0;for(let N=0;N<h.length;N++){const G=h[N],Y=J(G,!0);f(G,V.__data,U),U+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else f(h,V.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,y,V.__data)}}function f(V,q,K){typeof V=="number"||typeof V=="boolean"?q[K]=V:V.isMatrix3?(q[K]=V.elements[0],q[K+1]=V.elements[1],q[K+2]=V.elements[2],q[K+3]=0,q[K+4]=V.elements[3],q[K+5]=V.elements[4],q[K+6]=V.elements[5],q[K+7]=0,q[K+8]=V.elements[6],q[K+9]=V.elements[7],q[K+10]=V.elements[8],q[K+11]=0):ArrayBuffer.isView(V)?q.set(V.subarray(0,q.length-K),K):V.toArray(q,K)}function m(V,q,K,k){const y=V.value,h=q+"_"+K;if(Array.isArray(y)){k[h]===void 0&&(k[h]=[]);const U=k[h];let N=!1;for(let G=0;G<y.length;G++)p(y[G],U,G)===!0&&(N=!0);return N}return p(y,k,h)}function p(V,q,K){if(q[K]===void 0)return typeof V=="number"||typeof V=="boolean"?q[K]=V:ArrayBuffer.isView(V)?q[K]=V.slice():q[K]=V.clone(),!0;{const k=q[K];if(typeof V=="number"||typeof V=="boolean"){if(k!==V)return q[K]=V,!0}else{if(ArrayBuffer.isView(V))return!0;if(k.equals(V)===!1)return k.copy(V),!0}}return!1}function M(V){const q=V.uniforms;let K=0;const k=16;for(let h=0,U=q.length;h<U;h++){const N=Array.isArray(q[h])?q[h]:[q[h]];for(let G=0,Y=N.length;G<Y;G++){const j=N[G],P=Array.isArray(j.value)?j.value:[j.value],eA=Array.isArray(q[h])||Array.isArray(j.value);let _=K;for(let Z=0,oA=P.length;Z<oA;Z++){const iA=P[Z],cA=J(iA,eA),KA=K%k,WA=KA%cA.boundary,Ct=KA+WA;K+=WA,Ct!==0&&k-Ct<cA.storage&&(K+=k-Ct),Z===0&&(_=K),K+=cA.storage}const H=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new H((K-_)/Float32Array.BYTES_PER_ELEMENT),j.__offset=_}}const y=K%k;return y>0&&(K+=k-y),V.__size=K,V.__cache={},this}function J(V,q){const K={boundary:0,storage:0};return typeof V=="number"||typeof V=="boolean"?(K.boundary=4,K.storage=4):V.isVector2?(K.boundary=8,K.storage=8):V.isVector3||V.isColor?(K.boundary=16,K.storage=12):V.isVector4?(K.boundary=16,K.storage=16):V.isMatrix3?(K.boundary=16,K.storage=48):V.isMatrix4?(K.boundary=16,K.storage=64):V.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(V)?(K.boundary=16,K.storage=V.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",V),q===!0&&(K.boundary=16,K.storage=Math.ceil(K.storage/16)*16),K}function D(V){const q=V.target;q.removeEventListener("dispose",D),a.deleteBuffer(r[q.id]),delete r[q.id],delete l[q.id]}function E(){for(const V in r)a.deleteBuffer(r[V]);r={},l={}}return{bind:C,update:B,dispose:E}}const Kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ai=null;function vv(){return ai===null&&(ai=new YU(Kv,16,16,sa,Bi),ai.name="DFG_LUT",ai.minFilter=nn,ai.magFilter=nn,ai.wrapS=Ri,ai.wrapT=Ri,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}class yv{constructor(A={}){const{canvas:n=uU(),context:s=null,depth:r=!0,stencil:l=!1,alpha:C=!1,antialias:B=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:w=!1,powerPreference:Q="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:p=mn}=A;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=C;const J=p,D=new Set([Vw,Jw,yw]),E=new Set([mn,Ci,Pr,Uo,Kw,vw]),V=new Uint32Array(4),q=new Int32Array(4),K={textures:[],min:[],max:[],resolution:[],intensity:[]};let k=null,y=null;const h=[],U=[];let N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const G=this;let Y=!1,j=null,P=null,eA=null,_=null;this._outputColorSpace=Jn;let H=0,Z=0,oA=null,iA=-1,cA=null;const KA=new ae,WA=new ae;let Ct=null;const b=new Lt(0);let tA=0,mA=n.width,MA=n.height,DA=1,qA=null,at=null;const EA=new ae(0,0,mA,MA),kA=new ae(0,0,mA,MA);let dt=!1;const dA=new Wr,yA=new kw;let FA=!1,NA=!1;const UA=new oe,rt=new z,tt=new ae,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Jt(){return oA===null?DA:1}let x=s;function re(F,O){return n.getContext(F,O)}let Dt,Pt,JA,xt,lt,Bt,R,I,sA,IA,QA,RA,TA,BA,wA,GA,_A,T,uA,SA,vA,ZA,YA;try{const F={alpha:!0,depth:r,stencil:l,antialias:B,premultipliedAlpha:u,preserveDrawingBuffer:w,powerPreference:Q,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Sw}`),n.addEventListener("webglcontextlost",gt,!1),n.addEventListener("webglcontextrestored",nt,!1),n.addEventListener("webglcontextcreationerror",HA,!1),x===null){const O="webgl2";if(x=re(O,F),x===null)throw re(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(F){throw n.removeEventListener("webglcontextlost",gt,!1),n.removeEventListener("webglcontextrestored",nt,!1),n.removeEventListener("webglcontextcreationerror",HA,!1),Yt("WebGLRenderer: "+F.message),F}function et(){Dt=new b1(x),Dt.init(),vA=new Dv(x,Dt),Pt=new p1(x,Dt,A,vA),JA=new mv(x,Dt),Pt.reversedDepthBuffer&&m&&JA.buffers.depth.setReversed(!0),P=x.createFramebuffer(),eA=x.createFramebuffer(),_=x.createFramebuffer(),xt=new R1(x),lt=new sv,Bt=new dv(x,Dt,JA,lt,Pt,vA,xt),R=new V1(G),I=new qI(x),ZA=new D1(x,I),sA=new q1(x,I,xt,ZA),IA=new L1(x,sA,I,ZA,xt),T=new G1(x,Pt,Bt),wA=new M1(lt),QA=new iv(G,R,Dt,Pt,ZA,wA),RA=new Sv(G,lt),TA=new ov,BA=new Bv(Dt),_A=new d1(G,R,JA,IA,M,u),GA=new hv(G,IA,Pt),YA=new Fv(x,xt,Pt,JA),uA=new E1(x,Dt,xt),SA=new k1(x,Dt,xt),xt.programs=QA.programs,G.capabilities=Pt,G.extensions=Dt,G.properties=lt,G.renderLists=TA,G.shadowMap=GA,G.state=JA,G.info=xt}J!==mn&&(N=new T1(J,n.width,n.height,B,r,l));const pA=new Uv(G,x);this.xr=pA,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){const F=Dt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){const F=Dt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return DA},this.setPixelRatio=function(F){F===void 0||F===DA||(DA=F,this.setSize(mA,MA,!1))},this.getSize=function(F){return F.set(mA,MA)},this.setSize=function(F,O,CA=!0){if(pA.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}mA=F,MA=O,n.width=Math.floor(F*DA),n.height=Math.floor(O*DA),CA===!0&&(n.style.width=F+"px",n.style.height=O+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,F,O)},this.getDrawingBufferSize=function(F){return F.set(mA*DA,MA*DA).floor()},this.setDrawingBufferSize=function(F,O,CA){mA=F,MA=O,DA=CA,n.width=Math.floor(F*CA),n.height=Math.floor(O*CA),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,F,O)},this.setEffects=function(F){if(J===mn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(F){for(let O=0;O<F.length;O++)if(F[O].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(F||[])},this.getCurrentViewport=function(F){return F.copy(KA)},this.getViewport=function(F){return F.copy(EA)},this.setViewport=function(F,O,CA,aA){F.isVector4?EA.set(F.x,F.y,F.z,F.w):EA.set(F,O,CA,aA),JA.viewport(KA.copy(EA).multiplyScalar(Jt()).round())},this.getScissor=function(F){return F.copy(kA)},this.setScissor=function(F,O,CA,aA){F.isVector4?kA.set(F.x,F.y,F.z,F.w):kA.set(F,O,CA,aA),JA.scissor(WA.copy(kA).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(F){JA.setScissorTest(dt=F)},this.setOpaqueSort=function(F){qA=F},this.setTransparentSort=function(F){at=F},this.getClearColor=function(F){return F.copy(_A.getClearColor())},this.setClearColor=function(){_A.setClearColor(...arguments)},this.getClearAlpha=function(){return _A.getClearAlpha()},this.setClearAlpha=function(){_A.setClearAlpha(...arguments)},this.clear=function(F=!0,O=!0,CA=!0){let aA=0;if(F){let lA=!1;if(oA!==null){const VA=oA.texture.format;lA=D.has(VA)}if(lA){const VA=oA.texture.type,XA=E.has(VA),LA=_A.getClearColor(),PA=_A.getClearAlpha(),it=LA.r,ct=LA.g,Et=LA.b;XA?(V[0]=it,V[1]=ct,V[2]=Et,V[3]=PA,x.clearBufferuiv(x.COLOR,0,V)):(q[0]=it,q[1]=ct,q[2]=Et,q[3]=PA,x.clearBufferiv(x.COLOR,0,q))}else aA|=x.COLOR_BUFFER_BIT}O&&(aA|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),CA&&(aA|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),aA!==0&&x.clear(aA)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(F){F.setRenderer(this),j=F},this.dispose=function(){n.removeEventListener("webglcontextlost",gt,!1),n.removeEventListener("webglcontextrestored",nt,!1),n.removeEventListener("webglcontextcreationerror",HA,!1),N!==null&&N.dispose(),_A.dispose(),TA.dispose(),BA.dispose(),Bt.dispose(),lt.dispose(),R.dispose(),IA.dispose(),sA.dispose(),ZA.dispose(),YA.dispose(),QA.dispose(),pA.dispose(),pA.removeEventListener("sessionstart",Pi),pA.removeEventListener("sessionend",bo),wi.stop()};function gt(F){F.preventDefault(),oc("WebGLRenderer: Context Lost."),Y=!0}function nt(){oc("WebGLRenderer: Context Restored."),Y=!1;const F=xt.autoReset,O=GA.enabled,CA=GA.autoUpdate,aA=GA.needsUpdate,lA=GA.type;et(),xt.autoReset=F,GA.enabled=O,GA.autoUpdate=CA,GA.needsUpdate=aA,GA.type=lA}function HA(F){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Mt(F){const O=F.target;O.removeEventListener("dispose",Mt),ie(O)}function ie(F){Le(F),lt.remove(F)}function Le(F){const O=lt.get(F).programs;O!==void 0&&(O.forEach(function(CA){QA.releaseProgram(CA)}),(F.isShaderMaterial||F.isNodeMaterial)&&QA.releaseShaderCache(F))}this.renderBufferDirect=function(F,O,CA,aA,lA,VA){O===null&&(O=ft);const XA=lA.isMesh&&lA.matrixWorld.determinantAffine()<0,LA=_r(F,O,CA,aA,lA);JA.setMaterial(aA,XA);let PA=CA.index,it=1;if(aA.wireframe===!0){if(PA=sA.getWireframeAttribute(CA),PA===void 0)return;it=2}const ct=CA.drawRange,Et=CA.attributes.position;let OA=ct.start*it,Ft=(ct.start+ct.count)*it;VA!==null&&(OA=Math.max(OA,VA.start*it),Ft=Math.min(Ft,(VA.start+VA.count)*it)),PA!==null?(OA=Math.max(OA,0),Ft=Math.min(Ft,PA.count)):Et!=null&&(OA=Math.max(OA,0),Ft=Math.min(Ft,Et.count));const se=Ft-OA;if(se<0||se===1/0)return;ZA.setup(lA,aA,LA,CA,PA);let Ht,Rt=uA;if(PA!==null&&(Ht=I.get(PA),Rt=SA,Rt.setIndex(Ht)),lA.isMesh)aA.wireframe===!0?(JA.setLineWidth(aA.wireframeLinewidth*Jt()),Rt.setMode(x.LINES)):Rt.setMode(x.TRIANGLES);else if(lA.isLine){let ge=aA.linewidth;ge===void 0&&(ge=1),JA.setLineWidth(ge*Jt()),lA.isLineSegments?Rt.setMode(x.LINES):lA.isLineLoop?Rt.setMode(x.LINE_LOOP):Rt.setMode(x.LINE_STRIP)}else lA.isPoints?Rt.setMode(x.POINTS):lA.isSprite&&Rt.setMode(x.TRIANGLES);if(lA.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(lA._multiDrawStarts,lA._multiDrawCounts,lA._multiDrawCount);else{const ge=lA._multiDrawStarts,$A=lA._multiDrawCounts,Fe=lA._multiDrawCount,Nt=PA?I.get(PA).bytesPerElement:1,fi=lt.get(aA).currentProgram.getUniforms();for(let wt=0;wt<Fe;wt++)fi.setValue(x,"_gl_DrawID",wt),Rt.render(ge[wt]/Nt,$A[wt])}else if(lA.isInstancedMesh)Rt.renderInstances(OA,se,lA.count);else if(CA.isInstancedBufferGeometry){const ge=CA._maxInstanceCount!==void 0?CA._maxInstanceCount:1/0,$A=Math.min(CA.instanceCount,ge);Rt.renderInstances(OA,se,$A)}else Rt.render(OA,se)};function Ks(F,O,CA,aA){j!==null&&F.isNodeMaterial&&j.setObject(aA,F),FA===!0&&wA.setState(F,CA,!1),F.transparent===!0&&F.side===li&&F.forceSinglePass===!1?(F.side=an,F.needsUpdate=!0,Wi(F,O,aA),F.side=na,F.needsUpdate=!0,Wi(F,O,aA),F.side=li):Wi(F,O,aA)}this.compile=function(F,O,CA=null){CA===null&&(CA=F),j!==null&&j.renderStart(F,O,CA),y=BA.get(CA),y.init(O),U.push(y),CA.traverseVisible(function(lA){lA.isLight&&lA.layers.test(O.layers)&&(y.pushLight(lA),lA.castShadow&&y.pushShadow(lA))}),F!==CA&&F.traverseVisible(function(lA){lA.isLight&&lA.layers.test(O.layers)&&(y.pushLight(lA),lA.castShadow&&y.pushShadow(lA))}),y.setupLights(),j!==null&&j.updateLights(y.state.lightsArray),NA=this.localClippingEnabled,FA=wA.init(this.clippingPlanes,NA),FA===!0&&wA.setGlobalState(this.clippingPlanes,O),j!==null&&GA.render(y.state.shadowsArray,CA,O);const aA=new Set;return F.traverse(function(lA){if(!(lA.isMesh||lA.isPoints||lA.isLine||lA.isSprite))return;const VA=lA.material;if(VA)if(Array.isArray(VA))for(let XA=0;XA<VA.length;XA++){const LA=VA[XA];Ks(LA,CA,O,lA),aA.add(LA)}else Ks(VA,CA,O,lA),aA.add(VA)}),y=U.pop(),j!==null&&j.renderEnd(),aA},this.compileAsync=function(F,O,CA=null){const aA=this.compile(F,O,CA);return new Promise(lA=>{function VA(){if(aA.forEach(function(XA){const PA=lt.get(XA).currentProgram;(PA===void 0||PA.isReady())&&aA.delete(XA)}),aA.size===0){lA(F);return}setTimeout(VA,10)}Dt.get("KHR_parallel_shader_compile")!==null?VA():setTimeout(VA,10)})};let Vn=null;function la(F){Vn&&Vn(F)}function Pi(){wi.stop()}function bo(){wi.start()}const wi=new TE;wi.setAnimationLoop(la),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(F){Vn=F,pA.setAnimationLoop(F),F===null?wi.stop():wi.start()},pA.addEventListener("sessionstart",Pi),pA.addEventListener("sessionend",bo),this.render=function(F,O){if(O!==void 0&&O.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;j!==null&&j.renderStart(F,O);const CA=pA.enabled===!0&&pA.isPresenting===!0,aA=N!==null&&(oA===null||CA)&&N.begin(G,oA);if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pA.enabled===!0&&pA.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pA.cameraAutoUpdate===!0&&pA.updateCamera(O),O=pA.getCamera()),F.isScene===!0&&F.onBeforeRender(G,F,O,oA),y=BA.get(F,U.length),y.init(O),y.state.textureUnits=Bt.getTextureUnits(),U.push(y),UA.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?yA.setFromArrayCamera(O):dA.setFromProjectionMatrix(UA,Wn,O.reversedDepth),NA=this.localClippingEnabled,FA=wA.init(this.clippingPlanes,NA),k=TA.get(F,h.length),k.init(),h.push(k),this.info.render.frame++,pA.enabled===!0&&pA.isPresenting===!0){const XA=G.xr.getDepthSensingMesh();XA!==null&&ga(XA,O,-1/0,G.sortObjects)}ga(F,O,0,G.sortObjects),k.finish(),j!==null&&j.updateLights(y.state.lightsArray),G.sortObjects===!0&&k.sort(qA,at),St=pA.enabled===!1||pA.isPresenting===!1||pA.hasDepthSensing()===!1,St&&_A.addToRenderList(k,F),this.info.autoReset===!0&&this.info.reset(),FA===!0&&wA.beginShadows();const lA=y.state.shadowsArray;if(GA.render(lA,F,O),FA===!0&&wA.endShadows(),(aA&&N.hasRenderPass())===!1){const XA=k.opaque,LA=k.transmissive;if(y.setupLights(),O.isArrayCamera){const PA=O.cameras;if(LA.length>0)for(let it=0,ct=PA.length;it<ct;it++){const Et=PA[it];xi(XA,LA,F,Et)}St&&_A.render(F);for(let it=0,ct=PA.length;it<ct;it++){const Et=PA[it];ca(k,F,Et,Et.viewport)}}else LA.length>0&&xi(XA,LA,F,O),St&&_A.render(F),ca(k,F,O)}oA!==null&&Z===0&&(Bt.updateMultisampleRenderTarget(oA),Bt.updateRenderTargetMipmap(oA)),aA&&N.end(G),F.isScene===!0&&F.onAfterRender(G,F,O),ZA.resetDefaultState(),iA=-1,cA=null,U.pop(),U.length>0?(y=U[U.length-1],Bt.setTextureUnits(y.state.textureUnits),FA===!0&&wA.setGlobalState(G.clippingPlanes,y.state.camera)):y=null,h.pop(),h.length>0?k=h[h.length-1]:k=null,j!==null&&j.renderEnd()};function ga(F,O,CA,aA){if(F.visible===!1)return;if(F.layers.test(O.layers)){if(F.isGroup)CA=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(O);else if(F.isLight)y.pushLight(F),F.castShadow&&y.pushShadow(F);else if(F.isSprite){const XA=O.isArrayCamera?yA:dA;if(!F.frustumCulled||F.intersectsFrustum(XA)){aA&&tt.setFromMatrixPosition(F.matrixWorld).applyMatrix4(UA);const LA=IA.update(F),PA=F.material;PA.visible&&k.push(F,LA,PA,CA,tt.z,null,O)}}else if(F.isMesh||F.isLine||F.isPoints){const XA=O.isArrayCamera?yA:dA;if(!F.frustumCulled||F.intersectsFrustum(XA)){const LA=IA.update(F),PA=F.material;if(aA&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),tt.copy(F.boundingSphere.center)):(LA.boundingSphere===null&&LA.computeBoundingSphere(),tt.copy(LA.boundingSphere.center)),tt.applyMatrix4(F.matrixWorld).applyMatrix4(UA)),Array.isArray(PA)){const it=LA.groups;for(let ct=0,Et=it.length;ct<Et;ct++){const OA=it[ct],Ft=PA[OA.materialIndex];Ft&&Ft.visible&&k.push(F,LA,Ft,CA,tt.z,OA,O)}}else PA.visible&&k.push(F,LA,PA,CA,tt.z,null,O)}}}const VA=F.children;for(let XA=0,LA=VA.length;XA<LA;XA++)ga(VA[XA],O,CA,aA)}function ca(F,O,CA,aA){const{opaque:lA,transmissive:VA,transparent:XA}=F;y.setupLightsView(CA),FA===!0&&wA.setGlobalState(G.clippingPlanes,CA),aA&&JA.viewport(KA.copy(aA)),lA.length>0&&Ca(lA,O,CA),VA.length>0&&Ca(VA,O,CA),XA.length>0&&Ca(XA,O,CA),JA.buffers.depth.setTest(!0),JA.buffers.depth.setMask(!0),JA.buffers.color.setMask(!0),JA.setPolygonOffset(!1)}function xi(F,O,CA,aA){if((CA.isScene===!0?CA.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[aA.id]===void 0){const OA=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[aA.id]=new ci(1,1,{generateMipmaps:!0,type:OA?Bi:mn,minFilter:Mo,samples:Math.max(4,Pt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}const VA=y.state.transmissionRenderTarget[aA.id],XA=aA.viewport||KA;VA.setSize(XA.z*G.transmissionResolutionScale,XA.w*G.transmissionResolutionScale);const LA=G.getRenderTarget(),PA=G.getActiveCubeFace(),it=G.getActiveMipmapLevel();G.setRenderTarget(VA),G.getClearColor(b),tA=G.getClearAlpha(),tA<1&&G.setClearColor(16777215,.5),G.clear(),St&&_A.render(CA);const ct=G.toneMapping;G.toneMapping=Ni;const Et=aA.viewport;if(aA.viewport!==void 0&&(aA.viewport=void 0),y.setupLightsView(aA),FA===!0&&wA.setGlobalState(G.clippingPlanes,aA),Ca(F,CA,aA),Bt.updateMultisampleRenderTarget(VA),Bt.updateRenderTargetMipmap(VA),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let OA=!1;for(let Ft=0,se=O.length;Ft<se;Ft++){const Ht=O[Ft],{object:Rt,geometry:ge,material:$A,group:Fe}=Ht;if($A.side===li&&Rt.layers.test(aA.layers)){const Nt=$A.side;$A.side=an,$A.needsUpdate=!0,qo(Rt,CA,aA,ge,$A,Fe),$A.side=Nt,$A.needsUpdate=!0,OA=!0}}OA===!0&&(Bt.updateMultisampleRenderTarget(VA),Bt.updateRenderTargetMipmap(VA))}G.setRenderTarget(LA,PA,it),G.setClearColor(b,tA),Et!==void 0&&(aA.viewport=Et),G.toneMapping=ct}function Ca(F,O,CA){const aA=O.isScene===!0?O.overrideMaterial:null;for(let lA=0,VA=F.length;lA<VA;lA++){const XA=F[lA],{object:LA,geometry:PA,group:it}=XA;let ct=XA.material;ct.allowOverride===!0&&aA!==null&&(ct=aA),LA.layers.test(CA.layers)&&qo(LA,O,CA,PA,ct,it)}}function qo(F,O,CA,aA,lA,VA){j!==null&&lA.isNodeMaterial&&j.setObject(F,lA),F.onBeforeRender(G,O,CA,aA,lA,VA),F.modelViewMatrix.multiplyMatrices(CA.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),lA.onBeforeRender(G,O,CA,aA,F,VA),lA.transparent===!0&&lA.side===li&&lA.forceSinglePass===!1?(lA.side=an,lA.needsUpdate=!0,G.renderBufferDirect(CA,O,aA,lA,F,VA),lA.side=na,lA.needsUpdate=!0,G.renderBufferDirect(CA,O,aA,lA,F,VA),lA.side=li):G.renderBufferDirect(CA,O,aA,lA,F,VA),F.onAfterRender(G,O,CA,aA,lA,VA)}function ko(F){let O=0;for(const CA of F)CA.texture!==null&&O++;return O}function Wi(F,O,CA){O.isScene!==!0&&(O=ft);const aA=lt.get(F),lA=y.state.lights,VA=y.state.shadowsArray,XA=lA.state.version,LA=QA.getParameters(F,lA.state,VA,O,CA,y.state.lightProbeGridArray),PA=QA.getProgramCacheKey(LA);let it=aA.programs;aA.environment=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?O.environment:null,aA.fog=O.fog;const ct=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap;aA.envMap=R.get(F.envMap||aA.environment,ct),aA.envMapRotation=aA.environment!==null&&F.envMap===null?O.environmentRotation:F.envMapRotation,it===void 0&&(F.addEventListener("dispose",Mt),it=new Map,aA.programs=it,aA.programVariants=new Map);let Et=it.get(PA);if(Et!==void 0){if(aA.currentProgram===Et&&aA.lightsStateVersion===XA)return Go(F,LA),Et}else LA.uniforms=QA.getUniforms(F),j!==null&&F.isNodeMaterial&&j.build(F,CA,LA),F.onBeforeCompile(LA,G),Et=QA.acquireProgram(LA,PA),it.set(PA,Et),aA.uniforms=LA.uniforms;const OA=aA.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(OA.clippingPlanes=wA.uniform),Go(F,LA),aA.needsLights=Me(F),aA.lightsStateVersion=XA,aA.needsLights&&(OA.ambientLightColor.value=lA.state.ambient,OA.sunLights.value=lA.state.sun,OA.sunLightShadows.value=lA.state.sunShadow,OA.directionalLights.value=lA.state.directional,OA.directionalLightShadows.value=lA.state.directionalShadow,OA.spotLights.value=lA.state.spot,OA.spotLightShadows.value=lA.state.spotShadow,OA.rectAreaLights.value=lA.state.rectArea,OA.ltc_1.value=lA.state.rectAreaLTC1,OA.ltc_2.value=lA.state.rectAreaLTC2,OA.pointLights.value=lA.state.point,OA.pointLightShadows.value=lA.state.pointShadow,OA.hemisphereLights.value=lA.state.hemi,OA.sunShadowMatrix.value=lA.state.sunShadowMatrix,OA.sunShadowCascade.value=lA.state.sunShadowCascade,OA.directionalShadowMatrix.value=lA.state.directionalShadowMatrix,OA.spotLightMatrix.value=lA.state.spotLightMatrix,OA.spotLightMap.value=lA.state.spotLightMap,OA.pointShadowMatrix.value=lA.state.pointShadowMatrix),aA.numLightProbeGrids=ko(y.state.lightProbeGridArray),aA.currentProgram=Et,aA.uniformsList=null,Et}function Ro(F,O,CA,aA,lA){const VA=lt.get(F),XA=VA.currentProgram.id+","+aA+","+lA;let LA=VA.programVariants.get(XA);return LA===void 0?(LA=Wi(F,O,CA),VA.programVariants.set(XA,LA)):(VA.currentProgram=LA,VA.uniformsList=null,VA.outputColorSpace=aA,VA.toneMapping=lA),LA}function Ba(F){if(F.uniformsList===null){const O=F.currentProgram.getUniforms();F.uniformsList=tc.seqWithValue(O.seq,F.uniforms)}return F.uniformsList}function Go(F,O){const CA=lt.get(F);CA.outputColorSpace=O.outputColorSpace,CA.batching=O.batching,CA.batchingColor=O.batchingColor,CA.instancing=O.instancing,CA.instancingColor=O.instancingColor,CA.instancingMorph=O.instancingMorph,CA.skinning=O.skinning,CA.morphTargets=O.morphTargets,CA.morphNormals=O.morphNormals,CA.morphColors=O.morphColors,CA.morphTargetsCount=O.morphTargetsCount,CA.numClippingPlanes=O.numClippingPlanes,CA.numIntersection=O.numClipIntersection,CA.vertexAlphas=O.vertexAlphas,CA.vertexTangents=O.vertexTangents,CA.toneMapping=O.toneMapping}function _r(F,O,CA,aA,lA){O.isScene!==!0&&(O=ft),Bt.resetTextureUnits();const VA=O.fog,XA=aA.isMeshStandardMaterial||aA.isMeshLambertMaterial||aA.isMeshPhongMaterial?O.environment:null,LA=oA===null?G.outputColorSpace:oA.isXRRenderTarget===!0?oA.texture.colorSpace:Gt.workingColorSpace,PA=aA.isMeshStandardMaterial||aA.isMeshLambertMaterial&&!aA.envMap||aA.isMeshPhongMaterial&&!aA.envMap,it=R.get(aA.envMap||XA,PA),ct=aA.vertexColors===!0&&!!CA.attributes.color&&CA.attributes.color.itemSize===4,Et=!!CA.attributes.tangent&&(!!aA.normalMap||aA.anisotropy>0),OA=!!CA.morphAttributes.position,Ft=!!CA.morphAttributes.normal,se=!!CA.morphAttributes.color;let Ht=Ni;aA.toneMapped&&(oA===null||oA.isXRRenderTarget===!0)&&(Ht=G.toneMapping);const Rt=CA.morphAttributes.position||CA.morphAttributes.normal||CA.morphAttributes.color,ge=Rt!==void 0?Rt.length:0,$A=lt.get(aA),Fe=y.state.lights;if(FA===!0&&(NA===!0||F!==cA)){const Ae=F===cA&&aA.id===iA;wA.setState(aA,F,Ae)}let Nt=!1,fi=!1;aA.version===$A.__version?$A.needsLights&&$A.lightsStateVersion!==Fe.state.version||lA.isBatchedMesh&&$A.batching===!1||!lA.isBatchedMesh&&$A.batching===!0||lA.isBatchedMesh&&$A.batchingColor===!0&&lA._colorsTexture===null||lA.isBatchedMesh&&$A.batchingColor===!1&&lA._colorsTexture!==null||lA.isInstancedMesh&&$A.instancing===!1||!lA.isInstancedMesh&&$A.instancing===!0||lA.isSkinnedMesh&&$A.skinning===!1||!lA.isSkinnedMesh&&$A.skinning===!0||lA.isInstancedMesh&&$A.instancingColor===!0&&lA.instanceColor===null||lA.isInstancedMesh&&$A.instancingColor===!1&&lA.instanceColor!==null||lA.isInstancedMesh&&$A.instancingMorph===!0&&lA.morphTexture===null||lA.isInstancedMesh&&$A.instancingMorph===!1&&lA.morphTexture!==null||$A.envMap!==it||aA.fog===!0&&$A.fog!==VA||$A.numClippingPlanes!==void 0&&($A.numClippingPlanes!==wA.numPlanes||$A.numIntersection!==wA.numIntersection)||$A.vertexAlphas!==ct||$A.vertexTangents!==Et||$A.morphTargets!==OA||$A.morphNormals!==Ft||$A.morphColors!==se||$A.morphTargetsCount!==ge||$A.numLightProbeGrids!==ko(y.state.lightProbeGridArray)?Nt=!0:($A.outputColorSpace!==LA||$A.toneMapping!==Ht)&&(fi=!0):(Nt=!0,$A.__version=aA.version);let wt=$A.currentProgram;(Nt===!0||fi===!0)&&(wt=fi===!0?Ro(aA,O,lA,LA,Ht):Wi(aA,O,lA),j&&aA.isNodeMaterial&&j.onUpdateProgram(aA,wt,$A));let vs=!1,rn=!1,Dn=!1;const pt=wt.getUniforms(),Zt=$A.uniforms;if(JA.useProgram(wt.program)&&(vs=!0,rn=!0,Dn=!0),aA.id!==iA&&(iA=aA.id,rn=!0),vs||cA!==F){JA.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),pt.setValue(x,"projectionMatrix",F.projectionMatrix),pt.setValue(x,"viewMatrix",F.matrixWorldInverse);const ce=pt.map.cameraPosition;ce!==void 0&&ce.setValue(x,rt.setFromMatrixPosition(F.matrixWorld)),Pt.logarithmicDepthBuffer&&pt.setValue(x,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(aA.isMeshPhongMaterial||aA.isMeshToonMaterial||aA.isMeshLambertMaterial||aA.isMeshBasicMaterial||aA.isMeshStandardMaterial||aA.isShaderMaterial)&&pt.setValue(x,"isOrthographic",F.isOrthographicCamera===!0),cA!==F&&(cA=F,rn=!0,Dn=!0)}if($A.needsLights&&(Fe.state.sunShadowMap.length>0&&pt.setValue(x,"sunShadowMap",Fe.state.sunShadowMap,Bt),Fe.state.directionalShadowMap.length>0&&pt.setValue(x,"directionalShadowMap",Fe.state.directionalShadowMap,Bt),Fe.state.spotShadowMap.length>0&&pt.setValue(x,"spotShadowMap",Fe.state.spotShadowMap,Bt),Fe.state.pointShadowMap.length>0&&pt.setValue(x,"pointShadowMap",Fe.state.pointShadowMap,Bt)),lA.isSkinnedMesh){pt.setOptional(x,lA,"bindMatrix"),pt.setOptional(x,lA,"bindMatrixInverse");const Ae=lA.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),pt.setValue(x,"boneTexture",Ae.boneTexture,Bt))}lA.isBatchedMesh&&(pt.setOptional(x,lA,"batchingTexture"),pt.setValue(x,"batchingTexture",lA._matricesTexture,Bt),pt.setOptional(x,lA,"batchingIdTexture"),pt.setValue(x,"batchingIdTexture",lA._indirectTexture,Bt),pt.setOptional(x,lA,"batchingColorTexture"),lA._colorsTexture!==null&&pt.setValue(x,"batchingColorTexture",lA._colorsTexture,Bt));const je=CA.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&T.update(lA,CA,wt),(rn||$A.receiveShadow!==lA.receiveShadow)&&($A.receiveShadow=lA.receiveShadow,pt.setValue(x,"receiveShadow",lA.receiveShadow)),(aA.isMeshStandardMaterial||aA.isMeshLambertMaterial||aA.isMeshPhongMaterial)&&aA.envMap===null&&O.environment!==null&&(Zt.envMapIntensity.value=O.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=vv()),rn){if(pt.setValue(x,"toneMappingExposure",G.toneMappingExposure),$A.needsLights&&bn(Zt,Dn),VA&&aA.fog===!0&&RA.refreshFogUniforms(Zt,VA),RA.refreshMaterialUniforms(Zt,aA,DA,MA,y.state.transmissionRenderTarget[F.id]),$A.needsLights&&$A.numLightProbeGrids>0){const Ae=K;let ce=0;for(const ln of y.state.lightProbeGridArray)ln.texture!==null&&(Ae.textures[ce]=ln.texture,Ae.min[ce]=ln.boundingBox.min,Ae.max[ce]=ln.boundingBox.max,Ae.resolution[ce]=ln.resolution,Ae.intensity[ce]=ln.intensity,ce++);for(const ln in Ae)Ae[ln].length=ce;Zt.probesSH.value=Ae.textures,Zt.probesMin.value=Ae.min,Zt.probesMax.value=Ae.max,Zt.probesResolution.value=Ae.resolution,Zt.probesIntensity.value=Ae.intensity}tc.upload(x,Ba($A),Zt,Bt)}if(aA.isShaderMaterial&&aA.uniformsNeedUpdate===!0&&(tc.upload(x,Ba($A),Zt,Bt),aA.uniformsNeedUpdate=!1),aA.isSpriteMaterial&&pt.setValue(x,"center",lA.center),pt.setValue(x,"modelViewMatrix",lA.modelViewMatrix),pt.setValue(x,"normalMatrix",lA.normalMatrix),pt.setValue(x,"modelMatrix",lA.matrixWorld),aA.uniformsGroups!==void 0){const Ae=aA.uniformsGroups;for(let ce=0,ln=Ae.length;ce<ln;ce++){const $r=Ae[ce];YA.update($r,wt),YA.bind($r,wt)}}return wt}function bn(F,O){F.ambientLightColor.needsUpdate=O,F.sunLights.needsUpdate=O,F.sunLightShadows.needsUpdate=O,F.directionalLights.needsUpdate=O,F.directionalLightShadows.needsUpdate=O,F.pointLights.needsUpdate=O,F.pointLightShadows.needsUpdate=O,F.spotLights.needsUpdate=O,F.spotLightShadows.needsUpdate=O,F.rectAreaLights.needsUpdate=O,F.hemisphereLights.needsUpdate=O}function Me(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return oA},this.setRenderTargetTextures=function(F,O,CA){const aA=lt.get(F);aA.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,aA.__autoAllocateDepthBuffer===!1&&(aA.__useRenderToTexture=!1),lt.get(F.texture).__webglTexture=O,lt.get(F.depthTexture).__webglTexture=aA.__autoAllocateDepthBuffer?void 0:CA,aA.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,O){const CA=lt.get(F);CA.__webglFramebuffer=O,CA.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(F,O=0,CA=0){oA=F,H=O,Z=CA;let aA=null,lA=!1,VA=!1;if(F){const LA=lt.get(F);if(LA.__useDefaultFramebuffer!==void 0){JA.bindFramebuffer(x.FRAMEBUFFER,LA.__webglFramebuffer),KA.copy(F.viewport),WA.copy(F.scissor),Ct=F.scissorTest,JA.viewport(KA),JA.scissor(WA),JA.setScissorTest(Ct),iA=-1;return}else if(LA.__webglFramebuffer===void 0)Bt.setupRenderTarget(F);else if(LA.__hasExternalTextures)Bt.rebindTextures(F,lt.get(F.texture).__webglTexture,lt.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){const ct=F.depthTexture;if(LA.__boundDepthTexture!==ct){if(ct!==null&&lt.has(ct)&&(F.width!==ct.image.width||F.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(F)}}const PA=F.texture;(PA.isData3DTexture||PA.isDataArrayTexture||PA.isCompressedArrayTexture)&&(VA=!0);const it=lt.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(it[O])?aA=it[O][CA]:aA=it[O],lA=!0):F.samples>0&&Bt.useMultisampledRTT(F)===!1?aA=lt.get(F).__webglMultisampledFramebuffer:Array.isArray(it)?aA=it[CA]:aA=it,KA.copy(F.viewport),WA.copy(F.scissor),Ct=F.scissorTest}else KA.copy(EA).multiplyScalar(DA).round(),WA.copy(kA).multiplyScalar(DA).round(),Ct=dt;if(CA!==0&&(aA=P),JA.bindFramebuffer(x.FRAMEBUFFER,aA)&&JA.drawBuffers(F,aA),JA.viewport(KA),JA.scissor(WA),JA.setScissorTest(Ct),lA){const LA=lt.get(F.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+O,LA.__webglTexture,CA)}else if(VA){const LA=O;for(let PA=0;PA<F.textures.length;PA++){const it=lt.get(F.textures[PA]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+PA,it.__webglTexture,CA,LA)}}else if(F!==null&&CA!==0){const LA=lt.get(F.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,LA.__webglTexture,CA)}iA=-1};function Je(F){const O=lt.get(F);return(O.__readFormat!==F.format||O.__readType!==F.type)&&(O.__readFormat=F.format,O.__readType=F.type,O.__formatReadable=Pt.textureFormatReadable(F.format),O.__typeReadable=Pt.textureTypeReadable(F.type)),O}this.readRenderTargetPixels=function(F,O,CA,aA,lA,VA,XA,LA=0){if(!(F&&F.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let PA=lt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&XA!==void 0&&(PA=PA[XA]),Array.isArray(PA)&&(PA=PA[0]),PA){const it=JA.getBoundFramebuffer(x.READ_FRAMEBUFFER);JA.bindFramebuffer(x.READ_FRAMEBUFFER,PA);try{const ct=F.textures[LA],Et=ct.format,OA=ct.type;F.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+LA);const Ft=Je(ct);if(Ft.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=F.width-aA&&CA>=0&&CA<=F.height-lA&&x.readPixels(O,CA,aA,lA,vA.convert(Et),vA.convert(OA),VA)}finally{JA.bindFramebuffer(x.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(F,O,CA,aA,lA,VA,XA,LA=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let PA=lt.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&XA!==void 0&&(PA=PA[XA]),Array.isArray(PA)&&(PA=PA[0]),PA)if(O>=0&&O<=F.width-aA&&CA>=0&&CA<=F.height-lA){const it=JA.getBoundFramebuffer(x.READ_FRAMEBUFFER);JA.bindFramebuffer(x.READ_FRAMEBUFFER,PA);const ct=F.textures[LA],Et=ct.format,OA=ct.type;F.textures.length>1&&x.readBuffer(x.COLOR_ATTACHMENT0+LA);const Ft=Je(ct);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const se=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,se),x.bufferData(x.PIXEL_PACK_BUFFER,VA.byteLength,x.STREAM_READ),x.readPixels(O,CA,aA,lA,vA.convert(Et),vA.convert(OA),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),JA.bindFramebuffer(x.READ_FRAMEBUFFER,it);const Ht=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await wU(x,Ht,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,se),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,VA),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(se),x.deleteSync(Ht),VA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,O=null,CA=0){const aA=Math.pow(2,-CA),lA=Math.floor(F.image.width*aA),VA=Math.floor(F.image.height*aA),XA=O!==null?O.x:0,LA=O!==null?O.y:0;Bt.setTexture2D(F,0),JA.activeTexture(x.TEXTURE0),x.copyTexSubImage2D(x.TEXTURE_2D,CA,0,0,XA,LA,lA,VA),JA.unbindTexture()},this.copyTextureToTexture=function(F,O,CA=null,aA=null,lA=0,VA=0){let XA,LA,PA,it,ct,Et,OA,Ft,se;const Ht=F.isCompressedTexture?F.mipmaps[VA]:F.image;if(CA!==null)XA=CA.max.x-CA.min.x,LA=CA.max.y-CA.min.y,PA=CA.isBox3?CA.max.z-CA.min.z:1,it=CA.min.x,ct=CA.min.y,Et=CA.isBox3?CA.min.z:0;else{const pt=Math.pow(2,-lA);XA=Math.floor(F.width*pt),LA=Math.floor(F.height*pt),F.isDataArrayTexture?PA=Ht.depth:F.isData3DTexture?PA=Math.floor(Ht.depth*pt):PA=1,it=0,ct=0,Et=0}aA!==null?(OA=aA.x,Ft=aA.y,se=aA.z):(OA=0,Ft=0,se=0);const Rt=vA.convert(O.format),ge=vA.convert(O.type);let $A;O.isData3DTexture?(Bt.setTexture3D(O,0),$A=x.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Bt.setTexture2DArray(O,0),$A=x.TEXTURE_2D_ARRAY):(Bt.setTexture2D(O,0),$A=x.TEXTURE_2D),JA.activeTexture(x.TEXTURE0),JA.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,O.flipY),JA.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),JA.pixelStorei(x.UNPACK_ALIGNMENT,O.unpackAlignment);const Fe=JA.getParameter(x.UNPACK_ROW_LENGTH),Nt=JA.getParameter(x.UNPACK_IMAGE_HEIGHT),fi=JA.getParameter(x.UNPACK_SKIP_PIXELS),wt=JA.getParameter(x.UNPACK_SKIP_ROWS),vs=JA.getParameter(x.UNPACK_SKIP_IMAGES);JA.pixelStorei(x.UNPACK_ROW_LENGTH,Ht.width),JA.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Ht.height),JA.pixelStorei(x.UNPACK_SKIP_PIXELS,it),JA.pixelStorei(x.UNPACK_SKIP_ROWS,ct),JA.pixelStorei(x.UNPACK_SKIP_IMAGES,Et);const rn=F.isDataArrayTexture||F.isData3DTexture,Dn=O.isDataArrayTexture||O.isData3DTexture;if(F.isDepthTexture){const pt=lt.get(F),Zt=lt.get(O),je=lt.get(pt.__renderTarget),Ae=lt.get(Zt.__renderTarget);JA.bindFramebuffer(x.READ_FRAMEBUFFER,je.__webglFramebuffer),JA.bindFramebuffer(x.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ce=0;ce<PA;ce++)rn&&(x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,lt.get(F).__webglTexture,lA,Et+ce),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,lt.get(O).__webglTexture,VA,se+ce)),x.blitFramebuffer(it,ct,it+XA,ct+LA,OA,Ft,OA+XA,Ft+LA,x.DEPTH_BUFFER_BIT,x.NEAREST);JA.bindFramebuffer(x.READ_FRAMEBUFFER,null),JA.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(lA!==0||F.isRenderTargetTexture||lt.has(F)){const pt=lt.get(F),Zt=lt.get(O);JA.bindFramebuffer(x.READ_FRAMEBUFFER,eA),JA.bindFramebuffer(x.DRAW_FRAMEBUFFER,_);for(let je=0;je<PA;je++)rn?x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,pt.__webglTexture,lA,Et+je):x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,pt.__webglTexture,lA),Dn?x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,Zt.__webglTexture,VA,se+je):x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,Zt.__webglTexture,VA),lA!==0?x.blitFramebuffer(it,ct,it+XA,ct+LA,OA,Ft,OA+XA,Ft+LA,x.COLOR_BUFFER_BIT,x.NEAREST):Dn?x.copyTexSubImage3D($A,VA,OA,Ft,se+je,it,ct,XA,LA):x.copyTexSubImage2D($A,VA,OA,Ft,it,ct,XA,LA);JA.bindFramebuffer(x.READ_FRAMEBUFFER,null),JA.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else Dn?F.isDataTexture||F.isData3DTexture?x.texSubImage3D($A,VA,OA,Ft,se,XA,LA,PA,Rt,ge,Ht.data):O.isCompressedArrayTexture?x.compressedTexSubImage3D($A,VA,OA,Ft,se,Ht.width,Ht.height,PA,Rt,Ht.data):x.texSubImage3D($A,VA,OA,Ft,se,XA,LA,PA,Rt,ge,Ht):F.isDataTexture?x.texSubImage2D(x.TEXTURE_2D,VA,OA,Ft,XA,LA,Rt,ge,Ht.data):F.isCompressedTexture?x.compressedTexSubImage2D(x.TEXTURE_2D,VA,OA,Ft,Ht.width,Ht.height,Rt,Ht.data):x.texSubImage2D(x.TEXTURE_2D,VA,OA,Ft,XA,LA,Rt,ge,Ht);JA.pixelStorei(x.UNPACK_ROW_LENGTH,Fe),JA.pixelStorei(x.UNPACK_IMAGE_HEIGHT,Nt),JA.pixelStorei(x.UNPACK_SKIP_PIXELS,fi),JA.pixelStorei(x.UNPACK_SKIP_ROWS,wt),JA.pixelStorei(x.UNPACK_SKIP_IMAGES,vs),VA===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&x.generateMipmap($A),JA.unbindTexture()},this.initRenderTarget=function(F){lt.get(F).__webglFramebuffer===void 0&&Bt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Bt.setTextureCube(F,0):F.isData3DTexture?Bt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Bt.setTexture2DArray(F,0):Bt.setTexture2D(F,0),JA.unbindTexture()},this.resetState=function(){H=0,Z=0,oA=null,JA.reset(),ZA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;const n=this.getContext();n.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(A),n.unpackColorSpace=Gt._getUnpackColorSpace()}}function Jv(a){const A=new ho;let n=15;const s=()=>(n=n*16807%2147483647,n/2147483647),r=new Map,l=K=>(r.has(K)||r.set(K,new Iu({color:K,roughness:.75,side:li})),r.get(K)),C=new Iu({color:16757018,metalness:.42,roughness:.24,emissive:16746496,emissiveIntensity:.28}),B=new pE({color:16773017}),u=new Nw(1,10,8),w=new yo(1,1,1);function Q(K,k,y=0,h=0,U=0,N=A){const G=new Zi(K,typeof k=="string"?l(k):k);return G.position.set(y,h,U),N.add(G),G}function f(K,k,y,h){const U=Q(w,k,...y,K);return U.scale.set(...h),U}function m(K,k,...y){const h=Q(u,K,...y);return h.scale.setScalar(k),h}const p=document.createElement("canvas");p.width=p.height=64;const M=p.getContext("2d"),J=M.createRadialGradient(32,32,1,32,32,32);J.addColorStop(0,"#ffffee"),J.addColorStop(.25,"#ffbd5799"),J.addColorStop(1,"#ffbb4400"),M.fillStyle=J,M.fillRect(0,0,64,64);const D=new PU(p),E=[];function V(K,k,y,h){const U=new EE(new dE({map:D,blending:Vu,depthWrite:!1}));U.scale.setScalar(h),U.position.set(K,k,y),A.add(U),E.push(U)}const q=[];if(a){let K=function(h,U=0){const N=h*27+U,G=1.55-h*1.33;return[Math.sin(N)*G,-1.46+3.11*h,Math.cos(N)*G]};Q(new ea(.2,.24,1),"#71402a",0,-1.5),Q(new ea(.46,.37,.48,22),"#a31d25",0,-1.85),Q(new ea(.475,.475,.085,22),C,0,-1.65);for(let h=0;h<13;h++){const U=[],N=[],Y=-1.48+h*.238,j=1.44-h*.097;for(let eA=0;eA<=5;eA++)for(let _=0;_<=170;_++){const H=_/170*2*Math.PI,Z=eA/5,oA=Math.sin(H*(24-h)+h*8)*.054+Math.sin(H*58)*.038+s()*.043,iA=j*(.19+.81*Z**1.5+oA*Z);U.push(Math.cos(H)*iA,Y+(1-Z)*(.62+j*.21)-oA*Z*1.8-s()*.035,Math.sin(H)*iA);const cA=eA*171+_;_&&eA&&N.push(cA-170-2,cA-1,cA,cA,cA-170-1,cA-170-2)}const P=new dn;P.setAttribute("position",new he(U,3)),P.setIndex(N),P.computeVertexNormals(),Q(P,["#0c5b42","#126947","#09714c"][h%3])}for(const[h,U,N]of[[0,14228019,.068],[3,16037153,.017]]){const G=new SE(Array.from({length:151},(Y,j)=>new z(...K(j/150,h))));Q(new Tw(G,210,N,8,!1),new Iu({color:U,roughness:.3}))}for(let h=0;h<93;h++){const U=K(h/92,3);m(B,.027,...U);if(h%3===0)V(...U,.36)}for(let h=0;h<62;h++){const U=s()*.94,N=U*40+h*2.4,G=1.48-U*1.3;m(h%2?"#e3273d":C,.042+s()*.048,Math.sin(N)*G,-1.46+3.11*U,Math.cos(N)*G)}const k=new VE;for(let h=0;h<=10;h++){const U=h*Math.PI/5,N=h%2?.155:.315;k[h?"lineTo":"moveTo"](Math.sin(U)*N,Math.cos(U)*N)}const y=new Lw(k,{depth:.065,bevelSize:.02,bevelThickness:.018,bevelSegments:2});Q(y,C,0,1.95,-.03),V(0,1.96,.15,1.12);for(const[h,U]of[[-1.21,-.65],[-.98,.61],[-.49,-.06],[.05,-.73],[.46,.68],[1.13,-.15]]){const N=1.02-.44*h,G=new z(Math.sin(U)*N,h,Math.cos(U)*N);q.push(G),m(C,.13,G.x,G.y,G.z)}}else{m("#deeffb",1.79,0,-1,0).scale.set(1.79,.36,1.79);for(let K=0;K<4;K++){const k=new ho,y=K>1?.72:1;k.scale.setScalar(y),k.position.set(...[[-.42,-.71,.2],[.51,-.71,-.05],[-.41,-.71,-.96],[.53,-.71,-.91]][K]),k.rotation.y=[.26,-.34,3,3.3][K],A.add(k),f(k,["#bc2529","#26766c","#cf6635","#aa2a34"][K],[0,.28,0],[.67,.59,.64]),f(k,"#632e28",[0,.25,.325],[.15,.4,.04]);for(const U of[-1,1]){const N=f(k,"#ebf9ff",[U*.212,.72,0],[.64,.12,.88]);N.rotation.z=-U*.77;for(const G of[0,1])f(k,B,G?[U*.34,.37,0]:[U*.21,.37,.33],G?[.04,.19,.16]:[.12,.17,.03])}const h=Q(new ea(.48,.48,.65,4),"#823627",0,.48,0,k);h.rotation.x=Math.PI/2,f(k,"#a83529",[.22,.78,0],[.14,.46,.14]),f(k,"white",[.22,1.02,0],[.17,.06,.17])}for(const[K,k,y]of[[-1.02,.2,.95],[-1.3,-.44,1.55],[1.05,.34,.75],[1.27,-.35,1.43],[.1,-.55,2.03],[-.82,-.79,1.13],[-.54,1.18,.37],[.75,1,.44]])for(let h=0;h<3;h++){const U=-.7+(.33+.22*h)*y;Q(new lc(y*(.25-.045*h),.58*y,10),"#105742",K,U,k),Q(new lc(y*(.216-.038*h),.52*y,10),"#f4fdff",K,U+.07*y,k)}V(.1,1.42,-.5,.55),m(B,.077,.1,1.42,-.5)}return{group:A,lights:E,anchors:q,map:D}}function batchTree(group){
 const sets=new Map()
 for(const obj of group.children){
  if(!obj.isMesh||!obj.geometry.index)continue
  if(!sets.has(obj.material))sets.set(obj.material,[])
  sets.get(obj.material).push(obj)
 }
 for(const [material,list] of sets){
  if(list.length<2)continue
  const pos=[],norm=[],indices=[]
  for(const obj of list){
   obj.updateMatrix()
   const geo=obj.geometry.clone().applyMatrix4(obj.matrix),base=pos.length/3
   pos.push(...geo.attributes.position.array)
   norm.push(...geo.attributes.normal.array)
   for(const k of geo.index.array)indices.push(base+k)
   group.remove(obj)
   geo.dispose()
  }
  const combined=new dn()
  combined.setAttribute("position",new he(pos,3))
  combined.setAttribute("normal",new he(norm,3))
  combined.setIndex(indices)
  group.add(new Zi(combined,material))
 }
}

function dD({ tree: a, shake: A, onNote: n }) {
  const s = st.useRef(null),
    r = st.useRef(0),
    [l, C] = st.useState(!1);
  return (
    st.useEffect(() => {
      if (a && A) r.current = 0;
    }, [A]),
    st.useEffect(() => {
      const B = s.current;
      let u;
      try {
        u = new yv({ alpha: !0, antialias: !0 });
      } catch {
        C(!0);
        return;
      }
      const { group: w, lights: Q, anchors: f, map: m } = Jv(a),
        p = new yU(),
        M = new Yw(-2, 2, 2, -2, 0.1, 30);
      if(a)batchTree(w);p.add(w, new KI(16775663, 10928615, 1.7));
      const J = new JI(16774366, 2.6);
      (J.position.set(-4, 7, 5),
        p.add(J),
        M.position.set(0, a ? 1 : 1.65, 9),
        M.lookAt(0, 0, 0),
        B.prepend(u.domElement));
      const D = B.querySelectorAll("button");let dirty=true;
      function E() {
        dirty=true;const Y = B.clientWidth,
          j = B.clientHeight;
        (u.setPixelRatio(Math.min(devicePixelRatio,1.3,600/Math.max(1,Y,j))), u.setSize(Y, j));
        const P = a ? Math.max(2.38, (1.65 * j) / Y) : 2.03;
        ((M.top = P),
          (M.bottom = -P),
          (M.left = (-P * Y) / j),
          (M.right = -M.left),
          M.updateProjectionMatrix());
      }
      const V = new ResizeObserver(E);
      (V.observe(B), E());
      let q = null,
        K = 0,
        k = 0;
      const y = (Y) => {
          Y.target === u.domElement &&
            ((q = Y.clientX), B.setPointerCapture(Y.pointerId));
        },
        h = (Y) => {
          q != null &&
            ((r.current += (Y.clientX - q) * 0.018), (q = Y.clientX));
        },
        U = () => {
          q = null;
        };
      (B.addEventListener("pointerdown", y),
        B.addEventListener("pointermove", h),
        B.addEventListener("lostpointercapture", U));
      const N = performance.now();
      function G(Y) {
        K = requestAnimationFrame(G);
        const j =
          a &&
          q === null &&
          Y - N > 1700 &&
          Math.abs(r.current - w.rotation.y) < 0.001;
        if(document.hidden||panel()||j&&!dirty||!dirty&&Y-k<30)return;dirty=false;const elapsed=Math.min(50,Y-k);
        k = Y;
        const P = (Y - N) * 0.001,
          eA = Li || !a ? 1 : 1 - Math.pow(Math.max(0, 1 - P / 1.55), 3);
        ((w.scale.y = Math.max(eA, 0.015)),
          (w.position.y = -2 * (1 - eA)),
          (w.rotation.y += (r.current - w.rotation.y) * (1-Math.exp(-elapsed/(a?69:160)))),
          !Li &&
            !a &&
            q == null &&
            (w.rotation.y += Math.cos(P * 0.75) * 0.009),
          Q.forEach(
            (_, H) =>
              (_.material.opacity = Li
                ? 0.85
                : 0.64 + 0.35 * Math.sin(P * 3 + H * 2.53)),
          ),
          u.render(p, M),
          f.forEach((_, H) => {
            const Z = _.clone().applyMatrix4(w.matrixWorld);
            ((D[H].hidden = Z.z < 0.06 || eA < 0.95),
              Z.project(M),
              (D[H].style.left = (1 + Z.x) * 50 + "%"),
              (D[H].style.top = (1 - Z.y) * 50 + "%"));
          }));
      }
      return (
        G(N),
        () => {
          (cancelAnimationFrame(K),
            V.disconnect(),
            B.removeEventListener("pointerdown", y),
            B.removeEventListener("pointermove", h),
            B.removeEventListener("lostpointercapture", U),
            w.traverse((Y) => {
              (Y instanceof Zi || Y instanceof EE) &&
                (Y.geometry.dispose(), Y.material.dispose());
            }),
            m.dispose(),
            u.dispose(),
            u.domElement.remove());
        }
      );
    }, [a]),
    v.jsxs("div", {
      className: "model",
      ref: s,
      children: [
        l && v.jsx("img", { alt: "", src: a ? ZD : YD }),
        a &&
          sn.enfeites.map((B, u) =>
            v.jsx(
              "button",
              {
                className: "bauble",
                "aria-label": "Enfeite " + (u + 1),
                onClick: () => {
                  ((r.current = 0), n(u));
                },
                style: l
                  ? {
                      left: [35, 65, 48, 36, 60, 50][u] + "%",
                      top: [75, 68, 55, 47, 36, 23][u] + "%",
                    }
                  : {},
                children: "♥",
              },
              u,
            ),
          ),
        a &&
          v.jsx("button", {
            className: "reset",
            onClick: () => (r.current = 0),
            children: "Centralizar",
          }),
      ],
    })
  );
}
return dD};