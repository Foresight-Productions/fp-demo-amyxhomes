(()=>{var Tl=0,io=1,El=2;var rs=1,Al=2,Ii=3,Tn=0,Lt=1,un=2,dn=0,ei=1,so=2,ro=3,ao=4,wl=5;var Fn=100,Cl=101,Rl=102,Il=103,Pl=104,Ll=200,Dl=201,Nl=202,Ul=203,Xs=204,qs=205,Fl=206,Ol=207,Bl=208,zl=209,kl=210,Vl=211,Gl=212,Hl=213,Wl=214,Ys=0,Zs=1,Ks=2,ti=3,Js=4,$s=5,js=6,Qs=7,oo=0,Xl=1,ql=2,jt=0,lo=1,co=2,ho=3,as=4,uo=5,fo=6,po=7;var mo=300,Gn=301,si=302,wr=303,Cr=304,os=306,er=1e3,an=1001,tr=1002,Mt=1003,Yl=1004;var ls=1005;var gt=1006,Rr=1007;var Hn=1008;var Vt=1009,go=1010,_o=1011,Pi=1012,Ir=1013,Qt=1014,en=1015,fn=1016,Pr=1017,Lr=1018,Li=1020,xo=35902,vo=35899,yo=1021,Mo=1022,qt=1023,on=1026,Wn=1027,So=1028,Dr=1029,Xn=1030,Nr=1031;var Ur=1033,cs=33776,hs=33777,us=33778,ds=33779,Fr=35840,Or=35841,Br=35842,zr=35843,kr=36196,Vr=37492,Gr=37496,Hr=37488,Wr=37489,fs=37490,Xr=37491,qr=37808,Yr=37809,Zr=37810,Kr=37811,Jr=37812,$r=37813,jr=37814,Qr=37815,ea=37816,ta=37817,na=37818,ia=37819,sa=37820,ra=37821,aa=36492,oa=36494,la=36495,ca=36283,ha=36284,ps=36285,ua=36286;var Vi=2300,nr=2301,Hs=2302,Ka=2303,Ja=2400,$a=2401,ja=2402;var Zl=3200;var bo=0,Kl=1,Yt="",Et="srgb",Gi="srgb-linear",Hi="linear",$e="srgb";var jn=7680;var Qa=519,Jl=512,$l=513,jl=514,da=515,Ql=516,ec=517,fa=518,tc=519,eo=35044;var To="300 es",$t=2e3,Wi=2001;function ih(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function sh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function bi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nc(){let i=bi("canvas");return i.style.display="block",i}var rl={},Ti=null;function Eo(...i){let e="THREE."+i.shift();Ti?Ti("log",e,...i):console.log(e,...i)}function ic(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ce(...i){i=ic(i);let e="THREE."+i.shift();if(Ti)Ti("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=ic(i);let e="THREE."+i.shift();if(Ti)Ti("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ir(...i){let e=i.join(" ");e in rl||(rl[e]=!0,Ce(...i))}function sc(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rc={[Ys]:Zs,[Ks]:js,[Js]:Qs,[ti]:$s,[Zs]:Ys,[js]:Ks,[Qs]:Js,[$s]:ti},ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Aa=Math.PI/180,sr=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function rh(i,e){return(i%e+e)%e}function wa(i,e,t){return(1-t)*i+t*e}function Fi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Io=class Io{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Io.prototype.isVector2=!0;var Ye=Io,cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||c!==h||l!==m||u!==_){let p=c*h+l*m+u*_+f*M;p<0&&(h=-h,m=-m,_=-_,M=-M,p=-p);let d=1-o;if(p<.9995){let S=Math.acos(p),E=Math.sin(S);d=Math.sin(d*S)/E,o=Math.sin(o*S)/E,c=c*d+h*o,l=l*d+m*o,u=u*d+_*o,f=f*d+M*o}else{c=c*d+h*o,l=l*d+m*o,u=u*d+_*o,f=f*d+M*o;let S=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=S,l*=S,u*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+u*f+c*m-l*h,e[t+1]=c*_+u*h+l*f-o*m,e[t+2]=l*_+u*m+o*h-c*f,e[t+3]=u*_-o*f-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*m*_,this._y=l*m*f-h*u*_,this._z=l*u*_+h*m*f,this._w=l*u*f-h*m*_;break;case"YXZ":this._x=h*u*f+l*m*_,this._y=l*m*f-h*u*_,this._z=l*u*_-h*m*f,this._w=l*u*f+h*m*_;break;case"ZXY":this._x=h*u*f-l*m*_,this._y=l*m*f+h*u*_,this._z=l*u*_+h*m*f,this._w=l*u*f-h*m*_;break;case"ZYX":this._x=h*u*f-l*m*_,this._y=l*m*f+h*u*_,this._z=l*u*_-h*m*f,this._w=l*u*f+h*m*_;break;case"YZX":this._x=h*u*f+l*m*_,this._y=l*m*f+h*u*_,this._z=l*u*_-h*m*f,this._w=l*u*f-h*m*_;break;case"XZY":this._x=h*u*f-l*m*_,this._y=l*m*f-h*u*_,this._z=l*u*_+h*m*f,this._w=l*u*f+h*m*_;break;default:Ce("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Po=class Po{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Po.prototype.isVector3=!0;var k=Po,Ca=new k,al=new cn,Lo=class Lo{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],m=n[5],_=n[8],M=s[0],p=s[3],d=s[6],S=s[1],E=s[4],b=s[7],R=s[2],T=s[5],I=s[8];return r[0]=a*M+o*S+c*R,r[3]=a*p+o*E+c*T,r[6]=a*d+o*b+c*I,r[1]=l*M+u*S+f*R,r[4]=l*p+u*E+f*T,r[7]=l*d+u*b+f*I,r[2]=h*M+m*S+_*R,r[5]=h*p+m*E+_*T,r[8]=h*d+m*b+_*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,m=l*r-a*c,_=t*f+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=f*M,e[1]=(s*l-u*n)*M,e[2]=(o*n-s*a)*M,e[3]=h*M,e[4]=(u*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lo.prototype.isMatrix3=!0;var Ne=Lo,Ra=new Ne,ol=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ah(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=bn(s.r),s.g=bn(s.g),s.b=bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yt?Hi:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:Hi,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:$e,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var Ve=ah();function bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ci,rr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ci===void 0&&(ci=bi("canvas")),ci.width=e.width,ci.height=e.height;let s=ci.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ci}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bn(t[n]/255)*255):t[n]=bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oh=0,Ei=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ce("Texture: Unable to serialize Texture."),{})}var lh=0,Pa=new k,wt=class i extends ln{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=an,s=an,r=gt,a=Hn,o=qt,c=Vt,l=i.DEFAULT_ANISOTROPY,u=Yt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=ms(),this.name="",this.source=new Ei(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ce(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=mo;wt.DEFAULT_ANISOTROPY=1;var Do=class Do{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],m=c[5],_=c[9],M=c[2],p=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+M)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,b=(m+1)/2,R=(d+1)/2,T=(u+h)/4,I=(f+M)/4,x=(_+p)/4;return E>b&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=I/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=x/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=x/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-_)*(p-_)+(f-M)*(f-M)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(f-M)/S,this.z=(h-u)/S,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Do.prototype.isVector4=!0;var ot=Do,ar=class extends ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new wt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ei(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends ar{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xi=class extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var or=class extends wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class Ar{constructor(e,t,n,s,r,a,o,c,l,u,f,h,m,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,h,m,_,M,p)}set(e,t,n,s,r,a,o,c,l,u,f,h,m,_,M,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=_,d[11]=M,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ar().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hi.setFromMatrixColumn(e,0).length(),r=1/hi.setFromMatrixColumn(e,1).length(),a=1/hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*f,_=o*u,M=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=m+_*l,t[5]=h-M*l,t[9]=-o*c,t[2]=M-h*l,t[6]=_+m*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,m=c*f,_=l*u,M=l*f;t[0]=h+M*o,t[4]=_*o-m,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=m*o-_,t[6]=M+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,m=c*f,_=l*u,M=l*f;t[0]=h-M*o,t[4]=-a*f,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,m=a*f,_=o*u,M=o*f;t[0]=c*u,t[4]=_*l-m,t[8]=h*l+M,t[1]=c*f,t[5]=M*l+h,t[9]=m*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,m=a*l,_=o*c,M=o*l;t[0]=c*u,t[4]=M-h*f,t[8]=_*f+m,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=m*f+_,t[10]=h-M*f}else if(e.order==="XZY"){let h=a*c,m=a*l,_=o*c,M=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+M,t[5]=a*u,t[9]=m*f-_,t[2]=_*f-m,t[6]=o*u,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ch,e,hh)}lookAt(e,t,n){let s=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Rn.crossVectors(n,Ft),Rn.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Rn.crossVectors(n,Ft)),Rn.normalize(),bs.crossVectors(Ft,Rn),s[0]=Rn.x,s[4]=bs.x,s[8]=Ft.x,s[1]=Rn.y,s[5]=bs.y,s[9]=Ft.y,s[2]=Rn.z,s[6]=bs.z,s[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],m=n[13],_=n[2],M=n[6],p=n[10],d=n[14],S=n[3],E=n[7],b=n[11],R=n[15],T=s[0],I=s[4],x=s[8],A=s[12],N=s[1],w=s[5],F=s[9],H=s[13],X=s[2],D=s[6],V=s[10],z=s[14],j=s[3],Q=s[7],ce=s[11],ve=s[15];return r[0]=a*T+o*N+c*X+l*j,r[4]=a*I+o*w+c*D+l*Q,r[8]=a*x+o*F+c*V+l*ce,r[12]=a*A+o*H+c*z+l*ve,r[1]=u*T+f*N+h*X+m*j,r[5]=u*I+f*w+h*D+m*Q,r[9]=u*x+f*F+h*V+m*ce,r[13]=u*A+f*H+h*z+m*ve,r[2]=_*T+M*N+p*X+d*j,r[6]=_*I+M*w+p*D+d*Q,r[10]=_*x+M*F+p*V+d*ce,r[14]=_*A+M*H+p*z+d*ve,r[3]=S*T+E*N+b*X+R*j,r[7]=S*I+E*w+b*D+R*Q,r[11]=S*x+E*F+b*V+R*ce,r[15]=S*A+E*H+b*z+R*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],m=e[14],_=e[3],M=e[7],p=e[11],d=e[15],S=c*m-l*h,E=o*m-l*f,b=o*h-c*f,R=a*m-l*u,T=a*h-c*u,I=a*f-o*u;return t*(M*S-p*E+d*b)-n*(_*S-p*R+d*T)+s*(_*E-M*R+d*I)-r*(_*b-M*T+p*I)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],m=e[11],_=e[12],M=e[13],p=e[14],d=e[15],S=t*o-n*a,E=t*c-s*a,b=t*l-r*a,R=n*c-s*o,T=n*l-r*o,I=s*l-r*c,x=u*M-f*_,A=u*p-h*_,N=u*d-m*_,w=f*p-h*M,F=f*d-m*M,H=h*d-m*p,X=S*H-E*F+b*w+R*N-T*A+I*x;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/X;return e[0]=(o*H-c*F+l*w)*D,e[1]=(s*F-n*H-r*w)*D,e[2]=(M*I-p*T+d*R)*D,e[3]=(h*T-f*I-m*R)*D,e[4]=(c*N-a*H-l*A)*D,e[5]=(t*H-s*N+r*A)*D,e[6]=(p*b-_*I-d*E)*D,e[7]=(u*I-h*b+m*E)*D,e[8]=(a*F-o*N+l*x)*D,e[9]=(n*N-t*F-r*x)*D,e[10]=(_*T-M*b+d*S)*D,e[11]=(f*b-u*T-m*S)*D,e[12]=(o*A-a*w-c*x)*D,e[13]=(t*w-n*A+s*x)*D,e[14]=(M*E-_*R-p*S)*D,e[15]=(u*R-f*E+h*S)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,m=r*u,_=r*f,M=a*u,p=a*f,d=o*f,S=c*l,E=c*u,b=c*f,R=n.x,T=n.y,I=n.z;return s[0]=(1-(M+d))*R,s[1]=(m+b)*R,s[2]=(_-E)*R,s[3]=0,s[4]=(m-b)*T,s[5]=(1-(h+d))*T,s[6]=(p+S)*T,s[7]=0,s[8]=(_+E)*I,s[9]=(p-S)*I,s[10]=(1-(h+M))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hi.set(s[0],s[1],s[2]).length(),o=hi.set(s[4],s[5],s[6]).length(),c=hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zt.copy(this);let l=1/a,u=1/o,f=1/c;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=u,Zt.elements[5]*=u,Zt.elements[6]*=u,Zt.elements[8]*=f,Zt.elements[9]*=f,Zt.elements[10]*=f,t.setFromRotationMatrix(Zt),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=$t,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),_,M;if(c)_=r/(a-r),M=a*r/(a-r);else if(o===$t)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Wi)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$t,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),_,M;if(c)_=1/(a-r),M=a/(a-r);else if(o===$t)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===Wi)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ar.prototype.isMatrix4=!0;var mt=Ar,hi=new k,Zt=new mt,ch=new k(0,0,0),hh=new k(1,1,1),Rn=new k,bs=new k,Ft=new k,cl=new mt,hl=new cn,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var qi=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uh=0,ul=new k,ui=new cn,xn=new mt,Ts=new k,Oi=new k,dh=new k,fh=new cn,dl=new k(1,0,0),fl=new k(0,1,0),pl=new k(0,0,1),ml={type:"added"},ph={type:"removed"},di={type:"childadded",child:null},La={type:"childremoved",child:null},Xt=class i extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new On,n=new cn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Ne}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.multiply(ui),this}rotateOnWorldAxis(e,t){return ui.setFromAxisAngle(e,t),this.quaternion.premultiply(ui),this}rotateX(e){return this.rotateOnAxis(dl,e)}rotateY(e){return this.rotateOnAxis(fl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dl,e)}translateY(e){return this.translateOnAxis(fl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(Oi,Ts,this.up):xn.lookAt(Ts,Oi,this.up),this.quaternion.setFromRotationMatrix(xn),s&&(xn.extractRotation(s.matrixWorld),ui.setFromRotationMatrix(xn),this.quaternion.premultiply(ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),di.child=e,this.dispatchEvent(di),di.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ph),La.child=e,this.dispatchEvent(La),La.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,e,dh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oi,fh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new k(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},mh={type:"move"},Ai=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),d=this._getHandJoint(l,M);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,_=.005;l.inputState.pinching&&h>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ac={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ve.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ve.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ve.workingColorSpace){if(e=rh(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Da(a,r,e+1/3),this.g=Da(a,r,e),this.b=Da(a,r,e-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&Ce("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ce("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ce("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=ac[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ce("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return Ve.workingToColorSpace(Tt.copy(this),e),Math.round(He(Tt.r*255,0,255))*65536+Math.round(He(Tt.g*255,0,255))*256+Math.round(He(Tt.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ve.workingColorSpace){Ve.workingToColorSpace(Tt.copy(this),t);let n=Tt.r,s=Tt.g,r=Tt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ve.workingColorSpace){return Ve.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Et){Ve.workingToColorSpace(Tt.copy(this),e);let t=Tt.r,n=Tt.g,s=Tt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Es);let n=wa(In.h,Es.h,t),s=wa(In.s,Es.s,t),r=wa(In.l,Es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tt=new Ze;Ze.NAMES=ac;var Yi=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kt=new k,vn=new k,Na=new k,yn=new k,fi=new k,pi=new k,gl=new k,Ua=new k,Fa=new k,Oa=new k,Ba=new ot,za=new ot,ka=new ot,Un=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kt.subVectors(e,t),s.cross(Kt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kt.subVectors(s,t),vn.subVectors(n,t),Na.subVectors(e,t);let a=Kt.dot(Kt),o=Kt.dot(vn),c=Kt.dot(Na),l=vn.dot(vn),u=vn.dot(Na),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,m=(l*c-o*u)*h,_=(a*u-o*c)*h;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yn.x),c.addScaledVector(a,yn.y),c.addScaledVector(o,yn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(za,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(e,t,n,s){return Kt.subVectors(n,t),vn.subVectors(e,t),Kt.cross(vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),Kt.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fi.subVectors(s,n),pi.subVectors(r,n),Ua.subVectors(e,n);let c=fi.dot(Ua),l=pi.dot(Ua);if(c<=0&&l<=0)return t.copy(n);Fa.subVectors(e,s);let u=fi.dot(Fa),f=pi.dot(Fa);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(fi,a);Oa.subVectors(e,r);let m=fi.dot(Oa),_=pi.dot(Oa);if(_>=0&&m<=_)return t.copy(r);let M=m*l-c*_;if(M<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(n).addScaledVector(pi,o);let p=u*_-m*f;if(p<=0&&f-u>=0&&m-_>=0)return gl.subVectors(r,s),o=(f-u)/(f-u+(m-_)),t.copy(s).addScaledVector(gl,o);let d=1/(p+M+h);return a=M*d,o=h*d,t.copy(n).addScaledVector(fi,a).addScaledVector(pi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jt):Jt.fromBufferAttribute(r,a),Jt.applyMatrix4(e.matrixWorld),this.expandByPoint(Jt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),As.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(e.matrixWorld),this.union(As)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jt),Jt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bi),ws.subVectors(this.max,Bi),mi.subVectors(e.a,Bi),gi.subVectors(e.b,Bi),_i.subVectors(e.c,Bi),Pn.subVectors(gi,mi),Ln.subVectors(_i,gi),Zn.subVectors(mi,_i);let t=[0,-Pn.z,Pn.y,0,-Ln.z,Ln.y,0,-Zn.z,Zn.y,Pn.z,0,-Pn.x,Ln.z,0,-Ln.x,Zn.z,0,-Zn.x,-Pn.y,Pn.x,0,-Ln.y,Ln.x,0,-Zn.y,Zn.x,0];return!Va(t,mi,gi,_i,ws)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,mi,gi,_i,ws))?!1:(Cs.crossVectors(Pn,Ln),t=[Cs.x,Cs.y,Cs.z],Va(t,mi,gi,_i,ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new k,new k,new k,new k,new k,new k,new k,new k],Jt=new k,As=new Bn,mi=new k,gi=new k,_i=new k,Pn=new k,Ln=new k,Zn=new k,Bi=new k,ws=new k,Cs=new k,Kn=new k;function Va(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);let o=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),c=e.dot(Kn),l=t.dot(Kn),u=n.dot(Kn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var pt=new k,Rs=new Ye,gh=0,Bt=class extends ln{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=eo,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rs.fromBufferAttribute(this,t),Rs.applyMatrix3(e),this.setXY(t,Rs.x,Rs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==eo&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Zi=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ki=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_h=new Bn,zi=new k,Ga=new k,wi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_h.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zi.subVectors(e,this.center);let t=zi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zi.copy(e.center).add(Ga)),this.expandByPoint(zi.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xh=0,Ht=new mt,Ha=new Xt,xi=new k,Ot=new Bn,ki=new Bn,yt=new k,hn=class i extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ih(e)?Ki:Zi)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,n){return Ht.makeTranslation(e,t,n),this.applyMatrix4(Ht),this}scale(e,t,n){return Ht.makeScale(e,t,n),this.applyMatrix4(Ht),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ot.setFromBufferAttribute(r),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ki.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Ot.min,ki.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,ki.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(ki.min),Ot.expandByPoint(ki.max))}Ot.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)yt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)yt.fromBufferAttribute(o,l),c&&(xi.fromBufferAttribute(e,l),yt.add(xi)),s=Math.max(s,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let x=0;x<n.count;x++)o[x]=new k,c[x]=new k;let l=new k,u=new k,f=new k,h=new Ye,m=new Ye,_=new Ye,M=new k,p=new k;function d(x,A,N){l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,N),h.fromBufferAttribute(r,x),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,N),u.sub(l),f.sub(l),m.sub(h),_.sub(h);let w=1/(m.x*_.y-_.x*m.y);isFinite(w)&&(M.copy(u).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(w),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(w),o[x].add(M),o[A].add(M),o[N].add(M),c[x].add(p),c[A].add(p),c[N].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let x=0,A=S.length;x<A;++x){let N=S[x],w=N.start,F=N.count;for(let H=w,X=w+F;H<X;H+=3)d(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let E=new k,b=new k,R=new k,T=new k;function I(x){R.fromBufferAttribute(s,x),T.copy(R);let A=o[x];E.copy(A),E.sub(R.multiplyScalar(R.dot(A))).normalize(),b.crossVectors(T,A);let w=b.dot(c[x])<0?-1:1;a.setXYZW(x,E.x,E.y,E.z,w)}for(let x=0,A=S.length;x<A;++x){let N=S[x],w=N.start,F=N.count;for(let H=w,X=w+F;H<X;H+=3)I(e.getX(H+0)),I(e.getX(H+1)),I(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,u=new k,f=new k;if(e)for(let h=0,m=e.count;h<m;h+=3){let _=e.getX(h+0),M=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),m=0,_=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*u;for(let d=0;d<u;d++)h[_++]=l[m++]}return new Bt(h,u,f)}if(this.index===null)return Ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vh=0,ni=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=ei,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xs,this.blendDst=qs,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jn,this.stencilZFail=jn,this.stencilZPass=jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ce(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ce(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xs&&(n.blendSrc=this.blendSrc),this.blendDst!==qs&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Sn=new k,Wa=new k,Is=new k,Dn=new k,Xa=new k,Ps=new k,qa=new k,lr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wa.copy(e).add(t).multiplyScalar(.5),Is.copy(t).sub(e).normalize(),Dn.copy(this.origin).sub(Wa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Is),o=Dn.dot(this.direction),c=-Dn.dot(Is),l=Dn.lengthSq(),u=Math.abs(1-a*a),f,h,m,_;if(u>0)if(f=a*c-o,h=a*o-c,_=r*u,f>=0)if(h>=-_)if(h<=_){let M=1/u;f*=M,h*=M,m=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;else h<=-_?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=_?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),m=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wa).addScaledVector(Is,h),m}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);let n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,s,r){Xa.subVectors(t,e),Ps.subVectors(n,e),qa.crossVectors(Xa,Ps);let a=this.direction.dot(qa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Dn.subVectors(this.origin,e);let c=o*this.direction.dot(Ps.crossVectors(Dn,Ps));if(c<0)return null;let l=o*this.direction.dot(Xa.cross(Dn));if(l<0||c+l>a)return null;let u=-o*Dn.dot(qa);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_l=new mt,Jn=new lr,Ls=new wi,xl=new k,Ds=new k,Ns=new k,Us=new k,Ya=new k,Fs=new k,vl=new k,Os=new k,Nt=class extends Xt{constructor(e=new hn,t=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(Ya.fromBufferAttribute(f,e),a?Fs.addScaledVector(Ya,u):Fs.addScaledVector(Ya.sub(t),u))}t.add(Fs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),!(Ls.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Ls,xl)===null||Jn.origin.distanceToSquared(xl)>(e.far-e.near)**2))&&(_l.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(_l),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){let p=h[_],d=a[p.materialIndex],S=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,R=E;b<R;b+=3){let T=o.getX(b),I=o.getX(b+1),x=o.getX(b+2);s=Bs(this,d,e,n,l,u,f,T,I,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=_,d=M;p<d;p+=3){let S=o.getX(p),E=o.getX(p+1),b=o.getX(p+2);s=Bs(this,a,e,n,l,u,f,S,E,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=h.length;_<M;_++){let p=h[_],d=a[p.materialIndex],S=Math.max(p.start,m.start),E=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let b=S,R=E;b<R;b+=3){let T=b,I=b+1,x=b+2;s=Bs(this,d,e,n,l,u,f,T,I,x),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let p=_,d=M;p<d;p+=3){let S=p,E=p+1,b=p+2;s=Bs(this,a,e,n,l,u,f,S,E,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function yh(i,e,t,n,s,r,a,o){let c;if(e.side===Lt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Tn,o),c===null)return null;Os.copy(o),Os.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Os);return l<t.near||l>t.far?null:{distance:l,point:Os.clone(),object:i}}function Bs(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ds),i.getVertexPosition(c,Ns),i.getVertexPosition(l,Us);let u=yh(i,e,t,n,Ds,Ns,Us,vl);if(u){let f=new k;Un.getBarycoord(vl,Ds,Ns,Us,f),s&&(u.uv=Un.getInterpolatedAttribute(s,o,c,l,f,new Ye)),r&&(u.uv1=Un.getInterpolatedAttribute(r,o,c,l,f,new Ye)),a&&(u.normal=Un.getInterpolatedAttribute(a,o,c,l,f,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new k,materialIndex:0};Un.getNormal(Ds,Ns,Us,h.normal),u.face=h,u.barycoord=f}return u}var cr=class extends wt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Mt,u=Mt,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Za=new k,Mh=new k,Sh=new Ne,rn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Za.subVectors(n,t).cross(Mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sh.getNormalMatrix(e),s=this.coplanarPoint(Za).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$n=new wi,bh=new Ye(.5,.5),zs=new k,$i=class{constructor(e=new rn,t=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$t,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],m=r[7],_=r[8],M=r[9],p=r[10],d=r[11],S=r[12],E=r[13],b=r[14],R=r[15];if(s[0].setComponents(l-a,m-u,d-_,R-S).normalize(),s[1].setComponents(l+a,m+u,d+_,R+S).normalize(),s[2].setComponents(l+o,m+f,d+M,R+E).normalize(),s[3].setComponents(l-o,m-f,d-M,R-E).normalize(),n)s[4].setComponents(c,h,p,b).normalize(),s[5].setComponents(l-c,m-h,d-p,R-b).normalize();else if(s[4].setComponents(l-c,m-h,d-p,R-b).normalize(),t===$t)s[5].setComponents(l+c,m+h,d+p,R+b).normalize();else if(t===Wi)s[5].setComponents(c,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(e){$n.center.set(0,0,0);let t=bh.distanceTo(e.center);return $n.radius=.7071067811865476+t,$n.applyMatrix4(e.matrixWorld),this.intersectsSphere($n)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zs.x=s.normal.x>0?e.max.x:e.min.x,zs.y=s.normal.y>0?e.max.y:e.min.y,zs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ji=class extends wt{constructor(e=[],t=Gn,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qi=class extends wt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var En=class extends wt{constructor(e,t,n=Qt,s,r,a,o=Mt,c=Mt,l,u=on,f=1){if(u!==on&&u!==Wn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ei(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hr=class extends En{constructor(e,t=Qt,n=Gn,s,r,a=Mt,o=Mt,c,l=on){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},es=class extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ci=class i extends hn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,m=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function _(M,p,d,S,E,b,R,T,I,x,A){let N=b/I,w=R/x,F=b/2,H=R/2,X=T/2,D=I+1,V=x+1,z=0,j=0,Q=new k;for(let ce=0;ce<V;ce++){let ve=ce*w-H;for(let Se=0;Se<D;Se++){let Ge=Se*N-F;Q[M]=Ge*S,Q[p]=ve*E,Q[d]=X,l.push(Q.x,Q.y,Q.z),Q[M]=0,Q[p]=0,Q[d]=T>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(Se/I),f.push(1-ce/x),z+=1}}for(let ce=0;ce<x;ce++)for(let ve=0;ve<I;ve++){let Se=h+ve+D*ce,Ge=h+ve+D*(ce+1),Je=h+(ve+1)+D*(ce+1),Re=h+(ve+1)+D*ce;c.push(Se,Ge,Re),c.push(Ge,Je,Re),j+=6}o.addGroup(m,j,A),m+=j,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ii=class i extends hn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,m=[],_=[],M=[],p=[];for(let d=0;d<u;d++){let S=d*h-a;for(let E=0;E<l;E++){let b=E*f-r;_.push(b,-S,0),M.push(0,0,1),p.push(E/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let S=0;S<o;S++){let E=S+l*d,b=S+l*(d+1),R=S+1+l*(d+1),T=S+1+l*d;m.push(E,b,T),m.push(b,R,T)}this.setIndex(m),this.setAttribute("position",new Wt(_,3)),this.setAttribute("normal",new Wt(M,3)),this.setAttribute("uv",new Wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ri(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yl(s))s.isRenderTargetTexture?(Ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ct(i){let e={};for(let t=0;t<i.length;t++){let n=ri(i[t]);for(let s in n)e[s]=n[s]}return e}function yl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Th(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ao(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ve.workingColorSpace}var oc={clone:ri,merge:Ct},Eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eh,this.fragmentShader=Ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ri(e.uniforms),this.uniformsGroups=Th(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ur=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var dr=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fr=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ks(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var zn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pr=class extends zn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ja,endingEnd:Ja}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $a:r=e,o=2*t-n;break;case ja:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $a:a=e,c=2*n-t;break;case ja:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),M=_*_,p=M*_,d=-h*p+2*h*M-h*_,S=(1+h)*p+(-1.5-2*h)*M+(-.5+h)*_+1,E=(-1-m)*p+(1.5+m)*M+.5*_,b=m*p-m*M;for(let R=0;R!==o;++R)r[R]=d*a[u+R]+S*a[l+R]+E*a[c+R]+b*a[f+R];return r}},mr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},gr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_r=class extends zn{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.settings||this.DefaultSettings_,f=u.inTangents,h=u.outTangents;if(!f||!h){let M=(n-t)/(s-t),p=1-M;for(let d=0;d!==o;++d)r[d]=a[l+d]*p+a[c+d]*M;return r}let m=o*2,_=e-1;for(let M=0;M!==o;++M){let p=a[l+M],d=a[c+M],S=_*m+M*2,E=h[S],b=h[S+1],R=e*m+M*2,T=f[R],I=f[R+1],x=(n-t)/(s-t),A,N,w,F,H;for(let X=0;X<8;X++){A=x*x,N=A*x,w=1-x,F=w*w,H=F*w;let V=H*t+3*F*x*E+3*w*A*T+N*s-n;if(Math.abs(V)<1e-10)break;let z=3*F*(E-t)+6*w*x*(T-E)+3*A*(s-T);if(Math.abs(z)<1e-10)break;x=x-V/z,x=Math.max(0,Math.min(1,x))}r[M]=H*p+3*F*x*b+3*w*A*I+N*d}return r}},kt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ks(t,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ks(e.times,Array),values:ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _r(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Vi:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case Hs:t=this.InterpolantFactoryMethodSmooth;break;case Ka:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ce("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return Hs;case this.InterpolantFactoryMethodBezier:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ie("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ie("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&sh(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ie("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hs,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,h=f-n,m=f+n;for(let _=0;_!==n;++_){let M=t[f+_];if(M!==t[h+_]||M!==t[m+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let m=0;m!==n;++m)t[h+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kt.prototype.ValueTypeName="";kt.prototype.TimeBufferType=Float32Array;kt.prototype.ValueBufferType=Float32Array;kt.prototype.DefaultInterpolation=nr;var kn=class extends kt{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=Vi;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};xr.prototype.ValueTypeName="color";var vr=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};vr.prototype.ValueTypeName="number";var yr=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)cn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ts=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yr(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Vn=class extends kt{constructor(e,t,n){super(e,t,n)}};Vn.prototype.ValueTypeName="string";Vn.prototype.ValueBufferType=Array;Vn.prototype.DefaultInterpolation=Vi;Vn.prototype.InterpolantFactoryMethodLinear=void 0;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends kt{constructor(e,t,n,s){super(e,t,n,s)}};Mr.prototype.ValueTypeName="vector";var Ws={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ml(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ml(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ml(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sr=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let m=l[f],_=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lc=new Sr,Ri=class{constructor(e){this.manager=e!==void 0?e:lc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var vi=new WeakMap,br=class extends Ri{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ws.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=vi.get(a);f===void 0&&(f=[],vi.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=bi("img");function c(){u(),t&&t(this);let f=vi.get(this)||[];for(let h=0;h<f.length;h++){let m=f[h];m.onLoad&&m.onLoad(this)}vi.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Ws.remove(`image:${e}`);let h=vi.get(this)||[];for(let m=0;m<h.length;m++){let _=h[m];_.onError&&_.onError(f)}vi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ws.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var ns=class extends Ri{constructor(e){super(e)}load(e,t,n,s){let r=new wt,a=new br(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Vs=new k,Gs=new cn,sn=new k,is=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=$t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vs,Gs,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vs,Gs,sn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Vs,Gs,sn),sn.x===1&&sn.y===1&&sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vs,Gs,sn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Nn=new k,Sl=new Ye,bl=new Ye,At=class extends is{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nn.x,Nn.y).multiplyScalar(-e/Nn.z)}getViewSize(e,t){return this.getViewBounds(e,Sl,bl),t.subVectors(bl,Sl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ss=class extends is{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var yi=-90,Mi=1,Tr=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new At(yi,Mi,e,t);s.layers=this.layers,this.add(s);let r=new At(yi,Mi,e,t);r.layers=this.layers,this.add(r);let a=new At(yi,Mi,e,t);a.layers=this.layers,this.add(a);let o=new At(yi,Mi,e,t);o.layers=this.layers,this.add(o);let c=new At(yi,Mi,e,t);c.layers=this.layers,this.add(c);let l=new At(yi,Mi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===$t)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Er=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wo="\\[\\]\\.:\\/",wh=new RegExp("["+wo+"]","g"),Co="[^"+wo+"]",Ch="[^"+wo.replace("\\.","")+"]",Rh=/((?:WC+[\/:])*)/.source.replace("WC",Co),Ih=/(WCOD+)?/.source.replace("WCOD",Ch),Ph=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Co),Lh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Co),Dh=new RegExp("^"+Rh+Ih+Ph+Lh+"$"),Nh=["material","materials","bones","map"],to=class{constructor(e,t,n){let s=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},at=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wh,"")}static parseTrackName(e){let t=Dh.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=to;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nm=new Float32Array(1);var No=class No{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};No.prototype.isMatrix2=!0;var no=No;function Ro(i,e,t,n){let s=Uh(n);switch(t){case yo:return i*e;case So:return i*e/s.components*s.byteLength;case Dr:return i*e/s.components*s.byteLength;case Xn:return i*e*2/s.components*s.byteLength;case Nr:return i*e*2/s.components*s.byteLength;case Mo:return i*e*3/s.components*s.byteLength;case qt:return i*e*4/s.components*s.byteLength;case Ur:return i*e*4/s.components*s.byteLength;case cs:case hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case us:case ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Or:case zr:return Math.max(i,16)*Math.max(e,8)/4;case Fr:case Br:return Math.max(i,8)*Math.max(e,8)/2;case kr:case Vr:case Hr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case fs:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $r:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ea:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ta:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case na:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ia:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ra:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case aa:case oa:case la:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ca:case ha:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ps:case ua:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uh(i){switch(i){case Vt:case go:return{byteLength:1,components:1};case Pi:case _o:case fn:return{byteLength:2,components:1};case Pr:case Lr:return{byteLength:2,components:4};case Qt:case Ir:case en:return{byteLength:4,components:1};case xo:case vo:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Pc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Oh(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<f.length;m++){let _=f[h],M=f[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++h,f[h]=M)}f.length=h+1;for(let m=0,_=f.length;m<_;m++){let M=f[m];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zh=`#ifdef USE_ALPHAHASH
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
#endif`,kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wh=`#ifdef USE_AOMAP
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
#endif`,Xh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qh=`#ifdef USE_BATCHING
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
#endif`,Yh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$h=`#ifdef USE_IRIDESCENCE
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
#endif`,jh=`#ifdef USE_BUMPMAP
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
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ru=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,au=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ou=`#define PI 3.141592653589793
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
} // validated`,lu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cu=`vec3 transformedNormal = objectNormal;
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
#endif`,hu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,du=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",mu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,_u=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xu=`#ifdef USE_ENVMAP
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
#endif`,vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yu=`#ifdef USE_ENVMAP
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
#endif`,Mu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eu=`#ifdef USE_GRADIENTMAP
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
}`,Au=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ru=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,Iu=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Pu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Du=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uu=`PhysicalMaterial material;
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
#endif`,Fu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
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
}`,Ou=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bu=`#if defined( RE_IndirectDiffuse )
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
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ku=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Vu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zu=`#if defined( USE_POINTS_UV )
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
#endif`,Ku=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ju=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$u=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ju=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ed=`#ifdef USE_MORPHTARGETS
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
#endif`,td=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,id=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ad=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,od=`#ifdef USE_NORMALMAP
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
#endif`,ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ud=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,bd=`float getShadowMask() {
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
}`,Td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ed=`#ifdef USE_SKINNING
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
#endif`,Ad=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wd=`#ifdef USE_SKINNING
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
#endif`,Cd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ld=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Dd=`#ifdef USE_TRANSMISSION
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Od=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zd=`uniform sampler2D t2D;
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
}`,kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wd=`#include <common>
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
}`,Xd=`#if DEPTH_PACKING == 3200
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
}`,qd=`#define DISTANCE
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
}`,Yd=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jd=`uniform float scale;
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
}`,$d=`uniform vec3 diffuse;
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
}`,jd=`#include <common>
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
}`,Qd=`uniform vec3 diffuse;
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
}`,ef=`#define LAMBERT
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
}`,tf=`#define LAMBERT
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
}`,nf=`#define MATCAP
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
}`,sf=`#define MATCAP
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
}`,rf=`#define NORMAL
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
}`,af=`#define NORMAL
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
}`,of=`#define PHONG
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
}`,lf=`#define PHONG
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
}`,cf=`#define STANDARD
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
}`,hf=`#define STANDARD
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
}`,uf=`#define TOON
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
}`,df=`#define TOON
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
}`,ff=`uniform float size;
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#include <common>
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
}`,gf=`uniform vec3 color;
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
}`,_f=`uniform float rotation;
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
}`,xf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Bh,alphahash_pars_fragment:zh,alphamap_fragment:kh,alphamap_pars_fragment:Vh,alphatest_fragment:Gh,alphatest_pars_fragment:Hh,aomap_fragment:Wh,aomap_pars_fragment:Xh,batching_pars_vertex:qh,batching_vertex:Yh,begin_vertex:Zh,beginnormal_vertex:Kh,bsdfs:Jh,iridescence_fragment:$h,bumpmap_pars_fragment:jh,clipping_planes_fragment:Qh,clipping_planes_pars_fragment:eu,clipping_planes_pars_vertex:tu,clipping_planes_vertex:nu,color_fragment:iu,color_pars_fragment:su,color_pars_vertex:ru,color_vertex:au,common:ou,cube_uv_reflection_fragment:lu,defaultnormal_vertex:cu,displacementmap_pars_vertex:hu,displacementmap_vertex:uu,emissivemap_fragment:du,emissivemap_pars_fragment:fu,colorspace_fragment:pu,colorspace_pars_fragment:mu,envmap_fragment:gu,envmap_common_pars_fragment:_u,envmap_pars_fragment:xu,envmap_pars_vertex:vu,envmap_physical_pars_fragment:Iu,envmap_vertex:yu,fog_vertex:Mu,fog_pars_vertex:Su,fog_fragment:bu,fog_pars_fragment:Tu,gradientmap_pars_fragment:Eu,lightmap_pars_fragment:Au,lights_lambert_fragment:wu,lights_lambert_pars_fragment:Cu,lights_pars_begin:Ru,lights_toon_fragment:Pu,lights_toon_pars_fragment:Lu,lights_phong_fragment:Du,lights_phong_pars_fragment:Nu,lights_physical_fragment:Uu,lights_physical_pars_fragment:Fu,lights_fragment_begin:Ou,lights_fragment_maps:Bu,lights_fragment_end:zu,lightprobes_pars_fragment:ku,logdepthbuf_fragment:Vu,logdepthbuf_pars_fragment:Gu,logdepthbuf_pars_vertex:Hu,logdepthbuf_vertex:Wu,map_fragment:Xu,map_pars_fragment:qu,map_particle_fragment:Yu,map_particle_pars_fragment:Zu,metalnessmap_fragment:Ku,metalnessmap_pars_fragment:Ju,morphinstance_vertex:$u,morphcolor_vertex:ju,morphnormal_vertex:Qu,morphtarget_pars_vertex:ed,morphtarget_vertex:td,normal_fragment_begin:nd,normal_fragment_maps:id,normal_pars_fragment:sd,normal_pars_vertex:rd,normal_vertex:ad,normalmap_pars_fragment:od,clearcoat_normal_fragment_begin:ld,clearcoat_normal_fragment_maps:cd,clearcoat_pars_fragment:hd,iridescence_pars_fragment:ud,opaque_fragment:dd,packing:fd,premultiplied_alpha_fragment:pd,project_vertex:md,dithering_fragment:gd,dithering_pars_fragment:_d,roughnessmap_fragment:xd,roughnessmap_pars_fragment:vd,shadowmap_pars_fragment:yd,shadowmap_pars_vertex:Md,shadowmap_vertex:Sd,shadowmask_pars_fragment:bd,skinbase_vertex:Td,skinning_pars_vertex:Ed,skinning_vertex:Ad,skinnormal_vertex:wd,specularmap_fragment:Cd,specularmap_pars_fragment:Rd,tonemapping_fragment:Id,tonemapping_pars_fragment:Pd,transmission_fragment:Ld,transmission_pars_fragment:Dd,uv_pars_fragment:Nd,uv_pars_vertex:Ud,uv_vertex:Fd,worldpos_vertex:Od,background_vert:Bd,background_frag:zd,backgroundCube_vert:kd,backgroundCube_frag:Vd,cube_vert:Gd,cube_frag:Hd,depth_vert:Wd,depth_frag:Xd,distance_vert:qd,distance_frag:Yd,equirect_vert:Zd,equirect_frag:Kd,linedashed_vert:Jd,linedashed_frag:$d,meshbasic_vert:jd,meshbasic_frag:Qd,meshlambert_vert:ef,meshlambert_frag:tf,meshmatcap_vert:nf,meshmatcap_frag:sf,meshnormal_vert:rf,meshnormal_frag:af,meshphong_vert:of,meshphong_frag:lf,meshphysical_vert:cf,meshphysical_frag:hf,meshtoon_vert:uf,meshtoon_frag:df,points_vert:ff,points_frag:pf,shadow_vert:mf,shadow_frag:gf,sprite_vert:_f,sprite_frag:xf},ue={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},mn={basic:{uniforms:Ct([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Ct([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Ct([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Ct([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Ct([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Ct([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Ct([ue.points,ue.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Ct([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Ct([ue.common,ue.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Ct([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Ct([ue.sprite,ue.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Ct([ue.common,ue.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Ct([ue.lights,ue.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};mn.physical={uniforms:Ct([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var pa={r:0,b:0,g:0},vf=new mt,Lc=new Ne;Lc.set(-1,0,0,0,1,0,0,0,1);function yf(i,e,t,n,s,r){let a=new Ze(0),o=s===!0?0:1,c,l,u=null,f=0,h=null;function m(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let b=S.backgroundBlurriness>0;E=e.get(E,b)}return E}function _(S){let E=!1,b=m(S);b===null?p(a,o):b&&b.isColor&&(p(b,1),E=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,E){let b=m(E);b&&(b.isCubeTexture||b.mapping===os)?(l===void 0&&(l=new Nt(new Ci(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:ri(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vf.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lc),l.material.toneMapped=Ve.getTransfer(b.colorSpace)!==$e,(u!==b||f!==b.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,f=b.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Nt(new ii(2,2),new Pt({name:"BackgroundMaterial",uniforms:ri(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(b.colorSpace)!==$e,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,E){S.getRGB(pa,Ao(i)),t.buffers.color.setClear(pa.r,pa.g,pa.b,E,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:_,addToRenderList:M,dispose:d}}function Mf(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(w,F,H,X,D){let V=!1,z=f(w,X,H,F);r!==z&&(r=z,l(r.object)),V=m(w,X,H,D),V&&_(w,X,H,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,b(w,F,H,X),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function f(w,F,H,X){let D=X.wireframe===!0,V=n[F.id];V===void 0&&(V={},n[F.id]=V);let z=w.isInstancedMesh===!0?w.id:0,j=V[z];j===void 0&&(j={},V[z]=j);let Q=j[H.id];Q===void 0&&(Q={},j[H.id]=Q);let ce=Q[D];return ce===void 0&&(ce=h(c()),Q[D]=ce),ce}function h(w){let F=[],H=[],X=[];for(let D=0;D<t;D++)F[D]=0,H[D]=0,X[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:X,object:w,attributes:{},index:null}}function m(w,F,H,X){let D=r.attributes,V=F.attributes,z=0,j=H.getAttributes();for(let Q in j)if(j[Q].location>=0){let ve=D[Q],Se=V[Q];if(Se===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(Se=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(Se=w.instanceColor)),ve===void 0||ve.attribute!==Se||Se&&ve.data!==Se.data)return!0;z++}return r.attributesNum!==z||r.index!==X}function _(w,F,H,X){let D={},V=F.attributes,z=0,j=H.getAttributes();for(let Q in j)if(j[Q].location>=0){let ve=V[Q];ve===void 0&&(Q==="instanceMatrix"&&w.instanceMatrix&&(ve=w.instanceMatrix),Q==="instanceColor"&&w.instanceColor&&(ve=w.instanceColor));let Se={};Se.attribute=ve,ve&&ve.data&&(Se.data=ve.data),D[Q]=Se,z++}r.attributes=D,r.attributesNum=z,r.index=X}function M(){let w=r.newAttributes;for(let F=0,H=w.length;F<H;F++)w[F]=0}function p(w){d(w,0)}function d(w,F){let H=r.newAttributes,X=r.enabledAttributes,D=r.attributeDivisors;H[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),D[w]!==F&&(i.vertexAttribDivisor(w,F),D[w]=F)}function S(){let w=r.newAttributes,F=r.enabledAttributes;for(let H=0,X=F.length;H<X;H++)F[H]!==w[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function E(w,F,H,X,D,V,z){z===!0?i.vertexAttribIPointer(w,F,H,D,V):i.vertexAttribPointer(w,F,H,X,D,V)}function b(w,F,H,X){M();let D=X.attributes,V=H.getAttributes(),z=F.defaultAttributeValues;for(let j in V){let Q=V[j];if(Q.location>=0){let ce=D[j];if(ce===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor)),ce!==void 0){let ve=ce.normalized,Se=ce.itemSize,Ge=e.get(ce);if(Ge===void 0)continue;let Je=Ge.buffer,Re=Ge.type,Y=Ge.bytesPerElement,le=Re===i.INT||Re===i.UNSIGNED_INT||ce.gpuType===Ir;if(ce.isInterleavedBufferAttribute){let ie=ce.data,Ae=ie.stride,Pe=ce.offset;if(ie.isInstancedInterleavedBuffer){for(let we=0;we<Q.locationSize;we++)d(Q.location+we,ie.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<Q.locationSize;we++)p(Q.location+we);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let we=0;we<Q.locationSize;we++)E(Q.location+we,Se/Q.locationSize,Re,ve,Ae*Y,(Pe+Se/Q.locationSize*we)*Y,le)}else{if(ce.isInstancedBufferAttribute){for(let ie=0;ie<Q.locationSize;ie++)d(Q.location+ie,ce.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ie=0;ie<Q.locationSize;ie++)p(Q.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Je);for(let ie=0;ie<Q.locationSize;ie++)E(Q.location+ie,Se/Q.locationSize,Re,ve,Se*Y,Se/Q.locationSize*ie*Y,le)}}else if(z!==void 0){let ve=z[j];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(Q.location,ve);break;case 3:i.vertexAttrib3fv(Q.location,ve);break;case 4:i.vertexAttrib4fv(Q.location,ve);break;default:i.vertexAttrib1fv(Q.location,ve)}}}}S()}function R(){A();for(let w in n){let F=n[w];for(let H in F){let X=F[H];for(let D in X){let V=X[D];for(let z in V)u(V[z].object),delete V[z];delete X[D]}}delete n[w]}}function T(w){if(n[w.id]===void 0)return;let F=n[w.id];for(let H in F){let X=F[H];for(let D in X){let V=X[D];for(let z in V)u(V[z].object),delete V[z];delete X[D]}}delete n[w.id]}function I(w){for(let F in n){let H=n[F];for(let X in H){let D=H[X];if(D[w.id]===void 0)continue;let V=D[w.id];for(let z in V)u(V[z].object),delete V[z];delete D[w.id]}}}function x(w){for(let F in n){let H=n[F],X=w.isInstancedMesh===!0?w.id:0,D=H[X];if(D!==void 0){for(let V in D){let z=D[V];for(let j in z)u(z[j].object),delete z[j];delete D[V]}delete H[X],Object.keys(H).length===0&&delete n[F]}}}function A(){N(),a=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:N,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:p,disableUnusedAttributes:S}}function Sf(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bf(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==qt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let x=I===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Vt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==en&&!x)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ce("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:b,maxSamples:R,samples:T}}function Tf(i){let e=this,t=null,n=0,s=!1,r=!1,a=new rn,o=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let m=f.length!==0||h||n!==0||s;return s=h,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){let _=f.clippingPlanes,M=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||_===null||_.length===0||r&&!p)r?u(null):l();else{let S=r?0:n,E=S*4,b=d.clippingState||null;c.value=b,b=u(_,h,E,m);for(let R=0;R!==E;++R)b[R]=t[R];d.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,_){let M=f!==null?f.length:0,p=null;if(M!==0){if(p=c.value,_!==!0||p===null){let d=m+M*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,b=m;E!==M;++E,b+=4)a.copy(f[E]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var qn=4,cc=[.125,.215,.35,.446,.526,.582],ai=20,Ef=256,gs=new ss,hc=new Ze,Uo=null,Fo=0,Oo=0,Bo=!1,Af=new k,ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Af}=r;Uo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,Fo,Oo),this._renderer.xr.enabled=Bo,e.scissorTest=!1,Di(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Gn||e.mapping===si?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gt,minFilter:gt,generateMipmaps:!1,type:fn,format:qt,colorSpace:Gi,depthBuffer:!1},s=uc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=wf(r)),this._blurMaterial=Rf(r,e,t),this._ggxMaterial=Cf(r,e,t)}return s}_compileMaterial(e){let t=new Nt(new hn,e);this._renderer.compile(t,gs)}_sceneToCubeUV(e,t,n,s,r){let c=new At(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,m=f.toneMapping;f.getClearColor(hc),f.toneMapping=jt,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Nt(new Ci,new Ji({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,p=M.material,d=!1,S=e.background;S?S.isColor&&(p.color.copy(S),e.background=null,d=!0):(p.color.copy(hc),d=!0);for(let E=0;E<6;E++){let b=E%3;b===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[E],r.y,r.z)):b===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[E]));let R=this._cubeSize;Di(s,b*R,E>2?R:0,R,R),f.setRenderTarget(s),d&&f.render(M,c),f.render(e,c)}f.toneMapping=m,f.autoClear=h,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Gn||e.mapping===si;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Di(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,gs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-u*u),h=0+l*1.25,m=f*h,{_lodMax:_}=this,M=this._sizeLods[n],p=3*M*(n>_-qn?n-_+qn:0),d=4*(this._cubeSize-M);c.envMap.value=e.texture,c.roughness.value=m,c.mipInt.value=_-t,Di(r,p,d,3*M,2*M),s.setRenderTarget(r),s.render(o,gs),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-n,Di(e,p,d,3*M,2*M),s.setRenderTarget(e),s.render(o,gs)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ie("blur direction must be either latitudinal or longitudinal!");let u=3,f=this._lodMeshes[s];f.material=l;let h=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ai-1),M=r/_,p=isFinite(r)?1+Math.floor(u*M):ai;p>ai&&Ce(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ai}`);let d=[],S=0;for(let I=0;I<ai;++I){let x=I/M,A=Math.exp(-x*x/2);d.push(A),I===0?S+=A:I<p&&(S+=2*A)}for(let I=0;I<d.length;I++)d[I]=d[I]/S;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=d,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:E}=this;h.dTheta.value=_,h.mipInt.value=E-n;let b=this._sizeLods[s],R=3*b*(s>E-qn?s-E+qn:0),T=4*(this._cubeSize-b);Di(t,R,T,3*b,2*b),c.setRenderTarget(t),c.render(f,gs)}};function wf(i){let e=[],t=[],n=[],s=i,r=i-qn+1+cc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-qn?c=cc[a-i+qn-1]:a===0&&(c=0),t.push(c);let l=1/(o-2),u=-l,f=1+l,h=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,_=6,M=3,p=2,d=1,S=new Float32Array(M*_*m),E=new Float32Array(p*_*m),b=new Float32Array(d*_*m);for(let T=0;T<m;T++){let I=T%3*2/3-1,x=T>2?0:-1,A=[I,x,0,I+2/3,x,0,I+2/3,x+1,0,I,x,0,I+2/3,x+1,0,I,x+1,0];S.set(A,M*_*T),E.set(h,p*_*T);let N=[T,T,T,T,T,T];b.set(N,d*_*T)}let R=new hn;R.setAttribute("position",new Bt(S,M)),R.setAttribute("uv",new Bt(E,p)),R.setAttribute("faceIndex",new Bt(b,d)),n.push(new Nt(R,null)),s>qn&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function uc(i,e,t){let n=new zt(i,e,t);return n.texture.mapping=os,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Di(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cf(i,e,t){return new Pt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ef,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:va(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Rf(i,e,t){let n=new Float32Array(ai),s=new k(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:va(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function dc(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:va(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function fc(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:va(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function va(){return`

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
	`}var _a=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ji(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Lt,blending:dn});r.uniforms.tEquirect.value=t;let a=new Nt(s,r),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=gt),new Tr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function If(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===wr||m===Cr)if(e.has(h)){let _=e.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let M=new _a(_.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",l),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let m=h.mapping,_=m===wr||m===Cr,M=m===Gn||m===si;if(_||M){let p=t.get(h),d=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new ga(i)),p=_?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let S=h.image;return _&&S&&S.height>0||M&&S&&c(S)?(n===null&&(n=new ga(i)),p=_?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===wr?h.mapping=Gn:m===Cr&&(h.mapping=si),h}function c(h){let m=0,_=6;for(let M=0;M<_;M++)h[M]!==void 0&&m++;return m===_}function l(h){let m=h.target;m.removeEventListener("dispose",l);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Pf(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ir("WebGLRenderer: "+n+" extension not supported."),s}}}function Lf(i,e,t,n){let s={},r=new WeakMap;function a(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",a),delete s[h.id];let m=r.get(h);m&&(e.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function c(f){let h=f.attributes;for(let m in h)e.update(h[m],i.ARRAY_BUFFER)}function l(f){let h=[],m=f.index,_=f.attributes.position,M=0;if(_===void 0)return;if(m!==null){let S=m.array;M=m.version;for(let E=0,b=S.length;E<b;E+=3){let R=S[E+0],T=S[E+1],I=S[E+2];h.push(R,T,T,I,I,R)}}else{let S=_.array;M=_.version;for(let E=0,b=S.length/3-1;E<b;E+=3){let R=E+0,T=E+1,I=E+2;h.push(R,T,T,I,I,R)}}let p=new(_.count>=65535?Ki:Zi)(h,1);p.version=M;let d=r.get(f);d&&e.remove(d),r.set(f,p)}function u(f){let h=r.get(f);if(h){let m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function Df(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function l(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,f*a,m),t.update(h,n,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,m);let M=0;for(let p=0;p<m;p++)M+=h[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Nf(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Uf(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let A=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;m===!0&&(E=1),_===!0&&(E=2),M===!0&&(E=3);let b=o.attributes.position.count*E,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*R*4*f),I=new Xi(T,b,R,f);I.type=en,I.needsUpdate=!0;let x=E*4;for(let N=0;N<f;N++){let w=p[N],F=d[N],H=S[N],X=b*R*4*N;for(let D=0;D<w.count;D++){let V=D*x;m===!0&&(s.fromBufferAttribute(w,D),T[X+V+0]=s.x,T[X+V+1]=s.y,T[X+V+2]=s.z,T[X+V+3]=0),_===!0&&(s.fromBufferAttribute(F,D),T[X+V+4]=s.x,T[X+V+5]=s.y,T[X+V+6]=s.z,T[X+V+7]=0),M===!0&&(s.fromBufferAttribute(H,D),T[X+V+8]=s.x,T[X+V+9]=s.y,T[X+V+10]=s.z,T[X+V+11]=H.itemSize===4?s.w:1)}}h={count:f,texture:I,size:new Ye(b,R)},n.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ff(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Of={[lo]:"LINEAR_TONE_MAPPING",[co]:"REINHARD_TONE_MAPPING",[ho]:"CINEON_TONE_MAPPING",[as]:"ACES_FILMIC_TONE_MAPPING",[fo]:"AGX_TONE_MAPPING",[po]:"NEUTRAL_TONE_MAPPING",[uo]:"CUSTOM_TONE_MAPPING"};function Bf(i,e,t,n,s){let r=new zt(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new En(e,t):void 0}),a=new zt(e,t,{type:fn,depthBuffer:!1,stencilBuffer:!1}),o=new hn;o.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let c=new ur({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Nt(o,c),u=new ss(-1,1,1,-1,0,1),f=null,h=null,m=!1,_,M=null,p=[],d=!1;this.setSize=function(S,E){r.setSize(S,E),a.setSize(S,E);for(let b=0;b<p.length;b++){let R=p[b];R.setSize&&R.setSize(S,E)}},this.setEffects=function(S){p=S,d=p.length>0&&p[0].isRenderPass===!0;let E=r.width,b=r.height;for(let R=0;R<p.length;R++){let T=p[R];T.setSize&&T.setSize(E,b)}},this.begin=function(S,E){if(m||S.toneMapping===jt&&p.length===0)return!1;if(M=E,E!==null){let b=E.width,R=E.height;(r.width!==b||r.height!==R)&&this.setSize(b,R)}return d===!1&&S.setRenderTarget(r),_=S.toneMapping,S.toneMapping=jt,!0},this.hasRenderPass=function(){return d},this.end=function(S,E){S.toneMapping=_,m=!0;let b=r,R=a;for(let T=0;T<p.length;T++){let I=p[T];if(I.enabled!==!1&&(I.render(S,R,b,E),I.needsSwap!==!1)){let x=b;b=R,R=x}}if(f!==S.outputColorSpace||h!==S.toneMapping){f=S.outputColorSpace,h=S.toneMapping,c.defines={},Ve.getTransfer(f)===$e&&(c.defines.SRGB_TRANSFER="");let T=Of[h];T&&(c.defines[T]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(M),S.render(l,u),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),c.dispose()}}var Dc=new wt,Vo=new En(1,1),Nc=new Xi,Uc=new or,Fc=new ji,pc=[],mc=[],gc=new Float32Array(16),_c=new Float32Array(9),xc=new Float32Array(4);function Ui(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pc[s];if(r===void 0&&(r=new Float32Array(s),pc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ya(i,e){let t=mc[e];t===void 0&&(t=new Int32Array(e),mc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function kf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),vt(t,e)}}function Vf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),vt(t,e)}}function Gf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),vt(t,e)}}function Hf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;xc.set(n),i.uniformMatrix2fv(this.addr,!1,xc),vt(t,n)}}function Wf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;_c.set(n),i.uniformMatrix3fv(this.addr,!1,_c),vt(t,n)}}function Xf(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(xt(t,n))return;gc.set(n),i.uniformMatrix4fv(this.addr,!1,gc),vt(t,n)}}function qf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),vt(t,e)}}function Zf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),vt(t,e)}}function Kf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),vt(t,e)}}function Jf(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $f(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),vt(t,e)}}function jf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),vt(t,e)}}function Qf(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),vt(t,e)}}function ep(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vo.compareFunction=t.isReversedDepthBuffer()?fa:da,r=Vo):r=Dc,t.setTexture2D(e||r,s)}function tp(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Uc,s)}function np(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Fc,s)}function ip(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nc,s)}function sp(i){switch(i){case 5126:return zf;case 35664:return kf;case 35665:return Vf;case 35666:return Gf;case 35674:return Hf;case 35675:return Wf;case 35676:return Xf;case 5124:case 35670:return qf;case 35667:case 35671:return Yf;case 35668:case 35672:return Zf;case 35669:case 35673:return Kf;case 5125:return Jf;case 36294:return $f;case 36295:return jf;case 36296:return Qf;case 35678:case 36198:case 36298:case 36306:case 35682:return ep;case 35679:case 36299:case 36307:return tp;case 35680:case 36300:case 36308:case 36293:return np;case 36289:case 36303:case 36311:case 36292:return ip}}function rp(i,e){i.uniform1fv(this.addr,e)}function ap(i,e){let t=Ui(e,this.size,2);i.uniform2fv(this.addr,t)}function op(i,e){let t=Ui(e,this.size,3);i.uniform3fv(this.addr,t)}function lp(i,e){let t=Ui(e,this.size,4);i.uniform4fv(this.addr,t)}function cp(i,e){let t=Ui(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hp(i,e){let t=Ui(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function up(i,e){let t=Ui(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dp(i,e){i.uniform1iv(this.addr,e)}function fp(i,e){i.uniform2iv(this.addr,e)}function pp(i,e){i.uniform3iv(this.addr,e)}function mp(i,e){i.uniform4iv(this.addr,e)}function gp(i,e){i.uniform1uiv(this.addr,e)}function _p(i,e){i.uniform2uiv(this.addr,e)}function xp(i,e){i.uniform3uiv(this.addr,e)}function vp(i,e){i.uniform4uiv(this.addr,e)}function yp(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo:a=Dc;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Mp(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Uc,r[a])}function Sp(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Fc,r[a])}function bp(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),vt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nc,r[a])}function Tp(i){switch(i){case 5126:return rp;case 35664:return ap;case 35665:return op;case 35666:return lp;case 35674:return cp;case 35675:return hp;case 35676:return up;case 5124:case 35670:return dp;case 35667:case 35671:return fp;case 35668:case 35672:return pp;case 35669:case 35673:return mp;case 5125:return gp;case 36294:return _p;case 36295:return xp;case 36296:return vp;case 35678:case 36198:case 36298:case 36306:case 35682:return yp;case 35679:case 36299:case 36307:return Mp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return bp}}var Go=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sp(t.type)}},Ho=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tp(t.type)}},Wo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zo=/(\w+)(\])?(\[|\.)?/g;function vc(i,e){i.seq.push(e),i.map[e.id]=e}function Ep(i,e,t){let n=i.name,s=n.length;for(zo.lastIndex=0;;){let r=zo.exec(n),a=zo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vc(t,l===void 0?new Go(o,i,e):new Ho(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Wo(o),vc(t,f)),t=f}}}var Ni=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ep(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ap=37297,wp=0;function Cp(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mc=new Ne;function Rp(i){Ve._getMatrix(Mc,Ve.workingColorSpace,i);let e=`mat3( ${Mc.elements.map(t=>t.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Hi:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Ce("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cp(i.getShaderSource(e),o)}else return r}function Ip(i,e){let t=Rp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Pp={[lo]:"Linear",[co]:"Reinhard",[ho]:"Cineon",[as]:"ACESFilmic",[fo]:"AgX",[po]:"Neutral",[uo]:"Custom"};function Lp(i,e){let t=Pp[e];return t===void 0?(Ce("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ma=new k;function Dp(){Ve.getLuminanceCoefficients(ma);let i=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Np(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function Up(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fp(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xs(i){return i!==""}function bc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Op=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(i){return i.replace(Op,zp)}var Bp=new Map;function zp(i,e){let t=Be[e];if(t===void 0){let n=Bp.get(e);if(n!==void 0)t=Be[n],Ce('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xo(t)}var kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(i){return i.replace(kp,Vp)}function Vp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ac(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Gp={[rs]:"SHADOWMAP_TYPE_PCF",[Ii]:"SHADOWMAP_TYPE_VSM"};function Hp(i){return Gp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wp={[Gn]:"ENVMAP_TYPE_CUBE",[si]:"ENVMAP_TYPE_CUBE",[os]:"ENVMAP_TYPE_CUBE_UV"};function Xp(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Wp[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var qp={[si]:"ENVMAP_MODE_REFRACTION"};function Yp(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":qp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zp={[oo]:"ENVMAP_BLENDING_MULTIPLY",[Xl]:"ENVMAP_BLENDING_MIX",[ql]:"ENVMAP_BLENDING_ADD"};function Kp(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Zp[i.combine]||"ENVMAP_BLENDING_NONE"}function Jp(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $p(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Hp(t),l=Xp(t),u=Yp(t),f=Kp(t),h=Jp(t),m=Np(t),_=Up(r),M=s.createProgram(),p,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(xs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(xs).join(`
`),d.length>0&&(d+=`
`)):(p=[Ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),d=[Ac(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jt?"#define TONE_MAPPING":"",t.toneMapping!==jt?Be.tonemapping_pars_fragment:"",t.toneMapping!==jt?Lp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,Ip("linearToOutputTexel",t.outputColorSpace),Dp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xs).join(`
`)),a=Xo(a),a=bc(a,t),a=Tc(a,t),o=Xo(o),o=bc(o,t),o=Tc(o,t),a=Ec(a),o=Ec(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===To?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===To?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=S+p+a,b=S+d+o,R=yc(s,s.VERTEX_SHADER,E),T=yc(s,s.FRAGMENT_SHADER,b);s.attachShader(M,R),s.attachShader(M,T),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(w){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(M)||"",H=s.getShaderInfoLog(R)||"",X=s.getShaderInfoLog(T)||"",D=F.trim(),V=H.trim(),z=X.trim(),j=!0,Q=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,R,T);else{let ce=Sc(s,R,"vertex"),ve=Sc(s,T,"fragment");Ie("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+ce+`
`+ve)}else D!==""?Ce("WebGLProgram: Program Info Log:",D):(V===""||z==="")&&(Q=!1);Q&&(w.diagnostics={runnable:j,programLog:D,vertexShader:{log:V,prefix:p},fragmentShader:{log:z,prefix:d}})}s.deleteShader(R),s.deleteShader(T),x=new Ni(s,M),A=Fp(s,M)}let x;this.getUniforms=function(){return x===void 0&&I(this),x};let A;this.getAttributes=function(){return A===void 0&&I(this),A};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(M,Ap)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wp++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=T,this}var jp=0,qo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yo(e),t.set(e,n)),n}},Yo=class{constructor(e){this.id=jp++,this.code=e,this.usedTimes=0}};function Qp(i){return i===Xn||i===fs||i===ps}function em(i,e,t,n,s,r){let a=new qi,o=new qo,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function M(x,A,N,w,F,H){let X=w.fog,D=F.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||V,z),Q=j&&j.mapping===os?j.image.height:null,ce=m[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Ce("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let ve=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Se=ve!==void 0?ve.length:0,Ge=0;D.morphAttributes.position!==void 0&&(Ge=1),D.morphAttributes.normal!==void 0&&(Ge=2),D.morphAttributes.color!==void 0&&(Ge=3);let Je,Re,Y,le;if(ce){let Ue=mn[ce];Je=Ue.vertexShader,Re=Ue.fragmentShader}else Je=x.vertexShader,Re=x.fragmentShader,o.update(x),Y=o.getVertexShaderID(x),le=o.getFragmentShaderID(x);let ie=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,we=F.isBatchedMesh===!0,se=!!x.map,ye=!!x.matcap,We=!!j,et=!!x.aoMap,Le=!!x.lightMap,lt=!!x.bumpMap,it=!!x.normalMap,It=!!x.displacementMap,P=!!x.emissiveMap,_t=!!x.metalnessMap,ke=!!x.roughnessMap,st=x.anisotropy>0,he=x.clearcoat>0,ct=x.dispersion>0,y=x.iridescence>0,g=x.sheen>0,U=x.transmission>0,Z=st&&!!x.anisotropyMap,$=he&&!!x.clearcoatMap,ee=he&&!!x.clearcoatNormalMap,oe=he&&!!x.clearcoatRoughnessMap,W=y&&!!x.iridescenceMap,K=y&&!!x.iridescenceThicknessMap,pe=g&&!!x.sheenColorMap,_e=g&&!!x.sheenRoughnessMap,re=!!x.specularMap,te=!!x.specularColorMap,De=!!x.specularIntensityMap,Oe=U&&!!x.transmissionMap,Ke=U&&!!x.thicknessMap,C=!!x.gradientMap,ne=!!x.alphaMap,q=x.alphaTest>0,me=!!x.alphaHash,ae=!!x.extensions,J=jt;x.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(J=i.toneMapping);let be={shaderID:ce,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:Re,defines:x.defines,customVertexShaderID:Y,customFragmentShaderID:le,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:we,batchingColor:we&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:se,matcap:ye,envMap:We,envMapMode:We&&j.mapping,envMapCubeUVHeight:Q,aoMap:et,lightMap:Le,bumpMap:lt,normalMap:it,displacementMap:It,emissiveMap:P,normalMapObjectSpace:it&&x.normalMapType===Kl,normalMapTangentSpace:it&&x.normalMapType===bo,packedNormalMap:it&&x.normalMapType===bo&&Qp(x.normalMap.format),metalnessMap:_t,roughnessMap:ke,anisotropy:st,anisotropyMap:Z,clearcoat:he,clearcoatMap:$,clearcoatNormalMap:ee,clearcoatRoughnessMap:oe,dispersion:ct,iridescence:y,iridescenceMap:W,iridescenceThicknessMap:K,sheen:g,sheenColorMap:pe,sheenRoughnessMap:_e,specularMap:re,specularColorMap:te,specularIntensityMap:De,transmission:U,transmissionMap:Oe,thicknessMap:Ke,gradientMap:C,opaque:x.transparent===!1&&x.blending===ei&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:q,alphaHash:me,combine:x.combine,mapUv:se&&_(x.map.channel),aoMapUv:et&&_(x.aoMap.channel),lightMapUv:Le&&_(x.lightMap.channel),bumpMapUv:lt&&_(x.bumpMap.channel),normalMapUv:it&&_(x.normalMap.channel),displacementMapUv:It&&_(x.displacementMap.channel),emissiveMapUv:P&&_(x.emissiveMap.channel),metalnessMapUv:_t&&_(x.metalnessMap.channel),roughnessMapUv:ke&&_(x.roughnessMap.channel),anisotropyMapUv:Z&&_(x.anisotropyMap.channel),clearcoatMapUv:$&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ee&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:W&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(x.sheenRoughnessMap.channel),specularMapUv:re&&_(x.specularMap.channel),specularColorMapUv:te&&_(x.specularColorMap.channel),specularIntensityMapUv:De&&_(x.specularIntensityMap.channel),transmissionMapUv:Oe&&_(x.transmissionMap.channel),thicknessMapUv:Ke&&_(x.thicknessMap.channel),alphaMapUv:ne&&_(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(it||st),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(se||ne),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&it===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:F.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ge,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:J,decodeVideoTexture:se&&x.map.isVideoTexture===!0&&Ve.getTransfer(x.map.colorSpace)===$e,decodeVideoTextureEmissive:P&&x.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(x.emissiveMap.colorSpace)===$e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===Lt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)A.push(N),A.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(d(A,x),S(A,x),A.push(i.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function d(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function S(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function E(x){let A=m[x.type],N;if(A){let w=mn[A];N=oc.clone(w.uniforms)}else N=x.uniforms;return N}function b(x,A){let N=u.get(A);return N!==void 0?++N.usedTimes:(N=new $p(i,A,x,s),l.push(N),u.set(A,N)),N}function R(x){if(--x.usedTimes===0){let A=l.indexOf(x);l[A]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function I(){o.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:E,acquireProgram:b,releaseProgram:R,releaseShaderCache:T,programs:l,dispose:I}}function tm(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Cc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,_,M,p,d){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:m,material:_,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:p,group:d},i[e]=S):(S.id=h.id,S.object=h,S.geometry=m,S.material=_,S.materialVariant=a(h),S.groupOrder=M,S.renderOrder=h.renderOrder,S.z=p,S.group=d),e++,S}function c(h,m,_,M,p,d){let S=o(h,m,_,M,p,d);_.transmission>0?n.push(S):_.transparent===!0?s.push(S):t.push(S)}function l(h,m,_,M,p,d){let S=o(h,m,_,M,p,d);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function u(h,m){t.length>1&&t.sort(h||nm),n.length>1&&n.sort(m||wc),s.length>1&&s.sort(m||wc)}function f(){for(let h=e,m=i.length;h<m;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function im(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Cc,i.set(n,[a])):s>=r.length?(a=new Cc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function sm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ze};break;case"SpotLight":t={position:new k,direction:new k,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function rm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var am=0;function om(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lm(i){let e=new sm,t=rm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);let s=new k,r=new mt,a=new mt;function o(l){let u=0,f=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,_=0,M=0,p=0,d=0,S=0,E=0,b=0,R=0,T=0,I=0;l.sort(om);for(let A=0,N=l.length;A<N;A++){let w=l[A],F=w.color,H=w.intensity,X=w.distance,D=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Xn?D=w.shadow.map.texture:D=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)u+=F.r*H,f+=F.g*H,h+=F.b*H;else if(w.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(w.sh.coefficients[V],H);I++}else if(w.isDirectionalLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,j=t.get(w);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=D,n.directionalShadowMatrix[m]=w.shadow.matrix,S++}n.directional[m]=V,m++}else if(w.isSpotLight){let V=e.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(F).multiplyScalar(H),V.distance=X,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,n.spot[M]=V;let z=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,z.updateMatrices(w),w.castShadow&&T++),n.spotLightMatrix[M]=z.matrix,w.castShadow){let j=t.get(w);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=D,b++}M++}else if(w.isRectAreaLight){let V=e.get(w);V.color.copy(F).multiplyScalar(H),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=V,p++}else if(w.isPointLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){let z=w.shadow,j=t.get(w);j.shadowIntensity=z.intensity,j.shadowBias=z.bias,j.shadowNormalBias=z.normalBias,j.shadowRadius=z.radius,j.shadowMapSize=z.mapSize,j.shadowCameraNear=z.camera.near,j.shadowCameraFar=z.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=D,n.pointShadowMatrix[_]=w.shadow.matrix,E++}n.point[_]=V,_++}else if(w.isHemisphereLight){let V=e.get(w);V.skyColor.copy(w.color).multiplyScalar(H),V.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[d]=V,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let x=n.hash;(x.directionalLength!==m||x.pointLength!==_||x.spotLength!==M||x.rectAreaLength!==p||x.hemiLength!==d||x.numDirectionalShadows!==S||x.numPointShadows!==E||x.numSpotShadows!==b||x.numSpotMaps!==R||x.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=p,n.point.length=_,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=b+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,x.directionalLength=m,x.pointLength=_,x.spotLength=M,x.rectAreaLength=p,x.hemiLength=d,x.numDirectionalShadows=S,x.numPointShadows=E,x.numSpotShadows=b,x.numSpotMaps=R,x.numLightProbes=I,n.version=am++)}function c(l,u){let f=0,h=0,m=0,_=0,M=0,p=u.matrixWorldInverse;for(let d=0,S=l.length;d<S;d++){let E=l[d];if(E.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(E.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(E.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let b=n.point[h];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(p),h++}else if(E.isHemisphereLight){let b=n.hemi[M];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(p),M++}}}return{setup:o,setupView:c,state:n}}function Rc(i){let e=new lm(i),t=[],n=[],s=[];function r(h){f.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function c(h){s.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function cm(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rc(i),e.set(s,[o])):r>=a.length?(o=new Rc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,um=`uniform sampler2D shadow_pass;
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
}`,dm=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],fm=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ic=new mt,_s=new k,ko=new k;function pm(i,e,t){let n=new $i,s=new Ye,r=new Ye,a=new ot,o=new dr,c=new fr,l={},u=t.maxTextureSize,f={[Tn]:Lt,[Lt]:Tn,[un]:un},h=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:hm,fragmentShader:um}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new hn;_.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Nt(_,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let d=this.type;this.render=function(T,I,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Al&&(Ce("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=rs);let A=i.getRenderTarget(),N=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),F=i.state;F.setBlending(dn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=d!==this.type;H&&I.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(D=>D.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,D=T.length;X<D;X++){let V=T[X],z=V.shadow;if(z===void 0){Ce("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Q,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ii){if(V.isPointLight){Ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new zt(s.x,s.y,{format:Xn,type:fn,minFilter:gt,magFilter:gt,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new En(s.x,s.y,en),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=on,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Mt,z.map.depthTexture.magFilter=Mt}else V.isPointLight?(z.map=new _a(s.x),z.map.depthTexture=new hr(s.x,Qt)):(z.map=new zt(s.x,s.y),z.map.depthTexture=new En(s.x,s.y,Qt)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=on,this.type===rs?(z.map.depthTexture.compareFunction=Q?fa:da,z.map.depthTexture.minFilter=gt,z.map.depthTexture.magFilter=gt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Mt,z.map.depthTexture.magFilter=Mt);z.camera.updateProjectionMatrix()}let ce=z.map.isWebGLCubeRenderTarget?6:1;for(let ve=0;ve<ce;ve++){if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(z.map),i.clear());let Se=z.getViewport(ve);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),F.viewport(a)}if(V.isPointLight){let Se=z.camera,Ge=z.matrix,Je=V.distance||Se.far;Je!==Se.far&&(Se.far=Je,Se.updateProjectionMatrix()),_s.setFromMatrixPosition(V.matrixWorld),Se.position.copy(_s),ko.copy(Se.position),ko.add(dm[ve]),Se.up.copy(fm[ve]),Se.lookAt(ko),Se.updateMatrixWorld(),Ge.makeTranslation(-_s.x,-_s.y,-_s.z),Ic.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ic,Se.coordinateSystem,Se.reversedDepth)}else z.updateMatrices(V);n=z.getFrustum(),b(I,x,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Ii&&S(z,x),z.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(A,N,w)};function S(T,I){let x=e.update(M);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new zt(s.x,s.y,{format:Xn,type:fn})),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,x,h,M,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,x,m,M,null)}function E(T,I,x,A){let N=null,w=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)N=w;else if(N=x.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let F=N.uuid,H=I.uuid,X=l[F];X===void 0&&(X={},l[F]=X);let D=X[H];D===void 0&&(D=N.clone(),X[H]=D,I.addEventListener("dispose",R)),N=D}if(N.visible=I.visible,N.wireframe=I.wireframe,A===Ii?N.side=I.shadowSide!==null?I.shadowSide:I.side:N.side=I.shadowSide!==null?I.shadowSide:f[I.side],N.alphaMap=I.alphaMap,N.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,N.map=I.map,N.clipShadows=I.clipShadows,N.clippingPlanes=I.clippingPlanes,N.clipIntersection=I.clipIntersection,N.displacementMap=I.displacementMap,N.displacementScale=I.displacementScale,N.displacementBias=I.displacementBias,N.wireframeLinewidth=I.wireframeLinewidth,N.linewidth=I.linewidth,x.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let F=i.properties.get(N);F.light=x}return N}function b(T,I,x,A,N){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Ii)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);let H=e.update(T),X=T.material;if(Array.isArray(X)){let D=H.groups;for(let V=0,z=D.length;V<z;V++){let j=D[V],Q=X[j.materialIndex];if(Q&&Q.visible){let ce=E(T,Q,A,N);T.onBeforeShadow(i,T,I,x,H,ce,j),i.renderBufferDirect(x,null,H,ce,T,j),T.onAfterShadow(i,T,I,x,H,ce,j)}}}else if(X.visible){let D=E(T,X,A,N);T.onBeforeShadow(i,T,I,x,H,D,null),i.renderBufferDirect(x,null,H,D,T,null),T.onAfterShadow(i,T,I,x,H,D,null)}}let F=T.children;for(let H=0,X=F.length;H<X;H++)b(F[H],I,x,A,N)}function R(T){T.target.removeEventListener("dispose",R);for(let x in l){let A=l[x],N=T.target.uuid;N in A&&(A[N].dispose(),delete A[N])}}}function mm(i,e){function t(){let C=!1,ne=new ot,q=null,me=new ot(0,0,0,0);return{setMask:function(ae){q!==ae&&!C&&(i.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){C=ae},setClear:function(ae,J,be,Ue,ut){ut===!0&&(ae*=Ue,J*=Ue,be*=Ue),ne.set(ae,J,be,Ue),me.equals(ne)===!1&&(i.clearColor(ae,J,be,Ue),me.copy(ne))},reset:function(){C=!1,q=null,me.set(-1,0,0,0)}}}function n(){let C=!1,ne=!1,q=null,me=null,ae=null;return{setReversed:function(J){if(ne!==J){let be=e.get("EXT_clip_control");J?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),ne=J;let Ue=ae;ae=null,this.setClear(Ue)}},getReversed:function(){return ne},setTest:function(J){J?ie(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(J){q!==J&&!C&&(i.depthMask(J),q=J)},setFunc:function(J){if(ne&&(J=rc[J]),me!==J){switch(J){case Ys:i.depthFunc(i.NEVER);break;case Zs:i.depthFunc(i.ALWAYS);break;case Ks:i.depthFunc(i.LESS);break;case ti:i.depthFunc(i.LEQUAL);break;case Js:i.depthFunc(i.EQUAL);break;case $s:i.depthFunc(i.GEQUAL);break;case js:i.depthFunc(i.GREATER);break;case Qs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=J}},setLocked:function(J){C=J},setClear:function(J){ae!==J&&(ae=J,ne&&(J=1-J),i.clearDepth(J))},reset:function(){C=!1,q=null,me=null,ae=null,ne=!1}}}function s(){let C=!1,ne=null,q=null,me=null,ae=null,J=null,be=null,Ue=null,ut=null;return{setTest:function(je){C||(je?ie(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(je){ne!==je&&!C&&(i.stencilMask(je),ne=je)},setFunc:function(je,_n,tn){(q!==je||me!==_n||ae!==tn)&&(i.stencilFunc(je,_n,tn),q=je,me=_n,ae=tn)},setOp:function(je,_n,tn){(J!==je||be!==_n||Ue!==tn)&&(i.stencilOp(je,_n,tn),J=je,be=_n,Ue=tn)},setLocked:function(je){C=je},setClear:function(je){ut!==je&&(i.clearStencil(je),ut=je)},reset:function(){C=!1,ne=null,q=null,me=null,ae=null,J=null,be=null,Ue=null,ut=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},f={},h={},m=new WeakMap,_=[],M=null,p=!1,d=null,S=null,E=null,b=null,R=null,T=null,I=null,x=new Ze(0,0,0),A=0,N=!1,w=null,F=null,H=null,X=null,D=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Q)[1]),z=j>=1):Q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),z=j>=2);let ce=null,ve={},Se=i.getParameter(i.SCISSOR_BOX),Ge=i.getParameter(i.VIEWPORT),Je=new ot().fromArray(Se),Re=new ot().fromArray(Ge);function Y(C,ne,q,me){let ae=new Uint8Array(4),J=i.createTexture();i.bindTexture(C,J),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<q;be++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(ne+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return J}let le={};le[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(ti),lt(!1),it(io),ie(i.CULL_FACE),et(dn);function ie(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Ae(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Pe(C,ne){return h[C]!==ne?(i.bindFramebuffer(C,ne),h[C]=ne,C===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ne),C===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function we(C,ne){let q=_,me=!1;if(C){q=m.get(ne),q===void 0&&(q=[],m.set(ne,q));let ae=C.textures;if(q.length!==ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let J=0,be=ae.length;J<be;J++)q[J]=i.COLOR_ATTACHMENT0+J;q.length=ae.length,me=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,me=!0);me&&i.drawBuffers(q)}function se(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let ye={[Fn]:i.FUNC_ADD,[Cl]:i.FUNC_SUBTRACT,[Rl]:i.FUNC_REVERSE_SUBTRACT};ye[Il]=i.MIN,ye[Pl]=i.MAX;let We={[Ll]:i.ZERO,[Dl]:i.ONE,[Nl]:i.SRC_COLOR,[Xs]:i.SRC_ALPHA,[kl]:i.SRC_ALPHA_SATURATE,[Bl]:i.DST_COLOR,[Fl]:i.DST_ALPHA,[Ul]:i.ONE_MINUS_SRC_COLOR,[qs]:i.ONE_MINUS_SRC_ALPHA,[zl]:i.ONE_MINUS_DST_COLOR,[Ol]:i.ONE_MINUS_DST_ALPHA,[Vl]:i.CONSTANT_COLOR,[Gl]:i.ONE_MINUS_CONSTANT_COLOR,[Hl]:i.CONSTANT_ALPHA,[Wl]:i.ONE_MINUS_CONSTANT_ALPHA};function et(C,ne,q,me,ae,J,be,Ue,ut,je){if(C===dn){p===!0&&(Ae(i.BLEND),p=!1);return}if(p===!1&&(ie(i.BLEND),p=!0),C!==wl){if(C!==d||je!==N){if((S!==Fn||R!==Fn)&&(i.blendEquation(i.FUNC_ADD),S=Fn,R=Fn),je)switch(C){case ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFunc(i.ONE,i.ONE);break;case ro:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ao:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",C);break}else switch(C){case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ro:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ao:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",C);break}E=null,b=null,T=null,I=null,x.set(0,0,0),A=0,d=C,N=je}return}ae=ae||ne,J=J||q,be=be||me,(ne!==S||ae!==R)&&(i.blendEquationSeparate(ye[ne],ye[ae]),S=ne,R=ae),(q!==E||me!==b||J!==T||be!==I)&&(i.blendFuncSeparate(We[q],We[me],We[J],We[be]),E=q,b=me,T=J,I=be),(Ue.equals(x)===!1||ut!==A)&&(i.blendColor(Ue.r,Ue.g,Ue.b,ut),x.copy(Ue),A=ut),d=C,N=!1}function Le(C,ne){C.side===un?Ae(i.CULL_FACE):ie(i.CULL_FACE);let q=C.side===Lt;ne&&(q=!q),lt(q),C.blending===ei&&C.transparent===!1?et(dn):et(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let me=C.stencilWrite;o.setTest(me),me&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),P(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(C){w!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),w=C)}function it(C){C!==Tl?(ie(i.CULL_FACE),C!==F&&(C===io?i.cullFace(i.BACK):C===El?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),F=C}function It(C){C!==H&&(z&&i.lineWidth(C),H=C)}function P(C,ne,q){C?(ie(i.POLYGON_OFFSET_FILL),(X!==ne||D!==q)&&(X=ne,D=q,a.getReversed()&&(ne=-ne),i.polygonOffset(ne,q))):Ae(i.POLYGON_OFFSET_FILL)}function _t(C){C?ie(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function ke(C){C===void 0&&(C=i.TEXTURE0+V-1),ce!==C&&(i.activeTexture(C),ce=C)}function st(C,ne,q){q===void 0&&(ce===null?q=i.TEXTURE0+V-1:q=ce);let me=ve[q];me===void 0&&(me={type:void 0,texture:void 0},ve[q]=me),(me.type!==C||me.texture!==ne)&&(ce!==q&&(i.activeTexture(q),ce=q),i.bindTexture(C,ne||le[C]),me.type=C,me.texture=ne)}function he(){let C=ve[ce];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function g(){try{i.texSubImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function U(){try{i.texSubImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function $(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function ee(){try{i.texStorage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function oe(){try{i.texStorage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function W(){try{i.texImage2D(...arguments)}catch(C){Ie("WebGLState:",C)}}function K(){try{i.texImage3D(...arguments)}catch(C){Ie("WebGLState:",C)}}function pe(C){return f[C]!==void 0?f[C]:i.getParameter(C)}function _e(C,ne){f[C]!==ne&&(i.pixelStorei(C,ne),f[C]=ne)}function re(C){Je.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Je.copy(C))}function te(C){Re.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),Re.copy(C))}function De(C,ne){let q=l.get(ne);q===void 0&&(q=new WeakMap,l.set(ne,q));let me=q.get(C);me===void 0&&(me=i.getUniformBlockIndex(ne,C.name),q.set(C,me))}function Oe(C,ne){let me=l.get(ne).get(C);c.get(ne)!==me&&(i.uniformBlockBinding(ne,me,C.__bindingPointIndex),c.set(ne,me))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ce=null,ve={},h={},m=new WeakMap,_=[],M=null,p=!1,d=null,S=null,E=null,b=null,R=null,T=null,I=null,x=new Ze(0,0,0),A=0,N=!1,w=null,F=null,H=null,X=null,D=null,Je.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ae,bindFramebuffer:Pe,drawBuffers:we,useProgram:se,setBlending:et,setMaterial:Le,setFlipSided:lt,setCullFace:it,setLineWidth:It,setPolygonOffset:P,setScissorTest:_t,activeTexture:ke,bindTexture:st,unbindTexture:he,compressedTexImage2D:ct,compressedTexImage3D:y,texImage2D:W,texImage3D:K,pixelStorei:_e,getParameter:pe,updateUBOMapping:De,uniformBlockBinding:Oe,texStorage2D:ee,texStorage3D:oe,texSubImage2D:g,texSubImage3D:U,compressedTexSubImage2D:Z,compressedTexSubImage3D:$,scissor:re,viewport:te,reset:Ke}}function gm(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ye,u=new WeakMap,f=new Set,h,m=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(y,g){return _?new OffscreenCanvas(y,g):bi("canvas")}function p(y,g,U){let Z=1,$=ct(y);if(($.width>U||$.height>U)&&(Z=U/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ee=Math.floor(Z*$.width),oe=Math.floor(Z*$.height);h===void 0&&(h=M(ee,oe));let W=g?M(ee,oe):h;return W.width=ee,W.height=oe,W.getContext("2d").drawImage(y,0,0,ee,oe),Ce("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ee+"x"+oe+")."),W}else return"data"in y&&Ce("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function d(y){return y.generateMipmaps}function S(y){i.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(y,g,U,Z,$,ee=!1){if(y!==null){if(i[y]!==void 0)return i[y];Ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let oe;Z&&(oe=e.get("EXT_texture_norm16"),oe||Ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=g;if(g===i.RED&&(U===i.FLOAT&&(W=i.R32F),U===i.HALF_FLOAT&&(W=i.R16F),U===i.UNSIGNED_BYTE&&(W=i.R8),U===i.UNSIGNED_SHORT&&oe&&(W=oe.R16_EXT),U===i.SHORT&&oe&&(W=oe.R16_SNORM_EXT)),g===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.R8UI),U===i.UNSIGNED_SHORT&&(W=i.R16UI),U===i.UNSIGNED_INT&&(W=i.R32UI),U===i.BYTE&&(W=i.R8I),U===i.SHORT&&(W=i.R16I),U===i.INT&&(W=i.R32I)),g===i.RG&&(U===i.FLOAT&&(W=i.RG32F),U===i.HALF_FLOAT&&(W=i.RG16F),U===i.UNSIGNED_BYTE&&(W=i.RG8),U===i.UNSIGNED_SHORT&&oe&&(W=oe.RG16_EXT),U===i.SHORT&&oe&&(W=oe.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RG8UI),U===i.UNSIGNED_SHORT&&(W=i.RG16UI),U===i.UNSIGNED_INT&&(W=i.RG32UI),U===i.BYTE&&(W=i.RG8I),U===i.SHORT&&(W=i.RG16I),U===i.INT&&(W=i.RG32I)),g===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGB8UI),U===i.UNSIGNED_SHORT&&(W=i.RGB16UI),U===i.UNSIGNED_INT&&(W=i.RGB32UI),U===i.BYTE&&(W=i.RGB8I),U===i.SHORT&&(W=i.RGB16I),U===i.INT&&(W=i.RGB32I)),g===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),U===i.UNSIGNED_INT&&(W=i.RGBA32UI),U===i.BYTE&&(W=i.RGBA8I),U===i.SHORT&&(W=i.RGBA16I),U===i.INT&&(W=i.RGBA32I)),g===i.RGB&&(U===i.UNSIGNED_SHORT&&oe&&(W=oe.RGB16_EXT),U===i.SHORT&&oe&&(W=oe.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),g===i.RGBA){let K=ee?Hi:Ve.getTransfer($);U===i.FLOAT&&(W=i.RGBA32F),U===i.HALF_FLOAT&&(W=i.RGBA16F),U===i.UNSIGNED_BYTE&&(W=K===$e?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&oe&&(W=oe.RGBA16_EXT),U===i.SHORT&&oe&&(W=oe.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function R(y,g){let U;return y?g===null||g===Qt||g===Li?U=i.DEPTH24_STENCIL8:g===en?U=i.DEPTH32F_STENCIL8:g===Pi&&(U=i.DEPTH24_STENCIL8,Ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Qt||g===Li?U=i.DEPTH_COMPONENT24:g===en?U=i.DEPTH_COMPONENT32F:g===Pi&&(U=i.DEPTH_COMPONENT16),U}function T(y,g){return d(y)===!0||y.isFramebufferTexture&&y.minFilter!==Mt&&y.minFilter!==gt?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function I(y){let g=y.target;g.removeEventListener("dispose",I),A(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&f.delete(g)}function x(y){let g=y.target;g.removeEventListener("dispose",x),w(g)}function A(y){let g=n.get(y);if(g.__webglInit===void 0)return;let U=y.source,Z=m.get(U);if(Z){let $=Z[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&N(y),Object.keys(Z).length===0&&m.delete(U)}n.remove(y)}function N(y){let g=n.get(y);i.deleteTexture(g.__webglTexture);let U=y.source,Z=m.get(U);delete Z[g.__cacheKey],a.memory.textures--}function w(y){let g=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(g.__webglFramebuffer[Z]))for(let $=0;$<g.__webglFramebuffer[Z].length;$++)i.deleteFramebuffer(g.__webglFramebuffer[Z][$]);else i.deleteFramebuffer(g.__webglFramebuffer[Z]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Z])}else{if(Array.isArray(g.__webglFramebuffer))for(let Z=0;Z<g.__webglFramebuffer.length;Z++)i.deleteFramebuffer(g.__webglFramebuffer[Z]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Z=0;Z<g.__webglColorRenderbuffer.length;Z++)g.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Z]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let U=y.textures;for(let Z=0,$=U.length;Z<$;Z++){let ee=n.get(U[Z]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),a.memory.textures--),n.remove(U[Z])}n.remove(y)}let F=0;function H(){F=0}function X(){return F}function D(y){F=y}function V(){let y=F;return y>=s.maxTextures&&Ce("WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+s.maxTextures),F+=1,y}function z(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function j(y,g){let U=n.get(y);if(y.isVideoTexture&&st(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&U.__version!==y.version){let Z=y.image;if(Z===null)Ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(U,y,g);return}}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+g)}function Q(y,g){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){Ae(U,y,g);return}else y.isExternalTexture&&(U.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+g)}function ce(y,g){let U=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&U.__version!==y.version){Ae(U,y,g);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+g)}function ve(y,g){let U=n.get(y);if(y.isCubeDepthTexture!==!0&&y.version>0&&U.__version!==y.version){Pe(U,y,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+g)}let Se={[er]:i.REPEAT,[an]:i.CLAMP_TO_EDGE,[tr]:i.MIRRORED_REPEAT},Ge={[Mt]:i.NEAREST,[Yl]:i.NEAREST_MIPMAP_NEAREST,[ls]:i.NEAREST_MIPMAP_LINEAR,[gt]:i.LINEAR,[Rr]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},Je={[Jl]:i.NEVER,[tc]:i.ALWAYS,[$l]:i.LESS,[da]:i.LEQUAL,[jl]:i.EQUAL,[fa]:i.GEQUAL,[Ql]:i.GREATER,[ec]:i.NOTEQUAL};function Re(y,g){if(g.type===en&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===gt||g.magFilter===Rr||g.magFilter===ls||g.magFilter===Hn||g.minFilter===gt||g.minFilter===Rr||g.minFilter===ls||g.minFilter===Hn)&&Ce("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Se[g.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Se[g.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Se[g.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,Ge[g.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,Ge[g.minFilter]),g.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Je[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Mt||g.minFilter!==ls&&g.minFilter!==Hn||g.type===en&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(y,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Y(y,g){let U=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",I));let Z=g.source,$=m.get(Z);$===void 0&&($={},m.set(Z,$));let ee=z(g);if(ee!==y.__cacheKey){$[ee]===void 0&&($[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),$[ee].usedTimes++;let oe=$[y.__cacheKey];oe!==void 0&&($[y.__cacheKey].usedTimes--,oe.usedTimes===0&&N(g)),y.__cacheKey=ee,y.__webglTexture=$[ee].texture}return U}function le(y,g,U){return Math.floor(Math.floor(y/U)/g)}function ie(y,g,U,Z){let ee=y.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,U,Z,g.data);else{ee.sort((_e,re)=>_e.start-re.start);let oe=0;for(let _e=1;_e<ee.length;_e++){let re=ee[oe],te=ee[_e],De=re.start+re.count,Oe=le(te.start,g.width,4),Ke=le(re.start,g.width,4);te.start<=De+1&&Oe===Ke&&le(te.start+te.count-1,g.width,4)===Oe?re.count=Math.max(re.count,te.start+te.count-re.start):(++oe,ee[oe]=te)}ee.length=oe+1;let W=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let _e=0,re=ee.length;_e<re;_e++){let te=ee[_e],De=Math.floor(te.start/4),Oe=Math.ceil(te.count/4),Ke=De%g.width,C=Math.floor(De/g.width),ne=Oe,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,C),t.texSubImage2D(i.TEXTURE_2D,0,Ke,C,ne,q,U,Z,g.data)}y.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,W),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Ae(y,g,U){let Z=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Z=i.TEXTURE_3D);let $=Y(y,g),ee=g.source;t.bindTexture(Z,y.__webglTexture,i.TEXTURE0+U);let oe=n.get(ee);if(ee.version!==oe.__version||$===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let q=Ve.getPrimaries(Ve.workingColorSpace),me=g.colorSpace===Yt?null:Ve.getPrimaries(g.colorSpace),ae=g.colorSpace===Yt||q===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let K=p(g.image,!1,s.maxTextureSize);K=he(g,K);let pe=r.convert(g.format,g.colorSpace),_e=r.convert(g.type),re=b(g.internalFormat,pe,_e,g.normalized,g.colorSpace,g.isVideoTexture);Re(Z,g);let te,De=g.mipmaps,Oe=g.isVideoTexture!==!0,Ke=oe.__version===void 0||$===!0,C=ee.dataReady,ne=T(g,K);if(g.isDepthTexture)re=R(g.format===Wn,g.type),Ke&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,re,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,re,K.width,K.height,0,pe,_e,null));else if(g.isDataTexture)if(De.length>0){Oe&&Ke&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,_e,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,_e,te.data);g.generateMipmaps=!1}else Oe?(Ke&&t.texStorage2D(i.TEXTURE_2D,ne,re,K.width,K.height),C&&ie(g,K,pe,_e)):t.texImage2D(i.TEXTURE_2D,0,re,K.width,K.height,0,pe,_e,K.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){Oe&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,De[0].width,De[0].height,K.depth);for(let q=0,me=De.length;q<me;q++)if(te=De[q],g.format!==qt)if(pe!==null)if(Oe){if(C)if(g.layerUpdates.size>0){let ae=Ro(te.width,te.height,g.format,g.type);for(let J of g.layerUpdates){let be=te.data.subarray(J*ae/te.data.BYTES_PER_ELEMENT,(J+1)*ae/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,J,te.width,te.height,1,pe,be)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,K.depth,pe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,K.depth,0,te.data,0,0);else Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?C&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,te.width,te.height,K.depth,pe,_e,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,re,te.width,te.height,K.depth,0,pe,_e,te.data)}else{Oe&&Ke&&t.texStorage2D(i.TEXTURE_2D,ne,re,De[0].width,De[0].height);for(let q=0,me=De.length;q<me;q++)te=De[q],g.format!==qt?pe!==null?Oe?C&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,te.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,te.width,te.height,pe,_e,te.data):t.texImage2D(i.TEXTURE_2D,q,re,te.width,te.height,0,pe,_e,te.data)}else if(g.isDataArrayTexture)if(Oe){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ne,re,K.width,K.height,K.depth),C)if(g.layerUpdates.size>0){let q=Ro(K.width,K.height,g.format,g.type);for(let me of g.layerUpdates){let ae=K.data.subarray(me*q/K.data.BYTES_PER_ELEMENT,(me+1)*q/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,K.width,K.height,1,pe,_e,ae)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pe,_e,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,K.width,K.height,K.depth,0,pe,_e,K.data);else if(g.isData3DTexture)Oe?(Ke&&t.texStorage3D(i.TEXTURE_3D,ne,re,K.width,K.height,K.depth),C&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pe,_e,K.data)):t.texImage3D(i.TEXTURE_3D,0,re,K.width,K.height,K.depth,0,pe,_e,K.data);else if(g.isFramebufferTexture){if(Ke)if(Oe)t.texStorage2D(i.TEXTURE_2D,ne,re,K.width,K.height);else{let q=K.width,me=K.height;for(let ae=0;ae<ne;ae++)t.texImage2D(i.TEXTURE_2D,ae,re,q,me,0,pe,_e,null),q>>=1,me>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let q=i.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),K.parentNode!==q){q.appendChild(K),f.add(g),q.onpaint=Ue=>{let ut=Ue.changedElements;for(let je of f)ut.includes(je.image)&&(je.needsUpdate=!0)},q.requestPaint();return}let me=0,ae=i.RGBA,J=i.RGBA,be=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,me,ae,J,be,K),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Oe&&Ke){let q=ct(De[0]);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}for(let q=0,me=De.length;q<me;q++)te=De[q],Oe?C&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,_e,te):t.texImage2D(i.TEXTURE_2D,q,re,pe,_e,te);g.generateMipmaps=!1}else if(Oe){if(Ke){let q=ct(K);t.texStorage2D(i.TEXTURE_2D,ne,re,q.width,q.height)}C&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,_e,K)}else t.texImage2D(i.TEXTURE_2D,0,re,pe,_e,K);d(g)&&S(Z),oe.__version=ee.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function Pe(y,g,U){if(g.image.length!==6)return;let Z=Y(y,g),$=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+U);let ee=n.get($);if($.version!==ee.__version||Z===!0){t.activeTexture(i.TEXTURE0+U);let oe=Ve.getPrimaries(Ve.workingColorSpace),W=g.colorSpace===Yt?null:Ve.getPrimaries(g.colorSpace),K=g.colorSpace===Yt||oe===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pe=g.isCompressedTexture||g.image[0].isCompressedTexture,_e=g.image[0]&&g.image[0].isDataTexture,re=[];for(let J=0;J<6;J++)!pe&&!_e?re[J]=p(g.image[J],!0,s.maxCubemapSize):re[J]=_e?g.image[J].image:g.image[J],re[J]=he(g,re[J]);let te=re[0],De=r.convert(g.format,g.colorSpace),Oe=r.convert(g.type),Ke=b(g.internalFormat,De,Oe,g.normalized,g.colorSpace),C=g.isVideoTexture!==!0,ne=ee.__version===void 0||Z===!0,q=$.dataReady,me=T(g,te);Re(i.TEXTURE_CUBE_MAP,g);let ae;if(pe){C&&ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ke,te.width,te.height);for(let J=0;J<6;J++){ae=re[J].mipmaps;for(let be=0;be<ae.length;be++){let Ue=ae[be];g.format!==qt?De!==null?C?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,Ue.width,Ue.height,De,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,Ke,Ue.width,Ue.height,0,Ue.data):Ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,0,0,Ue.width,Ue.height,De,Oe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be,Ke,Ue.width,Ue.height,0,De,Oe,Ue.data)}}}else{if(ae=g.mipmaps,C&&ne){ae.length>0&&me++;let J=ct(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Ke,J.width,J.height)}for(let J=0;J<6;J++)if(_e){C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,re[J].width,re[J].height,De,Oe,re[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ke,re[J].width,re[J].height,0,De,Oe,re[J].data);for(let be=0;be<ae.length;be++){let ut=ae[be].image[J].image;C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,ut.width,ut.height,De,Oe,ut.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,Ke,ut.width,ut.height,0,De,Oe,ut.data)}}else{C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,De,Oe,re[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ke,De,Oe,re[J]);for(let be=0;be<ae.length;be++){let Ue=ae[be];C?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,0,0,De,Oe,Ue.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,be+1,Ke,De,Oe,Ue.image[J])}}}d(g)&&S(i.TEXTURE_CUBE_MAP),ee.__version=$.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function we(y,g,U,Z,$,ee){let oe=r.convert(U.format,U.colorSpace),W=r.convert(U.type),K=b(U.internalFormat,oe,W,U.normalized,U.colorSpace),pe=n.get(g),_e=n.get(U);if(_e.__renderTarget=g,!pe.__hasExternalTextures){let re=Math.max(1,g.width>>ee),te=Math.max(1,g.height>>ee);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,ee,K,re,te,g.depth,0,oe,W,null):t.texImage2D($,ee,K,re,te,0,oe,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,y),ke(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,$,_e.__webglTexture,0,_t(g)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,$,_e.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(y,g,U){if(i.bindRenderbuffer(i.RENDERBUFFER,y),g.depthBuffer){let Z=g.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,ee=R(g.stencilBuffer,$),oe=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ke(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(g),ee,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(g),ee,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ee,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,y)}else{let Z=g.textures;for(let $=0;$<Z.length;$++){let ee=Z[$],oe=r.convert(ee.format,ee.colorSpace),W=r.convert(ee.type),K=b(ee.internalFormat,oe,W,ee.normalized,ee.colorSpace);ke(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(g),K,g.width,g.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(g),K,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,K,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(y,g,U){let Z=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(g.depthTexture);if($.__renderTarget=g,(!$.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),Z){if($.__webglInit===void 0&&($.__webglInit=!0,g.depthTexture.addEventListener("dispose",I)),$.__webglTexture===void 0){$.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g.depthTexture);let pe=r.convert(g.depthTexture.format),_e=r.convert(g.depthTexture.type),re;g.depthTexture.format===on?re=i.DEPTH_COMPONENT24:g.depthTexture.format===Wn&&(re=i.DEPTH24_STENCIL8);for(let te=0;te<6;te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,re,g.width,g.height,0,pe,_e,null)}}else j(g.depthTexture,0);let ee=$.__webglTexture,oe=_t(g),W=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,K=g.depthTexture.format===Wn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===on)ke(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,W,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,K,W,ee,0);else if(g.depthTexture.format===Wn)ke(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,W,ee,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,K,W,ee,0);else throw new Error("Unknown depthTexture format")}function We(y){let g=n.get(y),U=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let Z=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Z){let $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=Z}if(y.depthTexture&&!g.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)ye(g.__webglFramebuffer[Z],y,Z);else{let Z=y.texture.mipmaps;Z&&Z.length>0?ye(g.__webglFramebuffer[0],y,0):ye(g.__webglFramebuffer,y,0)}else if(U){g.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Z]),g.__webglDepthbuffer[Z]===void 0)g.__webglDepthbuffer[Z]=i.createRenderbuffer(),se(g.__webglDepthbuffer[Z],y,!1);else{let $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ee)}}else{let Z=y.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),se(g.__webglDepthbuffer,y,!1);else{let $=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(y,g,U){let Z=n.get(y);g!==void 0&&we(Z.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&We(y)}function Le(y){let g=y.texture,U=n.get(y),Z=n.get(g);y.addEventListener("dispose",x);let $=y.textures,ee=y.isWebGLCubeRenderTarget===!0,oe=$.length>1;if(oe||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=g.version,a.memory.textures++),ee){U.__webglFramebuffer=[];for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer[W]=[];for(let K=0;K<g.mipmaps.length;K++)U.__webglFramebuffer[W][K]=i.createFramebuffer()}else U.__webglFramebuffer[W]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){U.__webglFramebuffer=[];for(let W=0;W<g.mipmaps.length;W++)U.__webglFramebuffer[W]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(oe)for(let W=0,K=$.length;W<K;W++){let pe=n.get($[W]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&ke(y)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let W=0;W<$.length;W++){let K=$[W];U.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[W]);let pe=r.convert(K.format,K.colorSpace),_e=r.convert(K.type),re=b(K.internalFormat,pe,_e,K.normalized,K.colorSpace,y.isXRRenderTarget===!0),te=_t(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,U.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),se(U.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Re(i.TEXTURE_CUBE_MAP,g);for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)we(U.__webglFramebuffer[W][K],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,K);else we(U.__webglFramebuffer[W],y,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);d(g)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(oe){for(let W=0,K=$.length;W<K;W++){let pe=$[W],_e=n.get(pe),re=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(re=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,_e.__webglTexture),Re(re,pe),we(U.__webglFramebuffer,y,pe,i.COLOR_ATTACHMENT0+W,re,0),d(pe)&&S(re)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(W=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,Z.__webglTexture),Re(W,g),g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)we(U.__webglFramebuffer[K],y,g,i.COLOR_ATTACHMENT0,W,K);else we(U.__webglFramebuffer,y,g,i.COLOR_ATTACHMENT0,W,0);d(g)&&S(W),t.unbindTexture()}y.depthBuffer&&We(y)}function lt(y){let g=y.textures;for(let U=0,Z=g.length;U<Z;U++){let $=g[U];if(d($)){let ee=E(y),oe=n.get($).__webglTexture;t.bindTexture(ee,oe),S(ee),t.unbindTexture()}}}let it=[],It=[];function P(y){if(y.samples>0){if(ke(y)===!1){let g=y.textures,U=y.width,Z=y.height,$=i.COLOR_BUFFER_BIT,ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(y),W=g.length>1;if(W)for(let pe=0;pe<g.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer);let K=y.texture.mipmaps;K&&K.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let pe=0;pe<g.length;pe++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let _e=n.get(g[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,U,Z,0,0,U,Z,$,i.NEAREST),c===!0&&(it.length=0,It.length=0,it.push(i.COLOR_ATTACHMENT0+pe),y.depthBuffer&&y.resolveDepthBuffer===!1&&(it.push(ee),It.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,It)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let pe=0;pe<g.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,oe.__webglColorRenderbuffer[pe]);let _e=n.get(g[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&c){let g=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function _t(y){return Math.min(s.maxSamples,y.samples)}function ke(y){let g=n.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function st(y){let g=a.render.frame;u.get(y)!==g&&(u.set(y,g),y.update())}function he(y,g){let U=y.colorSpace,Z=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||U!==Gi&&U!==Yt&&(Ve.getTransfer(U)===$e?(Z!==qt||$!==Vt)&&Ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",U)),g}function ct(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(l.width=y.naturalWidth||y.width,l.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(l.width=y.displayWidth,l.height=y.displayHeight):(l.width=y.width,l.height=y.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=H,this.getTextureUnits=X,this.setTextureUnits=D,this.setTexture2D=j,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=ve,this.rebindTextures=et,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ke,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function _m(i,e){function t(n,s=Yt){let r,a=Ve.getTransfer(s);if(n===Vt)return i.UNSIGNED_BYTE;if(n===Pr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===go)return i.BYTE;if(n===_o)return i.SHORT;if(n===Pi)return i.UNSIGNED_SHORT;if(n===Ir)return i.INT;if(n===Qt)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===yo)return i.ALPHA;if(n===Mo)return i.RGB;if(n===qt)return i.RGBA;if(n===on)return i.DEPTH_COMPONENT;if(n===Wn)return i.DEPTH_STENCIL;if(n===So)return i.RED;if(n===Dr)return i.RED_INTEGER;if(n===Xn)return i.RG;if(n===Nr)return i.RG_INTEGER;if(n===Ur)return i.RGBA_INTEGER;if(n===cs||n===hs||n===us||n===ds)if(a===$e)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===cs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===cs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ds)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fr||n===Or||n===Br||n===zr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Or)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Br)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kr||n===Vr||n===Gr||n===Hr||n===Wr||n===fs||n===Xr)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kr||n===Vr)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hr)return r.COMPRESSED_R11_EAC;if(n===Wr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fs)return r.COMPRESSED_RG11_EAC;if(n===Xr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qr||n===Yr||n===Zr||n===Kr||n===Jr||n===$r||n===jr||n===Qr||n===ea||n===ta||n===na||n===ia||n===sa||n===ra)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$r)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qr)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ea)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ta)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===na)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ia)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sa)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ra)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===aa||n===oa||n===la)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===aa)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===la)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ca||n===ha||n===ps||n===ua)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ps)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vm=`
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

}`,Zo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new es(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:xm,fragmentShader:vm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ko=class extends ln{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,m=null,_=null,M=typeof XRWebGLBinding<"u",p=new Zo,d={},S=t.getContextAttributes(),E=null,b=null,R=[],T=[],I=new Ye,x=null,A=new At;A.viewport=new ot;let N=new At;N.viewport=new ot;let w=[A,N],F=new Er,H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let le=R[Y];return le===void 0&&(le=new Ai,R[Y]=le),le.getTargetRaySpace()},this.getControllerGrip=function(Y){let le=R[Y];return le===void 0&&(le=new Ai,R[Y]=le),le.getGripSpace()},this.getHand=function(Y){let le=R[Y];return le===void 0&&(le=new Ai,R[Y]=le),le.getHandSpace()};function D(Y){let le=T.indexOf(Y.inputSource);if(le===-1)return;let ie=R[le];ie!==void 0&&(ie.update(Y.inputSource,Y.frame,l||a),ie.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<R.length;Y++){let le=T[Y];le!==null&&(T[Y]=null,R[Y].disconnect(le))}H=null,X=null,p.reset();for(let Y in d)delete d[Y];e.setRenderTarget(E),m=null,h=null,f=null,s=null,b=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",V),s.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(I),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Ae=null,Pe=null;S.depth&&(Pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=S.stencil?Wn:on,Ae=S.stencil?Li:Qt);let we={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(we),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new zt(h.textureWidth,h.textureHeight,{format:qt,type:Vt,depthTexture:new En(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new zt(m.framebufferWidth,m.framebufferHeight,{format:qt,type:Vt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(Y){for(let le=0;le<Y.removed.length;le++){let ie=Y.removed[le],Ae=T.indexOf(ie);Ae>=0&&(T[Ae]=null,R[Ae].disconnect(ie))}for(let le=0;le<Y.added.length;le++){let ie=Y.added[le],Ae=T.indexOf(ie);if(Ae===-1){for(let we=0;we<R.length;we++)if(we>=T.length){T.push(ie),Ae=we;break}else if(T[we]===null){T[we]=ie,Ae=we;break}if(Ae===-1)break}let Pe=R[Ae];Pe&&Pe.connect(ie)}}let j=new k,Q=new k;function ce(Y,le,ie){j.setFromMatrixPosition(le.matrixWorld),Q.setFromMatrixPosition(ie.matrixWorld);let Ae=j.distanceTo(Q),Pe=le.projectionMatrix.elements,we=ie.projectionMatrix.elements,se=Pe[14]/(Pe[10]-1),ye=Pe[14]/(Pe[10]+1),We=(Pe[9]+1)/Pe[5],et=(Pe[9]-1)/Pe[5],Le=(Pe[8]-1)/Pe[0],lt=(we[8]+1)/we[0],it=se*Le,It=se*lt,P=Ae/(-Le+lt),_t=P*-Le;if(le.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_t),Y.translateZ(P),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pe[10]===-1)Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let ke=se+P,st=ye+P,he=it-_t,ct=It+(Ae-_t),y=We*ye/st*ke,g=et*ye/st*ke;Y.projectionMatrix.makePerspective(he,ct,y,g,ke,st),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ve(Y,le){le===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(le.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let le=Y.near,ie=Y.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),F.near=N.near=A.near=le,F.far=N.far=A.far=ie,(H!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,X=F.far),F.layers.mask=Y.layers.mask|6,A.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let Ae=Y.parent,Pe=F.cameras;ve(F,Ae);for(let we=0;we<Pe.length;we++)ve(Pe[we],Ae);Pe.length===2?ce(F,A,N):F.projectionMatrix.copy(A.projectionMatrix),Se(Y,F,Ae)};function Se(Y,le,ie){ie===null?Y.matrix.copy(le.matrixWorld):(Y.matrix.copy(ie.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(le.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(le.projectionMatrix),Y.projectionMatrixInverse.copy(le.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=sr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(Y){return d[Y]};let Ge=null;function Je(Y,le){if(u=le.getViewerPose(l||a),_=le,u!==null){let ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let Ae=!1;ie.length!==F.cameras.length&&(F.cameras.length=0,Ae=!0);for(let ye=0;ye<ie.length;ye++){let We=ie[ye],et=null;if(m!==null)et=m.getViewport(We);else{let lt=f.getViewSubImage(h,We);et=lt.viewport,ye===0&&(e.setRenderTargetTextures(b,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(b))}let Le=w[ye];Le===void 0&&(Le=new At,Le.layers.enable(ye),Le.viewport=new ot,w[ye]=Le),Le.matrix.fromArray(We.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(We.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(et.x,et.y,et.width,et.height),ye===0&&(F.matrix.copy(Le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ae===!0&&F.cameras.push(Le)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let ye=f.getDepthInformation(ie[0]);ye&&ye.isValid&&ye.texture&&p.init(ye,s.renderState)}if(Pe&&Pe.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let ye=0;ye<ie.length;ye++){let We=ie[ye].camera;if(We){let et=d[We];et||(et=new es,d[We]=et);let Le=f.getCameraImage(We);et.sourceTexture=Le}}}}for(let ie=0;ie<R.length;ie++){let Ae=T[ie],Pe=R[ie];Ae!==null&&Pe!==void 0&&Pe.update(Ae,le,l||a)}Ge&&Ge(Y,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),_=null}let Re=new Pc;Re.setAnimationLoop(Je),this.setAnimationLoop=function(Y){Ge=Y},this.dispose=function(){}}},ym=new mt,Oc=new Ne;Oc.set(-1,0,0,0,1,0,0,0,1);function Mm(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ao(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,S,E,b){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),_(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),M(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,S,E):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Lt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Lt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let S=e.get(d),E=S.envMap,b=S.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(ym.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Oc),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,S,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*S,p.scale.value=E*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,S){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Lt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function M(p,d){let S=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sm(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){let b=E.program;n.uniformBlockBinding(S,b)}function l(S,E){let b=s[S.id];b===void 0&&(_(S),b=u(S),s[S.id]=b,S.addEventListener("dispose",p));let R=E.program;n.updateUBOMapping(S,R);let T=e.render.frame;r[S.id]!==T&&(h(S),r[S.id]=T)}function u(S){let E=f();S.__bindingPointIndex=E;let b=i.createBuffer(),R=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,b),b}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let E=s[S.id],b=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,I=b.length;T<I;T++){let x=Array.isArray(b[T])?b[T]:[b[T]];for(let A=0,N=x.length;A<N;A++){let w=x[A];if(m(w,T,A,R)===!0){let F=w.__offset,H=Array.isArray(w.value)?w.value:[w.value],X=0;for(let D=0;D<H.length;D++){let V=H[D],z=M(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+X,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):ArrayBuffer.isView(V)?w.__data.set(new V.constructor(V.buffer,V.byteOffset,w.__data.length)):(V.toArray(w.__data,X),X+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,E,b,R){let T=S.value,I=E+"_"+b;if(R[I]===void 0)return typeof T=="number"||typeof T=="boolean"?R[I]=T:ArrayBuffer.isView(T)?R[I]=T.slice():R[I]=T.clone(),!0;{let x=R[I];if(typeof T=="number"||typeof T=="boolean"){if(x!==T)return R[I]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(x.equals(T)===!1)return x.copy(T),!0}}return!1}function _(S){let E=S.uniforms,b=0,R=16;for(let I=0,x=E.length;I<x;I++){let A=Array.isArray(E[I])?E[I]:[E[I]];for(let N=0,w=A.length;N<w;N++){let F=A[N],H=Array.isArray(F.value)?F.value:[F.value];for(let X=0,D=H.length;X<D;X++){let V=H[X],z=M(V),j=b%R,Q=j%z.boundary,ce=j+Q;b+=Q,ce!==0&&R-ce<z.storage&&(b+=R-ce),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=z.storage}}}let T=b%R;return T>0&&(b+=R-T),S.__size=b,S.__cache={},this}function M(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?Ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Ce("WebGLRenderer: Unsupported uniform value type.",S),E}function p(S){let E=S.target;E.removeEventListener("dispose",p);let b=a.indexOf(E.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var bm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pn=null;function Tm(){return pn===null&&(pn=new cr(bm,16,16,Xn,fn),pn.name="DFG_LUT",pn.minFilter=gt,pn.magFilter=gt,pn.wrapS=an,pn.wrapT=an,pn.generateMipmaps=!1,pn.needsUpdate=!0),pn}var xa=class{constructor(e={}){let{canvas:t=nc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Vt}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=m,p=new Set([Ur,Nr,Dr]),d=new Set([Vt,Qt,Pi,Li,Pr,Lr]),S=new Uint32Array(4),E=new Int32Array(4),b=new k,R=null,T=null,I=[],x=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,w=!1,F=null;this._outputColorSpace=Et;let H=0,X=0,D=null,V=-1,z=null,j=new ot,Q=new ot,ce=null,ve=new Ze(0),Se=0,Ge=t.width,Je=t.height,Re=1,Y=null,le=null,ie=new ot(0,0,Ge,Je),Ae=new ot(0,0,Ge,Je),Pe=!1,we=new $i,se=!1,ye=!1,We=new mt,et=new k,Le=new ot,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function It(){return D===null?Re:1}let P=n;function _t(v,L){return t.getContext(v,L)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),P===null){let L="webgl2";if(P=_t(L,v),P===null)throw _t(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw Ie("WebGLRenderer: "+v.message),v}let ke,st,he,ct,y,g,U,Z,$,ee,oe,W,K,pe,_e,re,te,De,Oe,Ke,C,ne,q;function me(){ke=new Pf(P),ke.init(),C=new _m(P,ke),st=new bf(P,ke,e,C),he=new mm(P,ke),st.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),ct=new Nf(P),y=new tm,g=new gm(P,ke,he,y,st,C,ct),U=new If(N),Z=new Oh(P),ne=new Mf(P,Z),$=new Lf(P,Z,ct,ne),ee=new Ff(P,$,Z,ne,ct),De=new Uf(P,st,g),_e=new Tf(y),oe=new em(N,U,ke,st,ne,_e),W=new Mm(N,y),K=new im,pe=new cm(ke),te=new yf(N,U,he,ee,_,c),re=new pm(N,ee,st),q=new Sm(P,ct,st,he),Oe=new Sf(P,ke,ct),Ke=new Df(P,ke,ct),ct.programs=oe.programs,N.capabilities=st,N.extensions=ke,N.properties=y,N.renderLists=K,N.shadowMap=re,N.state=he,N.info=ct}me(),M!==Vt&&(A=new Bf(M,t.width,t.height,s,r));let ae=new Ko(N,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let v=ke.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ke.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(v){v!==void 0&&(Re=v,this.setSize(Ge,Je,!1))},this.getSize=function(v){return v.set(Ge,Je)},this.setSize=function(v,L,G=!0){if(ae.isPresenting){Ce("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=v,Je=L,t.width=Math.floor(v*Re),t.height=Math.floor(L*Re),G===!0&&(t.style.width=v+"px",t.style.height=L+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(Ge*Re,Je*Re).floor()},this.setDrawingBufferSize=function(v,L,G){Ge=v,Je=L,Re=G,t.width=Math.floor(v*G),t.height=Math.floor(L*G),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(M===Vt){Ie("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){Ce("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(ie)},this.setViewport=function(v,L,G,O){v.isVector4?ie.set(v.x,v.y,v.z,v.w):ie.set(v,L,G,O),he.viewport(j.copy(ie).multiplyScalar(Re).round())},this.getScissor=function(v){return v.copy(Ae)},this.setScissor=function(v,L,G,O){v.isVector4?Ae.set(v.x,v.y,v.z,v.w):Ae.set(v,L,G,O),he.scissor(Q.copy(Ae).multiplyScalar(Re).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(v){he.setScissorTest(Pe=v)},this.setOpaqueSort=function(v){Y=v},this.setTransparentSort=function(v){le=v},this.getClearColor=function(v){return v.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,G=!0){let O=0;if(v){let B=!1;if(D!==null){let fe=D.texture.format;B=p.has(fe)}if(B){let fe=D.texture.type,xe=d.has(fe),de=te.getClearColor(),Me=te.getClearAlpha(),Te=de.r,Fe=de.g,ze=de.b;xe?(S[0]=Te,S[1]=Fe,S[2]=ze,S[3]=Me,P.clearBufferuiv(P.COLOR,0,S)):(E[0]=Te,E[1]=Fe,E[2]=ze,E[3]=Me,P.clearBufferiv(P.COLOR,0,E))}else O|=P.COLOR_BUFFER_BIT}L&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),F=v},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),te.dispose(),K.dispose(),pe.dispose(),y.dispose(),U.dispose(),ee.dispose(),ne.dispose(),q.dispose(),oe.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",$o),ae.removeEventListener("sessionend",jo),Yn.stop()};function J(v){v.preventDefault(),Eo("WebGLRenderer: Context Lost."),w=!0}function be(){Eo("WebGLRenderer: Context Restored."),w=!1;let v=ct.autoReset,L=re.enabled,G=re.autoUpdate,O=re.needsUpdate,B=re.type;me(),ct.autoReset=v,re.enabled=L,re.autoUpdate=G,re.needsUpdate=O,re.type=B}function Ue(v){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function ut(v){let L=v.target;L.removeEventListener("dispose",ut),je(L)}function je(v){_n(v),y.remove(v)}function _n(v){let L=y.get(v).programs;L!==void 0&&(L.forEach(function(G){oe.releaseProgram(G)}),v.isShaderMaterial&&oe.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,G,O,B,fe){L===null&&(L=lt);let xe=B.isMesh&&B.matrixWorld.determinant()<0,de=$c(v,L,G,O,B);he.setMaterial(O,xe);let Me=G.index,Te=1;if(O.wireframe===!0){if(Me=$.getWireframeAttribute(G),Me===void 0)return;Te=2}let Fe=G.drawRange,ze=G.attributes.position,Ee=Fe.start*Te,Qe=(Fe.start+Fe.count)*Te;fe!==null&&(Ee=Math.max(Ee,fe.start*Te),Qe=Math.min(Qe,(fe.start+fe.count)*Te)),Me!==null?(Ee=Math.max(Ee,0),Qe=Math.min(Qe,Me.count)):ze!=null&&(Ee=Math.max(Ee,0),Qe=Math.min(Qe,ze.count));let dt=Qe-Ee;if(dt<0||dt===1/0)return;ne.setup(B,O,de,G,Me);let ht,tt=Oe;if(Me!==null&&(ht=Z.get(Me),tt=Ke,tt.setIndex(ht)),B.isMesh)O.wireframe===!0?(he.setLineWidth(O.wireframeLinewidth*It()),tt.setMode(P.LINES)):tt.setMode(P.TRIANGLES);else if(B.isLine){let St=O.linewidth;St===void 0&&(St=1),he.setLineWidth(St*It()),B.isLineSegments?tt.setMode(P.LINES):B.isLineLoop?tt.setMode(P.LINE_LOOP):tt.setMode(P.LINE_STRIP)}else B.isPoints?tt.setMode(P.POINTS):B.isSprite&&tt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))tt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let St=B._multiDrawStarts,ge=B._multiDrawCounts,Ut=B._multiDrawCount,qe=Me?Z.get(Me).bytesPerElement:1,Gt=y.get(O).currentProgram.getUniforms();for(let nn=0;nn<Ut;nn++)Gt.setValue(P,"_gl_DrawID",nn),tt.render(St[nn]/qe,ge[nn])}else if(B.isInstancedMesh)tt.renderInstances(Ee,dt,B.count);else if(G.isInstancedBufferGeometry){let St=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ge=Math.min(G.instanceCount,St);tt.renderInstances(Ee,dt,ge)}else tt.render(Ee,dt)};function tn(v,L,G){v.transparent===!0&&v.side===un&&v.forceSinglePass===!1?(v.side=Lt,v.needsUpdate=!0,Ss(v,L,G),v.side=Tn,v.needsUpdate=!0,Ss(v,L,G),v.side=un):Ss(v,L,G)}this.compile=function(v,L,G=null){G===null&&(G=v),T=pe.get(G),T.init(L),x.push(T),G.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),v!==G&&v.traverseVisible(function(B){B.isLight&&B.layers.test(L.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),T.setupLights();let O=new Set;return v.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let fe=B.material;if(fe)if(Array.isArray(fe))for(let xe=0;xe<fe.length;xe++){let de=fe[xe];tn(de,G,B),O.add(de)}else tn(fe,G,B),O.add(fe)}),T=x.pop(),O},this.compileAsync=function(v,L,G=null){let O=this.compile(v,L,G);return new Promise(B=>{function fe(){if(O.forEach(function(xe){y.get(xe).currentProgram.isReady()&&O.delete(xe)}),O.size===0){B(v);return}setTimeout(fe,10)}ke.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ta=null;function Kc(v){Ta&&Ta(v)}function $o(){Yn.stop()}function jo(){Yn.start()}let Yn=new Pc;Yn.setAnimationLoop(Kc),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(v){Ta=v,ae.setAnimationLoop(v),v===null?Yn.stop():Yn.start()},ae.addEventListener("sessionstart",$o),ae.addEventListener("sessionend",jo),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;F!==null&&F.renderStart(v,L);let G=ae.enabled===!0&&ae.isPresenting===!0,O=A!==null&&(D===null||G)&&A.begin(N,D);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),v.isScene===!0&&v.onBeforeRender(N,v,L,D),T=pe.get(v,x.length),T.init(L),T.state.textureUnits=g.getTextureUnits(),x.push(T),We.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),we.setFromProjectionMatrix(We,$t,L.reversedDepth),ye=this.localClippingEnabled,se=_e.init(this.clippingPlanes,ye),R=K.get(v,I.length),R.init(),I.push(R),ae.enabled===!0&&ae.isPresenting===!0){let xe=N.xr.getDepthSensingMesh();xe!==null&&Ea(xe,L,-1/0,N.sortObjects)}Ea(v,L,0,N.sortObjects),R.finish(),N.sortObjects===!0&&R.sort(Y,le),it=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,it&&te.addToRenderList(R,v),this.info.render.frame++,se===!0&&_e.beginShadows();let B=T.state.shadowsArray;if(re.render(B,v,L),se===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset(),(O&&A.hasRenderPass())===!1){let xe=R.opaque,de=R.transmissive;if(T.setupLights(),L.isArrayCamera){let Me=L.cameras;if(de.length>0)for(let Te=0,Fe=Me.length;Te<Fe;Te++){let ze=Me[Te];el(xe,de,v,ze)}it&&te.render(v);for(let Te=0,Fe=Me.length;Te<Fe;Te++){let ze=Me[Te];Qo(R,v,ze,ze.viewport)}}else de.length>0&&el(xe,de,v,L),it&&te.render(v),Qo(R,v,L)}D!==null&&X===0&&(g.updateMultisampleRenderTarget(D),g.updateRenderTargetMipmap(D)),O&&A.end(N),v.isScene===!0&&v.onAfterRender(N,v,L),ne.resetDefaultState(),V=-1,z=null,x.pop(),x.length>0?(T=x[x.length-1],g.setTextureUnits(T.state.textureUnits),se===!0&&_e.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,I.pop(),I.length>0?R=I[I.length-1]:R=null,F!==null&&F.renderEnd()};function Ea(v,L,G,O){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLightProbeGrid)T.pushLightProbeGrid(v);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||we.intersectsSprite(v)){O&&Le.setFromMatrixPosition(v.matrixWorld).applyMatrix4(We);let xe=ee.update(v),de=v.material;de.visible&&R.push(v,xe,de,G,Le.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||we.intersectsObject(v))){let xe=ee.update(v),de=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Le.copy(v.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Le.copy(xe.boundingSphere.center)),Le.applyMatrix4(v.matrixWorld).applyMatrix4(We)),Array.isArray(de)){let Me=xe.groups;for(let Te=0,Fe=Me.length;Te<Fe;Te++){let ze=Me[Te],Ee=de[ze.materialIndex];Ee&&Ee.visible&&R.push(v,xe,Ee,G,Le.z,ze)}}else de.visible&&R.push(v,xe,de,G,Le.z,null)}}let fe=v.children;for(let xe=0,de=fe.length;xe<de;xe++)Ea(fe[xe],L,G,O)}function Qo(v,L,G,O){let{opaque:B,transmissive:fe,transparent:xe}=v;T.setupLightsView(G),se===!0&&_e.setGlobalState(N.clippingPlanes,G),O&&he.viewport(j.copy(O)),B.length>0&&Ms(B,L,G),fe.length>0&&Ms(fe,L,G),xe.length>0&&Ms(xe,L,G),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function el(v,L,G,O){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[O.id]===void 0){let Ee=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[O.id]=new zt(1,1,{generateMipmaps:!0,type:Ee?fn:Vt,minFilter:Hn,samples:Math.max(4,st.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace})}let fe=T.state.transmissionRenderTarget[O.id],xe=O.viewport||j;fe.setSize(xe.z*N.transmissionResolutionScale,xe.w*N.transmissionResolutionScale);let de=N.getRenderTarget(),Me=N.getActiveCubeFace(),Te=N.getActiveMipmapLevel();N.setRenderTarget(fe),N.getClearColor(ve),Se=N.getClearAlpha(),Se<1&&N.setClearColor(16777215,.5),N.clear(),it&&te.render(G);let Fe=N.toneMapping;N.toneMapping=jt;let ze=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),T.setupLightsView(O),se===!0&&_e.setGlobalState(N.clippingPlanes,O),Ms(v,G,O),g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Qe=0,dt=L.length;Qe<dt;Qe++){let ht=L[Qe],{object:tt,geometry:St,material:ge,group:Ut}=ht;if(ge.side===un&&tt.layers.test(O.layers)){let qe=ge.side;ge.side=Lt,ge.needsUpdate=!0,tl(tt,G,O,St,ge,Ut),ge.side=qe,ge.needsUpdate=!0,Ee=!0}}Ee===!0&&(g.updateMultisampleRenderTarget(fe),g.updateRenderTargetMipmap(fe))}N.setRenderTarget(de,Me,Te),N.setClearColor(ve,Se),ze!==void 0&&(O.viewport=ze),N.toneMapping=Fe}function Ms(v,L,G){let O=L.isScene===!0?L.overrideMaterial:null;for(let B=0,fe=v.length;B<fe;B++){let xe=v[B],{object:de,geometry:Me,group:Te}=xe,Fe=xe.material;Fe.allowOverride===!0&&O!==null&&(Fe=O),de.layers.test(G.layers)&&tl(de,L,G,Me,Fe,Te)}}function tl(v,L,G,O,B,fe){v.onBeforeRender(N,L,G,O,B,fe),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),B.onBeforeRender(N,L,G,O,v,fe),B.transparent===!0&&B.side===un&&B.forceSinglePass===!1?(B.side=Lt,B.needsUpdate=!0,N.renderBufferDirect(G,L,O,B,v,fe),B.side=Tn,B.needsUpdate=!0,N.renderBufferDirect(G,L,O,B,v,fe),B.side=un):N.renderBufferDirect(G,L,O,B,v,fe),v.onAfterRender(N,L,G,O,B,fe)}function Ss(v,L,G){L.isScene!==!0&&(L=lt);let O=y.get(v),B=T.state.lights,fe=T.state.shadowsArray,xe=B.state.version,de=oe.getParameters(v,B.state,fe,L,G,T.state.lightProbeGridArray),Me=oe.getProgramCacheKey(de),Te=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,O.fog=L.fog;let Fe=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=U.get(v.envMap||O.environment,Fe),O.envMapRotation=O.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,Te===void 0&&(v.addEventListener("dispose",ut),Te=new Map,O.programs=Te);let ze=Te.get(Me);if(ze!==void 0){if(O.currentProgram===ze&&O.lightsStateVersion===xe)return il(v,de),ze}else de.uniforms=oe.getUniforms(v),F!==null&&v.isNodeMaterial&&F.build(v,G,de),v.onBeforeCompile(de,N),ze=oe.acquireProgram(de,Me),Te.set(Me,ze),O.uniforms=de.uniforms;let Ee=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ee.clippingPlanes=_e.uniform),il(v,de),O.needsLights=Qc(v),O.lightsStateVersion=xe,O.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.lightProbe.value=B.state.probe,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),O.lightProbeGrid=T.state.lightProbeGridArray.length>0,O.currentProgram=ze,O.uniformsList=null,ze}function nl(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Ni.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function il(v,L){let G=y.get(v);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function Jc(v,L){if(v.length===0)return null;if(v.length===1)return v[0].texture!==null?v[0]:null;b.setFromMatrixPosition(L.matrixWorld);for(let G=0,O=v.length;G<O;G++){let B=v[G];if(B.texture!==null&&B.boundingBox.containsPoint(b))return B}return null}function $c(v,L,G,O,B){L.isScene!==!0&&(L=lt),g.resetTextureUnits();let fe=L.fog,xe=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?L.environment:null,de=D===null?N.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ve.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Te=U.get(O.envMap||xe,Me),Fe=O.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ee=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,dt=!!G.morphAttributes.color,ht=jt;O.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ht=N.toneMapping);let tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,St=tt!==void 0?tt.length:0,ge=y.get(O),Ut=T.state.lights;if(se===!0&&(ye===!0||v!==z)){let rt=v===z&&O.id===V;_e.setState(O,v,rt)}let qe=!1;O.version===ge.__version?(ge.needsLights&&ge.lightsStateVersion!==Ut.state.version||ge.outputColorSpace!==de||B.isBatchedMesh&&ge.batching===!1||!B.isBatchedMesh&&ge.batching===!0||B.isBatchedMesh&&ge.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ge.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ge.instancing===!1||!B.isInstancedMesh&&ge.instancing===!0||B.isSkinnedMesh&&ge.skinning===!1||!B.isSkinnedMesh&&ge.skinning===!0||B.isInstancedMesh&&ge.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ge.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ge.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ge.instancingMorph===!1&&B.morphTexture!==null||ge.envMap!==Te||O.fog===!0&&ge.fog!==fe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==_e.numPlanes||ge.numIntersection!==_e.numIntersection)||ge.vertexAlphas!==Fe||ge.vertexTangents!==ze||ge.morphTargets!==Ee||ge.morphNormals!==Qe||ge.morphColors!==dt||ge.toneMapping!==ht||ge.morphTargetsCount!==St||!!ge.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(qe=!0):(qe=!0,ge.__version=O.version);let Gt=ge.currentProgram;qe===!0&&(Gt=Ss(O,L,B),F&&O.isNodeMaterial&&F.onUpdateProgram(O,Gt,ge));let nn=!1,An=!1,oi=!1,nt=Gt.getUniforms(),ft=ge.uniforms;if(he.useProgram(Gt.program)&&(nn=!0,An=!0,oi=!0),O.id!==V&&(V=O.id,An=!0),ge.needsLights){let rt=Jc(T.state.lightProbeGridArray,B);ge.lightProbeGrid!==rt&&(ge.lightProbeGrid=rt,An=!0)}if(nn||z!==v){he.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),nt.setValue(P,"projectionMatrix",v.projectionMatrix),nt.setValue(P,"viewMatrix",v.matrixWorldInverse);let Cn=nt.map.cameraPosition;Cn!==void 0&&Cn.setValue(P,et.setFromMatrixPosition(v.matrixWorld)),st.logarithmicDepthBuffer&&nt.setValue(P,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&nt.setValue(P,"isOrthographic",v.isOrthographicCamera===!0),z!==v&&(z=v,An=!0,oi=!0)}if(ge.needsLights&&(Ut.state.directionalShadowMap.length>0&&nt.setValue(P,"directionalShadowMap",Ut.state.directionalShadowMap,g),Ut.state.spotShadowMap.length>0&&nt.setValue(P,"spotShadowMap",Ut.state.spotShadowMap,g),Ut.state.pointShadowMap.length>0&&nt.setValue(P,"pointShadowMap",Ut.state.pointShadowMap,g)),B.isSkinnedMesh){nt.setOptional(P,B,"bindMatrix"),nt.setOptional(P,B,"bindMatrixInverse");let rt=B.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),nt.setValue(P,"boneTexture",rt.boneTexture,g))}B.isBatchedMesh&&(nt.setOptional(P,B,"batchingTexture"),nt.setValue(P,"batchingTexture",B._matricesTexture,g),nt.setOptional(P,B,"batchingIdTexture"),nt.setValue(P,"batchingIdTexture",B._indirectTexture,g),nt.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&nt.setValue(P,"batchingColorTexture",B._colorsTexture,g));let wn=G.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&De.update(B,G,Gt),(An||ge.receiveShadow!==B.receiveShadow)&&(ge.receiveShadow=B.receiveShadow,nt.setValue(P,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&L.environment!==null&&(ft.envMapIntensity.value=L.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=Tm()),An){if(nt.setValue(P,"toneMappingExposure",N.toneMappingExposure),ge.needsLights&&jc(ft,oi),fe&&O.fog===!0&&W.refreshFogUniforms(ft,fe),W.refreshMaterialUniforms(ft,O,Re,Je,T.state.transmissionRenderTarget[v.id]),ge.needsLights&&ge.lightProbeGrid){let rt=ge.lightProbeGrid;ft.probesSH.value=rt.texture,ft.probesMin.value.copy(rt.boundingBox.min),ft.probesMax.value.copy(rt.boundingBox.max),ft.probesResolution.value.copy(rt.resolution)}Ni.upload(P,nl(ge),ft,g)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ni.upload(P,nl(ge),ft,g),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&nt.setValue(P,"center",B.center),nt.setValue(P,"modelViewMatrix",B.modelViewMatrix),nt.setValue(P,"normalMatrix",B.normalMatrix),nt.setValue(P,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let rt=O.uniformsGroups;for(let Cn=0,li=rt.length;Cn<li;Cn++){let sl=rt[Cn];q.update(sl,Gt),q.bind(sl,Gt)}}return Gt}function jc(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function Qc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(v,L,G){let O=y.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),y.get(v.texture).__webglTexture=L,y.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:G,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let G=y.get(v);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0};let eh=P.createFramebuffer();this.setRenderTarget=function(v,L=0,G=0){D=v,H=L,X=G;let O=null,B=!1,fe=!1;if(v){let de=y.get(v);if(de.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(P.FRAMEBUFFER,de.__webglFramebuffer),j.copy(v.viewport),Q.copy(v.scissor),ce=v.scissorTest,he.viewport(j),he.scissor(Q),he.setScissorTest(ce),V=-1;return}else if(de.__webglFramebuffer===void 0)g.setupRenderTarget(v);else if(de.__hasExternalTextures)g.rebindTextures(v,y.get(v.texture).__webglTexture,y.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Fe=v.depthTexture;if(de.__boundDepthTexture!==Fe){if(Fe!==null&&y.has(Fe)&&(v.width!==Fe.image.width||v.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");g.setupDepthRenderbuffer(v)}}let Me=v.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let Te=y.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Te[L])?O=Te[L][G]:O=Te[L],B=!0):v.samples>0&&g.useMultisampledRTT(v)===!1?O=y.get(v).__webglMultisampledFramebuffer:Array.isArray(Te)?O=Te[G]:O=Te,j.copy(v.viewport),Q.copy(v.scissor),ce=v.scissorTest}else j.copy(ie).multiplyScalar(Re).floor(),Q.copy(Ae).multiplyScalar(Re).floor(),ce=Pe;if(G!==0&&(O=eh),he.bindFramebuffer(P.FRAMEBUFFER,O)&&he.drawBuffers(v,O),he.viewport(j),he.scissor(Q),he.setScissorTest(ce),B){let de=y.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,de.__webglTexture,G)}else if(fe){let de=L;for(let Me=0;Me<v.textures.length;Me++){let Te=y.get(v.textures[Me]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Me,Te.__webglTexture,G,de)}}else if(v!==null&&G!==0){let de=y.get(v.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,de.__webglTexture,G)}V=-1},this.readRenderTargetPixels=function(v,L,G,O,B,fe,xe,de=0){if(!(v&&v.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me){he.bindFramebuffer(P.FRAMEBUFFER,Me);try{let Te=v.textures[de],Fe=Te.format,ze=Te.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de),!st.textureFormatReadable(Fe)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(ze)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-O&&G>=0&&G<=v.height-B&&P.readPixels(L,G,O,B,C.convert(Fe),C.convert(ze),fe)}finally{let Te=D!==null?y.get(D).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(v,L,G,O,B,fe,xe,de=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0&&(Me=Me[xe]),Me)if(L>=0&&L<=v.width-O&&G>=0&&G<=v.height-B){he.bindFramebuffer(P.FRAMEBUFFER,Me);let Te=v.textures[de],Fe=Te.format,ze=Te.type;if(v.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+de),!st.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.bufferData(P.PIXEL_PACK_BUFFER,fe.byteLength,P.STREAM_READ),P.readPixels(L,G,O,B,C.convert(Fe),C.convert(ze),0);let Qe=D!==null?y.get(D).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Qe);let dt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await sc(P,dt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ee),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,fe),P.deleteBuffer(Ee),P.deleteSync(dt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,G=0){let O=Math.pow(2,-G),B=Math.floor(v.image.width*O),fe=Math.floor(v.image.height*O),xe=L!==null?L.x:0,de=L!==null?L.y:0;g.setTexture2D(v,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,xe,de,B,fe),he.unbindTexture()};let th=P.createFramebuffer(),nh=P.createFramebuffer();this.copyTextureToTexture=function(v,L,G=null,O=null,B=0,fe=0){let xe,de,Me,Te,Fe,ze,Ee,Qe,dt,ht=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(G!==null)xe=G.max.x-G.min.x,de=G.max.y-G.min.y,Me=G.isBox3?G.max.z-G.min.z:1,Te=G.min.x,Fe=G.min.y,ze=G.isBox3?G.min.z:0;else{let ft=Math.pow(2,-B);xe=Math.floor(ht.width*ft),de=Math.floor(ht.height*ft),v.isDataArrayTexture?Me=ht.depth:v.isData3DTexture?Me=Math.floor(ht.depth*ft):Me=1,Te=0,Fe=0,ze=0}O!==null?(Ee=O.x,Qe=O.y,dt=O.z):(Ee=0,Qe=0,dt=0);let tt=C.convert(L.format),St=C.convert(L.type),ge;L.isData3DTexture?(g.setTexture3D(L,0),ge=P.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(g.setTexture2DArray(L,0),ge=P.TEXTURE_2D_ARRAY):(g.setTexture2D(L,0),ge=P.TEXTURE_2D),he.activeTexture(P.TEXTURE0),he.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),he.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),he.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let Ut=he.getParameter(P.UNPACK_ROW_LENGTH),qe=he.getParameter(P.UNPACK_IMAGE_HEIGHT),Gt=he.getParameter(P.UNPACK_SKIP_PIXELS),nn=he.getParameter(P.UNPACK_SKIP_ROWS),An=he.getParameter(P.UNPACK_SKIP_IMAGES);he.pixelStorei(P.UNPACK_ROW_LENGTH,ht.width),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ht.height),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Te),he.pixelStorei(P.UNPACK_SKIP_ROWS,Fe),he.pixelStorei(P.UNPACK_SKIP_IMAGES,ze);let oi=v.isDataArrayTexture||v.isData3DTexture,nt=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let ft=y.get(v),wn=y.get(L),rt=y.get(ft.__renderTarget),Cn=y.get(wn.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,rt.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,Cn.__webglFramebuffer);for(let li=0;li<Me;li++)oi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(v).__webglTexture,B,ze+li),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,y.get(L).__webglTexture,fe,dt+li)),P.blitFramebuffer(Te,Fe,xe,de,Ee,Qe,xe,de,P.DEPTH_BUFFER_BIT,P.NEAREST);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||v.isRenderTargetTexture||y.has(v)){let ft=y.get(v),wn=y.get(L);he.bindFramebuffer(P.READ_FRAMEBUFFER,th),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,nh);for(let rt=0;rt<Me;rt++)oi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.__webglTexture,B,ze+rt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ft.__webglTexture,B),nt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wn.__webglTexture,fe,dt+rt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wn.__webglTexture,fe),B!==0?P.blitFramebuffer(Te,Fe,xe,de,Ee,Qe,xe,de,P.COLOR_BUFFER_BIT,P.NEAREST):nt?P.copyTexSubImage3D(ge,fe,Ee,Qe,dt+rt,Te,Fe,xe,de):P.copyTexSubImage2D(ge,fe,Ee,Qe,Te,Fe,xe,de);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else nt?v.isDataTexture||v.isData3DTexture?P.texSubImage3D(ge,fe,Ee,Qe,dt,xe,de,Me,tt,St,ht.data):L.isCompressedArrayTexture?P.compressedTexSubImage3D(ge,fe,Ee,Qe,dt,xe,de,Me,tt,ht.data):P.texSubImage3D(ge,fe,Ee,Qe,dt,xe,de,Me,tt,St,ht):v.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,fe,Ee,Qe,xe,de,tt,St,ht.data):v.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,fe,Ee,Qe,ht.width,ht.height,tt,ht.data):P.texSubImage2D(P.TEXTURE_2D,fe,Ee,Qe,xe,de,tt,St,ht);he.pixelStorei(P.UNPACK_ROW_LENGTH,Ut),he.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qe),he.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),he.pixelStorei(P.UNPACK_SKIP_ROWS,nn),he.pixelStorei(P.UNPACK_SKIP_IMAGES,An),fe===0&&L.generateMipmaps&&P.generateMipmap(ge),he.unbindTexture()},this.initRenderTarget=function(v){y.get(v).__webglFramebuffer===void 0&&g.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?g.setTextureCube(v,0):v.isData3DTexture?g.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?g.setTexture2DArray(v,0):g.setTexture2D(v,0),he.unbindTexture()},this.resetState=function(){H=0,X=0,D=null,he.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ve._getUnpackColorSpace()}};var vs=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});function Am(i){vs.canvas.width=vs.canvas.height=1,vs.fillStyle=i,vs.fillRect(0,0,1,1);let e=vs.getImageData(0,0,1,1).data;return new Ze().setRGB(e[0]/255,e[1]/255,e[2]/255,Et)}var zc=i=>Am(getComputedStyle(document.documentElement).getPropertyValue(i).trim()),ys=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Bc=(i,e=0,t=1)=>Math.min(t,Math.max(e,i));function kc(i,e,t={}){let n=t.box||i.parentElement,s=t.track||n,r=matchMedia("(prefers-reduced-motion: reduce)"),a={t:t.still??0,dt:0,px:0,py:0,drag:0,p:0,w:1,h:1},o={frames:0,ms:0,ok:!1,running:!1,state:a};(window.__stage??(window.__stage=[])).push(o);let c,l,u,f,h=0,m=0,_=!1,M=!0,p,d=0,S=0,E=0,b=0,R=0,T=0,I=1,x=0,A=!1,N=!1,w=!1,F=!1,H=()=>innerWidth<769,X=!!navigator.connection?.saveData||(navigator.deviceMemory??8)<=2,D=t.idle??(X?2500:7e3),V=(se,ye)=>Math.min(se,Math.sqrt(ye/Math.max(1,a.w*a.h))),z=(se=900)=>{let ye=performance.now();R=Math.max(R,ye+se),T=Math.max(T,ye+se+D),Re()},j=()=>{T=Math.max(T,performance.now()+D),Re()};function Q(se){o.error=String(se&&se.message||se),Y(),i.style.opacity=0,i.style.pointerEvents="none",n.classList.add("no-webgl")}function ce(){let se=n.clientWidth,ye=n.clientHeight;!se||!ye||(a.w=se,a.h=ye,ve(V(p,H()?9e5:22e5)),u.aspect=se/ye,u.updateProjectionMatrix(),f?.resize?.(se,ye),M=!0,Re())}function ve(se){c.setPixelRatio(se),c.setSize(a.w,a.h,!1),o.px=c.domElement.width*c.domElement.height}function Se(){let se=s.getBoundingClientRect(),ye=se.height-innerHeight;a.p=ye>40?Bc(-se.top/ye):Bc((innerHeight-se.top)/(innerHeight+se.height))}function Ge(){let se=performance.now();f.update(a),c.render(l,u),o.ms=o.ms*.9+(performance.now()-se)*.1,o.frames++,o.calls=c.info.render.calls,o.tris=c.info.render.triangles,F||(F=!0,i.style.opacity=1,n.classList.add("scene-on"),z(600))}function Je(se){if(h=0,!_||w)return;let ye=x?se-x:16;if(x=se,!(se<R||M||r.matches)&&m&&se-m<30)return Re();A&&(A=!1,ve(V(p,H()?9e5:22e5)));let et=m?se-m:16;m=se;let Le=Math.min(et/1e3,.05);I=se<T?Math.min(1,I+Le*3):Math.max(0,I-Le/1.2),a.dt=r.matches?Le:Le*Math.max(I,.001);let lt=r.matches?1e3:5;a.px=ys(a.px,d,lt,Le),a.py=ys(a.py,S,lt,Le),a.drag=ys(a.drag,E,lt,Le),Se(),r.matches||(a.t+=a.dt,ye>26&&ye<200?++b>45&&p>.75&&(p=Math.max(.75,p-.25),b=0,ce()):b=Math.max(0,b-1));let it=!r.matches&&I<=0;try{it&&(A=!0,ve(X?V(p,9e5):V(Math.min(devicePixelRatio||1,2),H()?16e5:52e5))),Ge()}catch(It){return Q(It)}M=!1,it?Y():r.matches||Re()}function Re(){!h&&_&&!w&&N&&(h=requestAnimationFrame(Je)),o.running=!!h}function Y(){cancelAnimationFrame(h),h=0,m=0,x=0,o.running=!1}let le=()=>{M=!0,z(2500)};async function ie(){if(!(f||o.error))try{c=new xa({canvas:i,antialias:t.antialias??!0,alpha:t.alpha??!0,powerPreference:"low-power"}),c.outputColorSpace=Et,t.tone!==!1&&(c.toneMapping=as,c.toneMappingExposure=t.exposure??1),p=Math.min(devicePixelRatio||1,t.maxDpr??1.5),l=new Yi,u=new At(t.fov??35,1,.1,200),f=await e({renderer:c,scene:l,camera:u,canvas:i,state:a,invalidate:le,reduced:r.matches,small:H()}),o.ok=!0,o.renderer=c,o.snap=()=>(f.update(a),c.render(l,u),i.toDataURL("image/webp",.9)),o.set=(ye,We)=>{a[ye]=We,ye==="px"&&(d=We),ye==="py"&&(S=We),ye==="drag"&&(E=We)},ce(),Se(),f.update(a),c.compileAsync&&await Promise.race([c.compileAsync(l,u),new Promise(ye=>setTimeout(ye,4e3))]),N=!0,z(600)}catch(se){Q(se)}}addEventListener("pointermove",se=>{if(se.pointerType==="touch"&&!Ae||(d=se.clientX/innerWidth*2-1,S=se.clientY/innerHeight*2-1,r.matches||!_||!f))return;let ye=n.getBoundingClientRect();se.clientY>ye.top&&se.clientY<ye.bottom&&j()},{passive:!0});let Ae=0,Pe=0,we=0;if(t.drag){i.style.touchAction="pan-y",i.style.cursor="grab",i.addEventListener("pointerdown",se=>{Ae=1,Pe=se.clientX,we=E,i.setPointerCapture(se.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",se=>{Ae&&(E=we+(se.clientX-Pe)*.008,le())});for(let se of["pointerup","pointercancel"])i.addEventListener(se,()=>{Ae=0,i.style.cursor="grab"})}i.addEventListener("webglcontextlost",se=>{se.preventDefault(),w=!0,Y(),i.style.opacity=0,n.classList.remove("scene-on")}),i.addEventListener("webglcontextrestored",()=>{w=!1,F=!1,M=!0,z()}),r.addEventListener("change",()=>{m=0,le()}),addEventListener("scroll",()=>{!_||!f||(r.matches?t.scrollWhenReduced&&le():z())},{passive:!0});for(let se of["input","change","click","pointerdown","keydown"])addEventListener(se,()=>{_&&f&&!r.matches&&z(2500)},{passive:!0,capture:!0});return new ResizeObserver(()=>f&&ce()).observe(n),new IntersectionObserver(se=>{_=se[se.length-1].isIntersecting&&!document.hidden,_?(ie(),f&&(r.matches?Re():z(300))):Y()},{rootMargin:"80px"}).observe(n),document.addEventListener("visibilitychange",()=>{let se=n.getBoundingClientRect();_=!document.hidden&&se.bottom>-80&&se.top<innerHeight+80,_?f&&!r.matches?z(300):Re():Y()}),{state:a,invalidate:le,get stats(){return o},setDrag:se=>{E=se,le()}}}var Vc="data:image/webp;base64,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";var Gc="data:image/webp;base64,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";var Hc="data:image/webp;base64,UklGRnQOAABXRUJQVlA4TGgOAAAvd0UGAc2obSSp4R0R23/D+MglEf2fADm7bASI5LwDVRHJOTMA9JVCh8jQcNr5b+KobSNJmem/7IOHiJKImACanlimT2Btg9x0jlAQlS1Vuv7ceJQAwEmzbf9cdlmIpBdz3b333sth3AfyHGRNL1f6laIxpiiKihQBhZ2JtFUgXmZnroiQxbaNJUk1j21U+3K1vduZGjveHtQnxLZtBEn9Nz9W7u6fEeGEbSRJMm60tKr2HkhyzO7tjf+N//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//iP//jvjf+N//iP//iP/z57SKABFneL+HsAa4t3rY43m+f8HQwtvqfWr07tbz8rzPP+DTa2x+sqlZf7RzV39etff3l3UYSsK8NMcn58++Fsc6esdPo5OFP4/OdfPivMQD+cZcW7ulzeXTu6b9mebzRQXHz3l1+/fncec74NRhXv2e3bk7WtBwv0SciQAD9f+PzvHz8oBLU9FhVfK+79/6zjcpHDAly+8MGPf38eou2xpXhLqZyu7d7bIGY25/D8uxHaHiuK72vy5db/LzQvFB8Nj9b2mFBjRrNytL4j9wlNDo+p7bGeePXhfGftSveo0jeNtsdw4hs3++v7cg9QZG56bY/N9CC3qudbG2WDKmkPSdtjLj3I9eu9rQOlRyPhDVPbYyw9yOsbdyaVhDdsbY+p9CC3PRr8aLQ9dtKDTJOgR6ftsY3GjLrfg0yDH7W2xy56kI83dh9sGnwitD1W0YN8pbs0GTkx2h5jaMxQbn0eZBp8ErS9nz5cmQqEZgc9yPfnWxtFOg9yMrS9j37547PVOeQPzQIaMwYe5I19pQcSn4M5YeGdr//88Z0lgfPDmT9jxvl2pAc5yXA0/eLTX3//eHkG+OFMnwd5d+2wSeVBTqS29/5Pv32DEOffYPOMGX4PskXSlnQBP//iKxciDAOh2buLtJX2146DHuS0bUBJrXcRhHwAztp5kHfv7BSn2p6pK01P4DAEfjhT50H2uHQfAtfSVaWLH+EBbY+l8yCn/ub1DLWhET5E22PjPMhZcTD6XVNph2t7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Dwie1WgAgAKW5p1GO8BopFL1D5t8Y9jreenZN2ZWw2X0Qg6F48coeL+rtSK0vZH1uKaq6T6Dm1Izu2HxnlaRnfccN/fE5tnxthouYxdyaCzbcEeq7ZGQv9hduzy8utMtO8xv8dp7G4ur4VC2L+TQeKbtDb9kUL453r+QdfM1Ot64XA2Xz/CFHBrntL1hWhLl4s5usd4a9Lwu38boajiY2Qs5NM5qeyRASqty8WDzpdyM0fNMlPqzclF3I+HjobZH29NpVI62th5MF5Dn9kXdpcGPs9oeCQzQUG4ONncqOgEswaLujpnaXsyyCeX21db2tdZjChZ1d5zV9kigp/Vwsb1+qfYBYAkWdTdrthe+6hqXexunzR4BLMGi7qbN9gKGRLl0sH5UdwhgChZ1t222Fyib2NvcrT0z9QzYINfN9vKcIVcON3fvDe8ZquftG+S+2d60fbm+VdH7IPcchX/4BjlxtveqVNHc3HNVz7M3yJGzPbnlguf9Rd0Nf+CxJgs5xDAu6m529TBuCzmUcXiGbSGH2MCe0f9dVzCaRd1lAps34h6QI2AEi7rLCLbt0bb8BxL1Fohe1F12sP1rpI17/58PAB0exFnUXUb0SXo/DyjxrhFrUXdZ0O4cR4l3OnLFt6i7zGm1GiW+r7eq5Uqu43Fsac8w2GS5cq0uzCHWFt98KN7yqyJbi3etdr1y3S5MQ8YW32nclapCAQOWFk+8bksuV4wXEgQsLa9BemrjrliXlni2ltfwus3q9Y3zjgRzLO3Nczr1hyt5foGZxYd8bsVquey+PcUxtT1k4EEuted9xgyGtrma8nBzm/MbM5ja7fbuSWvJh2dt28O/IQY5JvcGcszu7Y3/jf/4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j//4j/9+ZeQA";var Yc=[],Xe=(i,...e)=>Yc.push([i,e]),gn=(i,e,t,n,s)=>Xe(i,e,t,n,t,n,s,e,s,e,t),Rt=(i,e,t,n)=>e.forEach(s=>Xe(i,s,t,s,n));Xe(3,-34,389,326,248,680,401,672,406,662,416,625,418);Xe(2,-34,389,-28,398,326,258,668,406);Xe(2,-18,402,326,273,655,416);Xe(3,176,335,222,320,428,322,476,341,200,336,176,335);Xe(2,319,320,319,274);Xe(2,333,320,333,275);Xe(2,272,293,301,320);Xe(2,290,287,316,319);Xe(2,350,320,377,293);Xe(2,335,319,361,289);Rt(3,[17],396,664);Rt(3,[625],407,664);Rt(1,[26],394,664);Rt(1,[616],404,664);var Wc=i=>i<176?396-(i-17)*.371:i>476?341+(i-476)*.443:337;for(let[i,e]of[[80,87],[146,152],[204,210],[264,271],[324,331],[384,390],[442,449],[502,509],[559,566]])Rt(1,[i],Wc(i),469),Rt(1,[e],Wc(e),469);Xe(.6,26,435,616,441);gn(3,73,469,572,482);Rt(2,[73,82,560,571],482,778);var Jo=(i,e,t,n,s,r,a,o)=>{gn(3,i,e,t,n),s.forEach(c=>{gn(2,...c);let[l,u,f,h]=c;for(let m=0;m<4;m++){let _=(f-l)*(.12+m*.2);Xe(.6,l+_+14,u+4,l+_+2,h-4)}});for(let[c,l]of a)for(let[u,f]of r)gn(1,u,c,f,l),gn(.6,u+4,c+4,f-4,l-4);o.forEach(c=>Xe(.8,i,c,t,c))};Jo(88,484,552,778,[[106,492,206,526],[222,492,320,527],[337,494,433,528],[449,495,545,529]],[[105,206],[221,320],[335,433],[448,545]],[[543,578],[591,626],[635,670],[683,717],[734,769]],[538,587,631,675,726]);Xe(3,513,327,550,313,628,302,735,304,808,311,864,299,930,309);Xe(1,640,349,735,320,900,338);Xe(3,572,350,1045,354,1063,357,1045,369,606,367);Xe(2,628,378,990,379,1012,380,1045,369);Rt(3,[990],380,665);Rt(1,[983],382,665);for(let i of[713,770,822,880,939])Rt(1,[i,i+6],380,431);Xe(3,650,664,650,431,946,431,946,441,660,441);Rt(2,[931,938,946],441,770);Rt(2,[658],441,772);Jo(659,443,922,772,[[690,450,782,482],[803,450,894,482]],[[689,782],[801,893]],[[499,531],[546,578],[590,623],[635,668],[683,715],[731,763]],[490,538,584,629,675,723]);Xe(3,942,310,1046,283,1400,314);Xe(3,893,336,925,313,1400,316);Xe(2,925,325,1400,328);Xe(3,893,336,940,338,1400,342);Xe(1,925,313,925,325,893,336);Rt(3,[1374],342,665);Rt(1,[1366],342,665);for(let i of[1055,1110,1162,1213,1265,1319])Rt(1,[i,i+6],342,390);Xe(3,1002,664,1002,390,1334,391,1334,401,1010,401);Rt(2,[1315,1325,1334],401,768);Jo(1010,403,1303,767,[[1014,408,1100,438],[1115,408,1200,439],[1215,409,1299,439]],[[1014,1100],[1112,1200],[1212,1299]],[[452,484],[498,531],[544,576],[590,622],[636,668],[682,714],[728,760]],[445,491,538,583,629,675,721]);var Xc=7,Ma=()=>(Xc=Xc*16807%2147483647)/2147483647,Sa=(i,e,t,n)=>{gn(2,i,e,t,n);let s=e;for(;s<n-6;){let r=s+13+Ma()*9>n-9?n:s+13+Ma()*9,a=i;for(;a<t-4;){let o=a+15+Ma()*24;o>t-10&&(o=t);let c=()=>Ma()*3.4-1.7,l=2;Xe(.9,a+l+3,s+l+c(),o-l-3,s+l+c(),o-l+c()*.4,s+l+4,o-l,r-l-3,o-l-4,r-l+c(),a+l+3,r-l+c(),a+l,r-l-4,a+l,s+l+4,a+l+3,s+l),a=o}s=r}};gn(2,14,664,82,676);Sa(16,677,81,767);gn(2,564,664,657,676);Sa(565,678,657,766);gn(2,938,664,1007,675);Sa(939,677,1007,763);gn(2,1326,665,1379,676);Sa(1326,677,1376,761);Xe(3,-120,781,560,779,1400,766);Xe(1,325,780,300,988);Xe(1,625,780,935,978);Xe(1,985,770,1400,880);Xe(1,-60,996,1400,975);Xe(1,118,990,75,1050);Xe(1,540,988,575,1050);var qc=[[249],[476],[779]];function Zc(i,e,t){i.setTransform(1,0,0,1,0,0),i.fillStyle="black",i.fillRect(0,0,i.canvas.width,i.canvas.height),i.setTransform(e,0,0,e,260*e,0),i.lineCap="round",i.lineJoin="round";for(let[n,s]of Yc){i.strokeStyle=`rgba(255,255,255,${n>=3?.95:n>=2?.72:n>=1?.5:.3})`,i.lineWidth=t*(n>=3?2.1:n>=2?1.45:1),i.beginPath();for(let r=0;r<s.length;r+=2)i[r?"lineTo":"moveTo"](s[r],s[r+1]);i.stroke()}i.strokeStyle="rgba(255,255,255,.42)",i.lineWidth=t,i.setLineDash([26,7,5,7]);for(let[n]of qc)i.beginPath(),i.moveTo(-105,n),i.lineTo(n===779?-125:n===249?300:60,n),i.stroke();i.setLineDash([]);for(let[n]of qc)i.beginPath(),i.moveTo(-105,n),i.lineTo(-113,n-13),i.lineTo(-97,n-13),i.closePath(),i.stroke()}var ba={done:.66,doors:[0,0,1]},Im=[[88,484,552,778],[659,443,922,772],[1010,403,1303,767]],Pm=`precision highp float;varying vec2 v;
uniform sampler2D H,S,M,L;uniform vec2 R,P,O;uniform vec4 D[3];uniform float Z,t,done,top,tx,on[3],px;uniform vec3 sheet,deep,paper,orange;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
float ln(float d,float w){return 1.-smoothstep(w-.5*px,w+.5*px,abs(d));}
float box(vec2 q,vec4 b,float w){float e=13.;float ix=step(b.x-e,q.x)*step(q.x,b.z+e),iy=step(b.y-e,q.y)*step(q.y,b.w+3.);
 return max(max(ln(q.x-b.x,w),ln(q.x-b.z,w))*iy,max(ln(q.y-b.y,w),ln(q.y-b.w,w))*ix);}
void main(){
 vec2 s=vec2(v.x,1.-v.y)*R,q=(s-O)/Z;              // q: photo pixels from its top left corner
 vec2 u=vec2(q.x/1400.,1.-q.y/1050.);float inside=step(0.,q.x)*step(q.x,1400.)*step(0.,q.y)*step(q.y,1050.);
 // the sheet
 float fib=n(s*vec2(.9,.35))*.5+n(s*vec2(.12,.7)+9.)*.5;vec3 c=mix(deep,sheet,smoothstep(-.15,.75,v.x*.75+v.y*.35));c*=.94+.10*fib;c*=.93+.14*fbm(s*.0045+2.);
 vec2 gq=q/70.;vec2 gf=abs(fract(gq)-.5)*70.;float gl=max(ln(gf.x-35.,.5*px),ln(gf.y-35.,.5*px));
 vec2 gb=abs(fract(gq/5.)-.5)*350.;float g2=max(ln(gb.x-175.,.6*px),ln(gb.y-175.,.6*px));c+=paper*(gl*.045+g2*.06);
 vec2 lu=vec2((q.x+260.)/1660.,1.-q.y/1050.);float l=step(0.,lu.x)*step(lu.x,1.)*step(0.,lu.y)*step(lu.y,1.)*texture2D(L,lu).r;l*=smoothstep(tx,tx+90.,s.x);
 float bite=.72+.42*n(s*.55);vec3 ink=mix(c,paper,clamp(l*bite,0.,1.));
 // the finished house
 vec2 o=vec2(-P.x*3.,P.y*2.);float sk=texture2D(M,u).r;vec2 su=vec2(u.x,1.-q.y/560.);vec2 g=vec2(-.055,0.);float ph=fract(t/50.),q2=fract(ph+.5);
 vec2 sp=clamp(su+o*vec2(.0014,.002),.004,.996);sp.x=sp.x*.90+.05;
 vec3 clouds=mix(texture2D(S,sp+g*(ph-.5)).rgb,texture2D(S,sp+g*(q2-.5)).rgb,abs(ph*2.-1.));
 vec3 f=mix(texture2D(H,u).rgb,clouds,sk);f=mix(vec3(dot(f,vec3(.3,.59,.11))),f,.90);
 // a slow patch of cloud shade over the walls and drive
 float sh=smoothstep(.40,.68,fbm(vec2(q.x*.0016-t*.035,q.y*.0011)));f*=1.-.13*sh*(1.-sk);
 // the wash: a soaked, uneven front
 float w=(fbm(vec2(q.x*.006,q.y*.006))-.47)*330.+(fbm(q*.03)-.47)*70.;
 float e=mix(1640.,-190.,done),fr=q.x+w-e;float k=smoothstep(-14.,20.,fr);
 float edge=min(q.x+(w*.20)-26.,1e4);k*=smoothstep(-16.,26.,edge);
 if(top>.5)k*=smoothstep(-14.,24.,q.y+w*.22-46.);
 // the drive stays a drawing: their photo has retouching streaks across the concrete, so the wash stops at the garage sills
 k*=1.-smoothstep(783.,796.,q.y+(n(q*.05)-.5)*9.);
 k*=inside;float rim=exp(-abs(fr-16.)/17.)*step(-14.,fr);
 vec3 wet=mix(f,f*mix(vec3(.62,.74,.98),vec3(1.),smoothstep(0.,150.,fr)),.85);wet*=1.-.30*rim;wet+=l*.20*smoothstep(230.,0.,fr);
 c=mix(ink,wet,k);
 // the traced door
 float a=0.,fill=0.;for(int i=0;i<3;i++){a=max(a,box(q,D[i],1.7+.55*px)*on[i]);fill=max(fill,on[i]*step(D[i].x,q.x)*step(q.x,D[i].z)*step(D[i].y,q.y)*step(q.y,D[i].w));}
 float hat=ln(fract((q.x+q.y)/17.)*17.-8.5,.55*px)*.42*(1.-k);c=mix(c,orange,fill*hat);c=mix(c,orange,a*(.86+.14*bite));
 c+=(h(s+fract(t)*.01)-.5)*.014;gl_FragColor=vec4(c,1.);}`;async function Lm({scene:i,renderer:e}){let t=_=>new Promise((M,p)=>new ns().load(_,d=>{d.colorSpace=Yt,d.generateMipmaps=!1,d.minFilter=gt,M(d)},void 0,p)),[n,s,r]=await Promise.all([Vc,Gc,Hc].map(t)),a=_=>{let M=zc(_).convertLinearToSRGB();return{value:new k(M.r,M.g,M.b)}},o=document.createElement("canvas"),c=new Qi(o);c.colorSpace=Yt,c.generateMipmaps=!1,c.minFilter=gt;let l={H:{value:n},S:{value:s},M:{value:r},L:{value:c},R:{value:new Ye(1,1)},P:{value:new Ye},O:{value:new Ye},Z:{value:1},px:{value:1},t:{value:0},done:{value:0},top:{value:0},tx:{value:-200},on:{value:[0,0,0]},D:{value:Im.map(_=>new ot(..._))},sheet:a("--sheet"),deep:a("--sheet-deep"),paper:a("--paper"),orange:a("--orange")},u=new Nt(new ii(2,2),new Pt({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Pm}));u.frustumCulled=!1,i.add(u);let f=matchMedia("(prefers-reduced-motion: reduce)"),h=0,m=0;return{resize(_,M){let p=innerWidth<769,d=p?_/1400:Math.min(Math.max(M/1050,_*.585/1400),1.02);l.R.value.set(_,M),l.Z.value=d,l.O.value.set(_-1400*d,p?M-1050*d:(M-1050*d)*.62),l.top.value=p||1050*d<M-1?1:0;let S=document.querySelector(".lead").getBoundingClientRect();l.tx.value=p?-200:S.right-(_>1180?46:18);let E=e.getPixelRatio(),b=Math.min(2,Math.max(.7,d*E*1.15));l.px.value=1/(d*E),Math.abs(b-h)>.03&&(h=b,o.width=Math.round(1660*b),o.height=Math.round(1050*b),Zc(o.getContext("2d"),b,p?1.7:1.15/Math.max(d,.55)*.8),c.dispose(),c.needsUpdate=!0)},update(_){let M=_.t-m>2;m=_.t;let p=(d,S,E)=>f.matches||M?S:ys(d,S,E,_.dt);l.done.value=p(l.done.value,ba.done,2.3);for(let d=0;d<3;d++)l.on.value[d]=p(l.on.value[d],ba.doors[d],5);l.t.value=_.t,l.P.value.set(_.px,_.py)}}}var Dm=kc(document.querySelector("canvas[data-scene]"),Lm,{tone:!1,antialias:!1,alpha:!1,still:9});window.__home={set(i){Object.assign(ba,i),Dm.invalidate()},ui:ba};document.dispatchEvent(new Event("scene-ready"));})();
