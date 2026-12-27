(()=>{var Sf=0,Qc=1,Ef=2;var ru=0,au=1,Tf=2,ui=3,ki=0,Be=1,Vn=2,Ui=0,Us=1,ua=2,th=3,eh=4,Kl=5,es=100,Af=101,Cf=102,Rf=103,If=104,Pf=200,jl=201,Lf=202,Df=203,Fo=204,xr=205,Uf=206,kf=207,Nf=208,Ff=209,Of=210,zf=211,Bf=212,Hf=213,Vf=214,Oo=0,zo=1,Bo=2,Os=3,Ho=4,Vo=5,Go=6,Wo=7,Ql=0,Gf=1,Wf=2,Gn=0,Xf=1,qf=2,Yf=3,Zf=4,tc=5,$f=6,Jf=7;var ou=300,zs=301,Bs=302,Xo=303,qo=304,La=306,Hs=1e3,ss=1001,Yo=1002,vn=1003,Kf=1004;var Fr=1005;var Ye=1006,so=1007;var Kn=1008;var pi=1009,lu=1010,cu=1011,vr=1012,ec=1013,mi=1014,jn=1015,hs=1016,nc=1017,ic=1018,Vs=1020,hu=35902,uu=1021,fu=1022,nn=1023,du=1024,pu=1025,ks=1026,Gs=1027,sc=1028,rc=1029,mu=1030,ac=1031;var oc=1033,aa=33776,oa=33777,la=33778,ca=33779,Zo=35840,$o=35841,Jo=35842,Ko=35843,jo=36196,Qo=37492,tl=37496,el=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,fl=37819,dl=37820,pl=37821,ha=36492,ml=36494,gl=36495,gu=36283,xl=36284,vl=36285,yl=36286;var fa=2300,_l=2301,ro=2302,nh=2400,ih=2401,sh=2402;var jf=3200,Qf=3201;var lc=0,td=1,Di="",Cn="srgb",Ks="srgb-linear",Da="linear",xe="srgb";var vs=7680;var rh=519,ed=512,nd=513,id=514,xu=515,sd=516,rd=517,ad=518,od=519,ah=35044,cc=35048;var oh="300 es",fi=2e3,da=2001,Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ao=Math.PI/180,Ml=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function un(i,t,e){return Math.max(t,Math.min(e,i))}function ld(i,t){return(i%t+t)%t}function oo(i,t,e){return(1-e)*i+e*t}function ar(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ee=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],x=n[8],v=s[0],m=s[3],d=s[6],M=s[1],_=s[4],y=s[7],R=s[2],C=s[5],I=s[8];return r[0]=a*v+o*M+l*R,r[3]=a*m+o*_+l*C,r[6]=a*d+o*y+l*I,r[1]=c*v+h*M+u*R,r[4]=c*m+h*_+u*C,r[7]=c*d+h*y+u*I,r[2]=p*v+f*M+x*R,r[5]=p*m+f*_+x*C,r[8]=p*d+f*y+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,x=e*u+n*p+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lo.makeScale(t,e)),this}rotate(t){return this.premultiply(lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lo=new Zt;function vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=pa("canvas");return i.style.display="block",i}var lh={};function pr(i){i in lh||(lh[i]=!0,console.warn(i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ud(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?Da:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ch=[.64,.33,.3,.6,.15,.06],hh=[.2126,.7152,.0722],uh=[.3127,.329],fh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[Ks]:{primaries:ch,whitePoint:uh,transfer:Da,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:hh,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:ch,whitePoint:uh,transfer:xe,toXYZ:fh,fromXYZ:dh,luminanceCoefficients:hh,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}});var ys,bl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ys===void 0&&(ys=pa("canvas")),ys.width=t.width,ys.height=t.height;let n=ys.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ys}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dd=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(co(s[a].image)):r.push(co(s[a]))}else r=co(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pd=0,_n=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ss,s=ss,r=Ye,a=Kn,o=nn,l=pi,c=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=br(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ou;_n.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],x=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,R=(d+1)/2,C=(h+p)/4,I=(u+v)/4,N=(x+m)/4;return _>y&&_>R?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=C/n,r=I/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=N/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=N/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-v)/M,this.z=(p-h)/M,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wl=class extends Ni{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sl=class extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Le=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=x,t[e+3]=v;return}if(u!==v||l!==p||c!==f||h!==x){let m=1-o,d=l*p+c*f+h*x+u*v,M=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let R=Math.sqrt(_),C=Math.atan2(R,d*M);m=Math.sin(m*C)/R,o=Math.sin(o*C)/R}let y=o*M;if(l=l*m+p*y,c=c*m+f*y,h=h*m+x*y,u=u*m+v*y,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],p=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*f-c*p,t[e+1]=l*x+h*p+c*u-o*f,t[e+2]=c*x+h*f+o*p-l*u,t[e+3]=h*x-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),p=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u-p*f*x;break;case"YXZ":this._x=p*h*u+c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u+p*f*x;break;case"ZXY":this._x=p*h*u-c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u-p*f*x;break;case"ZYX":this._x=p*h*u-c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u+p*f*x;break;case"YZX":this._x=p*h*u+c*f*x,this._y=c*f*u+p*h*x,this._z=c*h*x-p*f*u,this._w=c*h*u-p*f*x;break;case"XZY":this._x=p*h*u-c*f*x,this._y=c*f*u-p*h*x,this._z=c*h*x+p*f*u,this._w=c*h*u+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(un(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(un(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ho=new H,ph=new Le,gi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(or),zr.subVectors(this.max,or),_s.subVectors(t.a,or),Ms.subVectors(t.b,or),bs.subVectors(t.c,or),Ai.subVectors(Ms,_s),Ci.subVectors(bs,Ms),Zi.subVectors(_s,bs);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Zi.z,Zi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Zi.z,0,-Zi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Zi.y,Zi.x,0];return!uo(e,_s,Ms,bs,zr)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,_s,Ms,bs,zr))?!1:(Br.crossVectors(Ai,Ci),e=[Br.x,Br.y,Br.z],uo(e,_s,Ms,bs,zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new H,new H,new H,new H,new H,new H,new H,new H],On=new H,Or=new gi,_s=new H,Ms=new H,bs=new H,Ai=new H,Ci=new H,Zi=new H,or=new H,zr=new H,Br=new H,$i=new H;function uo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=t.dot($i),c=e.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var md=new gi,lr=new H,fo=new H,rs=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;lr.subVectors(t,this.center);let e=lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(lr.copy(t.center).add(fo)),this.expandByPoint(lr.copy(t.center).sub(fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},oi=new H,po=new H,Hr=new H,Ri=new H,mo=new H,Vr=new H,go=new H,ga=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){po.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(po);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Ri.dot(this.direction),l=-Ri.dot(Hr),c=Ri.lengthSq(),h=Math.abs(1-a*a),u,p,f,x;if(h>0)if(u=a*l-o,p=a*o-l,x=r*h,u>=0)if(p>=-x)if(p<=x){let v=1/h;u*=v,p*=v,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-x?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=x?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(po).addScaledVector(Hr,p),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){mo.subVectors(e,t),Vr.subVectors(n,t),go.crossVectors(mo,Vr);let a=this.direction.dot(go),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ri.subVectors(this.origin,t);let l=o*this.direction.dot(Vr.crossVectors(Ri,Vr));if(l<0)return null;let c=o*this.direction.dot(mo.cross(Ri));if(c<0||l+c>a)return null;let h=-o*Ri.dot(go);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,p,f,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,p,f,x,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,p,f,x,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=x,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),a=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+x*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,x=c*h,v=c*u;e[0]=p+v*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=v+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,x=c*h,v=c*u;e[0]=p-v*o,e[4]=-a*u,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=v-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,x=o*h,v=o*u;e[0]=l*h,e[4]=x*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=v-p*u,e[8]=x*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+x,e[10]=p-v*u}else if(t.order==="XZY"){let p=a*l,f=a*c,x=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=a*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=o*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,xd)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ii.crossVectors(n,mn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ii.crossVectors(n,mn)),Ii.normalize(),Gr.crossVectors(mn,Ii),s[0]=Ii.x,s[4]=Gr.x,s[8]=mn.x,s[1]=Ii.y,s[5]=Gr.y,s[9]=mn.y,s[2]=Ii.z,s[6]=Gr.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],x=n[2],v=n[6],m=n[10],d=n[14],M=n[3],_=n[7],y=n[11],R=n[15],C=s[0],I=s[4],N=s[8],b=s[12],g=s[1],w=s[5],L=s[9],k=s[13],B=s[2],Z=s[6],$=s[10],it=s[14],Y=s[3],lt=s[7],pt=s[11],wt=s[15];return r[0]=a*C+o*g+l*B+c*Y,r[4]=a*I+o*w+l*Z+c*lt,r[8]=a*N+o*L+l*$+c*pt,r[12]=a*b+o*k+l*it+c*wt,r[1]=h*C+u*g+p*B+f*Y,r[5]=h*I+u*w+p*Z+f*lt,r[9]=h*N+u*L+p*$+f*pt,r[13]=h*b+u*k+p*it+f*wt,r[2]=x*C+v*g+m*B+d*Y,r[6]=x*I+v*w+m*Z+d*lt,r[10]=x*N+v*L+m*$+d*pt,r[14]=x*b+v*k+m*it+d*wt,r[3]=M*C+_*g+y*B+R*Y,r[7]=M*I+_*w+y*Z+R*lt,r[11]=M*N+_*L+y*$+R*pt,r[15]=M*b+_*k+y*it+R*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],x=t[3],v=t[7],m=t[11],d=t[15];return x*(+r*l*u-s*c*u-r*o*p+n*c*p+s*o*f-n*l*f)+v*(+e*l*f-e*c*p+r*a*p-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*p+s*a*u-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],x=t[12],v=t[13],m=t[14],d=t[15],M=u*m*c-v*p*c+v*l*f-o*m*f-u*l*d+o*p*d,_=x*p*c-h*m*c-x*l*f+a*m*f+h*l*d-a*p*d,y=h*v*c-x*u*c+x*o*f-a*v*f-h*o*d+a*u*d,R=x*u*l-h*v*l-x*o*p+a*v*p+h*o*m-a*u*m,C=e*M+n*_+s*y+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return t[0]=M*I,t[1]=(v*p*r-u*m*r-v*s*f+n*m*f+u*s*d-n*p*d)*I,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*I,t[3]=(u*l*r-o*p*r-u*s*c+n*p*c+o*s*f-n*l*f)*I,t[4]=_*I,t[5]=(h*m*r-x*p*r+x*s*f-e*m*f-h*s*d+e*p*d)*I,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*d-e*l*d)*I,t[7]=(a*p*r-h*l*r+h*s*c-e*p*c-a*s*f+e*l*f)*I,t[8]=y*I,t[9]=(x*u*r-h*v*r-x*n*f+e*v*f+h*n*d-e*u*d)*I,t[10]=(a*v*r-x*o*r+x*n*c-e*v*c-a*n*d+e*o*d)*I,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*I,t[12]=R*I,t[13]=(h*v*s-x*u*s+x*n*p-e*v*p-h*n*m+e*u*m)*I,t[14]=(x*o*s-a*v*s-x*n*l+e*v*l+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*p+e*o*p)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,x=r*u,v=a*h,m=a*u,d=o*u,M=l*c,_=l*h,y=l*u,R=n.x,C=n.y,I=n.z;return s[0]=(1-(v+d))*R,s[1]=(f+y)*R,s[2]=(x-_)*R,s[3]=0,s[4]=(f-y)*C,s[5]=(1-(p+d))*C,s[6]=(m+M)*C,s[7]=0,s[8]=(x+_)*I,s[9]=(m-M)*I,s[10]=(1-(p+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),o=ws.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);let c=1/r,h=1/a,u=1/o;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=fi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),f,x;if(o===fi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===da)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),p=(e+t)*c,f=(n+s)*h,x,v;if(o===fi)x=(a+r)*u,v=-2*u;else if(o===da)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new H,zn=new ne,gd=new H(0,0,0),xd=new H(1,1,1),Ii=new H,Gr=new H,mn=new H,mh=new ne,gh=new Le,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-un(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(un(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(un(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,xh=new H,Ss=new Le,li=new ne,Wr=new H,cr=new H,yd=new H,_d=new Le,vh=new H(1,0,0),yh=new H(0,1,0),_h=new H(0,0,1),Mh={type:"added"},Md={type:"removed"},Es={type:"childadded",child:null},xo={type:"childremoved",child:null},an=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new rn,n=new Le,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Zt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(t,e){return Ss.setFromAxisAngle(t,e),this.quaternion.premultiply(Ss),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(cr,Wr,this.up):li.lookAt(Wr,cr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(li),this.quaternion.premultiply(Ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mh),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Md),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mh),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};an.DEFAULT_UP=new H(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new H,ci=new H,vo=new H,hi=new H,Ts=new H,As=new H,bh=new H,yo=new H,_o=new H,Mo=new H,bo=new le,wo=new le,So=new le,ns=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),ci.subVectors(n,e),vo.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ci),l=Bn.dot(vo),c=ci.dot(ci),h=ci.dot(vo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,x=(a*h-o*l)*p;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return bo.setScalar(0),wo.setScalar(0),So.setScalar(0),bo.fromBufferAttribute(t,e),wo.fromBufferAttribute(t,n),So.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bo,r.x),a.addScaledVector(wo,r.y),a.addScaledVector(So,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ci.subVectors(t,e),Bn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Bn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),As.subVectors(r,n),yo.subVectors(t,n);let l=Ts.dot(yo),c=As.dot(yo);if(l<=0&&c<=0)return e.copy(n);_o.subVectors(t,s);let h=Ts.dot(_o),u=As.dot(_o);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ts,a);Mo.subVectors(t,r);let f=Ts.dot(Mo),x=As.dot(Mo);if(x>=0&&f<=x)return e.copy(r);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(As,o);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return bh.subVectors(r,s),o=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(bh,o);let d=1/(m+v+p);return a=v*d,o=p*d,e.copy(n).addScaledVector(Ts,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=ld(t,1),e=un(e,0,1),n=un(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eo(a,r,t+1/3),this.g=Eo(a,r,t),this.b=Eo(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return re.fromWorkingColorSpace(Ke.copy(this),t),Math.round(un(Ke.r*255,0,255))*65536+Math.round(un(Ke.g*255,0,255))*256+Math.round(un(Ke.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Cn){re.fromWorkingColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Xr);let n=oo(Pi.h,Xr.h,e),s=oo(Pi.s,Xr.s,e),r=oo(Pi.l,Xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Mt;Mt.NAMES=yu;var bd=0,Fi=class extends Ni{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=br(),this.name="",this.blending=Us,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=xr,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==xr&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Oi=class extends Fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oe=new H,qr=new ee,yn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ar(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ar(e,this.array)),e}setX(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ar(e,this.array)),e}setY(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ar(e,this.array)),e}setZ(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ar(e,this.array)),e}setW(t,e){return this.normalized&&(e=hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=hn(e,this.array),n=hn(n,this.array),s=hn(s,this.array),r=hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ah&&(t.usage=this.usage),t}};var xa=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var va=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ce=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},wd=0,An=new ne,To=new an,Cs=new H,gn=new gi,hr=new gi,We=new H,Mn=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vu(t)?va:xa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return To.lookAt(t),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(We.addVectors(gn.min,hr.min),gn.expandByPoint(We),We.addVectors(gn.max,hr.max),gn.expandByPoint(We)):(gn.expandByPoint(hr.min),gn.expandByPoint(hr.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)We.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(We));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)We.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(t,c),We.add(Cs)),s=Math.max(s,n.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<n.count;N++)o[N]=new H,l[N]=new H;let c=new H,h=new H,u=new H,p=new ee,f=new ee,x=new ee,v=new H,m=new H;function d(N,b,g){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,g),p.fromBufferAttribute(r,N),f.fromBufferAttribute(r,b),x.fromBufferAttribute(r,g),h.sub(c),u.sub(c),f.sub(p),x.sub(p);let w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(w),o[N].add(v),o[b].add(v),o[g].add(v),l[N].add(m),l[b].add(m),l[g].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,b=M.length;N<b;++N){let g=M[N],w=g.start,L=g.count;for(let k=w,B=w+L;k<B;k+=3)d(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new H,y=new H,R=new H,C=new H;function I(N){R.fromBufferAttribute(s,N),C.copy(R);let b=o[N];_.copy(b),_.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(C,b);let w=y.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,w)}for(let N=0,b=M.length;N<b;++N){let g=M[N],w=g.start,L=g.count;for(let k=w,B=w+L;k<B;k+=3)I(t.getX(k+0)),I(t.getX(k+1)),I(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(t)for(let p=0,f=t.count;p<f;p+=3){let x=t.getX(p+0),v=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let d=0;d<h;d++)p[x++]=c[f++]}return new yn(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new ne,Ji=new ga,Yr=new rs,Sh=new H,Zr=new H,$r=new H,Jr=new H,Ao=new H,Kr=new H,Eh=new H,jr=new H,ae=class extends an{constructor(t=new Mn,e=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ao.fromBufferAttribute(u,t),a?Kr.addScaledVector(Ao,h):Kr.addScaledVector(Ao.sub(e),h))}e.add(Kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Yr.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Yr,Sh)===null||Ji.origin.distanceToSquared(Sh)>(t.far-t.near)**2))&&(wh.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){let m=p[x],d=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,R=_;y<R;y+=3){let C=o.getX(y),I=o.getX(y+1),N=o.getX(y+2);s=Qr(this,d,t,n,c,h,u,C,I,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=x,d=v;m<d;m+=3){let M=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=Qr(this,a,t,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){let m=p[x],d=a[m.materialIndex],M=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,R=_;y<R;y+=3){let C=y,I=y+1,N=y+2;s=Qr(this,d,t,n,c,h,u,C,I,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=x,d=v;m<d;m+=3){let M=m,_=m+1,y=m+2;s=Qr(this,a,t,n,c,h,u,M,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sd(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ki,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Zr),i.getVertexPosition(l,$r),i.getVertexPosition(c,Jr);let h=Sd(i,t,e,n,Zr,$r,Jr,Eh);if(h){let u=new H;ns.getBarycoord(Eh,Zr,$r,Jr,u),s&&(h.uv=ns.getInterpolatedAttribute(s,o,l,c,u,new ee)),r&&(h.uv1=ns.getInterpolatedAttribute(r,o,l,c,u,new ee)),a&&(h.normal=ns.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new H,materialIndex:0};ns.getNormal(Zr,$r,Jr,p.normal),h.face=p,h.barycoord=u}return h}var as=class i extends Mn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2));function x(v,m,d,M,_,y,R,C,I,N,b){let g=y/I,w=R/N,L=y/2,k=R/2,B=C/2,Z=I+1,$=N+1,it=0,Y=0,lt=new H;for(let pt=0;pt<$;pt++){let wt=pt*w-k;for(let Vt=0;Vt<Z;Vt++){let Wt=Vt*g-L;lt[v]=Wt*M,lt[m]=wt*_,lt[d]=B,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[m]=0,lt[d]=C>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(Vt/I),u.push(1-pt/N),it+=1}}for(let pt=0;pt<N;pt++)for(let wt=0;wt<I;wt++){let Vt=p+wt+Z*pt,Wt=p+wt+Z*(pt+1),st=p+(wt+1)+Z*(pt+1),ut=p+(wt+1)+Z*pt;l.push(Vt,Wt,ut),l.push(Wt,st,ut),Y+=6}o.addGroup(f,Y,b),f+=Y,p+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){let t={};for(let e=0;e<i.length;e++){let n=Xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ed(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Td={clone:Xs,merge:en},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends Fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},qs=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new H,Th=new ee,Ah=new ee,Xe=class extends qs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ah),e.subVectors(Ah,Th)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Rs=-90,Is=1,El=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(Rs,Is,t,e);s.layers=this.layers,this.add(s);let r=new Xe(Rs,Is,t,e);r.layers=this.layers,this.add(r);let a=new Xe(Rs,Is,t,e);a.layers=this.layers,this.add(a);let o=new Xe(Rs,Is,t,e);o.layers=this.layers,this.add(o);let l=new Xe(Rs,Is,t,e);l.layers=this.layers,this.add(l);let c=new Xe(Rs,Is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ya=class extends _n{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Tl=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:Ui});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=Ye),new El(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Co=new H,Rd=new H,Id=new Zt,Hn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Co.subVectors(n,e).cross(Rd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Id.getNormalMatrix(t),s=this.coplanarPoint(Co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new rs,ta=new H,_r=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],f=s[8],x=s[9],v=s[10],m=s[11],d=s[12],M=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,p-c,m-f,y-d).normalize(),n[1].setComponents(l+r,p+c,m+f,y+d).normalize(),n[2].setComponents(l+a,p+h,m+x,y+M).normalize(),n[3].setComponents(l-a,p-h,m-x,y-M).normalize(),n[4].setComponents(l-o,p-u,m-v,y-_).normalize(),e===fi)n[5].setComponents(l+o,p+u,m+v,y+_).normalize();else if(e===da)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Mu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pd(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<u.length;f++){let x=u[p],v=u[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++p,u[p]=v)}u.length=p+1;for(let f=0,x=u.length;f<x;f++){let v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var xi=class i extends Mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,p=e/l,f=[],x=[],v=[],m=[];for(let d=0;d<h;d++){let M=d*p-a;for(let _=0;_<c;_++){let y=_*u-r;x.push(y,-M,0),v.push(0,0,1),m.push(_/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let _=M+c*d,y=M+c*(d+1),R=M+1+c*(d+1),C=M+1+c*d;f.push(_,y,C),f.push(y,R,C)}this.setIndex(f),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
#endif`,Hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xd=`#ifdef USE_IRIDESCENCE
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
#endif`,qd=`#ifdef USE_BUMPMAP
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e0=`#define PI 3.141592653589793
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
} // validated`,n0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i0=`vec3 transformedNormal = objectNormal;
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
#endif`,s0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",c0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w0=`uniform bool receiveShadow;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R0=`PhysicalMaterial material;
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
#endif`,I0=`struct PhysicalMaterial {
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
}`,P0=`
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,V0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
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
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,np=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zp=`#define DISTANCE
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
}`,Bp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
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
}`,$p=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Qp=`#define PHONG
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
}`,tm=`#define PHONG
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
}`,em=`#define STANDARD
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
}`,nm=`#define STANDARD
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
}`,im=`#define TOON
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
}`,sm=`#define TOON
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
}`,rm=`uniform float size;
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
}`,am=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,hm=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:Ld,alphahash_pars_fragment:Dd,alphamap_fragment:Ud,alphamap_pars_fragment:kd,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:zd,batching_pars_vertex:Bd,batching_vertex:Hd,begin_vertex:Vd,beginnormal_vertex:Gd,bsdfs:Wd,iridescence_fragment:Xd,bumpmap_pars_fragment:qd,clipping_planes_fragment:Yd,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Jd,color_fragment:Kd,color_pars_fragment:jd,color_pars_vertex:Qd,color_vertex:t0,common:e0,cube_uv_reflection_fragment:n0,defaultnormal_vertex:i0,displacementmap_pars_vertex:s0,displacementmap_vertex:r0,emissivemap_fragment:a0,emissivemap_pars_fragment:o0,colorspace_fragment:l0,colorspace_pars_fragment:c0,envmap_fragment:h0,envmap_common_pars_fragment:u0,envmap_pars_fragment:f0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:p0,fog_vertex:m0,fog_pars_vertex:g0,fog_fragment:x0,fog_pars_fragment:v0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:_0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:b0,lights_pars_begin:w0,lights_toon_fragment:E0,lights_toon_pars_fragment:T0,lights_phong_fragment:A0,lights_phong_pars_fragment:C0,lights_physical_fragment:R0,lights_physical_pars_fragment:I0,lights_fragment_begin:P0,lights_fragment_maps:L0,lights_fragment_end:D0,logdepthbuf_fragment:U0,logdepthbuf_pars_fragment:k0,logdepthbuf_pars_vertex:N0,logdepthbuf_vertex:F0,map_fragment:O0,map_pars_fragment:z0,map_particle_fragment:B0,map_particle_pars_fragment:H0,metalnessmap_fragment:V0,metalnessmap_pars_fragment:G0,morphinstance_vertex:W0,morphcolor_vertex:X0,morphnormal_vertex:q0,morphtarget_pars_vertex:Y0,morphtarget_vertex:Z0,normal_fragment_begin:$0,normal_fragment_maps:J0,normal_pars_fragment:K0,normal_pars_vertex:j0,normal_vertex:Q0,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:np,clearcoat_pars_fragment:ip,iridescence_pars_fragment:sp,opaque_fragment:rp,packing:ap,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:cp,dithering_pars_fragment:hp,roughnessmap_fragment:up,roughnessmap_pars_fragment:fp,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:xp,skinning_pars_vertex:vp,skinning_vertex:yp,skinnormal_vertex:_p,specularmap_fragment:Mp,specularmap_pars_fragment:bp,tonemapping_fragment:wp,tonemapping_pars_fragment:Sp,transmission_fragment:Ep,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:Cp,uv_vertex:Rp,worldpos_vertex:Ip,background_vert:Pp,background_frag:Lp,backgroundCube_vert:Dp,backgroundCube_frag:Up,cube_vert:kp,cube_frag:Np,depth_vert:Fp,depth_frag:Op,distanceRGBA_vert:zp,distanceRGBA_frag:Bp,equirect_vert:Hp,equirect_frag:Vp,linedashed_vert:Gp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:Zp,meshmatcap_vert:$p,meshmatcap_frag:Jp,meshnormal_vert:Kp,meshnormal_frag:jp,meshphong_vert:Qp,meshphong_frag:tm,meshphysical_vert:em,meshphysical_frag:nm,meshtoon_vert:im,meshtoon_frag:sm,points_vert:rm,points_frag:am,shadow_vert:om,shadow_frag:lm,sprite_vert:cm,sprite_frag:hm},_t={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Jn={basic:{uniforms:en([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:en([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:en([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:en([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:en([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:en([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:en([_t.points,_t.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:en([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:en([_t.common,_t.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:en([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:en([_t.sprite,_t.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:en([_t.common,_t.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:en([_t.lights,_t.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Jn.physical={uniforms:en([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var ea={r:0,b:0,g:0},ji=new rn,um=new ne;function fm(i,t,e,n,s,r,a){let o=new Mt(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function x(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1,y=x(M);y===null?d(o,l):y&&y.isColor&&(d(y,1),_=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let y=x(_);y&&(y.isCubeTexture||y.mapping===La)?(h===void 0&&(h=new ae(new as(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:Xs(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(_.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(ji)),h.material.toneMapped=re.getTransfer(y.colorSpace)!==xe,(u!==y||p!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,p=y.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ae(new xi(2,2),new Ne({name:"BackgroundMaterial",uniforms:Xs(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=re.getTransfer(y.colorSpace)!==xe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,p=y.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,_){M.getRGB(ea,_u(i)),n.buffers.color.setClear(ea.r,ea.g,ea.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(o,l)},render:v,addToRenderList:m}}function dm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(g,w,L,k,B){let Z=!1,$=u(k,L,w);r!==$&&(r=$,c(r.object)),Z=f(g,k,L,B),Z&&x(g,k,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(g,w,L,k),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,w,L){let k=L.wireframe===!0,B=n[g.id];B===void 0&&(B={},n[g.id]=B);let Z=B[w.id];Z===void 0&&(Z={},B[w.id]=Z);let $=Z[k];return $===void 0&&($=p(l()),Z[k]=$),$}function p(g){let w=[],L=[],k=[];for(let B=0;B<e;B++)w[B]=0,L[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:k,object:g,attributes:{},index:null}}function f(g,w,L,k){let B=r.attributes,Z=w.attributes,$=0,it=L.getAttributes();for(let Y in it)if(it[Y].location>=0){let pt=B[Y],wt=Z[Y];if(wt===void 0&&(Y==="instanceMatrix"&&g.instanceMatrix&&(wt=g.instanceMatrix),Y==="instanceColor"&&g.instanceColor&&(wt=g.instanceColor)),pt===void 0||pt.attribute!==wt||wt&&pt.data!==wt.data)return!0;$++}return r.attributesNum!==$||r.index!==k}function x(g,w,L,k){let B={},Z=w.attributes,$=0,it=L.getAttributes();for(let Y in it)if(it[Y].location>=0){let pt=Z[Y];pt===void 0&&(Y==="instanceMatrix"&&g.instanceMatrix&&(pt=g.instanceMatrix),Y==="instanceColor"&&g.instanceColor&&(pt=g.instanceColor));let wt={};wt.attribute=pt,pt&&pt.data&&(wt.data=pt.data),B[Y]=wt,$++}r.attributes=B,r.attributesNum=$,r.index=k}function v(){let g=r.newAttributes;for(let w=0,L=g.length;w<L;w++)g[w]=0}function m(g){d(g,0)}function d(g,w){let L=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;L[g]=1,k[g]===0&&(i.enableVertexAttribArray(g),k[g]=1),B[g]!==w&&(i.vertexAttribDivisor(g,w),B[g]=w)}function M(){let g=r.newAttributes,w=r.enabledAttributes;for(let L=0,k=w.length;L<k;L++)w[L]!==g[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function _(g,w,L,k,B,Z,$){$===!0?i.vertexAttribIPointer(g,w,L,B,Z):i.vertexAttribPointer(g,w,L,k,B,Z)}function y(g,w,L,k){v();let B=k.attributes,Z=L.getAttributes(),$=w.defaultAttributeValues;for(let it in Z){let Y=Z[it];if(Y.location>=0){let lt=B[it];if(lt===void 0&&(it==="instanceMatrix"&&g.instanceMatrix&&(lt=g.instanceMatrix),it==="instanceColor"&&g.instanceColor&&(lt=g.instanceColor)),lt!==void 0){let pt=lt.normalized,wt=lt.itemSize,Vt=t.get(lt);if(Vt===void 0)continue;let Wt=Vt.buffer,st=Vt.type,ut=Vt.bytesPerElement,Et=st===i.INT||st===i.UNSIGNED_INT||lt.gpuType===ec;if(lt.isInterleavedBufferAttribute){let mt=lt.data,Ft=mt.stride,Ht=lt.offset;if(mt.isInstancedInterleavedBuffer){for(let jt=0;jt<Y.locationSize;jt++)d(Y.location+jt,mt.meshPerAttribute);g.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let jt=0;jt<Y.locationSize;jt++)m(Y.location+jt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let jt=0;jt<Y.locationSize;jt++)_(Y.location+jt,wt/Y.locationSize,st,pt,Ft*ut,(Ht+wt/Y.locationSize*jt)*ut,Et)}else{if(lt.isInstancedBufferAttribute){for(let mt=0;mt<Y.locationSize;mt++)d(Y.location+mt,lt.meshPerAttribute);g.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let mt=0;mt<Y.locationSize;mt++)m(Y.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let mt=0;mt<Y.locationSize;mt++)_(Y.location+mt,wt/Y.locationSize,st,pt,wt*ut,wt/Y.locationSize*mt*ut,Et)}}else if($!==void 0){let pt=$[it];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(Y.location,pt);break;case 3:i.vertexAttrib3fv(Y.location,pt);break;case 4:i.vertexAttrib4fv(Y.location,pt);break;default:i.vertexAttrib1fv(Y.location,pt)}}}}M()}function R(){N();for(let g in n){let w=n[g];for(let L in w){let k=w[L];for(let B in k)h(k[B].object),delete k[B];delete w[L]}delete n[g]}}function C(g){if(n[g.id]===void 0)return;let w=n[g.id];for(let L in w){let k=w[L];for(let B in k)h(k[B].object),delete k[B];delete w[L]}delete n[g.id]}function I(g){for(let w in n){let L=n[w];if(L[g.id]===void 0)continue;let k=L[g.id];for(let B in k)h(k[B].object),delete k[B];delete L[g.id]}}function N(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function pm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,n,1)}function l(c,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<c.length;x++)a(c[x],h[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*p[v];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let N=I===hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==pi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==jn&&!N)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function gm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,_=M*4,y=d.clippingState||null;l.value=y,y=h(x,p,_,f);for(let R=0;R!==_;++R)y[R]=e[R];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let d=f+v*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,y=f;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function xm(i){let t=new WeakMap;function e(a,o){return o===Xo?a.mapping=zs:o===qo&&(a.mapping=Bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xo||o===qo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Tl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _a=class extends qs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ds=4,Ch=[.125,.215,.35,.446,.526,.582],is=20,Ro=new _a,Rh=new Mt,Io=null,Po=0,Lo=0,Do=!1,ts=(1+Math.sqrt(5))/2,Ps=1/ts,Ih=[new H(-ts,Ps,0),new H(ts,Ps,0),new H(-Ps,0,ts),new H(Ps,0,ts),new H(0,ts,-Ps),new H(0,ts,Ps),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Ys=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Io=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Io,Po,Lo),this._renderer.xr.enabled=Do,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Io=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Lo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:hs,format:nn,colorSpace:Ks,depthBuffer:!1},s=Ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ph(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vm(r)),this._blurMaterial=ym(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Ro)}_sceneToCubeUV(t,e,n,s){let o=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Rh),h.toneMapping=Gn,h.autoClear=!1;let f=new Oi({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),x=new ae(new as,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Rh),v=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):M===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let _=this._cubeSize;na(s,M*_,d>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;na(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ro)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ih[(s-r-1)%Ih.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);let d=[],M=0;for(let I=0;I<is;++I){let N=I/v,b=Math.exp(-N*N/2);d.push(b),I===0?M+=b:I<m&&(M+=2*b)}for(let I=0;I<d.length;I++)d[I]=d[I]/M;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:_}=this;p.dTheta.value=x,p.mipInt.value=_-n;let y=this._sizeLods[s],R=3*y*(s>_-Ds?s-_+Ds:0),C=4*(this._cubeSize-y);na(e,R,C,3*y,2*y),l.setRenderTarget(e),l.render(u,Ro)}};function vm(i){let t=[],e=[],n=[],s=i,r=i-Ds+1+Ch.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ds?l=Ch[a-i+Ds-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,v=3,m=2,d=1,M=new Float32Array(v*x*f),_=new Float32Array(m*x*f),y=new Float32Array(d*x*f);for(let C=0;C<f;C++){let I=C%3*2/3-1,N=C>2?0:-1,b=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];M.set(b,v*x*C),_.set(p,m*x*C);let g=[C,C,C,C,C,C];y.set(g,d*x*C)}let R=new Mn;R.setAttribute("position",new yn(M,v)),R.setAttribute("uv",new yn(_,m)),R.setAttribute("faceIndex",new yn(y,d)),t.push(R),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ph(i,t,e){let n=new sn(i,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function na(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ym(i,t,e){let n=new Float32Array(is),s=new H(0,1,0);return new Ne({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Lh(){return new Ne({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Dh(){return new Ne({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function hc(){return`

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
	`}function _m(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Xo||l===qo,h=l===zs||l===Bs;if(c||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ys(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ys(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Mm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,t,e,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);for(let x in p.morphAttributes){let v=p.morphAttributes[x];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let x in p)t.update(p[x],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let v=f[x];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let p=[],f=u.index,x=u.attributes.position,v=0;if(f!==null){let M=f.array;v=f.version;for(let _=0,y=M.length;_<y;_+=3){let R=M[_+0],C=M[_+1],I=M[_+2];p.push(R,C,C,I,I,R)}}else if(x!==void 0){let M=x.array;v=x.version;for(let _=0,y=M.length/3-1;_<y;_+=3){let R=_+0,C=_+1,I=_+2;p.push(R,C,C,I,I,R)}}else return;let m=new(vu(p)?va:xa)(p,1);m.version=v;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function wm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function c(p,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,p*a,x),e.update(f,n,x))}function h(p,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,x);let m=0;for(let d=0;d<x;d++)m+=f[d];e.update(m,n,1)}function u(p,f,x,v){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/a,f[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,v,0,x);let d=0;for(let M=0;M<x;M++)d+=f[M]*v[M];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,t,e){let n=new WeakMap,s=new le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let b=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],_=0;f===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,R=1;y>t.maxTextureSize&&(R=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let C=new Float32Array(y*R*4*u),I=new Ws(C,y,R,u);I.type=jn,I.needsUpdate=!0;let N=_*4;for(let g=0;g<u;g++){let w=m[g],L=d[g],k=M[g],B=y*R*4*g;for(let Z=0;Z<w.count;Z++){let $=Z*N;f===!0&&(s.fromBufferAttribute(w,Z),C[B+$+0]=s.x,C[B+$+1]=s.y,C[B+$+2]=s.z,C[B+$+3]=0),x===!0&&(s.fromBufferAttribute(L,Z),C[B+$+4]=s.x,C[B+$+5]=s.y,C[B+$+6]=s.z,C[B+$+7]=0),v===!0&&(s.fromBufferAttribute(k,Z),C[B+$+8]=s.x,C[B+$+9]=s.y,C[B+$+10]=s.z,C[B+$+11]=k.itemSize===4?s.w:1)}}p={count:u,texture:I,size:new ee(y,R)},n.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Tm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Zs=class extends _n{constructor(t,e,n,s,r,a,o,l,c,h=ks){if(h!==ks&&h!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ks&&(n=mi),n===void 0&&h===Gs&&(n=Vs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},bu=new _n,Uh=new Zs(1,1),wu=new Ws,Su=new Sl,Eu=new ya,kh=[],Nh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),zh=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function He(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ua(i,t){let e=Nh[t];e===void 0&&(e=new Int32Array(t),Nh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Ve(e,n)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),Ve(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(He(e,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Ve(e,n)}}function Um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=xu,r=Uh):r=bu,e.setTexture2D(t||r,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Su,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Eu,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wu,s)}function qm(i){switch(i){case 5126:return Am;case 35664:return Cm;case 35665:return Rm;case 35666:return Im;case 35674:return Pm;case 35675:return Lm;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return km;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return zm;case 36295:return Bm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}function Ym(i,t){i.uniform1fv(this.addr,t)}function Zm(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function $m(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function Jm(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function Km(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jm(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qm(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tg(i,t){i.uniform1iv(this.addr,t)}function eg(i,t){i.uniform2iv(this.addr,t)}function ng(i,t){i.uniform3iv(this.addr,t)}function ig(i,t){i.uniform4iv(this.addr,t)}function sg(i,t){i.uniform1uiv(this.addr,t)}function rg(i,t){i.uniform2uiv(this.addr,t)}function ag(i,t){i.uniform3uiv(this.addr,t)}function og(i,t){i.uniform4uiv(this.addr,t)}function lg(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||bu,r[a])}function cg(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Su,r[a])}function hg(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Eu,r[a])}function ug(i,t,e){let n=this.cache,s=t.length,r=Ua(e,s);He(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wu,r[a])}function fg(i){switch(i){case 5126:return Ym;case 35664:return Zm;case 35665:return $m;case 35666:return Jm;case 35674:return Km;case 35675:return jm;case 35676:return Qm;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}var Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qm(e.type)}},Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fg(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Uo=/(\w+)(\])?(\[|\.)?/g;function Bh(i,t){i.seq.push(t),i.map[t.id]=t}function dg(i,t,e){let n=i.name,s=n.length;for(Uo.lastIndex=0;;){let r=Uo.exec(n),a=Uo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Bh(e,c===void 0?new Al(o,i,t):new Cl(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Rl(o),Bh(e,u)),e=u}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);dg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var pg=37297,mg=0;function gg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Vh=new Zt;function xg(i){re._getMatrix(Vh,re.workingColorSpace,i);let t=`mat3( ${Vh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+gg(i.getShaderSource(t),a)}else return s}function vg(i,t){let e=xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function yg(i,t){let e;switch(t){case Xf:e="Linear";break;case qf:e="Reinhard";break;case Yf:e="Cineon";break;case Zf:e="ACESFilmic";break;case $f:e="AgX";break;case Jf:e="Neutral";break;case tc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ia=new H;function _g(){re.getLuminanceCoefficients(ia);let i=ia.x.toFixed(4),t=ia.y.toFixed(4),e=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function bg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mr(i){return i!==""}function Wh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(Sg,Tg)}var Eg=new Map;function Tg(i,t){let e=Yt[t];if(e===void 0){let n=Eg.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}var Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qh(i){return i.replace(Ag,Cg)}function Cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Rg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Ig(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Bs:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function Lg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ql:t="ENVMAP_BLENDING_MULTIPLY";break;case Gf:t="ENVMAP_BLENDING_MIX";break;case Wf:t="ENVMAP_BLENDING_ADD";break}return t}function Dg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ug(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Rg(e),c=Ig(e),h=Pg(e),u=Lg(e),p=Dg(e),f=Mg(e),x=bg(r),v=s.createProgram(),m,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(mr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(mr).join(`
`),d.length>0&&(d+=`
`)):(m=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),d=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,vg("linearToOutputTexel",e.outputColorSpace),_g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=Il(a),a=Wh(a,e),a=Xh(a,e),o=Il(o),o=Wh(o,e),o=Xh(o,e),a=qh(a),o=qh(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=M+m+a,y=M+d+o,R=Hh(s,s.VERTEX_SHADER,_),C=Hh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,R),s.attachShader(v,C),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function I(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(R).trim(),B=s.getShaderInfoLog(C).trim(),Z=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,C);else{let it=Gh(s,R,"vertex"),Y=Gh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+it+`
`+Y)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(k===""||B==="")&&($=!1);$&&(w.diagnostics={runnable:Z,programLog:L,vertexShader:{log:k,prefix:m},fragmentShader:{log:B,prefix:d}})}s.deleteShader(R),s.deleteShader(C),N=new Fs(s,v),b=wg(s,v)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(v,pg)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=C,this}var kg=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ll(t),e.set(t,n)),n}},Ll=class{constructor(t){this.id=kg++,this.code=t,this.usedTimes=0}};function Ng(i,t,e,n,s,r,a){let o=new yr,l=new Pl,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,g,w,L,k){let B=L.fog,Z=k.geometry,$=b.isMeshStandardMaterial?L.environment:null,it=(b.isMeshStandardMaterial?e:t).get(b.envMap||$),Y=it&&it.mapping===La?it.image.height:null,lt=x[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wt=pt!==void 0?pt.length:0,Vt=0;Z.morphAttributes.position!==void 0&&(Vt=1),Z.morphAttributes.normal!==void 0&&(Vt=2),Z.morphAttributes.color!==void 0&&(Vt=3);let Wt,st,ut,Et;if(lt){let et=Jn[lt];Wt=et.vertexShader,st=et.fragmentShader}else Wt=b.vertexShader,st=b.fragmentShader,l.update(b),ut=l.getVertexShaderID(b),Et=l.getFragmentShaderID(b);let mt=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),Ht=k.isInstancedMesh===!0,jt=k.isBatchedMesh===!0,he=!!b.map,$t=!!b.matcap,ye=!!it,G=!!b.aoMap,Ee=!!b.lightMap,Ot=!!b.bumpMap,Qt=!!b.normalMap,Nt=!!b.displacementMap,ue=!!b.emissiveMap,It=!!b.metalnessMap,P=!!b.roughnessMap,S=b.anisotropy>0,J=b.clearcoat>0,at=b.dispersion>0,U=b.iridescence>0,O=b.sheen>0,K=b.transmission>0,rt=S&&!!b.anisotropyMap,ot=J&&!!b.clearcoatMap,ft=J&&!!b.clearcoatNormalMap,nt=J&&!!b.clearcoatRoughnessMap,xt=U&&!!b.iridescenceMap,St=U&&!!b.iridescenceThicknessMap,At=O&&!!b.sheenColorMap,yt=O&&!!b.sheenRoughnessMap,Jt=!!b.specularMap,Xt=!!b.specularColorMap,fe=!!b.specularIntensityMap,z=K&&!!b.transmissionMap,A=K&&!!b.thicknessMap,T=!!b.gradientMap,D=!!b.alphaMap,W=b.alphaTest>0,j=!!b.alphaHash,V=!!b.extensions,vt=Gn;b.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Ct={shaderID:lt,shaderType:b.type,shaderName:b.name,vertexShader:Wt,fragmentShader:st,defines:b.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:jt,batchingColor:jt&&k._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&k.instanceColor!==null,instancingMorph:Ht&&k.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Ks,alphaToCoverage:!!b.alphaToCoverage,map:he,matcap:$t,envMap:ye,envMapMode:ye&&it.mapping,envMapCubeUVHeight:Y,aoMap:G,lightMap:Ee,bumpMap:Ot,normalMap:Qt,displacementMap:p&&Nt,emissiveMap:ue,normalMapObjectSpace:Qt&&b.normalMapType===td,normalMapTangentSpace:Qt&&b.normalMapType===lc,metalnessMap:It,roughnessMap:P,anisotropy:S,anisotropyMap:rt,clearcoat:J,clearcoatMap:ot,clearcoatNormalMap:ft,clearcoatRoughnessMap:nt,dispersion:at,iridescence:U,iridescenceMap:xt,iridescenceThicknessMap:St,sheen:O,sheenColorMap:At,sheenRoughnessMap:yt,specularMap:Jt,specularColorMap:Xt,specularIntensityMap:fe,transmission:K,transmissionMap:z,thicknessMap:A,gradientMap:T,opaque:b.transparent===!1&&b.blending===Us&&b.alphaToCoverage===!1,alphaMap:D,alphaTest:W,alphaHash:j,combine:b.combine,mapUv:he&&v(b.map.channel),aoMapUv:G&&v(b.aoMap.channel),lightMapUv:Ee&&v(b.lightMap.channel),bumpMapUv:Ot&&v(b.bumpMap.channel),normalMapUv:Qt&&v(b.normalMap.channel),displacementMapUv:Nt&&v(b.displacementMap.channel),emissiveMapUv:ue&&v(b.emissiveMap.channel),metalnessMapUv:It&&v(b.metalnessMap.channel),roughnessMapUv:P&&v(b.roughnessMap.channel),anisotropyMapUv:rt&&v(b.anisotropyMap.channel),clearcoatMapUv:ot&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ft&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:St&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:At&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&v(b.sheenRoughnessMap.channel),specularMapUv:Jt&&v(b.specularMap.channel),specularColorMapUv:Xt&&v(b.specularColorMap.channel),specularIntensityMapUv:fe&&v(b.specularIntensityMap.channel),transmissionMapUv:z&&v(b.transmissionMap.channel),thicknessMapUv:A&&v(b.thicknessMap.channel),alphaMapUv:D&&v(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Qt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(he||D),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ft,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Vt,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:he&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:ue&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vn,flipSided:b.side===Be,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:V&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(V&&b.extensions.multiDraw===!0||jt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function d(b){let g=[];if(b.shaderID?g.push(b.shaderID):(g.push(b.customVertexShaderID),g.push(b.customFragmentShaderID)),b.defines!==void 0)for(let w in b.defines)g.push(w),g.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(M(g,b),_(g,b),g.push(i.outputColorSpace)),g.push(b.customProgramCacheKey),g.join()}function M(b,g){b.push(g.precision),b.push(g.outputColorSpace),b.push(g.envMapMode),b.push(g.envMapCubeUVHeight),b.push(g.mapUv),b.push(g.alphaMapUv),b.push(g.lightMapUv),b.push(g.aoMapUv),b.push(g.bumpMapUv),b.push(g.normalMapUv),b.push(g.displacementMapUv),b.push(g.emissiveMapUv),b.push(g.metalnessMapUv),b.push(g.roughnessMapUv),b.push(g.anisotropyMapUv),b.push(g.clearcoatMapUv),b.push(g.clearcoatNormalMapUv),b.push(g.clearcoatRoughnessMapUv),b.push(g.iridescenceMapUv),b.push(g.iridescenceThicknessMapUv),b.push(g.sheenColorMapUv),b.push(g.sheenRoughnessMapUv),b.push(g.specularMapUv),b.push(g.specularColorMapUv),b.push(g.specularIntensityMapUv),b.push(g.transmissionMapUv),b.push(g.thicknessMapUv),b.push(g.combine),b.push(g.fogExp2),b.push(g.sizeAttenuation),b.push(g.morphTargetsCount),b.push(g.morphAttributeCount),b.push(g.numDirLights),b.push(g.numPointLights),b.push(g.numSpotLights),b.push(g.numSpotLightMaps),b.push(g.numHemiLights),b.push(g.numRectAreaLights),b.push(g.numDirLightShadows),b.push(g.numPointLightShadows),b.push(g.numSpotLightShadows),b.push(g.numSpotLightShadowsWithMaps),b.push(g.numLightProbes),b.push(g.shadowMapType),b.push(g.toneMapping),b.push(g.numClippingPlanes),b.push(g.numClipIntersection),b.push(g.depthPacking)}function _(b,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let g=x[b.type],w;if(g){let L=Jn[g];w=Td.clone(L.uniforms)}else w=b.uniforms;return w}function R(b,g){let w;for(let L=0,k=h.length;L<k;L++){let B=h[L];if(B.cacheKey===g){w=B,++w.usedTimes;break}}return w===void 0&&(w=new Ug(i,g,b,r),h.push(w)),w}function C(b){if(--b.usedTimes===0){let g=h.indexOf(b);h[g]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function N(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:I,programs:h,dispose:N}}function Fg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,f,x,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,p,f,x,v,m){let d=a(u,p,f,x,v,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,x,v,m){let d=a(u,p,f,x,v,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||Og),n.length>1&&n.sort(p||Zh),s.length>1&&s.sort(p||Zh)}function h(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Mt};break;case"SpotLight":e={position:new H,direction:new H,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Hg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Vg=0;function Gg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wg(i){let t=new Bg,e=Hg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new ne,a=new ne;function o(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,x=0,v=0,m=0,d=0,M=0,_=0,y=0,R=0,C=0,I=0;c.sort(Gg);for(let b=0,g=c.length;b<g;b++){let w=c[b],L=w.color,k=w.intensity,B=w.distance,Z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*k,u+=L.g*k,p+=L.b*k;else if(w.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(w.sh.coefficients[$],k);I++}else if(w.isDirectionalLight){let $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let it=w.shadow,Y=e.get(w);Y.shadowIntensity=it.intensity,Y.shadowBias=it.bias,Y.shadowNormalBias=it.normalBias,Y.shadowRadius=it.radius,Y.shadowMapSize=it.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=w.shadow.matrix,M++}n.directional[f]=$,f++}else if(w.isSpotLight){let $=t.get(w);$.position.setFromMatrixPosition(w.matrixWorld),$.color.copy(L).multiplyScalar(k),$.distance=B,$.coneCos=Math.cos(w.angle),$.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),$.decay=w.decay,n.spot[v]=$;let it=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,it.updateMatrices(w),w.castShadow&&C++),n.spotLightMatrix[v]=it.matrix,w.castShadow){let Y=e.get(w);Y.shadowIntensity=it.intensity,Y.shadowBias=it.bias,Y.shadowNormalBias=it.normalBias,Y.shadowRadius=it.radius,Y.shadowMapSize=it.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=Z,y++}v++}else if(w.isRectAreaLight){let $=t.get(w);$.color.copy(L).multiplyScalar(k),$.halfWidth.set(w.width*.5,0,0),$.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=$,m++}else if(w.isPointLight){let $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),$.distance=w.distance,$.decay=w.decay,w.castShadow){let it=w.shadow,Y=e.get(w);Y.shadowIntensity=it.intensity,Y.shadowBias=it.bias,Y.shadowNormalBias=it.normalBias,Y.shadowRadius=it.radius,Y.shadowMapSize=it.mapSize,Y.shadowCameraNear=it.camera.near,Y.shadowCameraFar=it.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=w.shadow.matrix,_++}n.point[x]=$,x++}else if(w.isHemisphereLight){let $=t.get(w);$.skyColor.copy(w.color).multiplyScalar(k),$.groundColor.copy(w.groundColor).multiplyScalar(k),n.hemi[d]=$,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let N=n.hash;(N.directionalLength!==f||N.pointLength!==x||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==d||N.numDirectionalShadows!==M||N.numPointShadows!==_||N.numSpotShadows!==y||N.numSpotMaps!==R||N.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,N.directionalLength=f,N.pointLength=x,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=d,N.numDirectionalShadows=M,N.numPointShadows=_,N.numSpotShadows=y,N.numSpotMaps=R,N.numLightProbes=I,n.version=Vg++)}function l(c,h){let u=0,p=0,f=0,x=0,v=0,m=h.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){let _=c[d];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Jh(i){let t=new Wg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Xg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Jh(i),t.set(s,[o])):r>=a.length?(o=new Jh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dl=class extends Fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`;function Zg(i,t,e){let n=new _r,s=new ee,r=new ee,a=new le,o=new Dl({depthPacking:Qf}),l=new Ul,c={},h=e.maxTextureSize,u={[ki]:Be,[Be]:ki,[Vn]:Vn},p=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:qg,fragmentShader:Yg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new Mn;x.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ae(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let d=this.type;this.render=function(C,I,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let b=i.getRenderTarget(),g=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ui),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=d!==ui&&this.type===ui,B=d===ui&&this.type!==ui;for(let Z=0,$=C.length;Z<$;Z++){let it=C[Z],Y=it.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let lt=Y.getFrameExtents();if(s.multiply(lt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,Y.mapSize.y=r.y)),Y.map===null||k===!0||B===!0){let wt=this.type!==ui?{minFilter:vn,magFilter:vn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new sn(s.x,s.y,wt),Y.map.texture.name=it.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let pt=Y.getViewportCount();for(let wt=0;wt<pt;wt++){let Vt=Y.getViewport(wt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),L.viewport(a),Y.updateMatrices(it,wt),n=Y.getFrustum(),y(I,N,Y.camera,it,this.type)}Y.isPointLightShadow!==!0&&this.type===ui&&M(Y,N),Y.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,g,w)};function M(C,I){let N=t.update(v);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new sn(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,N,p,v,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,N,f,v,null)}function _(C,I,N,b){let g=null,w=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)g=w;else if(g=N.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let L=g.uuid,k=I.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let Z=B[k];Z===void 0&&(Z=g.clone(),B[k]=Z,I.addEventListener("dispose",R)),g=Z}if(g.visible=I.visible,g.wireframe=I.wireframe,b===ui?g.side=I.shadowSide!==null?I.shadowSide:I.side:g.side=I.shadowSide!==null?I.shadowSide:u[I.side],g.alphaMap=I.alphaMap,g.alphaTest=I.alphaTest,g.map=I.map,g.clipShadows=I.clipShadows,g.clippingPlanes=I.clippingPlanes,g.clipIntersection=I.clipIntersection,g.displacementMap=I.displacementMap,g.displacementScale=I.displacementScale,g.displacementBias=I.displacementBias,g.wireframeLinewidth=I.wireframeLinewidth,g.linewidth=I.linewidth,N.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let L=i.properties.get(g);L.light=N}return g}function y(C,I,N,b,g){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&g===ui)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let k=t.update(C),B=C.material;if(Array.isArray(B)){let Z=k.groups;for(let $=0,it=Z.length;$<it;$++){let Y=Z[$],lt=B[Y.materialIndex];if(lt&&lt.visible){let pt=_(C,lt,b,g);C.onBeforeShadow(i,C,I,N,k,pt,Y),i.renderBufferDirect(N,null,k,pt,C,Y),C.onAfterShadow(i,C,I,N,k,pt,Y)}}}else if(B.visible){let Z=_(C,B,b,g);C.onBeforeShadow(i,C,I,N,k,Z,null),i.renderBufferDirect(N,null,k,Z,C,null),C.onAfterShadow(i,C,I,N,k,Z,null)}}let L=C.children;for(let k=0,B=L.length;k<B;k++)y(L[k],I,N,b,g)}function R(C){C.target.removeEventListener("dispose",R);for(let N in c){let b=c[N],g=C.target.uuid;g in b&&(b[g].dispose(),delete b[g])}}}var $g={[Oo]:zo,[Bo]:Go,[Ho]:Wo,[Os]:Vo,[zo]:Oo,[Go]:Bo,[Wo]:Ho,[Vo]:Os};function Jg(i,t){function e(){let z=!1,A=new le,T=null,D=new le(0,0,0,0);return{setMask:function(W){T!==W&&!z&&(i.colorMask(W,W,W,W),T=W)},setLocked:function(W){z=W},setClear:function(W,j,V,vt,Ct){Ct===!0&&(W*=vt,j*=vt,V*=vt),A.set(W,j,V,vt),D.equals(A)===!1&&(i.clearColor(W,j,V,vt),D.copy(A))},reset:function(){z=!1,T=null,D.set(-1,0,0,0)}}}function n(){let z=!1,A=!1,T=null,D=null,W=null;return{setReversed:function(j){if(A!==j){let V=t.get("EXT_clip_control");A?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT);let vt=W;W=null,this.setClear(vt)}A=j},getReversed:function(){return A},setTest:function(j){j?mt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(j){T!==j&&!z&&(i.depthMask(j),T=j)},setFunc:function(j){if(A&&(j=$g[j]),D!==j){switch(j){case Oo:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Bo:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Vo:i.depthFunc(i.GEQUAL);break;case Go:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}D=j}},setLocked:function(j){z=j},setClear:function(j){W!==j&&(A&&(j=1-j),i.clearDepth(j),W=j)},reset:function(){z=!1,T=null,D=null,W=null,A=!1}}}function s(){let z=!1,A=null,T=null,D=null,W=null,j=null,V=null,vt=null,Ct=null;return{setTest:function(et){z||(et?mt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(et){A!==et&&!z&&(i.stencilMask(et),A=et)},setFunc:function(et,Pt,Kt){(T!==et||D!==Pt||W!==Kt)&&(i.stencilFunc(et,Pt,Kt),T=et,D=Pt,W=Kt)},setOp:function(et,Pt,Kt){(j!==et||V!==Pt||vt!==Kt)&&(i.stencilOp(et,Pt,Kt),j=et,V=Pt,vt=Kt)},setLocked:function(et){z=et},setClear:function(et){Ct!==et&&(i.clearStencil(et),Ct=et)},reset:function(){z=!1,A=null,T=null,D=null,W=null,j=null,V=null,vt=null,Ct=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],x=null,v=!1,m=null,d=null,M=null,_=null,y=null,R=null,C=null,I=new Mt(0,0,0),N=0,b=!1,g=null,w=null,L=null,k=null,B=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,it=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),$=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),$=it>=2);let lt=null,pt={},wt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Wt=new le().fromArray(wt),st=new le().fromArray(Vt);function ut(z,A,T,D){let W=new Uint8Array(4),j=i.createTexture();i.bindTexture(z,j),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let V=0;V<T;V++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(A,0,i.RGBA,1,1,D,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(A+V,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return j}let Et={};Et[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Os),Ot(!1),Qt(Qc),mt(i.CULL_FACE),G(Ui);function mt(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ft(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ht(z,A){return u[z]!==A?(i.bindFramebuffer(z,A),u[z]=A,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=A),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=A),!0):!1}function jt(z,A){let T=f,D=!1;if(z){T=p.get(A),T===void 0&&(T=[],p.set(A,T));let W=z.textures;if(T.length!==W.length||T[0]!==i.COLOR_ATTACHMENT0){for(let j=0,V=W.length;j<V;j++)T[j]=i.COLOR_ATTACHMENT0+j;T.length=W.length,D=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,D=!0);D&&i.drawBuffers(T)}function he(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let $t={[es]:i.FUNC_ADD,[Af]:i.FUNC_SUBTRACT,[Cf]:i.FUNC_REVERSE_SUBTRACT};$t[Rf]=i.MIN,$t[If]=i.MAX;let ye={[Pf]:i.ZERO,[jl]:i.ONE,[Lf]:i.SRC_COLOR,[Fo]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Nf]:i.DST_COLOR,[Uf]:i.DST_ALPHA,[Df]:i.ONE_MINUS_SRC_COLOR,[xr]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[zf]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[Vf]:i.ONE_MINUS_CONSTANT_ALPHA};function G(z,A,T,D,W,j,V,vt,Ct,et){if(z===Ui){v===!0&&(Ft(i.BLEND),v=!1);return}if(v===!1&&(mt(i.BLEND),v=!0),z!==Kl){if(z!==m||et!==b){if((d!==es||y!==es)&&(i.blendEquation(i.FUNC_ADD),d=es,y=es),et)switch(z){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,_=null,R=null,C=null,I.set(0,0,0),N=0,m=z,b=et}return}W=W||A,j=j||T,V=V||D,(A!==d||W!==y)&&(i.blendEquationSeparate($t[A],$t[W]),d=A,y=W),(T!==M||D!==_||j!==R||V!==C)&&(i.blendFuncSeparate(ye[T],ye[D],ye[j],ye[V]),M=T,_=D,R=j,C=V),(vt.equals(I)===!1||Ct!==N)&&(i.blendColor(vt.r,vt.g,vt.b,Ct),I.copy(vt),N=Ct),m=z,b=!1}function Ee(z,A){z.side===Vn?Ft(i.CULL_FACE):mt(i.CULL_FACE);let T=z.side===Be;A&&(T=!T),Ot(T),z.blending===Us&&z.transparent===!1?G(Ui):G(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let D=z.stencilWrite;o.setTest(D),D&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ue(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(z){g!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),g=z)}function Qt(z){z!==Sf?(mt(i.CULL_FACE),z!==w&&(z===Qc?i.cullFace(i.BACK):z===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),w=z}function Nt(z){z!==L&&($&&i.lineWidth(z),L=z)}function ue(z,A,T){z?(mt(i.POLYGON_OFFSET_FILL),(k!==A||B!==T)&&(i.polygonOffset(A,T),k=A,B=T)):Ft(i.POLYGON_OFFSET_FILL)}function It(z){z?mt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+Z-1),lt!==z&&(i.activeTexture(z),lt=z)}function S(z,A,T){T===void 0&&(lt===null?T=i.TEXTURE0+Z-1:T=lt);let D=pt[T];D===void 0&&(D={type:void 0,texture:void 0},pt[T]=D),(D.type!==z||D.texture!==A)&&(lt!==T&&(i.activeTexture(T),lt=T),i.bindTexture(z,A||Et[z]),D.type=z,D.texture=A)}function J(){let z=pt[lt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function at(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function U(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ot(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function St(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(z){Wt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Wt.copy(z))}function yt(z){st.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),st.copy(z))}function Jt(z,A){let T=c.get(A);T===void 0&&(T=new WeakMap,c.set(A,T));let D=T.get(z);D===void 0&&(D=i.getUniformBlockIndex(A,z.name),T.set(z,D))}function Xt(z,A){let D=c.get(A).get(z);l.get(A)!==D&&(i.uniformBlockBinding(A,D,z.__bindingPointIndex),l.set(A,D))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},lt=null,pt={},u={},p=new WeakMap,f=[],x=null,v=!1,m=null,d=null,M=null,_=null,y=null,R=null,C=null,I=new Mt(0,0,0),N=0,b=!1,g=null,w=null,L=null,k=null,B=null,Wt.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ft,bindFramebuffer:Ht,drawBuffers:jt,useProgram:he,setBlending:G,setMaterial:Ee,setFlipSided:Ot,setCullFace:Qt,setLineWidth:Nt,setPolygonOffset:ue,setScissorTest:It,activeTexture:P,bindTexture:S,unbindTexture:J,compressedTexImage2D:at,compressedTexImage3D:U,texImage2D:xt,texImage3D:St,updateUBOMapping:Jt,uniformBlockBinding:Xt,texStorage2D:ft,texStorage3D:nt,texSubImage2D:O,texSubImage3D:K,compressedTexSubImage2D:rt,compressedTexSubImage3D:ot,scissor:At,viewport:yt,reset:fe}}function Kh(i,t,e,n){let s=Kg(n);switch(e){case uu:return i*t;case du:return i*t;case pu:return i*t*2;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case mu:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case fu:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:case Ko:return Math.max(i,16)*Math.max(t,8)/4;case Zo:case Jo:return Math.max(i,8)*Math.max(t,8)/2;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ha:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gu:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kg(i){switch(i){case pi:case lu:return{byteLength:1,components:1};case vr:case cu:case hs:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case mi:case ec:case jn:return{byteLength:4,components:1};case hu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function jg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,S){return f?new OffscreenCanvas(P,S):pa("canvas")}function v(P,S,J){let at=1,U=It(P);if((U.width>J||U.height>J)&&(at=J/Math.max(U.width,U.height)),at<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let O=Math.floor(at*U.width),K=Math.floor(at*U.height);u===void 0&&(u=x(O,K));let rt=S?x(O,K):u;return rt.width=O,rt.height=K,rt.getContext("2d").drawImage(P,0,0,O,K),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+O+"x"+K+")."),rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,S,J,at,U=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let O=S;if(S===i.RED&&(J===i.FLOAT&&(O=i.R32F),J===i.HALF_FLOAT&&(O=i.R16F),J===i.UNSIGNED_BYTE&&(O=i.R8)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(O=i.R8UI),J===i.UNSIGNED_SHORT&&(O=i.R16UI),J===i.UNSIGNED_INT&&(O=i.R32UI),J===i.BYTE&&(O=i.R8I),J===i.SHORT&&(O=i.R16I),J===i.INT&&(O=i.R32I)),S===i.RG&&(J===i.FLOAT&&(O=i.RG32F),J===i.HALF_FLOAT&&(O=i.RG16F),J===i.UNSIGNED_BYTE&&(O=i.RG8)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(O=i.RG8UI),J===i.UNSIGNED_SHORT&&(O=i.RG16UI),J===i.UNSIGNED_INT&&(O=i.RG32UI),J===i.BYTE&&(O=i.RG8I),J===i.SHORT&&(O=i.RG16I),J===i.INT&&(O=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(O=i.RGB8UI),J===i.UNSIGNED_SHORT&&(O=i.RGB16UI),J===i.UNSIGNED_INT&&(O=i.RGB32UI),J===i.BYTE&&(O=i.RGB8I),J===i.SHORT&&(O=i.RGB16I),J===i.INT&&(O=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),J===i.UNSIGNED_INT&&(O=i.RGBA32UI),J===i.BYTE&&(O=i.RGBA8I),J===i.SHORT&&(O=i.RGBA16I),J===i.INT&&(O=i.RGBA32I)),S===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),S===i.RGBA){let K=U?Da:re.getTransfer(at);J===i.FLOAT&&(O=i.RGBA32F),J===i.HALF_FLOAT&&(O=i.RGBA16F),J===i.UNSIGNED_BYTE&&(O=K===xe?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&t.get("EXT_color_buffer_float"),O}function y(P,S){let J;return P?S===null||S===mi||S===Vs?J=i.DEPTH24_STENCIL8:S===jn?J=i.DEPTH32F_STENCIL8:S===vr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===mi||S===Vs?J=i.DEPTH_COMPONENT24:S===jn?J=i.DEPTH_COMPONENT32F:S===vr&&(J=i.DEPTH_COMPONENT16),J}function R(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==vn&&P.minFilter!==Ye?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function C(P){let S=P.target;S.removeEventListener("dispose",C),N(S),S.isVideoTexture&&h.delete(S)}function I(P){let S=P.target;S.removeEventListener("dispose",I),g(S)}function N(P){let S=n.get(P);if(S.__webglInit===void 0)return;let J=P.source,at=p.get(J);if(at){let U=at[S.__cacheKey];U.usedTimes--,U.usedTimes===0&&b(P),Object.keys(at).length===0&&p.delete(J)}n.remove(P)}function b(P){let S=n.get(P);i.deleteTexture(S.__webglTexture);let J=P.source,at=p.get(J);delete at[S.__cacheKey],a.memory.textures--}function g(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(S.__webglFramebuffer[at]))for(let U=0;U<S.__webglFramebuffer[at].length;U++)i.deleteFramebuffer(S.__webglFramebuffer[at][U]);else i.deleteFramebuffer(S.__webglFramebuffer[at]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[at])}else{if(Array.isArray(S.__webglFramebuffer))for(let at=0;at<S.__webglFramebuffer.length;at++)i.deleteFramebuffer(S.__webglFramebuffer[at]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let at=0;at<S.__webglColorRenderbuffer.length;at++)S.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[at]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let J=P.textures;for(let at=0,U=J.length;at<U;at++){let O=n.get(J[at]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),a.memory.textures--),n.remove(J[at])}n.remove(P)}let w=0;function L(){w=0}function k(){let P=w;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),w+=1,P}function B(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Z(P,S){let J=n.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.version>0&&J.__version!==P.version){let at=P.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(J,P,S);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function $(P,S){let J=n.get(P);if(P.version>0&&J.__version!==P.version){st(J,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function it(P,S){let J=n.get(P);if(P.version>0&&J.__version!==P.version){st(J,P,S);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function Y(P,S){let J=n.get(P);if(P.version>0&&J.__version!==P.version){ut(J,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}let lt={[Hs]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},pt={[vn]:i.NEAREST,[Kf]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},wt={[ed]:i.NEVER,[od]:i.ALWAYS,[nd]:i.LESS,[xu]:i.LEQUAL,[id]:i.EQUAL,[ad]:i.GEQUAL,[sd]:i.GREATER,[rd]:i.NOTEQUAL};function Vt(P,S){if(S.type===jn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ye||S.magFilter===so||S.magFilter===Fr||S.magFilter===Kn||S.minFilter===Ye||S.minFilter===so||S.minFilter===Fr||S.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,lt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,lt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,lt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,pt[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,wt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vn||S.minFilter!==Fr&&S.minFilter!==Kn||S.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Wt(P,S){let J=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",C));let at=S.source,U=p.get(at);U===void 0&&(U={},p.set(at,U));let O=B(S);if(O!==P.__cacheKey){U[O]===void 0&&(U[O]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),U[O].usedTimes++;let K=U[P.__cacheKey];K!==void 0&&(U[P.__cacheKey].usedTimes--,K.usedTimes===0&&b(S)),P.__cacheKey=O,P.__webglTexture=U[O].texture}return J}function st(P,S,J){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);let U=Wt(P,S),O=S.source;e.bindTexture(at,P.__webglTexture,i.TEXTURE0+J);let K=n.get(O);if(O.version!==K.__version||U===!0){e.activeTexture(i.TEXTURE0+J);let rt=re.getPrimaries(re.workingColorSpace),ot=S.colorSpace===Di?null:re.getPrimaries(S.colorSpace),ft=S.colorSpace===Di||rt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let nt=v(S.image,!1,s.maxTextureSize);nt=ue(S,nt);let xt=r.convert(S.format,S.colorSpace),St=r.convert(S.type),At=_(S.internalFormat,xt,St,S.colorSpace,S.isVideoTexture);Vt(at,S);let yt,Jt=S.mipmaps,Xt=S.isVideoTexture!==!0,fe=K.__version===void 0||U===!0,z=O.dataReady,A=R(S,nt);if(S.isDepthTexture)At=y(S.format===Gs,S.type),fe&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,At,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,At,nt.width,nt.height,0,xt,St,null));else if(S.isDataTexture)if(Jt.length>0){Xt&&fe&&e.texStorage2D(i.TEXTURE_2D,A,At,Jt[0].width,Jt[0].height);for(let T=0,D=Jt.length;T<D;T++)yt=Jt[T],Xt?z&&e.texSubImage2D(i.TEXTURE_2D,T,0,0,yt.width,yt.height,xt,St,yt.data):e.texImage2D(i.TEXTURE_2D,T,At,yt.width,yt.height,0,xt,St,yt.data);S.generateMipmaps=!1}else Xt?(fe&&e.texStorage2D(i.TEXTURE_2D,A,At,nt.width,nt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,St,nt.data)):e.texImage2D(i.TEXTURE_2D,0,At,nt.width,nt.height,0,xt,St,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,A,At,Jt[0].width,Jt[0].height,nt.depth);for(let T=0,D=Jt.length;T<D;T++)if(yt=Jt[T],S.format!==nn)if(xt!==null)if(Xt){if(z)if(S.layerUpdates.size>0){let W=Kh(yt.width,yt.height,S.format,S.type);for(let j of S.layerUpdates){let V=yt.data.subarray(j*W/yt.data.BYTES_PER_ELEMENT,(j+1)*W/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,j,yt.width,yt.height,1,xt,V)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,0,yt.width,yt.height,nt.depth,xt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,T,At,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,T,0,0,0,yt.width,yt.height,nt.depth,xt,St,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,T,At,yt.width,yt.height,nt.depth,0,xt,St,yt.data)}else{Xt&&fe&&e.texStorage2D(i.TEXTURE_2D,A,At,Jt[0].width,Jt[0].height);for(let T=0,D=Jt.length;T<D;T++)yt=Jt[T],S.format!==nn?xt!==null?Xt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,T,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,T,At,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?z&&e.texSubImage2D(i.TEXTURE_2D,T,0,0,yt.width,yt.height,xt,St,yt.data):e.texImage2D(i.TEXTURE_2D,T,At,yt.width,yt.height,0,xt,St,yt.data)}else if(S.isDataArrayTexture)if(Xt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,A,At,nt.width,nt.height,nt.depth),z)if(S.layerUpdates.size>0){let T=Kh(nt.width,nt.height,S.format,S.type);for(let D of S.layerUpdates){let W=nt.data.subarray(D*T/nt.data.BYTES_PER_ELEMENT,(D+1)*T/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,D,nt.width,nt.height,1,xt,St,W)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,St,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,nt.width,nt.height,nt.depth,0,xt,St,nt.data);else if(S.isData3DTexture)Xt?(fe&&e.texStorage3D(i.TEXTURE_3D,A,At,nt.width,nt.height,nt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,St,nt.data)):e.texImage3D(i.TEXTURE_3D,0,At,nt.width,nt.height,nt.depth,0,xt,St,nt.data);else if(S.isFramebufferTexture){if(fe)if(Xt)e.texStorage2D(i.TEXTURE_2D,A,At,nt.width,nt.height);else{let T=nt.width,D=nt.height;for(let W=0;W<A;W++)e.texImage2D(i.TEXTURE_2D,W,At,T,D,0,xt,St,null),T>>=1,D>>=1}}else if(Jt.length>0){if(Xt&&fe){let T=It(Jt[0]);e.texStorage2D(i.TEXTURE_2D,A,At,T.width,T.height)}for(let T=0,D=Jt.length;T<D;T++)yt=Jt[T],Xt?z&&e.texSubImage2D(i.TEXTURE_2D,T,0,0,xt,St,yt):e.texImage2D(i.TEXTURE_2D,T,At,xt,St,yt);S.generateMipmaps=!1}else if(Xt){if(fe){let T=It(nt);e.texStorage2D(i.TEXTURE_2D,A,At,T.width,T.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,St,nt)}else e.texImage2D(i.TEXTURE_2D,0,At,xt,St,nt);m(S)&&d(at),K.__version=O.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function ut(P,S,J){if(S.image.length!==6)return;let at=Wt(P,S),U=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+J);let O=n.get(U);if(U.version!==O.__version||at===!0){e.activeTexture(i.TEXTURE0+J);let K=re.getPrimaries(re.workingColorSpace),rt=S.colorSpace===Di?null:re.getPrimaries(S.colorSpace),ot=S.colorSpace===Di||K===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ft=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let D=0;D<6;D++)!ft&&!nt?xt[D]=v(S.image[D],!0,s.maxCubemapSize):xt[D]=nt?S.image[D].image:S.image[D],xt[D]=ue(S,xt[D]);let St=xt[0],At=r.convert(S.format,S.colorSpace),yt=r.convert(S.type),Jt=_(S.internalFormat,At,yt,S.colorSpace),Xt=S.isVideoTexture!==!0,fe=O.__version===void 0||at===!0,z=U.dataReady,A=R(S,St);Vt(i.TEXTURE_CUBE_MAP,S);let T;if(ft){Xt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,A,Jt,St.width,St.height);for(let D=0;D<6;D++){T=xt[D].mipmaps;for(let W=0;W<T.length;W++){let j=T[W];S.format!==nn?At!==null?Xt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W,0,0,j.width,j.height,At,j.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W,Jt,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W,0,0,j.width,j.height,At,yt,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W,Jt,j.width,j.height,0,At,yt,j.data)}}}else{if(T=S.mipmaps,Xt&&fe){T.length>0&&A++;let D=It(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,A,Jt,D.width,D.height)}for(let D=0;D<6;D++)if(nt){Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,xt[D].width,xt[D].height,At,yt,xt[D].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Jt,xt[D].width,xt[D].height,0,At,yt,xt[D].data);for(let W=0;W<T.length;W++){let V=T[W].image[D].image;Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W+1,0,0,V.width,V.height,At,yt,V.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W+1,Jt,V.width,V.height,0,At,yt,V.data)}}else{Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,0,0,At,yt,xt[D]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0,Jt,At,yt,xt[D]);for(let W=0;W<T.length;W++){let j=T[W];Xt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W+1,0,0,At,yt,j.image[D]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+D,W+1,Jt,At,yt,j.image[D])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),O.__version=U.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Et(P,S,J,at,U,O){let K=r.convert(J.format,J.colorSpace),rt=r.convert(J.type),ot=_(J.internalFormat,K,rt,J.colorSpace),ft=n.get(S),nt=n.get(J);if(nt.__renderTarget=S,!ft.__hasExternalTextures){let xt=Math.max(1,S.width>>O),St=Math.max(1,S.height>>O);U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?e.texImage3D(U,O,ot,xt,St,S.depth,0,K,rt,null):e.texImage2D(U,O,ot,xt,St,0,K,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Qt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,U,nt.__webglTexture,0,Ot(S)):(U===i.TEXTURE_2D||U>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,U,nt.__webglTexture,O),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(P,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){let at=S.depthTexture,U=at&&at.isDepthTexture?at.type:null,O=y(S.stencilBuffer,U),K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Ot(S);Qt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,O,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,O,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,O,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,P)}else{let at=S.textures;for(let U=0;U<at.length;U++){let O=at[U],K=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),ot=_(O.internalFormat,K,rt,O.colorSpace),ft=Ot(S);J&&Qt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,ot,S.width,S.height):Qt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,ot,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ot,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=n.get(S.depthTexture);at.__renderTarget=S,(!at.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let U=at.__webglTexture,O=Ot(S);if(S.depthTexture.format===ks)Qt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,U,0);else if(S.depthTexture.format===Gs)Qt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,U,0);else throw new Error("Unknown depthTexture format")}function Ht(P){let S=n.get(P),J=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let at=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let U=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",U)};at.addEventListener("dispose",U),S.__depthDisposeCallback=U}S.__boundDepthTexture=at}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Ft(S.__webglFramebuffer,P)}else if(J){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=i.createRenderbuffer(),mt(S.__webglDepthbuffer[at],P,!1);else{let U=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=S.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,O)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),mt(S.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,U)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(P,S,J){let at=n.get(P);S!==void 0&&Et(at.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ht(P)}function he(P){let S=P.texture,J=n.get(P),at=n.get(S);P.addEventListener("dispose",I);let U=P.textures,O=P.isWebGLCubeRenderTarget===!0,K=U.length>1;if(K||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,a.memory.textures++),O){J.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer[rt]=[];for(let ot=0;ot<S.mipmaps.length;ot++)J.__webglFramebuffer[rt][ot]=i.createFramebuffer()}else J.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer=[];for(let rt=0;rt<S.mipmaps.length;rt++)J.__webglFramebuffer[rt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(K)for(let rt=0,ot=U.length;rt<ot;rt++){let ft=n.get(U[rt]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Qt(P)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let rt=0;rt<U.length;rt++){let ot=U[rt];J.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[rt]);let ft=r.convert(ot.format,ot.colorSpace),nt=r.convert(ot.type),xt=_(ot.internalFormat,ft,nt,ot.colorSpace,P.isXRRenderTarget===!0),St=Ot(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,St,xt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,J.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(J.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,S);for(let rt=0;rt<6;rt++)if(S.mipmaps&&S.mipmaps.length>0)for(let ot=0;ot<S.mipmaps.length;ot++)Et(J.__webglFramebuffer[rt][ot],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else Et(J.__webglFramebuffer[rt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(K){for(let rt=0,ot=U.length;rt<ot;rt++){let ft=U[rt],nt=n.get(ft);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Vt(i.TEXTURE_2D,ft),Et(J.__webglFramebuffer,P,ft,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),m(ft)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(rt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,at.__webglTexture),Vt(rt,S),S.mipmaps&&S.mipmaps.length>0)for(let ot=0;ot<S.mipmaps.length;ot++)Et(J.__webglFramebuffer[ot],P,S,i.COLOR_ATTACHMENT0,rt,ot);else Et(J.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,rt,0);m(S)&&d(rt),e.unbindTexture()}P.depthBuffer&&Ht(P)}function $t(P){let S=P.textures;for(let J=0,at=S.length;J<at;J++){let U=S[J];if(m(U)){let O=M(P),K=n.get(U).__webglTexture;e.bindTexture(O,K),d(O),e.unbindTexture()}}}let ye=[],G=[];function Ee(P){if(P.samples>0){if(Qt(P)===!1){let S=P.textures,J=P.width,at=P.height,U=i.COLOR_BUFFER_BIT,O=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=n.get(P),rt=S.length>1;if(rt)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(U|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(U|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,K.__webglColorRenderbuffer[ot]);let ft=n.get(S[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,J,at,0,0,J,at,U,i.NEAREST),l===!0&&(ye.length=0,G.length=0,ye.push(i.COLOR_ATTACHMENT0+ot),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ye.push(O),G.push(O),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,K.__webglColorRenderbuffer[ot]);let ft=n.get(S[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,K.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ot(P){return Math.min(s.maxSamples,P.samples)}function Qt(P){let S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Nt(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function ue(P,S){let J=P.colorSpace,at=P.format,U=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||J!==Ks&&J!==Di&&(re.getTransfer(J)===xe?(at!==nn||U!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),S}function It(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=it,this.setTextureCube=Y,this.rebindTextures=jt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Qt}function Qg(i,t){function e(n,s=Di){let r,a=re.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===hs)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===fu)return i.RGB;if(n===nn)return i.RGBA;if(n===du)return i.LUMINANCE;if(n===pu)return i.LUMINANCE_ALPHA;if(n===ks)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===mu)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===aa||n===oa||n===la||n===ca)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zo||n===$o||n===Jo||n===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jo||n===Qo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gu||n===xl||n===vl||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},t1={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,x=.005;c.inputState.pinching&&p>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(t1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ne({vertexShader:e1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fl=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,x=null,v=new Nl,m=e.getContextAttributes(),d=null,M=null,_=[],y=[],R=new ee,C=null,I=new Xe;I.viewport=new le;let N=new Xe;N.viewport=new le;let b=[I,N],g=new kl,w=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let ut=_[st];return ut===void 0&&(ut=new gr,_[st]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(st){let ut=_[st];return ut===void 0&&(ut=new gr,_[st]=ut),ut.getGripSpace()},this.getHand=function(st){let ut=_[st];return ut===void 0&&(ut=new gr,_[st]=ut),ut.getHandSpace()};function k(st){let ut=y.indexOf(st.inputSource);if(ut===-1)return;let Et=_[ut];Et!==void 0&&(Et.update(st.inputSource,st.frame,c||a),Et.dispatchEvent({type:st.type,data:st.inputSource}))}function B(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let st=0;st<_.length;st++){let ut=y[st];ut!==null&&(y[st]=null,_[st].disconnect(ut))}w=null,L=null,v.reset(),t.setRenderTarget(d),f=null,p=null,u=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new sn(f.framebufferWidth,f.framebufferHeight,{format:nn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,Et=null,mt=null;m.depth&&(mt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Gs:ks,Et=m.stencil?Vs:mi);let Ft={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(Ft),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new sn(p.textureWidth,p.textureHeight,{format:nn,type:pi,depthTexture:new Zs(p.textureWidth,p.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(st){for(let ut=0;ut<st.removed.length;ut++){let Et=st.removed[ut],mt=y.indexOf(Et);mt>=0&&(y[mt]=null,_[mt].disconnect(Et))}for(let ut=0;ut<st.added.length;ut++){let Et=st.added[ut],mt=y.indexOf(Et);if(mt===-1){for(let Ht=0;Ht<_.length;Ht++)if(Ht>=y.length){y.push(Et),mt=Ht;break}else if(y[Ht]===null){y[Ht]=Et,mt=Ht;break}if(mt===-1)break}let Ft=_[mt];Ft&&Ft.connect(Et)}}let $=new H,it=new H;function Y(st,ut,Et){$.setFromMatrixPosition(ut.matrixWorld),it.setFromMatrixPosition(Et.matrixWorld);let mt=$.distanceTo(it),Ft=ut.projectionMatrix.elements,Ht=Et.projectionMatrix.elements,jt=Ft[14]/(Ft[10]-1),he=Ft[14]/(Ft[10]+1),$t=(Ft[9]+1)/Ft[5],ye=(Ft[9]-1)/Ft[5],G=(Ft[8]-1)/Ft[0],Ee=(Ht[8]+1)/Ht[0],Ot=jt*G,Qt=jt*Ee,Nt=mt/(-G+Ee),ue=Nt*-G;if(ut.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(ue),st.translateZ(Nt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),Ft[10]===-1)st.projectionMatrix.copy(ut.projectionMatrix),st.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let It=jt+Nt,P=he+Nt,S=Ot-ue,J=Qt+(mt-ue),at=$t*he/P*It,U=ye*he/P*It;st.projectionMatrix.makePerspective(S,J,at,U,It,P),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function lt(st,ut){ut===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(ut.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let ut=st.near,Et=st.far;v.texture!==null&&(v.depthNear>0&&(ut=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),g.near=N.near=I.near=ut,g.far=N.far=I.far=Et,(w!==g.near||L!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),w=g.near,L=g.far),I.layers.mask=st.layers.mask|2,N.layers.mask=st.layers.mask|4,g.layers.mask=I.layers.mask|N.layers.mask;let mt=st.parent,Ft=g.cameras;lt(g,mt);for(let Ht=0;Ht<Ft.length;Ht++)lt(Ft[Ht],mt);Ft.length===2?Y(g,I,N):g.projectionMatrix.copy(I.projectionMatrix),pt(st,g,mt)};function pt(st,ut,Et){Et===null?st.matrix.copy(ut.matrixWorld):(st.matrix.copy(Et.matrixWorld),st.matrix.invert(),st.matrix.multiply(ut.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(ut.projectionMatrix),st.projectionMatrixInverse.copy(ut.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Ml*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(st){l=st,p!==null&&(p.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(g)};let wt=null;function Vt(st,ut){if(h=ut.getViewerPose(c||a),x=ut,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let mt=!1;Et.length!==g.cameras.length&&(g.cameras.length=0,mt=!0);for(let Ht=0;Ht<Et.length;Ht++){let jt=Et[Ht],he=null;if(f!==null)he=f.getViewport(jt);else{let ye=u.getViewSubImage(p,jt);he=ye.viewport,Ht===0&&(t.setRenderTargetTextures(M,ye.colorTexture,p.ignoreDepthValues?void 0:ye.depthStencilTexture),t.setRenderTarget(M))}let $t=b[Ht];$t===void 0&&($t=new Xe,$t.layers.enable(Ht),$t.viewport=new le,b[Ht]=$t),$t.matrix.fromArray(jt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(jt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(he.x,he.y,he.width,he.height),Ht===0&&(g.matrix.copy($t.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),mt===!0&&g.cameras.push($t)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Ht=u.getDepthInformation(Et[0]);Ht&&Ht.isValid&&Ht.texture&&v.init(t,Ht,s.renderState)}}for(let Et=0;Et<_.length;Et++){let mt=y[Et],Ft=_[Et];mt!==null&&Ft!==void 0&&Ft.update(mt,ut,c||a)}wt&&wt(st,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),x=null}let Wt=new Mu;Wt.setAnimationLoop(Vt),this.setAnimationLoop=function(st){wt=st},this.dispose=function(){}}},Qi=new rn,i1=new ne;function s1(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,_u(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,M,_,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,M,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Be&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Be&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let M=t.get(d),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,Qi.copy(y),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(Qi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,M,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*M,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,M){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Be&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let M=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let y=_.program;n.uniformBlockBinding(M,y)}function c(M,_){let y=s[M.id];y===void 0&&(x(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));let R=_.program;n.updateUBOMapping(M,R);let C=t.render.frame;r[M.id]!==C&&(p(M),r[M.id]=C)}function h(M){let _=u();M.__bindingPointIndex=_;let y=i.createBuffer(),R=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let _=s[M.id],y=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let C=0,I=y.length;C<I;C++){let N=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,g=N.length;b<g;b++){let w=N[b];if(f(w,C,b,R)===!0){let L=w.__offset,k=Array.isArray(w.value)?w.value:[w.value],B=0;for(let Z=0;Z<k.length;Z++){let $=k[Z],it=v($);typeof $=="number"||typeof $=="boolean"?(w.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,L+B,w.__data)):$.isMatrix3?(w.__data[0]=$.elements[0],w.__data[1]=$.elements[1],w.__data[2]=$.elements[2],w.__data[3]=0,w.__data[4]=$.elements[3],w.__data[5]=$.elements[4],w.__data[6]=$.elements[5],w.__data[7]=0,w.__data[8]=$.elements[6],w.__data[9]=$.elements[7],w.__data[10]=$.elements[8],w.__data[11]=0):($.toArray(w.__data,B),B+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,_,y,R){let C=M.value,I=_+"_"+y;if(R[I]===void 0)return typeof C=="number"||typeof C=="boolean"?R[I]=C:R[I]=C.clone(),!0;{let N=R[I];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return R[I]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function x(M){let _=M.uniforms,y=0,R=16;for(let I=0,N=_.length;I<N;I++){let b=Array.isArray(_[I])?_[I]:[_[I]];for(let g=0,w=b.length;g<w;g++){let L=b[g],k=Array.isArray(L.value)?L.value:[L.value];for(let B=0,Z=k.length;B<Z;B++){let $=k[B],it=v($),Y=y%R,lt=Y%it.boundary,pt=Y+lt;y+=lt,pt!==0&&R-pt<it.storage&&(y+=R-pt),L.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=it.storage}}}let C=y%R;return C>0&&(y+=R-C),M.__size=y,M.__cache={},this}function v(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Ma=class{constructor(t={}){let{canvas:e=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=Gn,this.toneMappingExposure=1;let y=this,R=!1,C=0,I=0,N=null,b=-1,g=null,w=new le,L=new le,k=null,B=new Mt(0),Z=0,$=e.width,it=e.height,Y=1,lt=null,pt=null,wt=new le(0,0,$,it),Vt=new le(0,0,$,it),Wt=!1,st=new _r,ut=!1,Et=!1,mt=new ne,Ft=new ne,Ht=new H,jt=new le,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function ye(){return N===null?Y:1}let G=n;function Ee(E,X){return e.getContext(E,X)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",D,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",j,!1),G===null){let X="webgl2";if(G=Ee(X,E),G===null)throw Ee(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ot,Qt,Nt,ue,It,P,S,J,at,U,O,K,rt,ot,ft,nt,xt,St,At,yt,Jt,Xt,fe,z;function A(){Ot=new Mm(G),Ot.init(),Xt=new Qg(G,Ot),Qt=new mm(G,Ot,t,Xt),Nt=new Jg(G,Ot),Qt.reverseDepthBuffer&&p&&Nt.buffers.depth.setReversed(!0),ue=new Sm(G),It=new Fg,P=new jg(G,Ot,Nt,It,Qt,Xt,ue),S=new xm(y),J=new _m(y),at=new Pd(G),fe=new dm(G,at),U=new bm(G,at,ue,fe),O=new Tm(G,U,at,ue),At=new Em(G,Qt,P),nt=new gm(It),K=new Ng(y,S,J,Ot,Qt,fe,nt),rt=new s1(y,It),ot=new zg,ft=new Xg(Ot),St=new fm(y,S,J,Nt,O,f,l),xt=new Zg(y,O,Qt),z=new r1(G,ue,Qt,Nt),yt=new pm(G,Ot,ue),Jt=new wm(G,Ot,ue),ue.programs=K.programs,y.capabilities=Qt,y.extensions=Ot,y.properties=It,y.renderLists=ot,y.shadowMap=xt,y.state=Nt,y.info=ue}A();let T=new Fl(y,G);this.xr=T,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=Ot.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ot.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(E){E!==void 0&&(Y=E,this.setSize($,it,!1))},this.getSize=function(E){return E.set($,it)},this.setSize=function(E,X,Q=!0){if(T.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,it=X,e.width=Math.floor(E*Y),e.height=Math.floor(X*Y),Q===!0&&(e.style.width=E+"px",e.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set($*Y,it*Y).floor()},this.setDrawingBufferSize=function(E,X,Q){$=E,it=X,Y=Q,e.width=Math.floor(E*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(wt)},this.setViewport=function(E,X,Q,tt){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,X,Q,tt),Nt.viewport(w.copy(wt).multiplyScalar(Y).round())},this.getScissor=function(E){return E.copy(Vt)},this.setScissor=function(E,X,Q,tt){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,X,Q,tt),Nt.scissor(L.copy(Vt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(E){Nt.setScissorTest(Wt=E)},this.setOpaqueSort=function(E){lt=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(E=!0,X=!0,Q=!0){let tt=0;if(E){let q=!1;if(N!==null){let dt=N.texture.format;q=dt===oc||dt===ac||dt===rc}if(q){let dt=N.texture.type,bt=dt===pi||dt===mi||dt===vr||dt===Vs||dt===nc||dt===ic,Lt=St.getClearColor(),Dt=St.getClearAlpha(),qt=Lt.r,te=Lt.g,Ut=Lt.b;bt?(x[0]=qt,x[1]=te,x[2]=Ut,x[3]=Dt,G.clearBufferuiv(G.COLOR,0,x)):(v[0]=qt,v[1]=te,v[2]=Ut,v[3]=Dt,G.clearBufferiv(G.COLOR,0,v))}else tt|=G.COLOR_BUFFER_BIT}X&&(tt|=G.DEPTH_BUFFER_BIT),Q&&(tt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",D,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",j,!1),ot.dispose(),ft.dispose(),It.dispose(),S.dispose(),J.dispose(),O.dispose(),fe.dispose(),z.dispose(),K.dispose(),T.dispose(),T.removeEventListener("sessionstart",ke),T.removeEventListener("sessionend",kn),tn.stop()};function D(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=ue.autoReset,X=xt.enabled,Q=xt.autoUpdate,tt=xt.needsUpdate,q=xt.type;A(),ue.autoReset=E,xt.enabled=X,xt.autoUpdate=Q,xt.needsUpdate=tt,xt.type=q}function j(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function V(E){let X=E.target;X.removeEventListener("dispose",V),vt(X)}function vt(E){Ct(E),It.remove(E)}function Ct(E){let X=It.get(E).programs;X!==void 0&&(X.forEach(function(Q){K.releaseProgram(Q)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,Q,tt,q,dt){X===null&&(X=he);let bt=q.isMesh&&q.matrixWorld.determinant()<0,Lt=ir(E,X,Q,tt,q);Nt.setMaterial(tt,bt);let Dt=Q.index,qt=1;if(tt.wireframe===!0){if(Dt=U.getWireframeAttribute(Q),Dt===void 0)return;qt=2}let te=Q.drawRange,Ut=Q.attributes.position,oe=te.start*qt,Me=(te.start+te.count)*qt;dt!==null&&(oe=Math.max(oe,dt.start*qt),Me=Math.min(Me,(dt.start+dt.count)*qt)),Dt!==null?(oe=Math.max(oe,0),Me=Math.min(Me,Dt.count)):Ut!=null&&(oe=Math.max(oe,0),Me=Math.min(Me,Ut.count));let Te=Me-oe;if(Te<0||Te===1/0)return;fe.setup(q,tt,Lt,Q,Dt);let cn,de=yt;if(Dt!==null&&(cn=at.get(Dt),de=Jt,de.setIndex(cn)),q.isMesh)tt.wireframe===!0?(Nt.setLineWidth(tt.wireframeLinewidth*ye()),de.setMode(G.LINES)):de.setMode(G.TRIANGLES);else if(q.isLine){let kt=tt.linewidth;kt===void 0&&(kt=1),Nt.setLineWidth(kt*ye()),q.isLineSegments?de.setMode(G.LINES):q.isLineLoop?de.setMode(G.LINE_LOOP):de.setMode(G.LINE_STRIP)}else q.isPoints?de.setMode(G.POINTS):q.isSprite&&de.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)de.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))de.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let kt=q._multiDrawStarts,ri=q._multiDrawCounts,pe=q._multiDrawCount,Fn=Dt?at.get(Dt).bytesPerElement:1,xs=It.get(tt).currentProgram.getUniforms();for(let pn=0;pn<pe;pn++)xs.setValue(G,"_gl_DrawID",pn),de.render(kt[pn]/Fn,ri[pn])}else if(q.isInstancedMesh)de.renderInstances(oe,Te,q.count);else if(Q.isInstancedBufferGeometry){let kt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ri=Math.min(Q.instanceCount,kt);de.renderInstances(oe,Te,ri)}else de.render(oe,Te)};function et(E,X,Q){E.transparent===!0&&E.side===Vn&&E.forceSinglePass===!1?(E.side=Be,E.needsUpdate=!0,Nn(E,X,Q),E.side=ki,E.needsUpdate=!0,Nn(E,X,Q),E.side=Vn):Nn(E,X,Q)}this.compile=function(E,X,Q=null){Q===null&&(Q=E),d=ft.get(Q),d.init(X),_.push(d),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),E!==Q&&E.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(d.pushLight(q),q.castShadow&&d.pushShadow(q))}),d.setupLights();let tt=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let dt=q.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let Lt=dt[bt];et(Lt,Q,q),tt.add(Lt)}else et(dt,Q,q),tt.add(dt)}),_.pop(),d=null,tt},this.compileAsync=function(E,X,Q=null){let tt=this.compile(E,X,Q);return new Promise(q=>{function dt(){if(tt.forEach(function(bt){It.get(bt).currentProgram.isReady()&&tt.delete(bt)}),tt.size===0){q(E);return}setTimeout(dt,10)}Ot.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let Pt=null;function Kt(E){Pt&&Pt(E)}function ke(){tn.stop()}function kn(){tn.start()}let tn=new Mu;tn.setAnimationLoop(Kt),typeof self<"u"&&tn.setContext(self),this.setAnimationLoop=function(E){Pt=E,T.setAnimationLoop(E),E===null?tn.stop():tn.start()},T.addEventListener("sessionstart",ke),T.addEventListener("sessionend",kn),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),T.enabled===!0&&T.isPresenting===!0&&(T.cameraAutoUpdate===!0&&T.updateCamera(X),X=T.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,X,N),d=ft.get(E,_.length),d.init(X),_.push(d),Ft.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),st.setFromProjectionMatrix(Ft),Et=this.localClippingEnabled,ut=nt.init(this.clippingPlanes,Et),m=ot.get(E,M.length),m.init(),M.push(m),T.enabled===!0&&T.isPresenting===!0){let dt=y.xr.getDepthSensingMesh();dt!==null&&ii(dt,X,-1/0,y.sortObjects)}ii(E,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(lt,pt),$t=T.enabled===!1||T.isPresenting===!1||T.hasDepthSensing()===!1,$t&&St.addToRenderList(m,E),this.info.render.frame++,ut===!0&&nt.beginShadows();let Q=d.state.shadowsArray;xt.render(Q,E,X),ut===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,q=m.transmissive;if(d.setupLights(),X.isArrayCamera){let dt=X.cameras;if(q.length>0)for(let bt=0,Lt=dt.length;bt<Lt;bt++){let Dt=dt[bt];ln(tt,q,E,Dt)}$t&&St.render(E);for(let bt=0,Lt=dt.length;bt<Lt;bt++){let Dt=dt[bt];me(m,E,Dt,Dt.viewport)}}else q.length>0&&ln(tt,q,E,X),$t&&St.render(E),me(m,E,X);N!==null&&(P.updateMultisampleRenderTarget(N),P.updateRenderTargetMipmap(N)),E.isScene===!0&&E.onAfterRender(y,E,X),fe.resetDefaultState(),b=-1,g=null,_.pop(),_.length>0?(d=_[_.length-1],ut===!0&&nt.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function ii(E,X,Q,tt){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||st.intersectsSprite(E)){tt&&jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ft);let bt=O.update(E),Lt=E.material;Lt.visible&&m.push(E,bt,Lt,Q,jt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||st.intersectsObject(E))){let bt=O.update(E),Lt=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),jt.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),jt.copy(bt.boundingSphere.center)),jt.applyMatrix4(E.matrixWorld).applyMatrix4(Ft)),Array.isArray(Lt)){let Dt=bt.groups;for(let qt=0,te=Dt.length;qt<te;qt++){let Ut=Dt[qt],oe=Lt[Ut.materialIndex];oe&&oe.visible&&m.push(E,bt,oe,Q,jt.z,Ut)}}else Lt.visible&&m.push(E,bt,Lt,Q,jt.z,null)}}let dt=E.children;for(let bt=0,Lt=dt.length;bt<Lt;bt++)ii(dt[bt],X,Q,tt)}function me(E,X,Q,tt){let q=E.opaque,dt=E.transmissive,bt=E.transparent;d.setupLightsView(Q),ut===!0&&nt.setGlobalState(y.clippingPlanes,Q),tt&&Nt.viewport(w.copy(tt)),q.length>0&&qe(q,X,Q),dt.length>0&&qe(dt,X,Q),bt.length>0&&qe(bt,X,Q),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function ln(E,X,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[tt.id]===void 0&&(d.state.transmissionRenderTarget[tt.id]=new sn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?hs:pi,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let dt=d.state.transmissionRenderTarget[tt.id],bt=tt.viewport||w;dt.setSize(bt.z,bt.w);let Lt=y.getRenderTarget();y.setRenderTarget(dt),y.getClearColor(B),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),$t&&St.render(Q);let Dt=y.toneMapping;y.toneMapping=Gn;let qt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),d.setupLightsView(tt),ut===!0&&nt.setGlobalState(y.clippingPlanes,tt),qe(E,Q,tt),P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ut=0,oe=X.length;Ut<oe;Ut++){let Me=X[Ut],Te=Me.object,cn=Me.geometry,de=Me.material,kt=Me.group;if(de.side===Vn&&Te.layers.test(tt.layers)){let ri=de.side;de.side=Be,de.needsUpdate=!0,si(Te,Q,tt,cn,de,kt),de.side=ri,de.needsUpdate=!0,te=!0}}te===!0&&(P.updateMultisampleRenderTarget(dt),P.updateRenderTargetMipmap(dt))}y.setRenderTarget(Lt),y.setClearColor(B,Z),qt!==void 0&&(tt.viewport=qt),y.toneMapping=Dt}function qe(E,X,Q){let tt=X.isScene===!0?X.overrideMaterial:null;for(let q=0,dt=E.length;q<dt;q++){let bt=E[q],Lt=bt.object,Dt=bt.geometry,qt=tt===null?bt.material:tt,te=bt.group;Lt.layers.test(Q.layers)&&si(Lt,X,Q,Dt,qt,te)}}function si(E,X,Q,tt,q,dt){E.onBeforeRender(y,X,Q,tt,q,dt),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(y,X,Q,tt,E,dt),q.transparent===!0&&q.side===Vn&&q.forceSinglePass===!1?(q.side=Be,q.needsUpdate=!0,y.renderBufferDirect(Q,X,tt,q,E,dt),q.side=ki,q.needsUpdate=!0,y.renderBufferDirect(Q,X,tt,q,E,dt),q.side=Vn):y.renderBufferDirect(Q,X,tt,q,E,dt),E.onAfterRender(y,X,Q,tt,q,dt)}function Nn(E,X,Q){X.isScene!==!0&&(X=he);let tt=It.get(E),q=d.state.lights,dt=d.state.shadowsArray,bt=q.state.version,Lt=K.getParameters(E,q.state,dt,X,Q),Dt=K.getProgramCacheKey(Lt),qt=tt.programs;tt.environment=E.isMeshStandardMaterial?X.environment:null,tt.fog=X.fog,tt.envMap=(E.isMeshStandardMaterial?J:S).get(E.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",V),qt=new Map,tt.programs=qt);let te=qt.get(Dt);if(te!==void 0){if(tt.currentProgram===te&&tt.lightsStateVersion===bt)return Nr(E,Lt),te}else Lt.uniforms=K.getUniforms(E),E.onBeforeCompile(Lt,y),te=K.acquireProgram(Lt,Dt),qt.set(Dt,te),tt.uniforms=Lt.uniforms;let Ut=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=nt.uniform),Nr(E,Lt),tt.needsLights=wf(E),tt.lightsStateVersion=bt,tt.needsLights&&(Ut.ambientLightColor.value=q.state.ambient,Ut.lightProbe.value=q.state.probe,Ut.directionalLights.value=q.state.directional,Ut.directionalLightShadows.value=q.state.directionalShadow,Ut.spotLights.value=q.state.spot,Ut.spotLightShadows.value=q.state.spotShadow,Ut.rectAreaLights.value=q.state.rectArea,Ut.ltc_1.value=q.state.rectAreaLTC1,Ut.ltc_2.value=q.state.rectAreaLTC2,Ut.pointLights.value=q.state.point,Ut.pointLightShadows.value=q.state.pointShadow,Ut.hemisphereLights.value=q.state.hemi,Ut.directionalShadowMap.value=q.state.directionalShadowMap,Ut.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ut.spotShadowMap.value=q.state.spotShadowMap,Ut.spotLightMatrix.value=q.state.spotLightMatrix,Ut.spotLightMap.value=q.state.spotLightMap,Ut.pointShadowMap.value=q.state.pointShadowMap,Ut.pointShadowMatrix.value=q.state.pointShadowMatrix),tt.currentProgram=te,tt.uniformsList=null,te}function gs(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Fs.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function Nr(E,X){let Q=It.get(E);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function ir(E,X,Q,tt,q){X.isScene!==!0&&(X=he),P.resetTextureUnits();let dt=X.fog,bt=tt.isMeshStandardMaterial?X.environment:null,Lt=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ks,Dt=(tt.isMeshStandardMaterial?J:S).get(tt.envMap||bt),qt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,te=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ut=!!Q.morphAttributes.position,oe=!!Q.morphAttributes.normal,Me=!!Q.morphAttributes.color,Te=Gn;tt.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Te=y.toneMapping);let cn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,de=cn!==void 0?cn.length:0,kt=It.get(tt),ri=d.state.lights;if(ut===!0&&(Et===!0||E!==g)){let Tn=E===g&&tt.id===b;nt.setState(tt,E,Tn)}let pe=!1;tt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==ri.state.version||kt.outputColorSpace!==Lt||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isBatchedMesh&&kt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&kt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==Dt||tt.fog===!0&&kt.fog!==dt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==nt.numPlanes||kt.numIntersection!==nt.numIntersection)||kt.vertexAlphas!==qt||kt.vertexTangents!==te||kt.morphTargets!==Ut||kt.morphNormals!==oe||kt.morphColors!==Me||kt.toneMapping!==Te||kt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,kt.__version=tt.version);let Fn=kt.currentProgram;pe===!0&&(Fn=Nn(tt,X,q));let xs=!1,pn=!1,sr=!1,Ae=Fn.getUniforms(),$n=kt.uniforms;if(Nt.useProgram(Fn.program)&&(xs=!0,pn=!0,sr=!0),tt.id!==b&&(b=tt.id,pn=!0),xs||g!==E){Nt.buffers.depth.getReversed()?(mt.copy(E.projectionMatrix),ud(mt),fd(mt),Ae.setValue(G,"projectionMatrix",mt)):Ae.setValue(G,"projectionMatrix",E.projectionMatrix),Ae.setValue(G,"viewMatrix",E.matrixWorldInverse);let Ei=Ae.map.cameraPosition;Ei!==void 0&&Ei.setValue(G,Ht.setFromMatrixPosition(E.matrixWorld)),Qt.logarithmicDepthBuffer&&Ae.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ae.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),g!==E&&(g=E,pn=!0,sr=!0)}if(q.isSkinnedMesh){Ae.setOptional(G,q,"bindMatrix"),Ae.setOptional(G,q,"bindMatrixInverse");let Tn=q.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ae.setValue(G,"boneTexture",Tn.boneTexture,P))}q.isBatchedMesh&&(Ae.setOptional(G,q,"batchingTexture"),Ae.setValue(G,"batchingTexture",q._matricesTexture,P),Ae.setOptional(G,q,"batchingIdTexture"),Ae.setValue(G,"batchingIdTexture",q._indirectTexture,P),Ae.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&Ae.setValue(G,"batchingColorTexture",q._colorsTexture,P));let rr=Q.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&At.update(q,Q,Fn),(pn||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,Ae.setValue(G,"receiveShadow",q.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&($n.envMap.value=Dt,$n.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&X.environment!==null&&($n.envMapIntensity.value=X.environmentIntensity),pn&&(Ae.setValue(G,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&io($n,sr),dt&&tt.fog===!0&&rt.refreshFogUniforms($n,dt),rt.refreshMaterialUniforms($n,tt,Y,it,d.state.transmissionRenderTarget[E.id]),Fs.upload(G,gs(kt),$n,P)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Fs.upload(G,gs(kt),$n,P),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ae.setValue(G,"center",q.center),Ae.setValue(G,"modelViewMatrix",q.modelViewMatrix),Ae.setValue(G,"normalMatrix",q.normalMatrix),Ae.setValue(G,"modelMatrix",q.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Tn=tt.uniformsGroups;for(let Ei=0,Ti=Tn.length;Ei<Ti;Ei++){let jc=Tn[Ei];z.update(jc,Fn),z.bind(jc,Fn)}}return Fn}function io(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function wf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,X,Q){It.get(E.texture).__webglTexture=X,It.get(E.depthTexture).__webglTexture=Q;let tt=It.get(E);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=Q===void 0,tt.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,X){let Q=It.get(E);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,Q=0){N=E,C=X,I=Q;let tt=!0,q=null,dt=!1,bt=!1;if(E){let Dt=It.get(E);if(Dt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(G.FRAMEBUFFER,null),tt=!1;else if(Dt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Dt.__hasExternalTextures)P.rebindTextures(E,It.get(E.texture).__webglTexture,It.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ut=E.depthTexture;if(Dt.__boundDepthTexture!==Ut){if(Ut!==null&&It.has(Ut)&&(E.width!==Ut.image.width||E.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}let qt=E.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(bt=!0);let te=It.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(te[X])?q=te[X][Q]:q=te[X],dt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?q=It.get(E).__webglMultisampledFramebuffer:Array.isArray(te)?q=te[Q]:q=te,w.copy(E.viewport),L.copy(E.scissor),k=E.scissorTest}else w.copy(wt).multiplyScalar(Y).floor(),L.copy(Vt).multiplyScalar(Y).floor(),k=Wt;if(Nt.bindFramebuffer(G.FRAMEBUFFER,q)&&tt&&Nt.drawBuffers(E,q),Nt.viewport(w),Nt.scissor(L),Nt.setScissorTest(k),dt){let Dt=It.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,Dt.__webglTexture,Q)}else if(bt){let Dt=It.get(E.texture),qt=X||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,Q||0,qt)}b=-1},this.readRenderTargetPixels=function(E,X,Q,tt,q,dt,bt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){Nt.bindFramebuffer(G.FRAMEBUFFER,Lt);try{let Dt=E.texture,qt=Dt.format,te=Dt.type;if(!Qt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-tt&&Q>=0&&Q<=E.height-q&&G.readPixels(X,Q,tt,q,Xt.convert(qt),Xt.convert(te),dt)}finally{let Dt=N!==null?It.get(N).__webglFramebuffer:null;Nt.bindFramebuffer(G.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(E,X,Q,tt,q,dt,bt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=It.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){let Dt=E.texture,qt=Dt.format,te=Dt.type;if(!Qt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=E.width-tt&&Q>=0&&Q<=E.height-q){Nt.bindFramebuffer(G.FRAMEBUFFER,Lt);let Ut=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ut),G.bufferData(G.PIXEL_PACK_BUFFER,dt.byteLength,G.STREAM_READ),G.readPixels(X,Q,tt,q,Xt.convert(qt),Xt.convert(te),0);let oe=N!==null?It.get(N).__webglFramebuffer:null;Nt.bindFramebuffer(G.FRAMEBUFFER,oe);let Me=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await hd(G,Me,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ut),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,dt),G.deleteBuffer(Ut),G.deleteSync(Me),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,Q=0){E.isTexture!==!0&&(pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1]);let tt=Math.pow(2,-Q),q=Math.floor(E.image.width*tt),dt=Math.floor(E.image.height*tt),bt=X!==null?X.x:0,Lt=X!==null?X.y:0;P.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,bt,Lt,q,dt),Nt.unbindTexture()},this.copyTextureToTexture=function(E,X,Q=null,tt=null,q=0){E.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,E=arguments[1],X=arguments[2],q=arguments[3]||0,Q=null);let dt,bt,Lt,Dt,qt,te,Ut,oe,Me,Te=E.isCompressedTexture?E.mipmaps[q]:E.image;Q!==null?(dt=Q.max.x-Q.min.x,bt=Q.max.y-Q.min.y,Lt=Q.isBox3?Q.max.z-Q.min.z:1,Dt=Q.min.x,qt=Q.min.y,te=Q.isBox3?Q.min.z:0):(dt=Te.width,bt=Te.height,Lt=Te.depth||1,Dt=0,qt=0,te=0),tt!==null?(Ut=tt.x,oe=tt.y,Me=tt.z):(Ut=0,oe=0,Me=0);let cn=Xt.convert(X.format),de=Xt.convert(X.type),kt;X.isData3DTexture?(P.setTexture3D(X,0),kt=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(P.setTexture2DArray(X,0),kt=G.TEXTURE_2D_ARRAY):(P.setTexture2D(X,0),kt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let ri=G.getParameter(G.UNPACK_ROW_LENGTH),pe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Fn=G.getParameter(G.UNPACK_SKIP_PIXELS),xs=G.getParameter(G.UNPACK_SKIP_ROWS),pn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Te.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Te.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Dt),G.pixelStorei(G.UNPACK_SKIP_ROWS,qt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,te);let sr=E.isDataArrayTexture||E.isData3DTexture,Ae=X.isDataArrayTexture||X.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let $n=It.get(E),rr=It.get(X),Tn=It.get($n.__renderTarget),Ei=It.get(rr.__renderTarget);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Nt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let Ti=0;Ti<Lt;Ti++)sr&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.get(E).__webglTexture,q,te+Ti),E.isDepthTexture?(Ae&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.get(X).__webglTexture,q,Me+Ti),G.blitFramebuffer(Dt,qt,dt,bt,Ut,oe,dt,bt,G.DEPTH_BUFFER_BIT,G.NEAREST)):Ae?G.copyTexSubImage3D(kt,q,Ut,oe,Me+Ti,Dt,qt,dt,bt):G.copyTexSubImage2D(kt,q,Ut,oe,Me+Ti,Dt,qt,dt,bt);Nt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ae?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(kt,q,Ut,oe,Me,dt,bt,Lt,cn,de,Te.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(kt,q,Ut,oe,Me,dt,bt,Lt,cn,Te.data):G.texSubImage3D(kt,q,Ut,oe,Me,dt,bt,Lt,cn,de,Te):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,q,Ut,oe,dt,bt,cn,de,Te.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,q,Ut,oe,Te.width,Te.height,cn,Te.data):G.texSubImage2D(G.TEXTURE_2D,q,Ut,oe,dt,bt,cn,de,Te);G.pixelStorei(G.UNPACK_ROW_LENGTH,ri),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Fn),G.pixelStorei(G.UNPACK_SKIP_ROWS,xs),G.pixelStorei(G.UNPACK_SKIP_IMAGES,pn),q===0&&X.generateMipmaps&&G.generateMipmap(kt),Nt.unbindTexture()},this.copyTextureToTexture3D=function(E,X,Q=null,tt=null,q=0){return E.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,tt=arguments[1]||null,E=arguments[2],X=arguments[3],q=arguments[4]||0),pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,Q,tt,q)},this.initRenderTarget=function(E){It.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Nt.unbindTexture()},this.resetState=function(){C=0,I=0,N=null,Nt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},os=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $s=class extends _n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=vn,h=vn,u,p){super(null,a,o,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new ne,jh=new ne,sa=[],Qh=new gi,a1=new ne,ur=new ae,fr=new rs,Rn=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Qh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),fr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),jh.multiplyMatrices(n,Ls),ur.matrixWorld=jh,ur.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){let l=sa[a];l.instanceId=r,l.object=this,e.push(l)}sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $s(new Float32Array(s*this.count),s,this.count,sc,jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var wa=class i extends Mn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var zi=class i extends Mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new H,p=new H,f=[],x=[],v=[],m=[];for(let d=0;d<=n;d++){let M=[],_=d/n,y=0;d===0&&a===0?y=.5/e:d===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let C=R/e;u.x=-t*Math.cos(s+C*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+C*r)*Math.sin(a+_*o),x.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),m.push(C+y,1-_),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let _=h[d][M+1],y=h[d][M],R=h[d+1][M],C=h[d+1][M+1];(d!==0||a>0)&&f.push(_,y,C),(d!==n-1||l<Math.PI)&&f.push(y,R,C)}this.setIndex(f),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sa=class extends Fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ea=class extends Fi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function o1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Js=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends Js{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-n;break;case sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,l=2*n-e;break;case sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),v=x*x,m=v*x,d=-p*m+2*p*v-p*x,M=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*x+1,_=(-1-f)*m+(1.5+f)*v+.5*x,y=f*m-f*v;for(let R=0;R!==o;++R)r[R]=d*a[h+R]+M*a[c+R]+_*a[l+R]+y*a[u+R];return r}},zl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},Bl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case _l:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return _l;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&o1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let x=0;x!==n;++x){let v=e[u+x];if(v!==e[p+x]||v!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=_l;var ls=class extends Wn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=fa;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Wn{};Hl.prototype.ValueTypeName="color";var Vl=class extends Wn{};Vl.prototype.ValueTypeName="number";var Gl=class extends Js{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Le.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ta=class extends Wn{InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Wn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=fa;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Wn{};Wl.prototype.ValueTypeName="vector";var Xl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],x=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},l1=new Xl,ql=class{constructor(t){this.manager=t!==void 0?t:l1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Aa=class extends Mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ko=new ne,tu=new H,eu=new H,Ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _r,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ko),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ko)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var nu=new ne,dr=new H,No=new H,Yl=class extends Ca{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ee(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),dr.setFromMatrixPosition(t.matrixWorld),n.position.copy(dr),No.copy(n.position),No.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(No),n.updateMatrixWorld(),s.makeTranslation(-dr.x,-dr.y,-dr.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu)}},Ra=class extends Mr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Zl=class extends Ca{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends Mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Zl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uc="\\[\\]\\.:\\/",c1=new RegExp("["+uc+"]","g"),fc="[^"+uc+"]",h1="[^"+uc.replace("\\.","")+"]",u1=/((?:WC+[\/:])*)/.source.replace("WC",fc),f1=/(WCOD+)?/.source.replace("WCOD",h1),d1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),p1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),m1=new RegExp("^"+u1+f1+d1+p1+"$"),g1=["material","materials","bones","map"],$l=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c1,"")}static parseTrackName(t){let e=m1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=$l;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dx=new Float32Array(1);var iu=new ne,Pa=class{constructor(t,e,n=0,s=1/0){this.ray=new ga(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return iu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(iu),this}intersectObject(t,e=!0,n=[]){return Jl(t,this,n,e),n.sort(su),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Jl(t[s],this,n,e);return n.sort(su),n}};function su(i,t){return i.distance-t.distance}function Jl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Jl(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var dc=["cutstone","flagstone","brick","plank","plaster","cloth","earth","wicker","brass","skin","pile","smooth"],wr=Object.fromEntries(dc.map((i,t)=>[i,t])),pc=[2,3,1.2,1.2,3,.5,3,.5,.5,1,.5,2],x1=[1,1.1,.9,.7,.55,.5,.8,1,.32,.45,.6,.12],v1=[.86,.8,.88,.72,.93,.92,.97,.8,.34,.7,.96,.6],y1=[.15,.17,.2,.16,.05,.04,.07,.14,.05,.1,.05,.04];function Tu(i,t,e=4,n=6,s=.5){let r=t,a=()=>(r=r*1664525+1013904223>>>0)/4294967296,o=new Float32Array(i*i),l=1,c=0;for(let h=0,u=e;h<n&&u<=i;h++,u*=2){let p=new Float32Array(u*u);for(let f=0;f<p.length;f++)p[f]=a();for(let f=0;f<i;f++){let x=f*u/i,v=x|0,m=x-v,d=m*m*(3-2*m),M=(v+1)%u;for(let _=0;_<i;_++){let y=_*u/i,R=y|0,C=y-R,I=C*C*(3-2*C),N=(R+1)%u;o[f*i+_]+=l*((p[v*u+R]*(1-I)+p[v*u+N]*I)*(1-d)+(p[M*u+R]*(1-I)+p[M*u+N]*I)*d)}}c+=l,l*=s}for(let h=0;h<o.length;h++)o[h]/=c;return o}var Qs=(i,t=0)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},vi=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},Au=i=>i-Math.round(i);function _1(i){let t=Tu(i,7,8,6,.62),e=Tu(i,21,3,5,.5),n=(m,d,M)=>m[((M*i|0)&i-1)*i+((d*i|0)&i-1)],s=(m,d,M)=>{let _=[];for(let y=0;y<m;y++)for(let R=0;R<m;R++)_.push([(R+.5+(Qs(R+d,y)-.5)*.75)/m,(y+.5+(Qs(R,y+d+9)-.5)*.75)/m,Qs(R*3+d,y*7)]);return(y,R)=>{let C=9,I=9,N=0;for(let b of _){let g=Math.abs(Au(y-b[0]))*m,w=Math.abs(Au(R-b[1]))*m,L=M?Math.max(g,w)*.72+(g+w)*.28:Math.hypot(g,w);L<C?(I=C,C=L,N=b[2]):L<I&&(I=L)}return[I-C,N]}},r=s(5,3,!0),a=s(9,11,!1),o=(m,d,M,_,y,R)=>{d+=(n(e,m,d)-.5)*R;let C=Math.floor(d*M),I=C%2*.5+(Qs(C,5)-.5)*.3,N=m*_+I,b=(Math.floor(N)%_+_)%_,g=N-Math.floor(N),w=d*M-C,L=Math.min(Math.min(g,1-g)/_,Math.min(w,1-w)/M);return[vi(0,y,L+(n(t,m,d)-.5)*y*.9),Qs(b+1,(C%M+M)%M+1),b,C]},l={cutstone:(m,d)=>{let[M,_]=o(m,d,4,2,.016,.012),y=n(t,m,d),R=vi(.62,.78,n(t,m*2,d*2));return[M*(.72+.1*_+.22*y-.16*R),_]},flagstone:(m,d)=>{let M=(n(e,m,d)-.5)*.05,[_,y]=r(m+M,d+M),R=n(t,m,d);return[.12+vi(0,.17,_+(R-.5)*.12)*(.52+.14*y+.24*R),y]},brick:(m,d)=>{let[M,_]=o(m,d,8,4,.013,.006),y=n(t,m,d);return[M*(.7+.14*_+.24*y),_]},plank:(m,d)=>{let M=n(t,m*3,d*.25),_=n(e,m*2,d),y=Math.sin((_*7+m*9)*6.283),R=vi(.03,0,Math.abs(n(e,m*4+.4,d*.5+.2)-.5))*vi(.55,.7,M);return[.58+.3*M+.07*y-.34*R,_]},plaster:(m,d)=>{let M=n(e,m,d),_=n(t,m,d),y=vi(.012,0,Math.abs(n(e,d+.31,m+.17)-.5))*vi(.52,.62,M);return[.45+.4*M+.16*_-.3*y,M]},cloth:(m,d)=>{let _=Math.sin(m*26*6.283),y=Math.sin(d*26*6.283);return[.5+.2*((Math.floor(m*26*2)+Math.floor(d*26*2))%2?_*_:y*y)+.12*n(t,m,d),n(e,m,d)]},earth:(m,d)=>{let[M,_]=a(m,d),y=_>.72?vi(.25,.6,M)*.35:0;return[.35+.4*n(e,m,d)+.2*n(t,m,d)+y,n(e,d,m)]},wicker:(m,d)=>{let _=Math.floor(m*7),y=Math.floor(d*7*2),R=(_+y)%2,C=m*7-_,I=d*7*2-y;return[(R?Math.sin(C*3.14)*.85+.1:.42+.2*Math.sin(I*3.14))*(.85+.2*n(t,m,d)),Qs(_,y)]},brass:(m,d)=>{let[M,_]=a(m,d);return[.4+.4*vi(0,.5,M)+.08*n(t,m,d),_]},skin:(m,d)=>{let M=n(e,m*2,d*2),_=n(t,m,d);return[.3+.5*M+.25*_,_]},pile:(m,d)=>{let M=Math.sin(m*40*6.283),_=n(t,m*2,d*2);return[.45+.12*M+.3*_,n(e,m,d)]},smooth:(m,d)=>[.5+.3*n(e,m,d)+.1*n(t,m,d),n(e,d,m)]},c=dc.length,h=new Uint8Array(i*i*4*c),u=new Float32Array(i*i);dc.forEach((m,d)=>{let M=l[m],_=new Float32Array(i*i),y=d*i*i*4;for(let C=0;C<i;C++)for(let I=0;I<i;I++){let N=M(I/i,C/i);u[C*i+I]=N[0],_[C*i+I]=N[1]}let R=x1[d]*i/256/(pc[d]/2)*3.4;for(let C=0;C<i;C++)for(let I=0;I<i;I++){let N=(g,w)=>u[(w+i)%i*i+(g+i)%i],b=y+(C*i+I)*4;h[b]=Math.min(255,Math.max(0,u[C*i+I]*255)),h[b+1]=Math.min(255,Math.max(0,127.5+(N(I-1,C)-N(I+1,C))*R*127.5)),h[b+2]=Math.min(255,Math.max(0,127.5+(N(I,C-1)-N(I,C+1))*R*127.5)),h[b+3]=Math.min(255,Math.max(0,_[C*i+I]*255))}});let p=new Ws(h,i,i,c);p.format=nn,p.wrapS=p.wrapT=Hs,p.minFilter=Kn,p.magFilter=Ye,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0;let f=new Uint8Array(i*i*4),x=(m,d)=>e[(d+i)%i*i+(m+i)%i]*.7+t[(d+i)%i*i+(m+i)%i]*.3;for(let m=0;m<i;m++)for(let d=0;d<i;d++){let M=(m*i+d)*4;f[M]=x(d,m)*255,f[M+1]=Math.min(255,Math.max(0,127.5+(x(d-1,m)-x(d+1,m))*9*127.5)),f[M+2]=Math.min(255,Math.max(0,127.5+(x(d,m-1)-x(d,m+1))*9*127.5)),f[M+3]=t[m*i+d]*255}let v=new $s(f,i,i,nn);return v.wrapS=v.wrapT=Hs,v.minFilter=Kn,v.magFilter=Ye,v.generateMipmaps=!0,v.needsUpdate=!0,Cu={D:h,N:i},{surfaces:p,noise:v}}var Cu;function mc(i,t,e){let{D:n,N:s}=Cu,r=wr[i],a=pc[r],o=l=>(Math.floor(l/a*s)%s+s)%s;return n[(r*s*s+o(e)*s+o(t))*4]/255}var De={uTime:{value:0},uWind:{value:1},uLibrary:{value:null},uNoise:{value:null},uLamp:{value:null},uLampBox:{value:new le(-20,-16,40,32)},uLampColor:{value:new Mt("#ffb060")},uLit:{value:1},uGlow:{value:1},uHot:{value:1},uOil:{value:null}};function Ru(i){let t=_1(i);De.uLibrary.value=t.surfaces,De.uNoise.value=t.noise}var M1=i=>`
  float kitShadow(sampler2D map, vec3 c, float spread){
    float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853;
    float gap=0.,hit=0.;
    ${i>6?`for(int i=0;i<6;i++){float r=sqrt((float(i)+.5)/6.),t=float(i)*2.3999632+a;float d=unpackRGBAToDepth(texture2D(map,c.xy+vec2(cos(t),sin(t))*r*spread*1.6));if(d<c.z){gap+=c.z-d;hit+=1.;}}
    if(hit<.5)return 1.; float s=clamp(gap/hit*22.,.16,1.)*spread;`:"float s=spread*.55;"}
    float lit=0.; for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/${i}.),t=float(i)*2.3999632+a*1.7;lit+=step(c.z,unpackRGBAToDepth(texture2D(map,c.xy+vec2(cos(t),sin(t))*r*s)));}
    return lit/${i}.;
  }`;function Iu(i){let t=Yt,e="shadowmap_pars_fragment";t[e+"_was"]??=t[e],t[e]=t[e+"_was"].replace("float getShadow(",M1(i)+`
	float getShadow(`).replace(/shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);/,"shadow = kitShadow( shadowMap, shadowCoord.xyz, shadowRadius );")}var b1=`
attribute vec4 aM; attribute vec2 aX;
#ifdef USE_INSTANCING
attribute float iLit;
#endif
uniform float uTime,uWind;
varying vec2 vS; varying vec4 vM; varying vec3 vW; varying float vAo,vLitUp,vId; flat varying int vLayer;
`,w1=`
#include <begin_vertex>
vec4 kW=vec4(transformed,1.); vec3 kO=vec3(0.);
#ifdef USE_INSTANCING
kW=instanceMatrix*kW; kO=instanceMatrix[3].xyz; vLitUp=iLit;
#else
vLitUp=1.;
#endif
kW=modelMatrix*kW;
if(aX.y>0.){ float g=sin(uTime*1.3+kW.x*.5+kW.z*.35)+.5*sin(uTime*2.7+kW.x*1.3-kW.z*.9); float f=sin(uTime*4.1+kW.x*5.+kW.y*4.+kW.z*3.); transformed.x+=aX.y*uWind*(g*.045+f*.012); transformed.z+=aX.y*uWind*(g*.03-f*.01); transformed.y+=aX.y*uWind*f*.008; }
vW=kW.xyz; vS=uv; vM=aM; vAo=aX.x; vLayer=int(aM.x+.5); vId=fract(sin(dot(kO.xz,vec2(12.9898,78.233)))*43758.5453);
`,S1=`
precision highp sampler2DArray;
uniform sampler2DArray uLibrary; uniform sampler2D uLamp,uNoise,uOil; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uLit,uGlow,uTime,uHot;
varying vec2 vS; varying vec4 vM; varying vec3 vW; varying float vAo,vLitUp,vId; flat varying int vLayer;
const float kSize[12]=float[12](${pc.map(i=>i.toFixed(2)).join()});
const float kRough[12]=float[12](${v1.map(i=>i.toFixed(2)).join()});
const float kShade[12]=float[12](${y1.map(i=>i.toFixed(2)).join()});
vec4 kitS; vec4 kitB; float kitWet;
`;function Sr(i={},{bump:t=!0,detail:e=!0,onlyLamps:n=!1}={}){let s=i.simple?Ea:Sa;delete i.simple;let r=new s({vertexColors:!0,...i});r.defines={...r.defines};let a=[t,e,n,s.name].join();return r.customProgramCacheKey=()=>"kit"+a,r.onBeforeCompile=o=>{Object.assign(o.uniforms,De),o.vertexShader=o.vertexShader.replace("#include <common>","#include <common>"+b1).replace("#include <begin_vertex>",w1);let l=o.fragmentShader.replace("#include <common>","#include <common>"+S1);l=l.replace("#include <map_fragment>",`
      kitB=texture2D(uNoise,vW.xz*.043+vW.y*.031);
      { float z=kSize[vLayer]; kitS=texture(uLibrary,vec3(vS/z,float(vLayer)));
        vec2 rep=floor(vS/z); float own=fract(kitS.a+fract(sin(dot(rep,vec2(41.3,17.7))+vId*9.)*4375.5));
        float shade=1.+(own-.5)*2.*kShade[vLayer]+(vId-.5)*.07+(kitB.r-.5)*.34;
        diffuseColor.rgb*=shade; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,1.,.92),(kitB.a-.5)*1.4+own*.3);
        diffuseColor.rgb*=mix(.56,1.,smoothstep(.04,.45,kitS.r)); }
      kitWet=texture2D(uOil,(vW.xz-uLampBox.xy)/uLampBox.zw).r*step(vW.y,.35);`),!n&&!r.isMeshLambertMaterial&&(l=l.replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=vM.z<0.?kRough[vLayer]:vM.z;
        roughnessFactor=clamp(roughnessFactor+(.5-kitS.r)*.34+(kitB.r-.5)*.5-kitWet*.42*smoothstep(.35,.7,kitS.r+kitB.a*.3),.12,1.);`).replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"),t&&(l=l.replace("#include <normal_fragment_maps>",`
        { vec2 sl=kitS.gb*2.-1.; ${e?"vec4 fineN=texture2D(uNoise,vS*1.7+vId); sl+=(fineN.gb*2.-1.)*.16;":""}
          vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vS),s1=dFdy(vS); vec3 N=normal;
          vec3 qa=cross(q1,N),qb=cross(N,q0); vec3 T=qa*s0.x+qb*s1.x,B=qa*s0.y+qb*s1.y; float dt=max(dot(T,T),dot(B,B)); float sc=dt==0.?0.:inversesqrt(dt);
          normal=normalize(N+(T*sl.x+B*sl.y)*sc*faceDirection); }`))),l=l.replace("#include <emissivemap_fragment>",`
      if(vM.w>0.){ float on=vLitUp*clamp((uGlow*1.08-fract(vM.w))*14.,0.,1.); totalEmissiveRadiance+=vColor.rgb*vColor.rgb*floor(vM.w)*uHot*on*(.93+.07*sin(uTime*6.+vId*40.)); }`),l=l.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
      { vec4 l=texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw); float I=l.r*l.r*7.; vec3 nW=inverseTransformDirection(normal,viewMatrix);
        vec3 to=normalize(vec3(l.g*2.-1.,.55-smoothstep(.6,2.4,vW.y)*.9,l.b*2.-1.)); irradiance+=uLampColor*I*uLit*(.3+.95*max(0.,dot(nW,to)))*exp(-max(0.,vW.y-1.9)*.62)*vAo; }`),l=l.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vAo*mix(.62,1.,kitS.r); reflectedLight.directDiffuse*=mix(1.,vAo,.45); reflectedLight.indirectSpecular*=vAo;"),o.fragmentShader=l},r}function us(i,t,e){let n=new Rn(i,t,e);return n.lit=new bn(new Float32Array(e).fill(1),1),n.lit.setUsage(cc),i.setAttribute("iLit",n.lit),n.instanceMatrix.setUsage(cc),n.count=0,n.frustumCulled=!1,n}var ka=class{constructor(t,e,n,s,r=3){this.x=t,this.z=e,this.w=n,this.d=s,this.nx=Math.round(n*r),this.nz=Math.round(s*r),this.data=new Uint8Array(this.nx*this.nz*4),this.oil=new Uint8Array(this.nx*this.nz*4);let a=o=>{let l=new $s(o,this.nx,this.nz,nn);return l.magFilter=l.minFilter=Ye,l.needsUpdate=!0,l};this.map=a(this.data),this.oilMap=a(this.oil),De.uLamp.value=this.map,De.uOil.value=this.oilMap,De.uLampBox.value.set(t,e,n,s)}light(t,e){let{nx:n,nz:s,data:r}=this,a=new Float32Array(n*s),o=new Float32Array(n*s),l=new Float32Array(n*s);for(let c of t){let h=c.reach,u=Math.max(0,Math.floor((c.x-h-this.x)/this.w*n)),p=Math.min(n-1,Math.ceil((c.x+h-this.x)/this.w*n)),f=Math.max(0,Math.floor((c.z-h-this.z)/this.d*s)),x=Math.min(s-1,Math.ceil((c.z+h-this.z)/this.d*s));for(let v=f;v<=x;v++)for(let m=u;m<=p;m++){let d=this.x+(m+.5)/n*this.w,M=this.z+(v+.5)/s*this.d,_=c.x-d,y=c.z-M,R=Math.hypot(_,y);if(R>h)continue;let C=1-R/h,I=c.power*C*C/(.35+R*R*.45);if(e){let g=Math.ceil(R/.5);for(let w=1;w<g;w++)if(e(d+_*w/g,M+y*w/g)){I*=.12;break}}let N=v*n+m,b=I/Math.max(R,.6);a[N]+=I,o[N]+=_*b,l[N]+=y*b}}for(let c=0;c<a.length;c++){let h=Math.max(a[c],1e-4);r[c*4]=Math.min(255,Math.sqrt(a[c]/7)*255),r[c*4+1]=127.5+o[c]/h*127,r[c*4+2]=127.5+l[c]/h*127,r[c*4+3]=255}this.field=a,this.map.needsUpdate=!0}at(t,e){let n=Math.floor((t-this.x)/this.w*this.nx),s=Math.floor((e-this.z)/this.d*this.nz);return this.field?.[s*this.nx+n]||0}shine(t){let{nx:e,nz:n,oil:s}=this;s.fill(0);for(let r of t){let a=r.r,o=Math.max(0,Math.floor((r.x-a-this.x)/this.w*e)),l=Math.min(e-1,Math.ceil((r.x+a-this.x)/this.w*e)),c=Math.max(0,Math.floor((r.z-a-this.z)/this.d*n)),h=Math.min(n-1,Math.ceil((r.z+a-this.z)/this.d*n));for(let u=c;u<=h;u++)for(let p=o;p<=l;p++){let f=Math.hypot(r.x-this.x-(p+.5)/e*this.w,r.z-this.z-(u+.5)/n*this.d);if(f<a){let x=(u*e+p)*4;s[x]=Math.max(s[x],(1-f/a)*255)}}}this.oilMap.needsUpdate=!0}};var E1={high:{name:"high",ratio:2,taps:16,shadow:2048,lamps:6,library:512,post:!0,scatter:1,steps:14,msaa:4,blur:26,ao:12,steam:8},medium:{name:"medium",ratio:1.5,taps:9,shadow:1536,lamps:4,library:256,post:!0,scatter:.5,steps:8,msaa:2,blur:16,ao:7,steam:6},low:{name:"low",ratio:1.5,taps:5,shadow:1024,lamps:2,library:256,post:!1,scatter:.15,steps:0,msaa:0,blur:0,ao:0,steam:3}};function Lu(){let i=Math.min(screen.width,screen.height)<700,t=matchMedia("(pointer: coarse)").matches;return i||t&&(navigator.hardwareConcurrency||4)<=6?"low":(navigator.hardwareConcurrency||4)>=8&&!t?"high":"medium"}var Pu=`
uniform float kExposure;
vec3 kitGrade(vec3 c){
  c*=kExposure; c=max(c,0.);
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  float l=dot(c,vec3(.2126,.7152,.0722));
  c+=(vec3(-.01,.006,.014))*(1.-smoothstep(0.,.4,l));
  c*=mix(vec3(1.),vec3(1.03,1.005,.95),smoothstep(.3,.95,l));
  c=mix(vec3(l),c,.96);
  // Where red and blue both beat green, the color would be purple. Lift the green.
  float p=min(c.r,c.b)-c.g; c.g+=max(p,0.)*.9;
  return clamp(c,0.,1.);
}`,Na={kExposure:{value:1}},T1="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",Fa=class{constructor(t,e){if(this.q=E1[e],this.canvas=t,Iu(this.q.taps),!this.q.post){let r=Yt;r.tonemapping_pars_was??=r.tonemapping_pars_fragment,r.tonemapping_pars_fragment=r.tonemapping_pars_was.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",Pu.replace(/kExposure/g,"toneMappingExposure").replace("uniform float toneMappingExposure;","")+`
vec3 CustomToneMapping( vec3 color ) { return kitGrade(color); }`)}let n=this.r=new Ma({canvas:t,antialias:!this.q.post,powerPreference:"high-performance",stencil:!1});n.shadowMap.enabled=!0,n.shadowMap.type=ru,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0,n.toneMapping=this.q.post?Gn:tc,n.info.autoReset=!1,n.autoClear=!1,Ru(this.q.library),this.scene=new os,this.after=new os,this.cam=new Xe(30,1,1,260),this.key=new Ia("#ffd9a0",3),this.key.castShadow=!0,this.key.shadow.mapSize.setScalar(this.q.shadow),this.key.shadow.bias=-.0012,this.key.shadow.normalBias=.035,this.key.shadow.radius=.008;let s=this.key.shadow.camera;s.left=-17,s.right=17,s.top=15,s.bottom=-15,s.near=1,s.far=90,this.fill=new Aa("#9cc4d8","#8a6a48",.7),this.scene.add(this.key,this.key.target,this.fill),this.pool=Array.from({length:this.q.lamps},()=>{let r=new Ra("#ffab55",0,8,1.6);return this.scene.add(r),r}),this.blur=0,this.focus=20,this.bloom=1,this.ratio=1,this.w=this.h=0,this.stats={calls:0,triangles:0},this.q.post&&this.finish()}finish(){let t=(a,o,l={})=>new Ne({uniforms:a,vertexShader:T1,fragmentShader:o,depthTest:!1,depthWrite:!1,...l});this.quad=new ae(new xi(2,2)),this.quad.frustumCulled=!1,this.flat=new os,this.flat.add(this.quad),this.eye=new qs;let e={type:hs,minFilter:Ye,magFilter:Ye,depthBuffer:!1};this.world=new sn(4,4,{...e,depthBuffer:!0,samples:this.q.msaa}),this.world.depthTexture=new Zs(4,4,mi),this.whole=new sn(4,4,e),this.soft=new sn(4,4,e),this.glows=Array.from({length:5},()=>[new sn(4,4,e),new sn(4,4,e)]);let n="uniform sampler2D tDepth; uniform float near,far; float deep(vec2 u){ float z=texture2D(tDepth,u).r; return near*far/(far-z*(far-near)); }",s=this.lens={tDepth:{value:this.world.depthTexture},near:{value:1},far:{value:260}};this.mShade=t({...s,tMap:{value:this.world.texture},px:{value:new ee},reach:{value:1}},`${n} varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float reach;
      void main(){ vec4 c=texture2D(tMap,vUv); float d=deep(vUv);
        ${this.q.ao?`if(d<120.){ float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283,o=0.; vec2 g=vec2(deep(vUv+vec2(px.x*2.,0.))-deep(vUv-vec2(px.x*2.,0.)),deep(vUv+vec2(0.,px.y*2.))-deep(vUv-vec2(0.,px.y*2.)))*.25; g=clamp(g,-d*.012,d*.012);
          for(int i=0;i<${this.q.ao};i++){ float r=(float(i)+.7)/${this.q.ao}.; r*=r; float t=float(i)*2.4+a; vec2 s=vec2(cos(t),sin(t))*r*reach/d*vec2(px.x/px.y,1.); float e=d+dot(g,s/px)-deep(vUv+s); o+=smoothstep(.02,.16,e)*(1.-smoothstep(.5,1.6,e)); }
          float l=dot(c.rgb,vec3(.33)); c.rgb*=1.-min(.62,o/${this.q.ao}.*1.25)*(1.-smoothstep(1.2,3.,l)); }`:""}
        gl_FragColor=vec4(c.rgb,1.); }`),this.mBright=t({tMap:{value:null},px:{value:new ee},first:{value:1}},`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float first;
      vec3 k(vec2 u){ vec3 c=min(texture2D(tMap,u).rgb,vec3(14.)); if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.05,2.6,l); } return c; }
      void main(){ vec3 c=k(vUv)*4.; c+=k(vUv+px*vec2(1.,1.))+k(vUv+px*vec2(-1.,1.))+k(vUv+px*vec2(1.,-1.))+k(vUv+px*vec2(-1.,-1.)); gl_FragColor=vec4(c/8.,1.); }`),this.mGrow=t({tMap:{value:null},tMore:{value:null},px:{value:new ee}},`varying vec2 vUv; uniform sampler2D tMap,tMore; uniform vec2 px;
      void main(){ vec3 c=texture2D(tMore,vUv).rgb*4.; for(int i=0;i<4;i++){ float a=float(i)*1.5708; c+=texture2D(tMore,vUv+vec2(cos(a),sin(a))*px*2.).rgb*2.; c+=texture2D(tMore,vUv+vec2(cos(a+.785),sin(a+.785))*px*1.7).rgb; } gl_FragColor=vec4(texture2D(tMap,vUv).rgb+c/16.*.92,1.); }`);let r="uniform float focus,blur; float coc(float d){ return clamp((d-focus)/focus*blur,-1.,1.); }";this.lensBlur={focus:{value:20},blur:{value:0}},this.mBlur=t({...s,...this.lensBlur,tMap:{value:null},px:{value:new ee}},`${n}${r} varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
      void main(){ float me=abs(coc(deep(vUv))),w=1.; vec3 c=min(texture2D(tMap,vUv).rgb,vec3(9.)); float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283;
        for(int i=0;i<${this.q.blur||1};i++){ float r=sqrt((float(i)+.5)/${this.q.blur||1}.),t=float(i)*2.4+a; vec2 u=vUv+vec2(cos(t),sin(t))*r*px*11.; float s=coc(deep(u)),k=smoothstep(r-.25,r+.1,s<0.?abs(s):min(abs(s),max(me,.02)*1.4)); c+=min(texture2D(tMap,u).rgb,vec3(9.))*k; w+=k; }
        gl_FragColor=vec4(c/w,1.); }`),this.mLast=t({...s,...this.lensBlur,...Na,tMap:{value:this.whole.texture},tSoft:{value:this.soft.texture},tGlow:{value:this.glows[0][1].texture},glow:{value:1},dim:{value:0}},`${n}${r}${Pu} varying vec2 vUv; uniform sampler2D tMap,tSoft,tGlow; uniform float glow,dim;
      void main(){ vec3 c=texture2D(tMap,vUv).rgb; if(blur>0.){ c=mix(c,texture2D(tSoft,vUv).rgb,smoothstep(.05,.3,abs(coc(deep(vUv))))); }
        c+=texture2D(tGlow,vUv).rgb*glow*.3; vec2 q=vUv-.5; c*=1.-dot(q,q)*.62; c*=1.-dim; c=kitGrade(c);
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
        gl_FragColor=vec4(c,1.); gl_FragColor=sRGBTransferOETF(gl_FragColor); }`)}size(t,e,n=Math.min(devicePixelRatio||1,this.q.ratio)){if(t===this.w&&e===this.h&&n===this.ratio||(this.w=t,this.h=e,this.ratio=n,this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),!this.q.post))return;let s=Math.max(4,Math.floor(t*n)),r=Math.max(4,Math.floor(e*n));this.W=s,this.H=r,this.world.setSize(s,r),this.whole.setSize(s,r),this.soft.setSize(s>>1,r>>1),this.glows.forEach((a,o)=>a.forEach(l=>l.setSize(Math.max(2,s>>o+1),Math.max(2,r>>o+1))))}lend(t,e,n){let s=t.map(r=>[r,(r.x-e.x)**2+(r.z-e.z)**2]).sort((r,a)=>r[1]-a[1]).slice(0,this.pool.length);this.pool.forEach((r,a)=>{let o=s[a]?.[0];r.intensity=o?n*o.power:0,o&&(r.position.set(o.x,o.y,o.z),r.color.set(o.color||"#ffab55"))})}draw(){let{r:t}=this;if(t.info.reset(),!this.q.post){t.setRenderTarget(null),t.toneMappingExposure=Na.kExposure.value,t.clear(),t.render(this.scene,this.cam),t.render(this.after,this.cam),this.stats={calls:t.info.render.calls,triangles:t.info.render.triangles};return}this.lens.near.value=this.cam.near,this.lens.far.value=this.cam.far,t.setRenderTarget(this.world),t.clear(),t.render(this.scene,this.cam);let e=(s,r,a)=>{if(a)for(let o in a){let l=s.uniforms[o];l.value?.isVector2?l.value.set(...a[o]):l.value=a[o]}this.quad.material=s,t.setRenderTarget(r),t.render(this.flat,this.eye)};e(this.mShade,this.whole,{px:[1/this.W,1/this.H],reach:this.cam.projectionMatrix.elements[5]*.45}),tr.uUnder.value=this.world.texture,tr.uDeep.value=this.world.depthTexture,tr.uLens.value.set(this.cam.near,this.cam.far,1/this.W,1/this.H),t.setRenderTarget(this.whole),t.render(this.after,this.cam),this.stats={calls:t.info.render.calls,triangles:t.info.render.triangles};let n=this.whole.texture;this.glows.forEach(([s],r)=>{e(this.mBright,s,{tMap:n,px:[1/(this.W>>r),1/(this.H>>r)],first:r?0:1}),n=s.texture}),n=this.glows[4][0].texture;for(let s=3;s>=0;s--)e(this.mGrow,this.glows[s][1],{tMap:this.glows[s][0].texture,tMore:n,px:[1/(this.W>>s+2),1/(this.H>>s+2)]}),n=this.glows[s][1].texture;this.lensBlur.focus.value=this.focus,this.lensBlur.blur.value=this.blur,this.blur>0&&e(this.mBlur,this.soft,{tMap:this.whole.texture,px:[this.H/this.W/this.H,1/this.H].map(s=>s*(this.H/900))}),e(this.mLast,null,{glow:this.bloom})}},tr={uUnder:{value:null},uDeep:{value:null},uLens:{value:new le(1,260,0,0)}},xc="uniform sampler2D uUnder,uDeep; uniform vec4 uLens; float deepAt(vec2 u){ float z=texture2D(uDeep,u).r; return uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); }",gc="uniform vec3 uSky,uKey; ",fs={uSky:{value:new Mt},uKey:{value:new Mt},uKeyDir:{value:new H(0,1,0)}};function Du(i){return new Ne({uniforms:{...De,...tr,...fs,deepColor:{value:new Mt("#0c4a52")}},transparent:!0,depthWrite:!1,depthTest:!i.post,vertexShader:`varying vec3 vW; varying vec2 vP; varying float vZ; varying vec4 vC;
      void main(){ vec4 w=vec4(position,1.); 
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;
      #endif
      w=modelMatrix*w; vW=w.xyz; vP=uv; vec4 m=viewMatrix*w; vZ=-m.z; gl_Position=projectionMatrix*m; vC=gl_Position; }`,fragmentShader:`${i.post?xc:""}${gc} uniform vec3 uKeyDir,deepColor,uLampColor; uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform float uTime,uLit;
      varying vec3 vW; varying vec2 vP; varying float vZ; varying vec4 vC;
      vec2 slope(vec2 p,float t){ return (texture2D(uNoise,p*.31+vec2(t*.013,t*.02)).gb-.5)+(texture2D(uNoise,p*.74-vec2(t*.031,t*.012)).gb-.5)*.7; }
      void main(){
        float r=length(vP),ring=sin(r*26.-uTime*4.2)*exp(-r*2.6); vec2 s=slope(vW.xz,uTime)*.5+normalize(vP+1e-4)*ring*.16; vec3 n=normalize(vec3(-s.x,1.,-s.y)); vec3 e=normalize(cameraPosition-vW);
        float fres=.03+.97*pow(1.-max(dot(n,e),0.),5.);
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz+s*2.-uLampBox.xy)/uLampBox.zw).r,2.)*5.*uLit;
        vec3 h=normalize(uKeyDir+e); vec3 shine=uKey*pow(max(dot(n,h),0.),240.)*3.+lamp*(.12+fres);
        vec3 mirror=mix(uSky*.7,uSky*1.2,n.y)+shine;
        ${i.post?`vec2 uv=vC.xy/vC.w*.5+.5; float d=deepAt(uv); if(d<vZ-.02) discard; float way=d-vZ;
        vec2 bend=uv+s*clamp(way,0.,.8)*.16; float d2=deepAt(bend); if(d2<vZ){ bend=uv; d2=d; } way=d2-vZ;
        vec3 c=texture2D(uUnder,bend).rgb; vec3 pass=exp(-way*vec3(2.1,.62,.5)); c=c*pass+deepColor*(uKey*.10+uSky*.45+lamp*.35)*(1.-pass);
        c+=pow(max(0.,1.-abs(texture2D(uNoise,bend*0.+vW.xz*.9+s*.6+uTime*.02).r-.5)*9.),3.)*pass*(uKey*.10+lamp*.10);
        c=mix(c,mirror,clamp(fres,0.,.85))+shine*.5; float edge=1.-smoothstep(0.,.07,d-vZ); c+=edge*(uSky*.35+lamp*.25+uKey*.05);
        gl_FragColor=vec4(c,1.);`:`float way=1.-r*r*.75; vec3 c=deepColor*(uKey*.12+uSky*.6+lamp*.4); c=mix(c,mirror,clamp(fres*1.2+.05,0.,.85)); float edge=smoothstep(.93,1.,max(abs(vP.x)*0.+r,0.)); c+=edge*(uSky*.3+lamp*.2)+shine*.6;
        gl_FragColor=vec4(c,clamp(mix(.32,.82,way)+fres*.6+edge*.2,0.,.95));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>`}
      }`})}function Uu(i){return new Ne({uniforms:{...De,...tr,...fs,uSteam:{value:1}},transparent:!0,depthWrite:!1,depthTest:!i.post,side:i.post?Be:Vn,premultipliedAlpha:!0,blending:Kl,blendSrc:jl,blendDst:xr,vertexShader:i.post?"varying vec3 vL,vE,vW; varying vec4 vC; varying float vZ,vSeed; varying mat4 vI; void main(){ mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vL=position; vI=inverse(m); vE=(vI*vec4(cameraPosition,1.)).xyz; vW=m[3].xyz; vSeed=fract(m[3].x*3.7+m[3].z*1.9); vec4 v=viewMatrix*w; vZ=-v.z; gl_Position=projectionMatrix*v; vC=gl_Position; }":"varying vec2 vUv; varying vec3 vW; varying float vSeed; uniform float uTime; void main(){ vUv=uv; vec3 o=instanceMatrix[3].xyz; float k=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz); vSeed=fract(o.x*3.7+o.z*1.9+position.z*3.); vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]); vW=o; vec3 p=o+right*position.x*k*(1.+position.z*2.)+vec3(0.,(position.y+.5)*h,0.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:i.post?`${xc}${gc} uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uTime,uLit,uSteam; varying vec3 vL,vE,vW; varying vec4 vC; varying float vZ,vSeed; varying mat4 vI;
      float puff(vec3 p){ float h=p.y+.5; vec2 c=vec2(sin(h*5.+uTime*.9+vSeed*40.),cos(h*4.1-uTime*.7+vSeed*30.))*.13*h; float r=length(p.xz-c); float w=mix(.09,.36,h); float body=smoothstep(w,w*.15,r)*smoothstep(0.,.1,h)*(1.-smoothstep(.45,1.,h));
        float a=atan(p.z-c.y,p.x-c.x); float n=texture2D(uNoise,vec2(a*.16+vSeed,h*.55-uTime*.16)).r*.6+texture2D(uNoise,vec2(p.x*.9+vSeed+p.z*.6,h*1.1-uTime*.27)).a*.4; return body*smoothstep(.36,.72,n); }
      void main(){ vec3 d=vL-vE; float far=1.; vec3 inv=1./d,t0=(-.5-vE)*inv,t1=(.5-vE)*inv,mn=min(t0,t1); float a=max(max(mn.x,mn.y),max(mn.z,0.)); float z=deepAt(vC.xy/vC.w*.5+.5); float stop=min(1.,z/vZ); if(stop<=a) discard;
        float st=(stop-a)/${i.steps||1}.,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))),al=0.; float len=length(d)*0.+vZ*(1.-a); for(int i=0;i<${i.steps||1};i++){ float t=a+(float(i)+j)*st; al+=(1.-al)*(1.-exp(-puff(vE+d*t)*st*vZ*2.6)); }
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw).r,2.)*4.*uLit; vec3 c=uSky*.55+uKey*.2+lamp*.6+vec3(.02); al*=uSteam*.75; gl_FragColor=vec4(c*al,al); }`:`${gc} uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uTime,uLit,uSteam; varying vec2 vUv; varying vec3 vW; varying float vSeed;
      void main(){ float h=vUv.y; float x=(vUv.x-.5)*2.-sin(h*5.+uTime*.9+vSeed*40.)*.28*h; float w=mix(.22,.85,h); float al=smoothstep(w,0.,abs(x))*smoothstep(0.,.12,h)*(1.-smoothstep(.4,1.,h)); al*=smoothstep(.34,.75,texture2D(uNoise,vec2(x*.12+vSeed,h*.35-uTime*.12)).r*.6+texture2D(uNoise,vec2(x*.3+vSeed*3.,h*.7-uTime*.2)).a*.4)*.6*uSteam;
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw).r,2.)*4.*uLit; gl_FragColor=vec4(uSky*.55+uKey*.2+lamp*.6,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*al,al); }`})}function ku(i){if(i.post)return new as(1,1,1);let t=new Mn,e=[],n=[],s=[];for(let r=0;r<2;r++){let a=r*4;for(let[o,l]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])e.push(o*(r?.7:1),l,r*.2),n.push(o+.5,l+.5);s.push(a,a+1,a+2,a,a+2,a+3)}return t.setAttribute("position",new Ce(e,3)),t.setAttribute("uv",new Ce(n,2)),t.setIndex(s),t}function Nu(i){return new Ne({uniforms:{...De,...tr,uBig:{value:i.post?1:1.5}},transparent:!0,depthWrite:!1,depthTest:!i.post,blending:ua,toneMapped:!1,vertexShader:"attribute float iLit; attribute vec3 iTint; varying vec2 vUv; varying float vOn,vZ; varying vec3 vT; varying vec4 vC; uniform float uTime,uLit,uBig; void main(){ vUv=position.xy*2.; vec3 o=instanceMatrix[3].xyz; float k=length(instanceMatrix[0].xyz)*uBig; vOn=iLit*uLit*(.95+.05*sin(uTime*5.+o.x*7.)); vT=iTint; vec4 v=viewMatrix*vec4(o,1.); v.xy+=position.xy*k; vZ=-v.z; v.z+=.18; gl_Position=projectionMatrix*v; vC=gl_Position; }",fragmentShader:`${i.post?xc:""} varying vec2 vUv; varying float vOn,vZ; varying vec3 vT; varying vec4 vC;
      void main(){ float r=length(vUv); if(r>1.||vOn<.01) discard; float g=pow(1.-r,2.4)*${i.post?".34":".5"}+pow(max(0.,1.-r*3.),2.)*.5; ${i.post?"g*=smoothstep(-.35,.25,deepAt(vC.xy/vC.w*.5+.5)-vZ);":""} gl_FragColor=vec4(${i.post?"vT":"sqrt(vT)*.8"}*g*vOn,1.); }`})}function Fu(i,{top:t,middle:e,low:n,sun:s,power:r}){let a=new os,o=new Ne({side:Be,uniforms:{a:{value:new Mt(t)},b:{value:new Mt(e)},c:{value:new Mt(n)},s:{value:new Mt(s).multiplyScalar(r)}},vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b,c,s; void main(){ vec3 d=normalize(p); vec3 k=mix(b,a,smoothstep(0.,.7,d.y)); k=mix(k,c,smoothstep(.02,-.2,d.y)); float box=smoothstep(.3,.2,abs(d.x+.55))*smoothstep(.32,.2,abs(d.y-.55))*step(0.,d.z); k+=s*box; gl_FragColor=vec4(k,1.); }"});a.add(new ae(new zi(10,24,16),o));let l=new Ys(i),c=i.toneMapping;i.toneMapping=Gn;let h=l.fromScene(a,.03).texture;return i.toneMapping=c,l.dispose(),h}var Rt=(i,t=0,e=0)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},ve=(i,t,e)=>i+(t-i)*e,ge=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),se=(i,t,e)=>{let n=ge((e-i)/(t-i));return n*n*(3-2*n)},Ou=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Hi=new H,Vi=new H,A1=new rn,C1=new Le,R1=new H(1,1,1),I1=new H,Gt=Math.PI*2,zt=class i{static detail=1;constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.M=[],this.X=[],this.I=[],this.m=new ne,this.nm=new Zt,this.stack=[],this.seed=1,this.paint("smooth","#ffffff")}paint(t,e,{metal:n=0,rough:s=-1,glow:r=0,sway:a=0,ao:o=1}={}){if(!(t in wr))throw new Error("No surface called "+t);return this.s={layer:wr[t],color:new Mt(e),metal:n,rough:s,glow:r,sway:a,ao:o},this}place(t,e,n,s,{ry:r=0,rx:a=0,rz:o=0,k:l=1,kx:c=l,ky:h=l,kz:u=l}={}){return this.stack.push(this.m.clone()),this.m.multiply(new ne().compose(I1.set(t,e,n),C1.setFromEuler(A1.set(a,r,o,"YXZ")),R1.clone().set(c,h,u))),this.nm.getNormalMatrix(this.m),s(this),this.m=this.stack.pop(),this.nm.getNormalMatrix(this.m),this}put(t,e,n,s,r,a,o,l,c=1,h=-1,u){let p=this.s,f=u||p.color;return Hi.set(t,e,n).applyMatrix4(this.m),this.P.push(Hi.x,Hi.y,Hi.z),Vi.set(s,r,a).applyMatrix3(this.nm).normalize(),this.N.push(Vi.x,Vi.y,Vi.z),this.U.push(o,l),this.C.push(f.r,f.g,f.b),this.M.push(p.layer,p.metal,p.rough,p.glow),this.X.push(c*p.ao,h<0?p.sway:h),this.P.length/3-1}tri(t,e,n){this.I.push(t,e,n)}box(t,e,n,s,r,a,{bevel:o=Math.min(s,r,a)*.12,ry:l=0,rx:c=0,rz:h=0,ao:u=0,skip:p=""}={}){if(l||c||h)return this.place(t,e,n,b=>b.box(0,0,0,s,r,a,{bevel:o,ao:u,skip:p}),{ry:l,rx:c,rz:h});let f=i.detail<1&&Math.min(s,r,a)<.13?0:Math.min(o,s/2.01,r/2.01,a/2.01),x=s/2,v=a/2,m=this.seed++,d=Rt(m)*3,M=Rt(m,3)*3,_=this.s.layer===wr.plank,y=(b,g,w)=>{if(_){let k=Math.max(...w.map(Z=>Z[0]))-Math.min(...w.map(Z=>Z[0])),B=Math.max(...w.map(Z=>Z[1]))-Math.min(...w.map(Z=>Z[1]));k>B&&(w=w.map(Z=>[Z[1],Z[0]]))}let L=b.map((k,B)=>this.put(t+k[0],e+k[1],n+k[2],...g,w[B][0]+d,w[B][1]+M,1-u*(1-k[1]/r)));this.tri(L[0],L[1],L[2]),L[3]!==void 0&&this.tri(L[0],L[2],L[3])},R=[["z",[[-x+f,f,v],[x-f,f,v],[x-f,r-f,v],[-x+f,r-f,v]],[0,0,1],b=>[b[0],b[1]]],["Z",[[x-f,f,-v],[-x+f,f,-v],[-x+f,r-f,-v],[x-f,r-f,-v]],[0,0,-1],b=>[-b[0],b[1]]],["x",[[x,f,v-f],[x,f,-v+f],[x,r-f,-v+f],[x,r-f,v-f]],[1,0,0],b=>[-b[2],b[1]]],["X",[[-x,f,-v+f],[-x,f,v-f],[-x,r-f,v-f],[-x,r-f,-v+f]],[-1,0,0],b=>[b[2],b[1]]],["y",[[-x+f,r,v-f],[x-f,r,v-f],[x-f,r,-v+f],[-x+f,r,-v+f]],[0,1,0],b=>[b[0],-b[2]]],["Y",[[-x+f,0,-v+f],[x-f,0,-v+f],[x-f,0,v-f],[-x+f,0,v-f]],[0,-1,0],b=>[b[0],b[2]]]];for(let[b,g,w,L]of R)p.includes(b)||y(g,w,g.map(L));if(f<=0)return this;let C=Math.SQRT1_2,I=1/Math.sqrt(3),N=!p.includes("Y");for(let b of[-1,1])for(let g of[-1,1]){let w=[[b*x,f,g*(v-f)],[b*(x-f),f,g*v],[b*(x-f),r-f,g*v],[b*x,r-f,g*(v-f)]];b*g<0&&w.reverse(),y(w,[b*C,0,g*C],w.map(L=>[L[0]+L[2],L[1]]));for(let L of N?[0,1]:[1]){let k=L?r:0,B=L?r-f:f,Z=L?1:-1,$=[[b*x,B,g*(v-f)],[b*(x-f),k,g*(v-f)],[b*(x-f),B,g*v]];b*g*Z<0&&$.reverse(),y($,[b*I,Z*I,g*I],$.map(it=>[it[0],it[2]]))}}for(let b of N?[0,1]:[1]){let g=b?r:0,w=b?r-f:f,L=b?1:-1;for(let k of[-1,1]){let B=[[-x+f,w,k*v],[x-f,w,k*v],[x-f,g,k*(v-f)],[-x+f,g,k*(v-f)]];k*L<0&&B.reverse(),y(B,[0,L*C,k*C],B.map(Z=>[Z[0],Z[1]+Z[2]])),B=[[k*x,w,v-f],[k*x,w,-v+f],[k*(x-f),g,-v+f],[k*(x-f),g,v-f]],k*L<0&&B.reverse(),y(B,[k*C,L*C,0],B.map(Z=>[Z[2],Z[1]+Z[0]]))}}return this}turn(t,e,n,s,r=12,{from:a=0,to:o=Gt,hard:l=!1,ribs:c=0,ao:h=0}={}){i.detail<1&&r>6&&(r=r%8===0&&r<17?8:Math.max(6,Math.round(r*i.detail)));let u=[],p=Math.max(...s.map(d=>d[1]))||1,f=0,x=s.map((d,M)=>{let _=s[Math.max(0,M-1)],y=s[Math.min(s.length-1,M+1)],R=y[0]-_[0],C=y[1]-_[1],I=Math.hypot(R,C)||1;return[C/I,-R/I]}),v=(d,M)=>{let[_,y]=s[d],R=[];for(let C=0;C<=r;C++){let I=a+(o-a)*C/r,N=_*(1+c*Math.cos(I*8));R.push(this.put(t+Math.cos(I)*N,e+y,n+Math.sin(I)*N,Math.cos(I)*M[0],M[1],Math.sin(I)*M[0],I*Math.max(_,.08),f,1-h*(1-y/p)))}return R};for(let d=0;d<s.length;d++)d&&(f+=Math.hypot(s[d][0]-s[d-1][0],s[d][1]-s[d-1][1])),l||u.push(v(d,x[d]));let m=(d,M)=>{for(let _=0;_<r;_++)this.tri(d[_],M[_],M[_+1]),this.tri(d[_],M[_+1],d[_+1])};if(l){f=0;for(let d=1;d<s.length;d++){let M=s[d][0]-s[d-1][0],_=s[d][1]-s[d-1][1],y=Math.hypot(M,_)||1,R=[_/y,-M/y],C=v(d-1,R);f+=y,m(C,v(d,R))}}else for(let d=1;d<u.length;d++)m(u[d-1],u[d]);return this}post(t,e,n,s,r,a=8,o=s){return this.turn(t,e,n,[[s,0],[o,r],[0,r]],a,{hard:!0})}plate(t,e,n,s,r=0){let a=this.put(t,e+r,n,0,1,0,0,0),o=s.map(l=>this.put(t+l[0],e+r,n+l[1],0,1,0,l[0],l[1]));for(let l=0;l<s.length;l++)this.tri(a,o[(l+1)%s.length],o[l]);if(r)for(let l=0;l<s.length;l++){let c=s[l],h=s[(l+1)%s.length],u=h[0]-c[0],p=h[1]-c[1],f=Math.hypot(u,p)||1,x=p/f,v=-u/f,m=[this.put(t+c[0],e,n+c[1],x,0,v,0,0),this.put(t+h[0],e,n+h[1],x,0,v,f,0),this.put(t+h[0],e+r,n+h[1],x,0,v,f,r),this.put(t+c[0],e+r,n+c[1],x,0,v,0,r)];this.tri(m[0],m[1],m[2]),this.tri(m[0],m[2],m[3])}return this}floor(t,e,n,s,r=0,a=1,o){let l=Math.max(1,Math.round((n-t)/a)),c=Math.max(1,Math.round((s-e)/a)),h=[],u=o||(()=>r);for(let p=0;p<=c;p++)for(let f=0;f<=l;f++){let x=t+(n-t)*f/l,v=e+(s-e)*p/c,m=.2,d=o?u(x+m,v)-u(x-m,v):0,M=o?u(x,v+m)-u(x,v-m):0,_=Math.hypot(d,2*m,M);h.push(this.put(x,u(x,v),v,-d/_,2*m/_,-M/_,x,v))}for(let p=0;p<c;p++)for(let f=0;f<l;f++){let x=p*(l+1)+f;this.tri(h[x],h[x+l+1],h[x+l+2]),this.tri(h[x],h[x+l+2],h[x+1])}return this}sheet(t,e=8,n=4,{color:s,sway:r,two:a=!0,ao:o}={}){i.detail<1&&(e=Math.max(1,Math.round(e*i.detail)),n=Math.max(1,Math.round(n*i.detail)));let l=new H,c=new H,h=new H,u=.001,p=(x,v,m)=>m.set(...t(x,v)),f=x=>{let v=[],m=[0,0];for(let d=0;d<=n;d++)for(let M=0;M<=e;M++){let _=M/e,y=d/n;p(_,y,l),p(Math.min(1,_+u),y,c),p(Math.max(0,_-u),y,h);let R=c.clone().sub(h),C=R.length()/(Math.min(1,_+u)-Math.max(0,_-u));p(_,Math.min(1,y+u),c),p(_,Math.max(0,y-u),h);let I=c.clone().sub(h),N=I.length()/(Math.min(1,y+u)-Math.max(0,y-u)),b=R.cross(I);b.lengthSq()<1e-14&&b.set(0,1,0),b.normalize().multiplyScalar(x),m=[_*C,y*N],v.push(this.put(l.x+b.x*.004,l.y+b.y*.004,l.z+b.z*.004,b.x,b.y,b.z,m[0],m[1],o?o(_,y,x):1,r?r(_,y):-1,s&&s(_,y)))}for(let d=0;d<n;d++)for(let M=0;M<e;M++){let _=d*(e+1)+M,y=v[_],R=v[_+1],C=v[_+e+2],I=v[_+e+1];x>0?(this.tri(y,R,C),this.tri(y,C,I)):(this.tri(y,C,R),this.tri(y,I,C))}};return f(1),a&&f(-1),this}rope(t,e,n=5,s){i.detail<1&&(n=n>5?5:3);let r=t.map(f=>f.isVector3?f:new H(...f)),a=typeof e=="function"?e:()=>e,o=[],l=0,c=new H(0,1,0),h=new H,u=new H(1,0,0),p=new H;for(let f=0;f<r.length;f++){h.copy(r[Math.min(r.length-1,f+1)]).sub(r[Math.max(0,f-1)]).normalize(),f?u.addScaledVector(h,-u.dot(h)).normalize():u.copy(Math.abs(h.y)>.9?new H(1,0,0):c).cross(h).normalize(),p.copy(h).cross(u),f&&(l+=r[f].distanceTo(r[f-1]));let x=f/(r.length-1),v=a(x),m=[];for(let d=0;d<=n;d++){let M=d/n*Gt,_=Math.cos(M),y=Math.sin(M),R=u.x*_+p.x*y,C=u.y*_+p.y*y,I=u.z*_+p.z*y;m.push(this.put(r[f].x+R*v,r[f].y+C*v,r[f].z+I*v,R,C,I,d/n*v*Gt,l,1,s?s(x):-1))}o.push(m)}for(let f=1;f<o.length;f++)for(let x=0;x<n;x++){let[v,m]=[o[f-1],o[f]];this.tri(v[x],v[x+1],m[x+1]),this.tri(v[x],m[x+1],m[x])}return this}soft(t,e,n,s,{color:r,ao:a,uv:o=1,rough:l}={}){i.detail<1&&(s*=1.3);let c=Math.ceil((n[0]-e[0])/s)+1,h=Math.ceil((n[1]-e[1])/s)+1,u=Math.ceil((n[2]-e[2])/s)+1,p=new Float32Array(c*h*u),f=(M,_,y)=>M+c*(_+h*y),x=new Int32Array(c*h*u).fill(-1);for(let M=0;M<u;M++)for(let _=0;_<h;_++)for(let y=0;y<c;y++)p[f(y,_,M)]=t(e[0]+y*s,e[1]+_*s,e[2]+M*s);let v=s*.3,m=this.s.rough;for(let M=0;M<u-1;M++)for(let _=0;_<h-1;_++)for(let y=0;y<c-1;y++){let R=0,C=0,I=0,N=0,b=0;for(let Y=0;Y<8;Y++)p[f(y+(Y&1),_+(Y>>1&1),M+(Y>>2))]<0&&b++;if(!b||b===8)continue;for(let[Y,lt]of P1){let pt=p[f(y+(Y&1),_+(Y>>1&1),M+(Y>>2))],wt=p[f(y+(lt&1),_+(lt>>1&1),M+(lt>>2))];if(pt<0==wt<0)continue;let Vt=pt/(pt-wt);R++,C+=ve(Y&1,lt&1,Vt),I+=ve(Y>>1&1,lt>>1&1,Vt),N+=ve(Y>>2,lt>>2,Vt)}let g=e[0]+(y+C/R)*s,w=e[1]+(_+I/R)*s,L=e[2]+(M+N/R)*s,k=t(g+v,w,L)-t(g-v,w,L),B=t(g,w+v,L)-t(g,w-v,L),Z=t(g,w,L+v)-t(g,w,L-v),$=Math.hypot(k,B,Z)||1;k/=$,B/=$,Z/=$;let it=Math.abs(B)>.6;l&&(this.s.rough=l(g,w,L)),x[f(y,_,M)]=this.put(g,w,L,k,B,Z,(it?g:Math.abs(k)>Math.abs(Z)?L:g)*o,(it?L:w)*o,a?a(g,w,L,k,B,Z):1,-1,r&&r(g,w,L,k,B,Z))}this.s.rough=m;let d=(M,_,y,R,C)=>{M<0||_<0||y<0||R<0||(C?(this.tri(M,_,y),this.tri(M,y,R)):(this.tri(M,y,_),this.tri(M,R,y)))};for(let M=1;M<u-1;M++)for(let _=1;_<h-1;_++)for(let y=1;y<c-1;y++){let R=p[f(y,_,M)]<0;R!==p[f(y+1,_,M)]<0&&d(x[f(y,_-1,M-1)],x[f(y,_,M-1)],x[f(y,_,M)],x[f(y,_-1,M)],R),R!==p[f(y,_+1,M)]<0&&d(x[f(y-1,_,M-1)],x[f(y-1,_,M)],x[f(y,_,M)],x[f(y,_,M-1)],R),R!==p[f(y,_,M+1)]<0&&d(x[f(y-1,_-1,M)],x[f(y,_-1,M)],x[f(y,_,M)],x[f(y-1,_,M)],R)}return this}add(t,e=0,n=0,s=0,r={}){return this.place(e,n,s,()=>{let a=this.P.length/3,o=t.P.length/3,l=this.nm;for(let h=0;h<o;h++)Hi.set(t.P[h*3],t.P[h*3+1],t.P[h*3+2]).applyMatrix4(this.m),this.P.push(Hi.x,Hi.y,Hi.z),Vi.set(t.N[h*3],t.N[h*3+1],t.N[h*3+2]).applyMatrix3(l).normalize(),this.N.push(Vi.x,Vi.y,Vi.z);let c=r.tint?new Mt(r.tint):null;for(let h=0;h<o;h++)this.U.push(t.U[h*2]+(r.shift||0),t.U[h*2+1]),this.C.push(t.C[h*3]*(c?c.r:1),t.C[h*3+1]*(c?c.g:1),t.C[h*3+2]*(c?c.b:1)),this.M.push(t.M[h*4],t.M[h*4+1],t.M[h*4+2],t.M[h*4+3]),this.X.push(t.X[h*2],t.X[h*2+1]);for(let h of t.I)this.I.push(h+a)},r)}get triangles(){return this.I.length/3}geometry(){let t=new Mn;return t.setAttribute("position",new Ce(this.P,3)),t.setAttribute("normal",new Ce(this.N,3)),t.setAttribute("uv",new Ce(this.U,2)),t.setAttribute("color",new Ce(this.C,3)),t.setAttribute("aM",new Ce(this.M,4)),t.setAttribute("aX",new Ce(this.X,2)),t.setIndex(this.I),t.computeBoundingSphere(),t.computeBoundingBox(),t}},P1=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];var je=(i,t,e,n,s,r)=>{let a=Math.hypot(i/n,t/s,e/r);return(a-1)*Math.min(n,s,r)*(a<1?1:.85)},Fe=(i,t,e,n,s,r,a=r)=>{let o=i-n[0],l=t-n[1],c=e-n[2],h=s[0]-n[0],u=s[1]-n[1],p=s[2]-n[2],f=ge((o*h+l*u+c*p)/(h*h+u*u+p*p));return Math.hypot(o-h*f,l-u*f,c-p*f)-ve(r,a,f)},be=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Ue=(i,t=i*.72,e=8,n=0)=>Array.from({length:e*2},(s,r)=>{let a=n+r/(e*2)*Gt,o=r%2?t:i;return[Math.cos(a)*o,Math.sin(a)*o]});var F={sand:"#bda484",lime:"#d6c6a8",timber:"#7a4d2a",dark:"#4c2f1b",pale:"#b0834f",brass:"#d6a24a",emerald:"#1d7f5d",teal:"#1b6470",blue:"#274f7d",brick:"#a24a2f",cream:"#f0e2c2",gold:"#dd9a2c",red:"#a8352a",clay:"#b26a42",leaf:"#4d7a35",olive:"#74834e",glass:"#ffcf85",paper:"#ffe2ae",soil:"#4a3120",rope:"#a98a58",iron:"#33302c"},ce=()=>zt.detail<1,fn=i=>new zt().paint("smooth",i).s.color,Pn=(i,t,e,n,s=1,{hang:r=!0,glass:a=F.glass,lit:o=5}={})=>i.place(t,e,n,()=>{i.paint("brass",F.brass,{metal:1}),i.turn(0,0,0,ce()?[[.13,0],[.13,.04],[.1,.055]]:[[.05,0],[.13,.01],[.13,.04],[.105,.055]],8,{hard:!0}),i.turn(0,.3,0,ce()?[[.115,0],[.145,.02],[.085,.1],[.02,.17],[0,.215]]:[[.115,0],[.145,.012],[.14,.03],[.085,.1],[.035,.15],[.02,.17],[.03,.19],[0,.215]],8,{hard:!0});for(let l=0;l<8;l+=ce()?2:1){let c=l/8*Gt+Gt/16;i.box(Math.cos(c)*.108,.045,Math.sin(c)*.108,.014,.265,.014,{bevel:0,ry:-c,skip:"yY"})}if(!ce())for(let l of[.12,.225])i.turn(0,l,0,[[.112,0],[.112,.012]],8,{hard:!0});r&&!ce()&&i.rope([[0,.5,0],[.028,.53,0],[0,.56,0],[-.028,.53,0],[0,.5,0]],.007,4),i.paint("smooth",a,{glow:o,rough:.3}).turn(0,.05,0,ce()?[[.095,0],[.095,.25]]:[[.092,0],[.098,.125],[.092,.25]],8,{hard:!0})},{k:s}),Er=(i,t,e,n,s,r,{drop:a=.34,front:o=.5,stripes:l=8}={})=>{let c=fn(s),h=fn(r);i.paint("cloth",s);let u=l*2,p=f=>Math.floor(Math.min(.999,f)*l)%2?h:c;for(let f=0;f<l;f++){let x=f/l,v=(f+1)/l,m=p((f+.5)/l),d=M=>(ve(x,v,M)-.5)*t;i.sheet((M,_)=>{let y=Math.sin(_*Math.PI)*.05+Math.sin(ve(x,v,M)*Math.PI*3)*.012;return[d(M),n-_*a-y,-e/2+_*(e/2+o)]},2,6,{color:()=>m,sway:(M,_)=>.15*_}),i.sheet((M,_)=>{let y=Math.sin(M*Math.PI);return[d(M),n-a-_*(.09+.075*y),o+.012+.02*_]},4,2,{color:(M,_)=>m,sway:(M,_)=>.25+.6*_})}},on=(i,t,e,n,s,r,a,o,l=F.timber,c={})=>{i.paint("plank",l);for(let h=0;h<o;h++)i.box(t-s/2+s*(h+.5)/o,e,n,s/o-.012,r*(.985+Rt(h,s)*.03),a,{bevel:.008,...c})},yi=(i,t,e,n,s,r=F.pale)=>i.place(t,0,e,()=>{i.paint("plank",r);for(let a=0;a<3;a++)for(let o of[-1,1])i.box(0,.02+a*.085,o*.16,.42,.07,.018,{bevel:.005}),i.box(o*.2,.02+a*.085,0,.018,.07,.32,{bevel:.005});i.paint("plank",F.dark).box(0,.015,0,.4,.02,.31,{bevel:0})},{k:n,ry:s}),vc=(i,t,e,n,s,r,a)=>{zt.detail<1&&(r=Math.round(r*.6));for(let o=0;o<r;o++){let l=o*2.4,c=Math.sqrt((o+.4)/r),h=(1-c*c)*s*.62;a(t+Math.cos(l)*c*s,e+h,n+Math.sin(l)*c*s,o)}},Tr=(i,t,e,n=1,s=F.clay)=>{i.paint("plaster",s,{rough:.8}).turn(t,0,e,[[.13,0],[.2,.02],[.235,.16],[.225,.29],[.25,.31],[.25,.36],[.215,.37],[.2,.31]].map(([r,a])=>[r*n,a*n]),14),i.paint("earth",F.soil).turn(t,0,e,[[.21*n,.315*n],[0,.33*n]],12)},In=(i,t,e,n,s,r,a,o,{size:l=.12,core:c=.66,seed:h=1,sway:u=.7,fruit:p}={})=>{a=Math.round(a*1.7),zt.detail<1&&(a=Math.round(a*.3),l*=1.6);let f=fn(o),x=f.clone().multiplyScalar(.55),v=f.clone();i.paint("skin",o,{sway:u*.6,ao:.6,rough:.95}).soft((m,d,M)=>je(m-t,d-e,M-n,s*c,r*c,s*c)+s*.12*Math.sin(m*9+h)*Math.sin(d*8)*Math.sin(M*9),[t-s,e-r,n-s],[t+s,e+r,n+s],s*.3,{color:()=>x}),i.paint("skin",o,{sway:u,rough:.62});for(let m=0;m<a;m++){let d=1-2*(m+.5)/a,M=m*2.39996+h,_=Math.sqrt(1-d*d),y=.7+Rt(m,h)*.4,R=Math.cos(M)*_,C=Math.sin(M)*_,I=t+R*s*y,N=e+d*r*y,b=n+C*s*y,g=l*(.7+Rt(m,4)*.6),w=Rt(m,9)*Gt;v.copy(f).multiplyScalar((.5+.34*(d*.5+.5)+Rt(m,2)*.34)*se(.55,1.05,y+.12));let L=Math.cos(w)*.8,k=.35+Rt(m,6)*.5,B=Math.sin(w)*.8,Z=v,$=.62+.38*se(-.6,.6,d),it=[[0,0],[-.32,.45],[0,1],[.32,.45]].map(([Y,lt])=>i.put(I+(L*lt+-B*Y)*g,N+(k*lt-.12*Math.abs(Y))*g,b+(B*lt+L*Y)*g,R+L*.3,d+.45,C+B*.3,Y,lt,$,-1,Z));if(i.tri(it[0],it[1],it[2]),i.tri(it[0],it[2],it[3]),i.tri(it[0],it[2],it[1]),i.tri(it[0],it[3],it[2]),p&&m%p.every===0){if(i.paint("skin",p.color,{sway:u*.6,rough:.45}),p.rose){let Y=fn(p.color);for(let lt=0;lt<3;lt++)i.s.color=Y.clone().multiplyScalar(.7+lt*.3),i.place(I,N+lt*p.r*.22,b,()=>i.turn(0,0,0,[[p.r*.3,0],[p.r*(1.05-lt*.28),p.r*.55],[p.r*(.75-lt*.24),p.r*.42],[0,p.r*.3]],7),{rx:C*.6,rz:-R*.6,ry:lt})}else i.turn(I,N-.03,b,[[0,-p.r],[p.r*.8,-p.r*.6],[p.r,0],[p.r*.75,p.r*.65],[0,p.r]],6);i.paint("skin",o,{sway:u,rough:.62})}}},zu=(i,t,e,n,s,r)=>{i.paint("smooth","#e9f3ef",{rough:.2});for(let a=0;a<s;a++){let o=a/s*Gt;i.turn(t+Math.cos(o)*r,e,n+Math.sin(o)*r,[[.02,0],[.026,.05],[.022,.05],[.016,.01]],7)}},Oa=(i,t,e=.02)=>i.paint("brass",F.brass,{metal:1,rough:.3}).turn(0,0,0,[[t*.85,0],[t,e*1.4],[t*.97,e*1.7],[t*.8,e*.7],[0,e*.7]],18),D1=(i,t,e,n,s,r=F.cream)=>i.paint("smooth",r,{rough:.35}).turn(t,e,n,[[s*.45,0],[s*.5,s*.1],[s*.95,s*.6],[s,s*.72],[s*.9,s*.66],[s*.3,s*.2],[0,s*.18]],12),yc=[],Ge=(i,t,e,n,s)=>yc.push({tray:i,id:t,name:e,size:[1,1],layer:"stand",slots:[],lamps:[],open:[],tall:1,...n,make:s});Ge("walls","sandstone","Sandstone paving",{layer:"ground",tall:.05},i=>{for(let[t,e,n,s]of[[-.25,-.27,.48,.44],[.25,-.17,.48,.64],[-.17,.23,.64,.52],[.33,.33,.32,.32]])i.paint("plaster",F.sand,{rough:.82}).box(t,-.02,e,n,.062+Rt(t,e)*.008,s,{bevel:.016,skip:"Y"})});Ge("walls","startile","Star tiles",{layer:"ground",tall:.05},i=>{if(i.paint("plaster",F.lime,{rough:.6}).box(0,-.02,0,.985,.058,.985,{bevel:.01,skip:"Y"}),ce()){for(let t of[-.25,.25])for(let e of[-.25,.25])i.paint("smooth",F.teal,{rough:.28}).plate(t,.044,e,Ue(.225,.166,8,Gt/16)),i.paint("smooth",F.gold,{rough:.3}).plate(t,.05,e,Ue(.12,.08,4,Gt/8));i.paint("smooth",F.emerald,{rough:.28}).plate(0,.044,0,[[.12,0],[0,.12],[-.12,0],[0,-.12]]);return}for(let t of[-.25,.25])for(let e of[-.25,.25])i.paint("smooth",F.teal,{rough:.28}).plate(t,.038,e,Ue(.225,.166,8,Gt/16),.006),i.paint("smooth",F.cream,{rough:.32}).plate(t,.044,e,Ue(.125,.092,8,Gt/16),.004),i.paint("smooth",F.gold,{rough:.3}).plate(t,.048,e,Ue(.06,.045,8,Gt/16),.003);i.paint("smooth",F.emerald,{rough:.28}).plate(0,.038,0,[[.12,0],[0,.12],[-.12,0],[0,-.12]],.006);for(let[t,e]of[[-.49,0],[.49,0],[0,-.49],[0,.49]])i.plate(t,.038,e,t?[[-Math.sign(t)*.115,0],[0,.115],[0,-.115]].sort((n,s)=>Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0])):[[.115,0],[0,-Math.sign(e)*.115],[-.115,0]].sort((n,s)=>Math.atan2(n[1],n[0])-Math.atan2(s[1],s[0])),.005)});Ge("walls","brickpath","Brick path",{layer:"ground",tall:.05},i=>{i.paint("earth",F.soil).box(0,-.02,0,.99,.045,.99,{bevel:0,skip:"Y"}),i.paint("plaster",F.brick,{rough:.85});let t=.5,e=1/6;for(let n=0;n<6;n++)for(let[s,r]of n%2?[[-.25,t],[.25,t]]:[[-.375,t/2],[0,t],[.375,t/2]])i.box(s,-.01,(n-2.5)*e,r-.016,.055+Rt(n,s+2)*.01,e-.016,{bevel:.009,skip:"Y"})});Ge("walls","deck","Wooden floor",{layer:"ground",tall:.09},i=>{on(i,0,.03,0,.99,.045,.98,6,F.pale),i.paint("plank",F.dark);for(let t of[-.4,0,.4])i.box(0,-.02,t,.97,.055,.07,{bevel:0})});Ge("walls","rug","Woven rug",{layer:"rug",size:[2,1],tall:.03},i=>{let t=ce()?0:.001,e=(n,s,r,a,o,l)=>{i.paint("pile",o),i.sheet((c,h)=>[ve(n,s,c),l+.004*Math.sin(c*9+h*5),ve(a,r,h)],6,3,{two:!1})};i.paint("pile",F.red).box(0,0,0,1.8,.018,.86,{bevel:.006,skip:"yY"}),e(-.9,.9,-.43,.43,F.red,.018),e(-.82,.82,-.35,.35,"#132f45",.0235),e(-.77,.77,-.3,.3,F.red,.029);for(let n of[-.5,0,.5])i.paint("pile",F.gold).plate(n,.0345,0,Ue(.2,.14,8),t),i.paint("pile","#132f45").plate(n,.037,0,Ue(.12,.085,8),t),i.paint("pile",F.cream).plate(n,.0395,0,Ue(.055,.04,8),t);i.paint("cloth",F.cream,{sway:.1});for(let n of[-1,1])for(let s=0;s<17;s+=ce()?2:1)i.box(n*.935,.004,-.4+s*.05,.075,.008,ce()?.03:.017,{bevel:0,skip:"Y"})});var _c=(i,t,e,n)=>{i.paint("plaster",F.lime,{rough:.85});let s=Math.round(t/.5);for(let r=0;r<s;r++)i.box(-t/2+(r+.5)*t/s,e,0,t/s-.012,.09,n,{bevel:.02})};Ge("walls","lowwall","Low wall",{tall:.62},i=>{i.paint("cutstone",F.sand).box(0,0,0,1,.5,.3,{bevel:.015,ao:.4}),_c(i,1.02,.5,.38)});Ge("walls","wall","Window wall",{tall:2.3},i=>{i.paint("cutstone",F.sand),i.box(-.38,0,0,.24,2.1,.32,{bevel:.014,ao:.35}),i.box(.38,0,0,.24,2.1,.32,{bevel:.014,ao:.35}),i.box(0,0,0,.54,.85,.32,{bevel:.014,ao:.35}),i.box(0,1.62,0,.54,.48,.32,{bevel:.014}),i.paint("plank",F.dark),i.box(0,.83,0,.6,.05,.4,{bevel:.01}),i.box(0,1.58,0,.6,.06,.38,{bevel:.01});for(let t=0;t<6;t++)i.box(-.215+t*.086,.86,0,.018,.74,.03,{bevel:0}),i.box(0,.92+t*.125,0,.52,.018,.034,{bevel:0});_c(i,1.04,2.1,.4)});var U1=(i,t,e,n,s,r=16)=>{for(let a=0;a<r;a++){let o=(a+.5)/r,l=o<.5?-1:1,c=l<0?o*2:(1-o)*2,h=c*1.32,u=n*1.28,p=l*(u-n),f=p*-1+l*Math.cos(h)*u*1,x=Math.sin(h)*u;i.box(f*1,e+x-.1,0,.17,.215,s,{rz:l*(h-.06)*1,bevel:.014})}};Ge("walls","arch","Archway",{size:[3,1],tall:3.1,open:[[1,0]]},i=>{for(let t of[-1,1])i.paint("cutstone",F.sand).box(t,0,0,.62,1.72,.52,{bevel:.018,ao:.3}),i.paint("plaster",F.lime).box(t,1.72,0,.72,.1,.6,{bevel:.02}),i.box(t,0,0,.7,.16,.6,{bevel:.02}),i.paint("cutstone",F.sand).box(t*1.08,1.82,0,.46,.94,.46,{bevel:.014});i.paint("plaster",F.lime),U1(i,3,1.82,.74,.54),i.paint("cutstone",F.sand);for(let t=0;t<9;t++){let e=-.8+t*.2,n=Math.abs(e)/.86,s=.86*Math.sqrt(Math.max(0,1-n**1.7));i.box(e,1.86+s*.97,0,.2,.9-s*.97,.44,{bevel:0})}_c(i,2.66,2.76,.6);for(let t=-2;t<=2;t++)i.paint("smooth",t%2?F.emerald:F.teal,{rough:.3}),i.place(t*.42,2.98-.12,0,()=>{},{});i.paint("cutstone",F.sand);for(let t=-2;t<=2;t++)i.box(t*.56,2.85,0,.26,.24,.4,{bevel:.03})});var Mc=(i,t,e)=>n=>{n.paint("plank",F.dark);for(let s of[-.94,.94])n.box(s,0,-.4,.075,1.95,.075,{bevel:.01}),n.box(s,0,.36,.075,1.68,.075,{bevel:.01}),n.box(s,1.5,-.02,.05,.05,.8,{bevel:0,rx:0});n.box(0,1.92,-.4,1.95,.06,.06,{bevel:.01}),n.box(0,1.6,.36,1.95,.05,.05,{bevel:.01}),on(n,0,0,.3,1.8,.72,.045,9,F.timber,{ao:.45}),n.paint("plank",F.timber).box(-.9,0,0,.045,.72,.6,{bevel:.008,ao:.4}).box(.9,0,0,.045,.72,.6,{bevel:.008,ao:.4}),n.paint("plank",F.pale);for(let s=0;s<4;s++)n.box(0,.72,-.24+s*.17,1.92,.05,.16,{bevel:.01});n.paint("cloth",e,{sway:0}),n.sheet((s,r)=>[(s-.5)*1.5,.775-r*.02-(r>.35?(r-.35)*.72:0),.1+Math.min(r,.35)*.76+(r>.35?.012*Math.sin(s*22):0)],20,8,{sway:(s,r)=>r>.5?.15*r:0}),n.paint("cloth",F.gold),n.sheet((s,r)=>[(s-.5)*1.5,.335-r*.05+.012*Math.sin(s*60)*r,.372+.012*Math.sin(s*22)],ce()?10:24,1,{sway:()=>.15}),Er(n,2.06,.94,2,i,t,{drop:.36,front:.56,stripes:9}),yi(n,-.62,-.05,.9,.05),yi(n,.55,-.05,.9,-.08),Pn(n,.78,1.22,.42,.62)},bc=[[-.6,.78,-.02],[0,.78,-.02],[.6,.78,-.02]],wc=[[.78,1.38,.42,.55]];Ge("stalls","stallred","Red stall",{size:[2,1],slots:bc,lamps:wc,tall:2.1},Mc(F.red,F.cream,F.cream));Ge("stalls","stallgreen","Emerald stall",{size:[2,1],slots:bc,lamps:wc,tall:2.1},Mc(F.emerald,F.cream,"#17465a"));Ge("stalls","stallgold","Golden stall",{size:[2,1],slots:bc,lamps:wc,tall:2.1},Mc(F.gold,"#17465a",F.red));var k1=(i,t,e,n=.3)=>i.place(t,n,e,()=>{i.paint("plank",F.dark);for(let s=0;s<12;s++){let r=s/12*Gt;i.place(0,0,0,()=>i.box(n-.03,-.085*(n/.3),0,.055,.17*(n/.3),.06,{bevel:.006}),{rz:r})}i.paint("plank",F.pale);for(let s=0;s<8;s++){let r=s/8*Gt;i.place(0,0,0,()=>i.box(0,.03,0,.026,n-.08,.026,{bevel:0}),{rz:r})}i.paint("brass",F.iron,{metal:.8,rough:.5}).box(0,-.05,0,.1,.1,.11,{bevel:.02})}),Sc=i=>{on(i,0,.42,0,1.5,.04,.72,8,F.timber),i.paint("plank",F.dark);for(let t of[-.35,.35])i.box(0,.44,t,1.5,.16,.035,{bevel:.008});i.box(-.74,.44,0,.035,.16,.7,{bevel:.008}),i.box(.74,.44,0,.035,.16,.7,{bevel:.008});for(let t of[-.41,.41])k1(i,-.18,t,.32)};Ge("stalls","cart","Hand cart",{size:[2,1],slots:[[-.42,.46,0],[.3,.46,0]],tall:.9},i=>{Sc(i),i.paint("plank",F.pale);for(let t of[-.26,.26])i.rope([[.7,.43,t],[.86,.46,t],[.98,.52,t]],.024,6);i.box(.62,0,-.22,.05,.43,.05,{bevel:.006}),i.box(.62,0,.22,.05,.43,.05,{bevel:.006})});Ge("stalls","table","Long table",{size:[2,1],slots:[[-.62,.47,0],[0,.47,0],[.62,.47,0]],tall:.5},i=>{i.paint("plank",F.timber);for(let t=0;t<4;t++)i.box(0,.4,-.24+t*.16,1.98,.045,.152,{bevel:.009});i.paint("plank",F.dark);for(let t of[-.78,.78]){for(let e of[-.22,.22])i.box(t,0,e,.075,.4,.075,{bevel:.01});i.box(t,.13,0,.045,.05,.4,{bevel:0})}i.box(0,.13,0,1.55,.05,.045,{bevel:0}),i.paint("cloth",F.cream),i.sheet((t,e)=>{let n=(e-.5)*.42;return[(t-.5)*1.99,.449+.002*Math.sin(t*30),-n]},16,2,{two:!1}),i.paint("cloth",F.emerald);for(let t of[-.17,.17])i.sheet((e,n)=>[(e-.5)*1.99,.4515,t-(n-.5)*.03],16,1,{two:!1})});Ge("stalls","bench","Bench",{seats:[[0,.3,0]],tall:.4},i=>{i.paint("plank",F.pale);for(let t of[-.13,0,.13])i.box(0,.3,t,.92,.04,.12,{bevel:.008});i.paint("plank",F.dark);for(let t of[-.36,.36])i.box(t,0,0,.06,.3,.36,{bevel:.01});i.box(0,.12,0,.7,.04,.04,{bevel:0})});Ge("stalls","cushions","Floor cushions",{seats:[[0,.16,0]],tall:.3},i=>{let t=(e,n,s,r,a,o,l,c,h=0)=>i.place(e,n,s,()=>{i.paint("cloth",l).soft((u,p,f)=>{let v=(Math.abs(u/r)**3.2+Math.abs(f/o)**3.2)**.3125;return Math.hypot(Math.max(0,v-.72)*r*1.15,p/(a/.09)*1)*1+Math.max(0,v-1)*r-.088*Math.sqrt(Math.max(0,1.02-v*v*.72))},[-r-.05,-a-.04,-o-.05],[r+.05,a+.04,o+.05],ce()?.075:.042)},{ry:c,rx:h});t(0,.095,.05,.38,.09,.36,F.red,0),t(-.02,.3,-.3,.3,.08,.2,F.gold,.05,1.25),i.paint("cloth",F.cream);for(let e of[-.36,.36])for(let n of[-.28,.38])i.box(e,.06,n,.03,.05,.03,{bevel:.01})});Ge("stalls","shade","Shade cloth",{layer:"over",size:[2,2],shade:!0,tall:2.3},i=>{i.paint("plank",F.dark);for(let n of[-.93,.93])for(let s of[-.93,.93])i.post(n,0,s,.032,s<0?2.25:1.95,7,.026),i.paint("brass",F.brass,{metal:1}).turn(n,s<0?2.25:1.95,s,[[.035,0],[.045,.03],[0,.09]],8),i.paint("plank",F.dark);let t=fn(F.cream),e=fn(F.teal);i.paint("cloth",F.cream).sheet((n,s)=>{let r=(n-.5)*2,a=(.5-s)*2;return[r*.95,ve(1.93,2.23,s)-.2*(1-r*r)*(1-a*a)-.05*(1-r*r)-.05*(1-a*a),a*.95]},16,16,{color:(n,s)=>Math.min(n,1-n,s,1-s)<.09?e:t,sway:(n,s)=>.7*Math.sin(n*3.14)*Math.sin(s*3.14)})});var Gi=(i,t,e,n)=>Ge("food",i,t,{layer:"top",tall:.25,food:!0,...e},n);Gi("dates","Dates",{feeds:4},i=>{i.paint("wicker","#b98b4e").turn(0,0,0,[[.14,0],[.2,.03],[.235,.1],[.245,.11],[.225,.11],[.19,.05]],16),i.paint("skin","#2f1409").turn(0,0,0,[[.2,.07],[.12,.15],[0,.18]],12),i.paint("skin","#5b2712",{rough:.28}),vc(i,0,.082,0,.2,ce()?40:58,(t,e,n,s)=>i.place(t,e,n,()=>i.turn(0,-.03,0,ce()?[[0,0],[.022,.018],[.019,.045],[0,.06]]:[[0,0],[.017,.012],[.02,.03],[.016,.05],[0,.06]],ce()?5:6),{rx:1.3+Rt(s)*.5,ry:Rt(s,3)*6}))});Gi("bread","Bread",{feeds:4},i=>{i.paint("cloth",F.cream).sheet((n,s)=>[(n-.5)*.5,.01+.012*Math.sin(n*17)*Math.sin(s*11),(.5-s)*.44],10,8,{two:!1});let t=fn("#d19a52"),e=fn("#8a4c1c");for(let n=0;n<6;n++)i.paint("skin","#c98f4e",{rough:.8}).place(Rt(n,1)*.06-.03+(n%2?.03:-.03),.015+n*.03,Rt(n,2)*.05-.02,()=>i.turn(0,0,0,[[.12,0],[.185,.008],[.195,.022],[.17,.034],[.08,.038],[0,.036]],16),{ry:n,rx:.05*(Rt(n,6)-.5)});i.paint("skin","#8a4c1c");for(let n=0;n<9;n++)i.plate(Math.cos(n*2.4)*.05*Math.sqrt(n)+.02,.2045-Math.sqrt(n)*.0012,Math.sin(n*2.4)*.05*Math.sqrt(n),Ue(.018,.014,4,n))});Gi("soup","Pot of soup",{feeds:4,steam:[0,.3,0,.5,.95],tall:.35},i=>{i.paint("brass","#c0703a",{metal:1,rough:.36}).turn(0,0,0,[[.12,0],[.19,.03],[.215,.12],[.2,.21],[.215,.23],[.205,.235],[.185,.215]],18);for(let t of[-1,1])i.rope([[t*.205,.15,-.05],[t*.255,.165,-.03],[t*.255,.165,.03],[t*.205,.15,.05]],.011,5);i.paint("smooth","#c8671d",{rough:.16}).turn(0,0,0,[[.195,.19],[0,.194]],16),i.paint("skin","#5f8f3a");for(let t=0;t<7;t++)i.plate(Math.cos(t*2.4)*.06*Math.sqrt(t),.197,Math.sin(t*2.4)*.06*Math.sqrt(t),Ue(.016,.008,3,t));i.paint("plank",F.pale).rope([[.05,.2,.02],[.13,.3,.06],[.2,.4,.09]],.011,5);for(let[t,e]of[[-.24,.17],[.23,.19]])D1(i,t,0,e,.075)});Gi("samosas","Samosas",{feeds:4},i=>{Oa(i,.24),i.paint("skin","#cf8a34",{rough:.45}),vc(i,0,.03,0,.17,15,(t,e,n,s)=>i.place(t,e,n,()=>{let r=[[.062,0,.036],[-.062,0,.036],[0,0,-.072]],a=[0,.062,0],o=(l,c,h)=>{let u=c[0]-l[0],p=c[1]-l[1],f=c[2]-l[2],x=h[0]-l[0],v=h[1]-l[1],m=h[2]-l[2],d=p*m-f*v,M=f*x-u*m,_=u*v-p*x;i.tri(i.put(...l,d,M,_,l[0],l[2]),i.put(...c,d,M,_,c[0],c[2]),i.put(...h,d,M,_,h[0],h[2]))};o(r[1],r[0],a),o(r[0],r[2],a),o(r[2],r[1],a)},{ry:Rt(s)*6,rx:(Rt(s,2)-.5)*.7,k:1.05}))});Gi("fruit","Fruit",{feeds:4},i=>{i.paint("wicker","#a87a42").turn(0,0,0,[[.14,0],[.21,.04],[.24,.1],[.225,.105],[.18,.05]],16);let t=[["#d9822b",.05],["#b3271e",.053],["#d8b23a",.046],["#7d9a34",.05]];vc(i,0,.09,0,.17,17,(e,n,s,r)=>{let[a,o]=t[r*7%4];i.paint("skin",a,{rough:.4}).turn(e,n,s,[[0,-o],[o*.72,-o*.7],[o,0],[o*.75,o*.66],[o*.2,o*.94],[0,o*.86]],9)})});Gi("water","Water and cups",{feeds:4,tall:.42},i=>{Oa(i,.25),i.paint("smooth","#2f8c9a",{rough:.16}).turn(0,.02,0,[[.06,0],[.105,.03],[.115,.12],[.07,.21],[.045,.27],[.06,.31],[.05,.305],[.035,.27]],14),i.rope([[.06,.28,0],[.13,.27,0],[.14,.18,0],[.11,.12,0]],.012,6),zu(i,0,.022,0,6,.19)});Gi("tea","Mint tea",{feeds:4,steam:[.02,.28,0,.3,.6],tall:.36},i=>{Oa(i,.25),i.paint("brass","#d9d2bf",{metal:1,rough:.22}).turn(0,.02,0,[[.06,0],[.11,.04],[.115,.1],[.07,.17],[.055,.19],[.06,.2],[.035,.24],[.012,.26],[.018,.28],[0,.295]],14),i.rope([[.09,.07,0],[.16,.12,0],[.18,.2,0],[.2,.21,0]],t=>.02-t*.009,7),i.rope([[-.07,.19,0],[-.15,.2,0],[-.16,.11,0],[-.105,.07,0]],.011,6);for(let t=0;t<5;t++){let e=.6+t*1.02;i.paint("smooth","#7a8f2c",{rough:.12}).turn(Math.cos(e)*.19,.024,Math.sin(e)*.19,[[.02,0],[.026,.035],[0,.036]],7),i.paint("smooth","#dfe9d8",{rough:.15}).turn(Math.cos(e)*.19,.024,Math.sin(e)*.19,[[.027,.033],[.029,.052],[.026,.052]],7)}});Gi("sweets","Honey sweets",{feeds:4},i=>{Oa(i,.24);let t=["#c98a2e","#8d9f3c","#b5651d"];for(let e=0;e<3;e++)for(let n=-3+e;n<=3-e;n++)for(let s=-3+e;s<=3-e;s++)Math.hypot(n,s)*.055>.18-e*.045||i.paint("skin",t[(n+s+e+9)%3],{rough:.26}).box(n*.055,.02+e*.032,s*.055,.045,.03,.045,{bevel:.006,ry:.78*0})});var Wi=(i,t,e,n)=>Ge("lights",i,t,{light:!0,...e},n);Wi("fanous","Big lantern",{lamps:[[0,.62,0,1.25]],tall:1.35},i=>{i.paint("cutstone",F.lime).box(0,0,0,.52,.16,.52,{bevel:.03,ao:.3}),i.paint("brass",F.brass,{metal:1}),i.turn(0,.16,0,[[.2,0],[.235,.02],[.235,.07],[.19,.1]],8,{hard:!0}),i.turn(0,.78,0,[[.2,0],[.265,.02],[.25,.06],[.16,.2],[.07,.3],[.04,.33],[.055,.37],[.02,.43],[0,.52]],8,{hard:!0});for(let t=0;t<8;t++){let e=t/8*Gt,n=Math.cos(e)*.205,s=Math.sin(e)*.205;i.box(n,.25,s,.026,.54,.026,{bevel:0,ry:-e})}for(let t=0;t<8;t++){let e=(t+.5)/8*Gt,n=.196;i.place(Math.cos(e)*n,.52,Math.sin(e)*n,()=>{let s=Ue(.065,.045,ce()?4:8);for(let r=0;r<s.length;r++){let a=s[r],o=s[(r+1)%s.length];i.rope([[a[0],a[1],0],[o[0],o[1],0]],.0055,3)}for(let r of[-.19,.19])i.box(0,r-.006,0,.15,.012,.01,{bevel:0});for(let r of[-1,1])i.rope([[0,r*.065,0],[0,r*.19,0]],.0055,3)},{ry:Math.PI/2-e})}for(let t=0;t<8;t++){let e=(t+.5)/8*Gt;i.paint("smooth",t%2?"#ffcf85":"#ffb765",{glow:4,rough:.3}).box(Math.cos(e)*.168,.26,Math.sin(e)*.168,.135,.52,.01,{ry:Math.PI/2-e,bevel:0,skip:"yYZ"})}});Wi("lamppost","Lamp post",{lamps:[[-.36,1.86,0,.9],[.36,1.86,0,.9]],tall:2.6},i=>{i.paint("cutstone",F.lime).box(0,0,0,.34,.2,.34,{bevel:.03,ao:.3}),i.paint("plank",F.dark).post(0,.2,0,.05,2.1,8,.036),i.box(0,2.2,0,.86,.055,.055,{bevel:.012});for(let t of[-1,1])i.rope([[0,1.88,0],[t*.12,2.05,0],[t*.3,2.21,0]],.018,5),Pn(i,t*.36,1.66,0,.98);i.paint("brass",F.brass,{metal:1}).turn(0,2.28,0,[[.045,0],[.055,.03],[.02,.09],[0,.17]],8)});Wi("tablelamp","Table lantern",{layer:"top",lamps:[[0,.18,0,.55]],tall:.36},i=>Pn(i,0,0,0,.95,{hang:!1}));var Ec=i=>t=>{t.paint("plank",F.dark);for(let n of[-1.42,1.42])t.post(n,0,0,.03,2.55,7,.022),t.paint("brass",F.brass,{metal:1}).turn(n,2.55,0,[[.03,0],[.042,.03],[0,.1]],8),t.paint("plank",F.dark);let e=n=>2.48-.34*(1-(n/1.42)**2);t.paint("cloth",F.rope,{sway:.4}).rope(Array.from({length:13},(n,s)=>{let r=-1.42+s/12*2.84;return[r,e(r),0]}),.011,4,()=>.3),i(t,e)};Wi("stringlights","String of lanterns",{layer:"over",size:[3,1],lamps:[[-.72,1.85,0,.62],[0,1.75,0,.62],[.72,1.85,0,.62]],tall:2.6},Ec((i,t)=>{for(let e of[-1.08,-.72,-.36,0,.36,.72,1.08]){let n=Math.round(e*100)%72===0;Pn(i,e,t(e)-(n?.46:.36),0,n?.82:.6)}}));var N1=(i,t,e,n,s,r,a)=>{let o=fn(r);i.paint("smooth",r,{glow:2,rough:.9,sway:.5});let l=a===0?[[.25,0],[.8,.35],[1,.8],[.8,1.25],[.25,1.6]]:a===1?[[.3,0],[1,.55],[.62,.8],[1,1.05],[.3,1.6]]:[[.12,0],[.95,.95],[.3,1.6]],c=ce()?10:16;for(let h=1;h<l.length;h++)for(let u=0;u<c;u++){let p=(C,I)=>{let N=l[C][0]*s*(I%2?1:.82),b=I/c*Gt;return[t+Math.cos(b)*N,e+l[C][1]*s,n+Math.sin(b)*N]},f=p(h-1,u),x=p(h,u),v=p(h,u+1),m=p(h-1,u+1),d=(u+.5)/c*Gt,M=(l[h-1][0]-l[h][0])*.8,_=u%2?1:.72,y=o.clone().multiplyScalar(_),R=[f,x,v,m].map((C,I)=>i.put(...C,Math.cos(d),M,Math.sin(d),I%3?.1:0,I>1?.1:0,1,-1,y));i.tri(R[0],R[1],R[2]),i.tri(R[0],R[2],R[3])}ce()||i.paint("brass",F.brass,{metal:1,sway:.5}).turn(t,e+1.58*s,n,[[.28*s,0],[.28*s,.02]],8,{hard:!0}),i.paint("cloth",F.gold,{sway:.9}).rope([[t,e,n],[t,e-s*.5,n]],h=>.004+h*.012,4)};Wi("paperlanterns","Paper lanterns",{layer:"over",size:[3,1],lamps:[[-.8,1.75,0,.6],[0,1.65,0,.7],[.8,1.75,0,.6]],paper:!0,tall:2.6},Ec((i,t)=>{let e=["#ffb347","#f3d9a0","#e2683a","#3f9c86","#f0a63c","#cf4a35","#f7e3b4","#2f8f9c"];for(let n=0;n<15;n+=ce()&&n%4===2?2:1){let s=-1.2+n/14*2.4,r=.1+Rt(n,5)*.055,a=(Rt(n,8)-.5)*.7,o=.18+Rt(n,3)*.55,l=t(s)-o-1.6*r;i.paint("cloth",F.rope,{sway:.4}).rope([[s,t(s),0],[s,l+1.6*r,a]],.004,3),N1(i,s,l,a,r,e[n*3%8],n%3)}}));Wi("banner","Cut-paper banners",{layer:"over",size:[3,1],light:!1,paper:!0,tall:2.6},Ec((i,t)=>{let e=[F.gold,F.emerald,F.cream,F.red,F.teal];for(let n=0;n<9;n++){let s=-1.2+n*.3,r=fn(e[n%5]),a=t(s);i.paint("cloth",e[n%5],{sway:.8});let o=Ue(.075,.053,8),l=.125,c=s,h=a-.19,u=[[-l,0],[-l,-.13],[-l,-.27],[-l*.55,-.34],[0,-.41],[l*.55,-.34],[l,-.27],[l,-.13],[l,0],[l*.6,0],[l*.3,0],[0,0],[-l*.3,0],[-l*.6,0],[-l*.8,0],[-l,0]].map(([v,m])=>[v,m+.19]),p=v=>Math.atan2(v[1],v[0]),f=u.sort((v,m)=>p(v)-p(m)),x=o.map(v=>v).sort((v,m)=>p(v)-p(m));for(let v of[1,-1])for(let m=0;m<16;m++){let d=(m+1)%16,M=[x[m],f[m],f[d],x[d]].map(_=>i.put(c+_[0],h+_[1],v*.002,0,0,v,_[0]*2,_[1]*2,1,.4+1.4*Math.max(0,-_[1]+.1),r));v>0?(i.tri(M[0],M[1],M[2]),i.tri(M[0],M[2],M[3])):(i.tri(M[0],M[2],M[1]),i.tri(M[0],M[3],M[2]))}}}));Wi("pennant","Pennant",{light:!1,tall:2.5},i=>{i.paint("cutstone",F.lime).box(0,0,0,.3,.16,.3,{bevel:.03,ao:.3}),i.paint("plank",F.dark).post(0,.16,0,.034,2.25,8,.022),i.paint("brass",F.brass,{metal:1}).turn(0,2.4,0,[[.03,0],[.05,.04],[0,.13]],8);let t=fn(F.emerald),e=fn(F.gold);i.paint("cloth",F.emerald).sheet((n,s)=>[.03+n*.62,2.3-s*(.95-.18*Math.abs(n*2-1))-n*.03,.05*Math.sin(n*7+s*2)*n],10,8,{color:(n,s)=>s<.09||s>.9||n>.92?e:t,sway:n=>1.4*n})});Wi("moonlamp","Crescent lamp",{lamps:[[0,1.35,0,1.1]],tall:1.9},i=>{i.paint("cutstone",F.lime).box(0,0,0,.42,.14,.42,{bevel:.03,ao:.3}),i.paint("brass",F.brass,{metal:1}).turn(0,.14,0,[[.12,0],[.1,.04],[.035,.09],[.028,.7]],10);let t=[],e=30;for(let s=0;s<=e;s++){let r=.62+s/e*(Gt-1.24);t.push([Math.cos(r)*.42,Math.sin(r)*.42,r])}let n=s=>{let r=.86+s/e*(Gt-1.72);return[.115+Math.cos(r)*.315,Math.sin(r)*.315]};i.place(0,1.2,0,()=>{for(let[s,r,a,o]of[[1,"smooth",F.glass,4],[-1,"smooth",F.glass,4]]){i.paint(r,a,{glow:o,rough:.4});for(let l=0;l<e;l++){let c=[t[l],t[l+1],n(l+1),n(l)].map(h=>i.put(h[0],h[1],s*.05,0,0,s,h[0],h[1]));s>0?(i.tri(c[0],c[1],c[2]),i.tri(c[0],c[2],c[3])):(i.tri(c[0],c[2],c[1]),i.tri(c[0],c[3],c[2]))}}if(i.paint("brass",F.brass,{metal:1}),!ce())for(let s of[-.05,.05])i.rope(t.map(r=>[r[0],r[1],s]),.02,5),i.rope(t.map((r,a)=>[...n(a),s]),.016,5);i.rope(t.map(s=>[s[0],s[1],0]),.045,5),i.rope(t.map((s,r)=>[...n(r),0]),.04,5)},{rz:.5}),i.paint("cloth",F.rope).rope([[.1,1.42,0],[.1,1.33,0]],.005,3),Pn(i,.1,1.02,0,.55)});var Xi=(i,t,e,n)=>Ge("plants",i,t,{tree:!1,...e},n),za=(i,t=3.1,e=.22,n=1,s=15)=>{let r=h=>e*h*h;i.paint("plank","#8a6a44");let a=Math.round(t*(ce()?3:5.2));for(let h=0;h<a;h++){let u=h/a,p=ve(.125,.085,u);i.turn(r(u),u*t,0,[[p*.86,0],[p*1.16,t/a*.8],[p*.9,t/a]],9,{ao:.25})}let o=r(1),l=fn("#5a7d34"),c=fn("#8b9a4a");i.paint("skin","#5a7d34",{rough:.6});for(let h=0;h<s;h++){let u=h*2.4+n,p=.75-h/s*1.15,f=1.25+Rt(h,n)*.35,x=Math.cos(u),v=Math.sin(u),m=d=>{let M=d*f;return[o+x*M*(1-.12*d),t+p*M-.62*M*M*.85,v*M*(1-.12*d)]};i.paint("skin","#7f8a45",{sway:.6}).rope([0,.25,.5,.75,1].map(m),d=>.018*(1-d*.8),3,d=>d*1.1),i.paint("skin","#5a7d34",{rough:.55});for(let d=1;d<13;d+=zt.detail<1?2:1)for(let M of[-1,1]){let _=.12+d/13*.88,y=m(_),R=m(Math.min(1.05,_+.05)),C=.36*Math.sin(Math.min(1,_*1.3+.15)*2.6)+.06,I=R[0]-y[0],N=R[1]-y[1],b=R[2]-y[2],g=Math.hypot(I,N,b),w=-v*M,L=x*M,k=y[0]+(w*.8+I/g*.7)*C,B=y[1]+(-.32+N/g*.7)*C,Z=y[2]+(L*.8+b/g*.7)*C,$=l.clone().lerp(c,Rt(h,d)*.6).multiplyScalar(.75+.4*Rt(d,h)),it=zt.detail<1?.045:.026,Y=[[y[0]-I/g*it,y[1],y[2]-b/g*it],[y[0]+I/g*it,y[1]+.006,y[2]+b/g*it],[k,B,Z]].map((lt,pt)=>i.put(...lt,w*.3,1,L*.3,pt*.1,pt>1?C:0,.75+.25*_,_*(pt>1?1.5:1.1),$));i.tri(Y[0],Y[1],Y[2]),i.tri(Y[0],Y[2],Y[1])}}i.paint("skin","#a5561c",{sway:.2,rough:.4});for(let h=0;h<3;h++){let u=h*2.1+n;for(let p=0;p<14;p+=ce()?3:1)i.turn(o+Math.cos(u)*(.16+Rt(p,h)*.09),t-.16-p/14*.34,Math.sin(u)*(.16+Rt(h,p)*.09),[[0,-.032],[ce()?.034:.02,0],[0,.03]],5)}};Xi("palm","Date palm",{tree:!0,shade:!0,tall:4},i=>{i.paint("earth",F.soil).turn(0,0,0,[[.4,0],[.34,.05],[0,.07]],14),i.paint("cutstone",F.lime);for(let t=0;t<12;t++){let e=t/12*Gt;i.box(Math.cos(e)*.4,0,Math.sin(e)*.4,.19,.1,.1,{ry:Math.PI/2-e,bevel:.02})}za(i)});Xi("olive","Olive tree",{tree:!0,shade:!0,tall:2.6},i=>{i.paint("cutstone",F.lime);for(let[t,e,n,s]of[[0,.43,.96,.1],[0,-.43,.96,.1],[.43,0,.1,.76],[-.43,0,.1,.76]])i.box(t,0,e,n,.17,s,{bevel:.02,ao:.3});i.paint("earth",F.soil).box(0,0,0,.78,.12,.78,{bevel:0,skip:"Y"}),i.paint("plank","#7d6a50").rope([[0,.08,0],[.05,.4,.02],[-.03,.75,.05],[.05,1.1,0]],t=>.12-t*.055,8);for(let[t,e,n]of[[.5,.75,.5],[2.6,.85,.42],[4.5,.95,.45]])i.rope([[0,e,.03],[Math.cos(t)*n*.5,e+.3,Math.sin(t)*n*.5],[Math.cos(t)*n,e+.6,Math.sin(t)*n]],s=>.055-s*.03,6);In(i,.02,1.72,0,.62,.46,260,"#7d8c58",{size:.17,seed:3}),In(i,.38,1.5,.22,.34,.27,90,"#74834e",{size:.16,seed:5}),In(i,-.36,1.58,.1,.36,.28,90,"#86965f",{size:.16,seed:8})});Xi("lemon","Lemon tree",{tree:!0,tall:1.8},i=>{Tr(i,0,0,1.15),i.paint("plank","#7a5f3e").rope([[0,.35,0],[.02,.65,.01],[0,.95,0]],t=>.036-t*.012,6),In(i,0,1.24,0,.42,.42,200,"#3f7a35",{size:.15,seed:2,fruit:{every:24,r:.045,color:"#f0c22e"}})});Xi("jasmine","Jasmine pot",{tall:.9},i=>{Tr(i,0,0,1,"#2a6f7b"),In(i,0,.58,0,.32,.27,130,"#3c7038",{size:.12,seed:6,fruit:{every:8,r:.026,color:"#fff6df"}})});Xi("herbs","Herb box",{tall:.6},i=>{on(i,0,0,.2,.86,.28,.03,4,F.pale),on(i,0,0,-.2,.86,.28,.03,4,F.pale),i.paint("plank",F.pale).box(-.43,0,0,.03,.28,.42,{bevel:.006}).box(.43,0,0,.03,.28,.42,{bevel:.006}),i.paint("earth",F.soil).box(0,.05,0,.84,.19,.38,{bevel:0,skip:"Y"}),In(i,-.25,.36,0,.17,.16,60,"#5c9a3c",{size:.09,seed:1}),In(i,.03,.4,.02,.17,.2,64,"#3f7d3a",{size:.1,seed:4}),In(i,.29,.34,0,.15,.14,50,"#86a35c",{size:.08,seed:9})});Xi("rose","Rose bush",{tall:.9},i=>{i.paint("earth",F.soil).turn(0,0,0,[[.4,0],[.32,.05],[0,.07]],14),In(i,0,.42,0,.4,.36,170,"#3a6b33",{size:.13,seed:11,fruit:{every:13,r:.075,rose:!0,color:"#c02f35"}})});var Xn={r:1.12,y:.4,bottom:.06};Xi("fountain","Fountain",{size:[3,3],water:!0,tall:1.5},i=>{let t=Gt/16,e=1.38;i.paint("plaster",F.lime,{rough:.75}).turn(0,0,0,[[e+.06,0],[e+.06,.08],[e,.1]],8,{hard:!0,from:t,to:t+Gt,ao:.3}),i.paint("cutstone",F.sand).turn(0,0,0,[[e,.1],[e,.44]],8,{hard:!0,from:t,to:t+Gt,ao:.3});for(let n=0;n<8;n++){let s=(n+.5)/8*Gt+t,r=2*(e+.02)*Math.sin(Gt/16),a=(e-.07)*Math.cos(Gt/16);i.paint("plaster",F.lime,{rough:.62}).box(Math.cos(s)*a,.44,Math.sin(s)*a,r,.09,.27,{ry:Math.PI/2-s,bevel:.025});let o=(e+.006)*Math.cos(Gt/16);for(let l of ce()?[0]:[-.3,0,.3])i.place(Math.cos(s)*o-Math.sin(s)*l,.27,Math.sin(s)*o+Math.cos(s)*l,()=>{i.paint("smooth",l?F.teal:F.emerald,{rough:.25}).plate(0,ce()?.008:0,0,Ue(ce()?.13:.105,ce()?.095:.075,8,Gt/16),ce()?0:.008),i.paint("smooth",F.gold,{rough:.3}).plate(0,.008,0,Ue(.04,.028,ce()?4:8),ce()?0:.004)},{rx:Math.PI/2,ry:Math.PI/2-s})}i.paint("smooth","#d9d2b4",{rough:.5}).turn(0,0,0,[[Xn.r+.09,.44],[Xn.r+.07,.26],[Xn.r-.12,.16],[.6,Xn.bottom+.02],[0,Xn.bottom]].map(n=>n),24);for(let[n,s,r,a]of[[.42,8,.12,F.teal],[.68,12,.115,F.gold],[.93,16,.12,"#1f6f8b"]])for(let o=0;o<s;o++){let l=(o+s%3*.5)/s*Gt;i.paint("smooth",a,{rough:.35}).plate(Math.cos(l)*n,Xn.bottom+.02+se(.55,1.05,n)*.13,Math.sin(l)*n,Ue(r,r*.7,ce()?6:8,l),ce()?0:.004)}i.paint("plaster",F.lime,{rough:.55}).turn(0,0,0,[[.2,.06],[.2,.3],[.13,.4],[.1,.72],[.14,.8],[.36,.9],[.5,1],[.52,1.03],[.48,1.03],[.3,.95],[.08,.94],[.07,1.16],[.11,1.2],[.05,1.26],[0,1.28]],20)});Xi("jars","Water jars",{cups:!0,tall:.9},i=>{let t=(e,n,s,r)=>i.paint("plaster",r,{rough:.72}).turn(e,.13,n,[[.07,0],[.16,.08],[.2,.22],[.18,.36],[.1,.46],[.085,.5],[.115,.55],[.1,.55],[.07,.5]].map(([a,o])=>[a*s,o*s]),14);i.paint("plank",F.timber).box(0,.09,0,.94,.045,.5,{bevel:.01}),i.paint("plank",F.dark);for(let e of[-.4,.4])i.box(e,0,0,.07,.1,.46,{bevel:.008});t(-.26,-.04,.95,F.clay),t(.17,-.06,1.08,"#c08552"),i.paint("plank",F.pale).turn(.17,.72,-.06,[[.13,0],[.13,.02],[0,.03]],12,{hard:!0}),zu(i,.02,.137,.17,3,.05),i.paint("smooth","#e9f3ef",{rough:.2});for(let e of[-.33,.33])i.turn(e,.137,.19,[[.026,0],[.034,.06],[.028,.06],[.02,.01]],8)});var Ba=yc,Bt=Object.fromEntries(yc.map(i=>[i.id,i])),Bu=[["stalls","Stalls"],["food","Food"],["lights","Lights"],["walls","Paving and walls"],["plants","Plants and water"]];var Tc=(i,t,e,n,s=1)=>{let r=new zt;r.paint("skin","#ffffff");for(let a=0;a<i;a++){let o=a*2.4+s,l=.02+Rt(a,s)*.035,c=Math.cos(o),h=Math.sin(o),u=t*(.7+Rt(a,3)*.5),p=n*(.5+Rt(a,5)),f=[[c*l-h*e,0,h*l+c*e,0],[c*l+h*e,0,h*l-c*e,0],[c*(l+p),u,h*(l+p),1]].map(([x,v,m,d])=>r.put(x,v,m,c*.3,1,h*.3,x,v,.55+.45*d,d*.55));r.tri(f[0],f[1],f[2]),r.tri(f[0],f[2],f[1])}return r.geometry()},F1=()=>{let i=new zt;i.paint("skin","#ffffff");let t=i.put(0,.028,0,0,1,0,0,0),e=6,n=Array.from({length:e},(s,r)=>{let a=r/e*6.283,o=.055*(.7+Rt(r,2)*.6);return i.put(Math.cos(a)*o,0,Math.sin(a)*o,Math.cos(a)*.8,.6,Math.sin(a)*.8,Math.cos(a)*.1,Math.sin(a)*.1,.6)});for(let s=0;s<e;s++)i.tri(t,n[(s+1)%e],n[s]);return i.geometry()},O1=()=>{let i=new zt;i.paint("smooth","#ffffff");let t=[[-.026,.008,0],[0,.003,-.018],[.03,.012,0],[0,.003,.018]].map(e=>i.put(...e,0,1,0,e[0],e[2]));return i.tri(t[0],t[2],t[1]),i.tri(t[0],t[3],t[2]),i.geometry()},z1={grass:()=>Tc(3,.2,.012,.09),wheat:()=>Tc(4,.46,.012,.11,2),straw:()=>Tc(3,.012,.004,.13,4),moss:F1,petal:O1};function Hu(i,t,e,{patch:n=10,shadows:s=!1}={}){let r=new xn,a=Sr({simple:!0},{bump:!1,detail:!1}),o=new ne,l=new Le,c=new H(0,1,0),h=new Mt,u=0;for(let{kind:p,count:f,spot:x}of i){let v=new Map,m=Math.round(f*t),d=0;for(let _=0;d<m&&_<m*40;_++){let y=x(e);if(!y)continue;let R=Math.floor(y[0]/n)+","+Math.floor(y[2]/n);(v.get(R)||v.set(R,[]).get(R)).push(y),d++}let M=z1[p]();u+=d;for(let _ of v.values()){let y=M.clone();y.setAttribute("iLit",new bn(new Float32Array(_.length).fill(1),1));let R=new Rn(y,a,_.length);R.receiveShadow=!0,R.castShadow=s,_.forEach(([C,I,N,b,g],w)=>{o.compose(new H(C,I,N),l.setFromAxisAngle(c,e()*6.283),new H(b,b*(.8+e()*.4),b)),R.setMatrixAt(w,o),R.setColorAt(w,h.set(g).multiplyScalar(.8+e()*.4))}),R.computeBoundingSphere(),r.add(R)}}return r.userData.total=u,r}var we=16,Ie=12,Ac=[8,9],Vu=["#cbb48e","#d9c7a4","#bfa27a","#d3bd99","#c4ab86"],Wu=(i,t,e,n,s,r,a=3)=>i.paint("smooth","#ffbe6b",{glow:a+Rt(t*3.3+i.m.elements[12],n+e+i.m.elements[14])*.8,rough:.5}).box(t,e,n,s,r,.02,{bevel:0,skip:"yYxXZ"}),Va=(i,t,e,n,s,r,a=5)=>{zt.detail<1&&(a=Math.min(3,a-1)),i.paint("plank",F.dark);let o=Math.round(a*r/s);for(let l=0;l<=a;l++)i.box(t-s/2+l/a*s,e,n,.022,r,.022,{bevel:0,skip:"yYZ"});for(let l=0;l<=o;l++)i.box(t,e+l/o*r-.011,n+.004,s,.022,.022,{bevel:0,skip:"xXZ"})},B1=(i,t,e,n=.9,s=1.15)=>{Wu(i,t,e+.08,.04,n-.1,s-.16),i.paint("plank",F.dark),i.box(t,e-.08,.2,n+.14,.09,.46,{bevel:.015}),i.box(t,e+s,.2,n+.18,.08,.5,{bevel:.015});for(let r of[-1,1])i.box(t+r*n/2,e,.36,.06,s,.06,{bevel:.01}),i.box(t+r*n*.36,e-.34,.12,.07,.3,.2,{bevel:.01,rx:.5});Va(i,t,e,.37,n,s,6),i.place(t,e,.2,()=>Va(i,0,0,n/2,.36,s,3),{ry:Math.PI/2}),i.place(t,e,.2,()=>Va(i,0,0,n/2,.36,s,3),{ry:-Math.PI/2})},Cc=(i,t=7)=>Array.from({length:t+1},(e,n)=>{let s=n/t,r=s<.5?-1:1,a=(r<0?s*2:(1-s)*2)*1.32,o=i*1.28;return[r*(Math.cos(a)*o-(o-i)),Math.sin(a)*o]}),Xu=(i,t,e,n=.44,s=.62,r=!0)=>{let a=n/2,o=Cc(a,zt.detail<1?5:7);i.paint("plaster",F.lime),i.box(t,e-.07,.03,n+.2,.07,.14,{bevel:.015});for(let u of[-1,1])i.box(t+u*(a+.045),e,.02,.09,s,.08,{bevel:.012});for(let u=1;u<o.length;u++){let[p,f]=[o[u-1],o[u]],x=(p[0]+f[0])/2,v=(p[1]+f[1])/2,m=Math.hypot(f[0]-p[0],f[1]-p[1]);i.place(t+x*1.16,e+s+v*1.1,.02,()=>i.box(0,-.04,0,m+.05,.085,.08,{bevel:.01}),{rz:Math.atan2(f[1]-p[1],f[0]-p[0])})}let l=[[-a,0],[a,0],[a,s],...o.slice().reverse().map(([u,p])=>[u,p+s])];i.paint("smooth",r?"#ffbe6b":"#1c2a30",{glow:r?3+Rt(t+e,i.m.elements[12]+i.m.elements[14])*.8:0,rough:.4});let c=i.put(t,e+s*.6,.012,0,0,1,0,0),h=l.map(([u,p])=>i.put(t+u,e+p,.012,0,0,1,u,p));for(let u=0;u<h.length;u++)i.tri(c,h[u],h[(u+1)%h.length]);Va(i,t,e,.03,n,s+a*.7,4)},H1=(i,t,e,n=.95,s=1.75)=>{i.paint("plaster",F.lime);for(let o of[-1,1])i.box(t+o*(n/2+.09),0,.04,.18,s,.16,{bevel:.02});let r=Cc(n/2,9);for(let o=1;o<r.length;o++){let[l,c]=[r[o-1],r[o]],h=Math.hypot(c[0]-l[0],c[1]-l[1]);i.place(t+(l[0]+c[0])/2*1.16,s+(l[1]+c[1])/2*1.12,.04,()=>i.box(0,-.08,0,h+.07,.17,.16,{bevel:.015}),{rz:Math.atan2(c[1]-l[1],c[0]-l[0])})}i.paint("plank",e);let a=5;for(let o=0;o<a;o++){let l=(o+.5)/a-.5;i.box(t+l*n,0,.012,n/a-.012,s+n/2*1.05*Math.sqrt(1-(l*2)**2*.92),.05,{bevel:.008})}i.paint("brass",F.brass,{metal:1});for(let o=0;o<(zt.detail<1?2:4);o++)for(let l=0;l<a;l++)i.box(t+((l+.5)/a-.5)*n,.3+o*(zt.detail<1?1.1:.42),.045,.035,.035,.02,{bevel:.01});i.place(t+.18,.95,.07,()=>i.rope(Array.from({length:9},(o,l)=>[Math.cos(l/8*Gt)*.06,Math.sin(l/8*Gt)*.06,0]),.012,4)),i.paint("plaster",F.lime).box(t,0,.22,n+.4,.1,.5,{bevel:.03})},Cr=(i,t,e,n,s,r=.42)=>{i.paint("plaster",F.lime).box(0,n,-e/2,t+.12,.09,e+.12,{bevel:.02}),i.paint("plaster",s);let a=Math.round(t/(r*1.7));for(let o=0;o<a;o++)i.box(-t/2+(o+.5)/a*t,n+.09,-.12,r,.34,.24,{bevel:zt.detail<1?0:.05})},V1=(i,t,e)=>{i.paint("plank",F.dark);let n=Math.round(t/.55);for(let s=0;s<n;s++)i.box(-t/2+(s+.5)/n*t,e,.12,.1,.1,.36,{bevel:.02})},Ha=(i,t,e,n,s,r="#3f8f86")=>{i.paint("cutstone",F.sand).turn(t,e,n,[[s*1.08,0],[s*1.08,s*.5]],8,{hard:!0}),i.paint("plaster",F.lime).turn(t,e+s*.5,n,[[s*1.14,0],[s*1.14,.09],[s,.12]],8,{hard:!0}),i.paint("smooth",r,{rough:.36}).turn(t,e+s*.55,n,[[s,0],[s*1.04,s*.28],[s*.95,s*.6],[s*.7,s*.95],[s*.34,s*1.2],[s*.08,s*1.33],[0,s*1.36]],24),i.paint("brass",F.brass,{metal:1}).turn(t,e+s*1.88,n,[[.05,0],[.09,.09],[.03,.18],[.02,.42]],8),i.place(t,e+s*1.88+.58,n,()=>i.rope(Array.from({length:11},(a,o)=>{let l=.75+o/10*(Gt-1.5);return[Math.sin(l)*.15,-Math.cos(l)*.15,0]}).map(([a,o])=>[o,a,0]),a=>.034*Math.sin(a*Math.PI)+.006,5),{rz:Math.PI/2})};function Ar(i,t,e,n,s,r={}){let a=Vu[s%Vu.length],o=r.stone??s%2;i.paint(o?"cutstone":"plaster",a).box(0,0,-e/2,t,n,e,{bevel:.03,ao:.28,skip:"Y"}),o||i.paint("cutstone",F.sand).box(0,0,-e/2+.03,t+.05,.55,e,{bevel:.03,skip:"Yy"}),Cr(i,t,e,n,a),V1(i,t,n-.42),r.door!==void 0&&H1(i,r.door,[F.teal,F.emerald,F.dark,"#7c3a22"][s%4]);for(let[l,c,h]of r.windows||[])h==="m"?B1(i,l,c):Xu(i,l,c,.44,.62,h!=="d");if(r.awning!==void 0&&i.place(r.awning,0,.25,()=>{Er(i,1.7,.5,2.25,r.cloth||F.red,F.cream,{drop:.3,front:.75,stripes:7}),i.paint("plank",F.dark);for(let l of[-.82,.82])i.box(l,1.9,.62,.04,.04,.04,{bevel:0})}),r.pots)for(let l of r.pots)Tr(i,l,.42,.9,Rt(l,s)>.5?F.clay:"#2a6f7b"),In(i,l,.62,.42,.28,.26,40,"#4a7a3c",{size:.15,seed:l*3});r.lamp!==void 0&&(i.paint("brass",F.iron,{metal:.8,rough:.5}).rope([[r.lamp,2.05,0],[r.lamp,2.2,.2],[r.lamp,2.14,.34]],.018,5),Pn(i,r.lamp,1.6,.34,.95))}var er=i=>{let t=Math.max(0,-10-i);return 3.5+Math.sin(t*.085)*5.2*se(0,22,t)+Math.sin(t*.19+1)*1.2*se(6,30,t)},G1=(i,t)=>{let e=Math.max(0,Math.hypot((i+14)*.8,t*1.05)-44);if(e<=0)return 0;let n=Math.sin(i*.061+1.3)*Math.cos(t*.05+.4)+.6*Math.sin(i*.11-t*.09),s=Math.sin(i*.23+t*.17)*.25;return se(0,60,e)*(13+9*n+3*s)*(.4+.6*se(0,110,e))},_i=(i,t)=>-.06+G1(i,t)+(Math.sin(i*.4)*Math.cos(t*.33)*.12-.02)*se(10,14,Math.max(-i,t-2,i-4,-t))*(1-se(1.2,3,3-Math.abs(t-er(i)))*.8),qu=[[-22,11.5,13,8,"#8d7440","wheat"],[-37,13,12,9,"#6f7a3f","grass"],[-24,-9,14,11,"#77803f","grass"],[-41,-8,13,10,"#a08347","wheat"],[-54,10,14,11,"#8d7440","wheat"],[-57,-13,12,9,"#66743d","grass"]],Gu=(i,t)=>qu.find(([e,n,s,r])=>Math.abs(i-e)<s/2&&Math.abs(t-n)<r/2);function Yu(i){let t=i.name!=="low",e=new zt,n=new zt,s=new zt,r=new zt,a=[],o=Ou(5);e.paint("flagstone","#a59678").floor(-9.4,-7.4,9.4,9.2,0,4),e.paint("brick","#8f7f66").floor(-13,2.52,13,4.48,.006,4),e.paint("plaster","#c9b691",{rough:.8});for(let g=0;g<16;g++)e.box(-7.5+g,-.02,-6.09,.98,.05,.16,{bevel:.015,skip:"Y"}),e.box(-7.5+g,-.02,6.09,.98,.05,.16,{bevel:.015,skip:"Y"});for(let g=0;g<12;g++)for(let w of[-8.09,8.09])g!==8&&g!==9&&e.box(w,-.02,-5.5+g,.16,.05,.98,{bevel:.015,skip:"Y"});let l=[[-7,3.9,3.7,3,{door:.9,windows:[[-.95,1.95,"m"],[.95,2.5]],lamp:.1,pots:[-1.4]}],[-3.05,3.7,4.7,1,{door:-.9,windows:[[.8,1.1],[-.95,2.75,"m"],[.75,3.2]],lamp:0,awning:.75,cloth:F.emerald}],[.75,3.6,3.4,4,{door:0,windows:[[-1.1,1.1],[1.1,1.1],[-1.1,2.15,"d"],[1.1,2.15]],lamp:-.7,pots:[1.35,-1.4]}],[4.5,3.6,4.3,2,{door:1,windows:[[-.7,2.35,"m"],[.95,2.75]],lamp:.1,awning:-.8,cloth:F.gold}],[8.3,3.7,3.7,6,{windows:[[-.8,1.2],[.4,1.2],[-.2,2.4]],pots:[-1.3]}]];for(let[g,w,L,k,B]of l)e.place(g,0,-7.4,Z=>Ar(Z,w,3.4,L,k,B)),B.lamp!==void 0&&a.push({x:g+B.lamp,y:1.85,z:-7.05,power:.55,reach:4});n.place(3.2,0,-14.6,g=>{g.paint("cutstone","#cdb992").box(0,0,-2.6,8.4,5.1,5.2,{bevel:.05,ao:.2}),Cr(g,8.4,5.2,5.1,"#cdb992",.5);for(let w of[-3,-1.5,0,1.5,3])Xu(g,w,3.2,.62,.9);Ha(g,0,5.2,-2.7,1.9),Ha(g,-3.2,5.2,-2.7,.75,"#4b9a8f"),Ha(g,3.2,5.2,-2.7,.75,"#4b9a8f")}),n.place(9.6,0,-14.8,g=>{g.paint("cutstone","#d6c39c").box(0,0,0,1.7,5.6,1.7,{bevel:.06}),g.turn(0,5.6,0,[[.72,0],[.64,4.4]],8,{hard:!0}),g.paint("plaster",F.lime).turn(0,10,0,[[.62,0],[1.02,.3],[1.02,.46],[.8,.46]],12,{hard:!0}),g.paint("plank",F.dark);for(let w=0;w<12;w++){let L=w/12*Gt;g.box(Math.cos(L)*.96,10.46,Math.sin(L)*.96,.05,.42,.05,{bevel:0})}g.paint("cutstone","#d6c39c").turn(0,10.4,0,[[.46,0],[.44,1.7]],8,{hard:!0}),Wu(g,0,10.75,.43,.3,.9,4),Ha(g,0,12,0,.5)});for(let[g,w,L,k,B,Z]of[[-6.4,-12.4,4.6,4,5.4,5],[-1.9,-13.4,3.4,3.6,4.4,8],[-11,-11.8,4.4,4.4,4.4,7],[13.6,-11.6,5,5,4.9,9],[-9.4,-18,7,5,6.4,11],[15.5,-18,6,5,6.1,10]])n.place(g,0,w,$=>Ar($,L,k,B,Z,{windows:[[-L*.24,B-1.45],[L*.24,B-1.45]]}));let c=(g,w,L,k,B)=>{e.place(9.4,0,g,Z=>Ar(Z,w,3.4,L,k,B),{ry:-Math.PI/2})};c(-4.6,4.9,4.1,7,{door:-1.1,windows:[[1.1,1.15],[.95,2.35,"m"],[-1.1,2.75]],lamp:0,pots:[-2.1]}),c(-.15,4.1,3.5,5,{door:1,windows:[[-.9,1.2],[-.6,2.35],[.9,2.4,"d"]],awning:-.9,cloth:F.red}),c(7.35,4.4,3.8,1,{windows:[[-.8,1.2],[.8,1.2],[0,2.5,"m"]],pots:[0]}),a.push({x:9.05,y:1.85,z:-4.6,power:.55,reach:4});let h=(g,w,L)=>{for(let B of[-1.62,1.62])g.paint("cutstone","#c3ab84").box(B,0,0,1,w,L,{bevel:.03,ao:.25}),g.paint("plaster",F.lime).box(B,0,0,1.1,.22,L+.12,{bevel:.03});let k=Cc(1.12,13);g.paint("plaster",F.lime);for(let B=1;B<k.length;B++){let[Z,$]=[k[B-1],k[B]],it=Math.hypot($[0]-Z[0],$[1]-Z[1]);g.place((Z[0]+$[0])/2*1.1,1.7+(Z[1]+$[1])/2*1.1,0,()=>g.box(0,-.12,0,it+.1,.25,L+.08,{bevel:.02}),{rz:Math.atan2($[1]-Z[1],$[0]-Z[0])})}g.paint("cutstone","#c3ab84");for(let B=0;B<11;B++){let Z=-1.1+B*.22,$=1.25*Math.sqrt(Math.max(0,1-Math.abs(Z/1.2)**1.7));g.box(Z,1.72+$,0,.225,w-1.72-$,L,{bevel:0})}Cr(g,4.2,L,w,"#c3ab84",.36),g.place(0,0,-L,()=>Cr(g,4.2,.1,w,"#c3ab84",.36))};e.place(10.4,0,3.5,g=>h(g,3.6,1.6),{ry:-Math.PI/2}),e.paint("smooth","#17262b").box(11.3,0,3.5,.02,3.4,2.4,{bevel:0});let u=(g,w)=>e.place(-10,0,g,L=>{L.paint("cutstone","#c3ab84").box(0,0,0,w,3,1,{bevel:.03,ao:.28,skip:"Y"}),L.place(0,0,.5,()=>Cr(L,w,1,3,"#c3ab84",.4))},{ry:Math.PI/2});u(-3.55,9.8),u(8,4.8),e.place(-10,0,3.5,g=>{h(g,4.3,1.5),g.paint("plank",F.dark);for(let w of[-1,1])g.place(w*1.06,0,.9,()=>{on(g,w*0,0,.5,.06,2,.98,1,F.timber)},{ry:0});for(let w of[-1.62,1.62])g.paint("smooth",F.teal,{rough:.3}),g.place(w,2.4,.755,()=>g.plate(0,0,0,Ue(.3,.21,8),.02),{rx:Math.PI/2}),g.paint("smooth",F.gold,{rough:.3}),g.place(w,2.4,.775,()=>g.plate(0,0,0,Ue(.13,.09,8),.01),{rx:Math.PI/2})},{ry:Math.PI/2});for(let g of[1.95,5.05])e.place(-9.2,0,g,w=>{w.paint("brass",F.iron,{metal:.8,rough:.5}).rope([[0,2.05,0],[.22,2.2,0],[.34,2.14,0]],.018,5),Pn(w,.34,1.6,0,.95)}),a.push({x:-8.86,y:1.85,z:g,power:.4,reach:3});e.place(-8.8,0,-5.9,()=>{yi(e,0,0,1.3,.2),yi(e,.1,.7,1.2,1.2)}),e.place(-8.7,0,.4,g=>{Tr(g,0,0,1.1),In(g,0,.75,0,.36,.34,60,"#4a7a3c",{size:.16})}),e.paint("cutstone",F.sand).box(0,0,9.3,19.4,.42,.4,{bevel:.03,ao:.4}),e.paint("plaster",F.lime);for(let g=0;g<20;g++)e.box(-9.2+g*.97,.42,9.3,.95,.09,.5,{bevel:.02});let p=t?3:5;s.paint("earth","#a78c60");let f=s.P.length;s.floor(-150,-120,90,60,0,p,_i);let x=new Mt("#a78c60"),v=new Mt("#7f8350"),m=new Mt("#8a7a5e");for(let g=f;g<s.P.length;g+=3){let w=s.P[g],L=s.P[g+1],k=s.P[g+2],B=x.clone().lerp(v,se(.35,.7,Math.sin(w*.13+2)*Math.cos(k*.17)*.5+.5)*.7).lerp(m,se(3,13,L));s.C[g]=B.r,s.C[g+1]=B.g,s.C[g+2]=B.b}r.paint("earth","#c0a272"),r.sheet((g,w)=>{let L=-10.2-g*74,k=er(L)+(w-.5)*(2.3+.3*Math.sin(L*.8));return[L,_i(L,k)+.05-.04*Math.abs(w-.5)*2,k]},t?74:40,4,{two:!1});for(let[g,w,L,k,B]of qu){r.paint("earth",B);let Z=t?14:7;for(let $=0;$<Z;$++){let it=w-k/2+($+.5)/Z*k;r.sheet((Y,lt)=>{let pt=g+(Y-.5)*L,wt=it+(.5-lt)*(k/Z)*.96;return[pt,_i(pt,wt)+.05+.09*Math.sin(lt*Math.PI),wt]},t?6:2,t?3:2,{two:!1})}if(r.paint("cutstone","#b39c76"),t)for(let $=0;$<10;$++)Rt($,g)>.25&&r.box(g-L/2+($+.5)/10*L,_i(g,w)-.05,w+(w>3?-1:1)*(k/2+.35),L/10-.05,.36+Rt($,w)*.12,.34,{bevel:.06})}let d=new zt,M=new zt,_=zt.detail;zt.detail=.55,za(d,3.8,.5,2,t?12:8),za(M,3.1,-.4,5,t?11:7),zt.detail=_;for(let[g,w,L]of[[-13.4,9.6,1.1],[-14.6,11,.9],[-13.6,-1.5,1],[-17,-2.6,1.15],[-29.5,8,1.1],[-31,6.7,.95],[-31.4,-5,1.1],[-33,-6.4,.9],[-46,4.5,1.1],[-48,-1.2,1],[-30,-16,1.2],[-14,-10,1.15],[-15.5,-14,1.2],[13.2,-6.5,1.25],[12.6,1.2,1.1],[-12.6,-17,1.2],[6.6,-12.2,1.35],[-4.2,-10.9,1.3]].slice(0,t?99:9).concat(t?[]:[[6.6,-12.2,1.35]]))(g<-20?r:s).add(Rt(g,w)>.5?d:M,g,_i(g,w),w,{ry:Rt(g)*6,k:L});r.place(-35,_i(-35,-14),-15,g=>Ar(g,5,4,2.7,3,{door:.8,windows:[[-1,1.1]]})),r.place(-47,_i(-47,18),19.5,g=>Ar(g,5.4,4,2.6,4,{door:-.8,windows:[[1,1.1]]}),{ry:Math.PI});let y=(g,w)=>Math.abs(g)<9.2&&w>-7.2&&w<9,R=(g,w)=>mc("flagstone",g,w)<.2,C=["#6c7440","#7d7f4a","#5c6839","#8a8450"],I=(g,w)=>mc("plaster",g*.7+1,w*.7),N=Hu([{kind:"moss",count:7200,spot:g=>{let w=g()<.42,L=g()*18.4-9.2,k=g()*16-7;if(w){let B=g();B<.4?k=-7.25+g()*g()*.8:B<.6?L=9.25-g()*g()*.8:B<.8?L=-9.3+g()*g()*.8:k=9-g()*g()*.7}return!y(L,k)||k>2.5&&k<4.5||!R(L,k)||!w&&I(L,k)<.5+g()*.2?null:[L,-.008,k,.34+g()*.5,C[g()*4|0]]}},{kind:"straw",count:1500,spot:g=>{let w=g()*18-9,L=g()<.5?2+g()*3:g()*15-7;return[w,.012,L,.6+g()*.8,"#c7a25a"]}},{kind:"petal",count:1300,spot:g=>{let w=g()*18-9,L=g()*15-7;return[w,.006,L,.7+g()*.7,["#d98a3a","#efe2c2","#c24a3a"][g()*3|0]]}},{kind:"grass",count:1600,spot:g=>{let w=g()*18.4-9.2,L=g()<.6?-7.25+g()*g()*.5:9-g()*g()*.4;return R(w,L)?[w,0,L,.5+g()*.6,C[g()*4|0]]:null}},{kind:"wheat",count:10500,spot:g=>{let w=-10-g()*55,L=-20+g()*40;return Gu(w,L)?.[5]==="wheat"?[w,_i(w,L)+.08,L,1+g()*.7,g()<.5?"#c9a24c":"#d8b565"]:null}},{kind:"grass",count:10500,spot:g=>{let w=-10.8-g()*52,L=-22+g()*44,k=Gu(w,L),B=Math.abs(L-er(w));return B<1.35||k?.[5]==="wheat"||!k&&g()<.45&&B>4?null:[w,_i(w,L)+(k?.09:0),L,1+g()*1.1,["#7f8f45","#6b7f3b","#96984f"][g()*3|0]]}}],i.scatter,o),b=t?null:new zt;if(b){let g=(w,L,k,B,Z)=>b.box(w,0,L,k,B,Z,{bevel:0,skip:"Y"});for(let[w,L,k]of l)g(w,-9.1,L,k+.4,3.4);for(let[w,L,k]of[[-4.6,4.9,4.1],[-.15,4.1,3.5],[7.35,4.4,3.8]])g(11.1,w,3.4,k+.4,L);for(let[w,L]of[[-3.55,9.8],[8,4.8]])g(-10,w,1,3.3,L);for(let[w,L,k]of[[-10,4.6,1.5],[10.4,3.9,1.6]]){for(let B of[1.88,5.12])g(w,B,k,L,1);b.box(w,2.9,3.5,k,L-2.9,2.4,{bevel:0})}}return{near:e.geometry(),back:n.geometry(),out:s.geometry(),west:r.geometry(),cast:b?.geometry(),lamps:a,clumps:N}}function Zu(){let i={top:{value:new Mt},low:{value:new Mt},sun:{value:new Mt},dir:{value:new H(-1,.3,.3)},night:{value:0},t:{value:0},tN:{value:null}},t=new ae(new zi(230,40,24),new Ne({side:Be,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform vec3 top,low,sun,dir; uniform float night,t; uniform sampler2D tN;
      void main(){ vec3 d=normalize(p); float h=max(d.y,0.); vec3 c=mix(low,top,pow(smoothstep(0.,.75,h),.55)); float s=max(dot(d,normalize(dir)),0.); c+=sun*(pow(s,6.)*.28+pow(s,48.)*.5)*(1.-night*.9);
        vec2 q=d.xz/(d.y+.22); float cl=smoothstep(.5,.78,texture2D(tN,q*.055+t*.0009).r*.65+texture2D(tN,q*.17-t*.0014).a*.35)*smoothstep(.02,.25,d.y); c=mix(c,mix(low*1.12+sun*.12,top*1.25,night),cl*.5);
        vec2 g=vec2(atan(d.z,d.x)*42.,d.y*66.),i=floor(g),f=fract(g)-.5; float r=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453); vec2 o=vec2(fract(r*17.),fract(r*41.))-.5; c+=vec3(.85,.93,1.)*smoothstep(.09,0.,length(f-o*.7))*step(.82,r)*night*smoothstep(.05,.3,d.y)*(.7+.3*sin(t*2.+r*60.))*1.3;
        vec3 mo=normalize(vec3(-.35,.42,-.84)); float a=length(d-mo),b=length(d-normalize(mo+vec3(.022,.012,.0))); c+=vec3(1.5,1.4,1.1)*smoothstep(.043,.04,a)*smoothstep(.036,.04,b)*smoothstep(.35,.8,night)+vec3(.25,.24,.18)*exp(-a*14.)*night;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return t.frustumCulled=!1,t.renderOrder=-5,t.userData=i,t}var Rc={day:{key:"#ffd9a6",power:3.9,dir:[-.6,.62,.46],fill:"#c9d6d6",under:"#94775a",soft:.62,top:"#4f8fa1",low:"#ecdab4",sun:"#ffdca4",env:.5,light:1.08,lit:.06,glow:0,fog:"#dfd0ae",from:62,to:190,at:[-1,.42,-.42],night:0},sunset:{key:"#ff9c4e",power:2.5,dir:[-.86,.27,.36],fill:"#93b2b4",under:"#7b5a3e",soft:.5,top:"#24596b",low:"#f0ab62",sun:"#ffb260",env:.42,light:1.06,lit:.55,glow:.4,fog:"#cf9a68",from:48,to:175,at:[-.8,.03,-.75],night:.1},night:{key:"#93b9dc",power:.62,dir:[-.42,.72,.5],fill:"#437590",under:"#2c3239",soft:.46,top:"#0a2431",low:"#1f4f5c",sun:"#7fa8b8",env:.46,light:1.22,lit:1,glow:1,fog:"#183a45",from:40,to:165,at:[-.8,-.05,-.75],night:1},dawn:{key:"#ffd0a0",power:1.35,dir:[.7,.36,.42],fill:"#8fb4bd",under:"#5f5648",soft:.6,top:"#1f5a6d",low:"#f3cf98",sun:"#ffd9a0",env:.46,light:1.12,lit:.6,glow:.7,fog:"#a9b39c",from:44,to:170,at:[.75,.04,-.8],night:.25}},Ic=["day","sunset","night"],Pe=(i,t,e)=>new H(i,t,e),Pc=Pe(0,1,0),Lc=i=>-i*Math.PI/2,Rr=(i,t)=>t%2?[i.size[1],i.size[0]]:i.size;function Qn(i,[t,e,n]){let s=Lc(i.r),r=Math.cos(s),a=Math.sin(s),[o,l]=Rr(Bt[i.id],i.r);return[i.x+o/2-we/2+t*r+n*a,(i.y||0)+e,i.z+l/2-Ie/2-t*a+n*r]}var Ga=class{constructor(t,e){this.stage=new Fa(t,e),this.q=this.stage.q;let{scene:n,after:s,r}=this.stage;zt.detail=this.q.name==="low"?.55:1,De.uHot.value=this.q.post?1:.42,this.mat=Sr({},{detail:this.q.name==="high"}),this.ghostMat=Sr({transparent:!0,opacity:.62,depthWrite:!1},{detail:!1,bump:!1}),this.sky=Zu(),this.sky.userData.tN.value=De.uNoise.value,n.add(this.sky),n.fog=new ba("#dfd0ae",60,190);let a=Yu(this.q);this.town=a;for(let v of["near","back","out","west"]){let m=new ae(a[v],this.mat);m.castShadow=!a.cast,m.receiveShadow=!0,n.add(m),this["town_"+v]=m}if(n.add(a.clumps),a.cast){let v=new ae(a.cast,new Oi({colorWrite:!1,depthWrite:!1}));v.castShadow=!0,n.add(v)}this.field=new ka(-20,-16,40,32,this.q.name==="low"?2.5:4),this.shapes={},this.items=[],this.lamps=[],this.day=Object.fromEntries(Object.entries(Rc).map(([v,m])=>[v,Fu(r,{top:new Mt(m.top).lerp(new Mt("#d8c8a4"),.45),middle:m.low,low:m.under,sun:m.key,power:m.power*1.1})]));let o=new wa(Xn.r+.07,48);o.rotateX(-Math.PI/2);let l=o.attributes.uv,c=o.attributes.position;for(let v=0;v<l.count;v++)l.setXY(v,c.getX(v)/Xn.r,c.getZ(v)/Xn.r);let h=(v,m,d,M)=>{let _=new Rn(v,m,d);return _.count=0,_.frustumCulled=!1,_.renderOrder=M,s.add(_),_};this.water=h(o,Du(this.q),6,1),this.steam=h(ku(this.q),Uu(this.q),24,3);let u=new xi(1,1);u.setAttribute("iLit",new bn(new Float32Array(420).fill(1),1)),u.setAttribute("iTint",new bn(new Float32Array(1260),3)),this.glow=h(u,Nu(this.q),420,4);let p=new zi(.016,5,4),f=this.q.name==="low"?90:220;p.setAttribute("seed",new bn(Float32Array.from({length:f*3},()=>Math.random()),3)),this.beads=new Rn(p,new Ne({uniforms:{...De,...fs,at:{value:Pe(0,-9,0)}},vertexShader:"attribute vec3 seed; uniform float uTime; uniform vec3 at; varying float h; void main(){ float a=seed.x*6.2831, inner=step(seed.y,.42), t=fract(uTime*(inner>.5?.95:.8)+seed.z), sp=inner>.5?.36:.42; vec3 o=inner>.5?vec3(cos(a),0.,sin(a))*(.02+sp*t)+vec3(0.,1.26+.34*t-.66*t*t,0.):vec3(cos(a),0.,sin(a))*(.5+sp*t*.7)+vec3(0.,1.02-.62*t*t,0.); h=t; vec3 q=position*(1.+vec3(0.,1.6*t,0.)); gl_Position=projectionMatrix*viewMatrix*vec4(at+o+q,1.); }",fragmentShader:`uniform vec3 uSky,uKey,uLampColor; uniform float uLit; varying float h; void main(){ gl_FragColor=vec4(uSky*.9+uKey*.3+uLampColor*uLit*.5,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),f),this.beads.frustumCulled=!1,this.beads.visible=!1,n.add(this.beads);let x=new xi(1,1);x.rotateX(-Math.PI/2),x.setAttribute("iKind",new bn(new Float32Array(64),1)),this.marked=new Rn(x,new Ne({transparent:!0,depthWrite:!1,uniforms:{uTime:De.uTime},vertexShader:"attribute float iKind; varying vec2 p,s; varying float k; void main(){ k=iKind; s=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz)); p=position.xz*s; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p,s; varying float k; uniform float uTime; void main(){ float a; vec3 c; if(k<.5){ float r=length(p),t=atan(p.y,p.x),e=.27+.045*cos(t*8.); a=smoothstep(e,e-.03,r)*(.35+.3*smoothstep(.12,.16,r))*(.75+.25*sin(uTime*2.5+gl_FragCoord.x*.01)); c=vec3(.36,.86,1.); } else if(k<1.5){ vec2 q=abs(p)-s*.5+.09; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.07; a=smoothstep(.022,.0,abs(d+.012))+.13*step(d,0.); c=vec3(1.,.74,.3); } else { vec2 q=abs(fract(p)-.5); float l=smoothstep(.482,.497,max(q.x,q.y)); a=l*.2; c=vec3(1.,.95,.8); } if(a<.01) discard; gl_FragColor=vec4(c,a);
#include <colorspace_fragment>
}`}),64),this.marked.count=0,this.marked.frustumCulled=!1,this.marked.renderOrder=1,n.add(this.marked),this.view={x:0,z:.6,a:.16,p:.86,d:21,y:.4},this.want={...this.view},this.hour=-1,this.setHour(0),this.ray=new Pa,this.floor=new Hn(Pc,0),this.time=0,this.quake=0,this.arrange([])}setHour(t){if(t=ge(t,0,1),t===this.hour)return;let e=t*2,n=Math.min(1,Math.floor(e));this.setSky(Ic[n],Ic[n+1],e-n),this.hour=t}setSky(t,e,n){this.hour=-1;let s=this.stage,r=Rc[t],a=Rc[e],o=u=>new Mt(r[u]).lerp(new Mt(a[u]),n),l=u=>ve(r[u],a[u],n),c=l("glow");this.now=[t,e,n],s.key.color.copy(o("key")),s.key.intensity=l("power"),this.dir=Pe(...r.dir).lerp(Pe(...a.dir),n).normalize(),s.fill.color.copy(o("fill")),s.fill.groundColor.copy(o("under")),s.fill.intensity=l("soft")*1.15,s.scene.environment=this.day[n<.5?t:e],s.scene.environmentIntensity=l("env")*(.72+.56*Math.abs(n-.5));let h=this.sky.userData;h.top.value.copy(o("top")),h.low.value.copy(o("low")),h.sun.value.copy(o("sun")),h.dir.value.set(...r.at).lerp(Pe(...a.at),n),h.night.value=l("night"),s.scene.fog.color.copy(o("fog")),s.scene.fog.near=l("from"),s.scene.fog.far=l("to"),Na.kExposure.value=l("light")*.94*(this.q.post?1:1-.13*c),De.uLit.value=l("lit"),De.uGlow.value=c,fs.uSky.value.copy(o("fill")).multiplyScalar(l("soft")*1.1),fs.uKey.value.copy(o("key")).multiplyScalar(l("power")*.7),fs.uKeyDir.value.copy(this.dir),s.bloom=ve(.7,1.05,c),this.shade()}shade(t){t&&!this.q.post&&(this.beat=(this.beat||0)+1)%4||(this.stage.r.shadowMap.needsUpdate=!0)}shape(t){let e=this.items.filter(l=>l.id===t).length,n=this.shapes[t];if(n&&n.room>=e)return n;let s=n?.mesh.geometry||(()=>{let l=new zt;return Bt[t].make(l),l.geometry()})(),r=Math.max(8,Math.ceil(e*1.6));n&&(this.stage.scene.remove(n.mesh),n.mesh.dispose());let a=us(s,this.mat,r),o=this.q.name==="low"?["ground","rug","over","top"]:["ground","rug"];return a.castShadow=!o.includes(Bt[t].layer),a.receiveShadow=!0,this.stage.scene.add(a),this.shapes[t]={mesh:a,room:r}}arrange(t){this.items=t;let e=new Set(t.map(c=>c.id));for(let c in this.shapes)e.has(c)||(this.shapes[c].mesh.count=0);for(let c of e)this.shape(c);this.pose(),this.lamps=[...this.town.lamps,...this.extra||[]].map(c=>({...c}));let n=[],s=[],r=[];for(let c of t){let h=Bt[c.id];for(let u of h.lamps){let[p,f,x]=Qn(c,u);this.lamps.push({x:p,y:f,z:x,power:u[3],reach:3.2+u[3]*2.4,item:c})}if(h.steam){let[u,p,f]=Qn(c,h.steam);n.push([u,p,f,h.steam[3],h.steam[4]])}if(h.water&&s.push(Qn(c,[0,Xn.y,0])),h.food){let[u,,p]=Qn(c,[0,0,0]);r.push({x:u,z:p+.5,r:1.5})}if(h.water){let[u,,p]=Qn(c,[0,0,0]);r.push({x:u,z:p,r:2.6})}}let a=new Set;for(let c of t)c.id==="wall"&&a.add(c.x+","+c.z);this.field.light(this.lamps,a.size&&((c,h)=>a.has(Math.floor(c+we/2)+","+Math.floor(h+Ie/2)))),this.field.shine(r);let o=new ne,l=new Le;this.water.count=Math.min(6,s.length),s.slice(0,6).forEach((c,h)=>this.water.setMatrixAt(h,o.makeTranslation(...c))),this.water.instanceMatrix.needsUpdate=!0,this.beads.visible=s.length>0,s[0]&&this.beads.material.uniforms.at.value.set(s[0][0],0,s[0][2]),this.warm=n,this.lamps.slice(0,420).forEach((c,h)=>{this.glow.setMatrixAt(h,o.compose(Pe(c.x,c.y,c.z),l,Pe(1,1,1).multiplyScalar(1.25*Math.sqrt(c.power)))),this.glow.geometry.attributes.iTint.setXYZ(h,1,.6,.24),this.glow.geometry.attributes.iLit.setX(h,c.glow??c.lit??1)}),this.glow.count=Math.min(420,this.lamps.length),this.glow.instanceMatrix.needsUpdate=!0,this.glow.geometry.attributes.iTint.needsUpdate=this.glow.geometry.attributes.iLit.needsUpdate=!0,this.shade()}pose(){let t={},e=new ne,n=new Le,s=new Mt("#ffffff"),r=!1;for(let a of this.items){let o=this.shapes[a.id].mesh,l=t[a.id]=(t[a.id]??-1)+1,c=this.time-(a.born??-9),[h,u,p]=Qn(a,[0,0,0]),f=1,x=0;if(c<.45){r=!0;let v=ge(c/.45);f=1+Math.sin(v*9)*.1*(1-v),x=(1-se(0,.5,v))*.55}a===this.hidden&&(f=1e-4),e.compose(Pe(h,u+x,p),n.setFromAxisAngle(Pc,Lc(a.r)),Pe(1+(f-1)*-.6,f,1+(f-1)*-.6).multiplyScalar(a===this.hidden?1e-4:1)),o.setMatrixAt(l,e),o.lit.setX(l,a.lit??1)}for(let a in this.shapes){let o=this.shapes[a].mesh;o.count=(t[a]??-1)+1,o.instanceMatrix.needsUpdate=!0,o.lit.needsUpdate=!0}(r||this.moving)&&this.shade(),this.moving=r}ghost(t,e,n){if(!t){this.ghostMesh&&(this.ghostMesh.visible=!1);return}this.shapes[t]||(this.items.length,this.shape(t),this.shapes[t].mesh.count=0),this.ghostId!==t&&(this.ghostMesh&&this.stage.scene.remove(this.ghostMesh),this.ghostMesh=us(this.shapes[t].mesh.geometry.clone(),this.ghostMat,1),this.ghostMesh.count=1,this.ghostMesh.renderOrder=2,this.stage.scene.add(this.ghostMesh),this.ghostId=t);let[s,r,a]=Qn(e,[0,0,0]);this.ghostMesh.visible=!0,this.ghostMesh.setMatrixAt(0,new ne().compose(Pe(s,r+.03,a),new Le().setFromAxisAngle(Pc,Lc(e.r)),Pe(1,1,1))),this.ghostMesh.instanceMatrix.needsUpdate=!0,this.ghostMat.color.set(n?"#ffffff":"#ff8a66"),this.ghostMat.opacity=n?.68:.4}marks(t){let e=new ne,n=new Le;t.slice(0,64).forEach((s,r)=>{this.marked.setMatrixAt(r,e.compose(Pe(s.x+(s.w||1)/2-we/2,s.kind===2?.055:.1,s.z+(s.d||1)/2-Ie/2),n,Pe(s.w||1,1,s.d||1))),this.marked.geometry.attributes.iKind.setX(r,s.kind||0)}),this.marked.count=Math.min(64,t.length),this.marked.instanceMatrix.needsUpdate=!0,this.marked.geometry.attributes.iKind.needsUpdate=!0}touch(t,e){this.ray.setFromCamera(new ee(t*2-1,1-e*2),this.stage.cam);let n=Object.entries(this.shapes).filter(([,a])=>a.mesh.count).map(([a,o])=>(o.mesh.userData.id=a,o.mesh.boundingSphere=null,o.mesh)),s=this.ray.intersectObjects(n,!1)[0];return s&&this.items.filter(a=>a.id===s.object.userData.id)[s.instanceId]||null}thumb(t,e,n){let{r:s,scene:r}=this.stage,a=n?{size:[1,1],layer:n.layer}:Bt[t];n||(this.shape(t),this.items.some(N=>N.id===t)||(this.shapes[t].mesh.count=0));let o=new ae(n?n.geometry:this.shapes[t].mesh.geometry,this.mat),l=e.width,c=e.height,h=r.children.filter(N=>N.visible&&!N.isLight);h.forEach(N=>N.visible=!1),r.add(o),o.position.set(0,0,400);let u=[this.now,r.background,r.fog.near,r.fog.far,s.shadowMap.needsUpdate,De.uLit.value];this.setHour(0),De.uGlow.value=1,De.uLit.value=0,s.shadowMap.needsUpdate=!1,r.background=new Mt(n?.back||"#0e323c"),r.fog.near=900,r.fog.far=1e3;let p=this.q.post,f=this.stage.key.intensity,x=this.stage.fill.intensity;p&&(this.stage.key.intensity*=.42,this.stage.fill.intensity*=.6),this.stage.pool.forEach(N=>N.intensity=0);let v=o.geometry.boundingBox,m=v.getCenter(Pe(0,0,0)),d=v.getSize(Pe(0,0,0)).length()/2,M=new Xe(24,l/c,.1,60),_=v.getSize(Pe(0,0,0)),y=a.layer==="plate"?Math.max(_.x/2*(c/l),_.y*.5+_.x*.24)*1.06/Math.tan(12*Math.PI/180):d*(a.size[0]>2?.86:.98)/Math.sin(12*Math.PI/180);M.position.set(m.x+y*.34,m.y+y*(a.layer==="ground"||a.layer==="rug"?.75:a.layer==="plate"?.62:.42),400+m.z+y*.8),M.lookAt(m.x,m.y,400+m.z),M.updateMatrixWorld();let R=s.getPixelRatio(),C=[this.stage.w,this.stage.h];s.setRenderTarget(null),s.setViewport(0,0,l/R,c/R),s.setScissor(0,0,l/R,c/R),s.setScissorTest(!0),s.clear(),s.render(r,M),s.setScissorTest(!1),s.setViewport(0,0,...C),e.getContext("2d").drawImage(s.domElement,0,s.domElement.height-c,l,c,0,0,l,c),r.remove(o),h.forEach(N=>N.visible=!0),p&&(this.stage.key.intensity=f,this.stage.fill.intensity=x),[,r.background,r.fog.near,r.fog.far]=u;let I=u[0];this.setSky(...I),I[0]!=="dawn"&&I[1]!=="dawn"&&(this.hour=(Ic.indexOf(I[0])+I[2])/2),s.shadowMap.needsUpdate=!0}lift(t){this.up=t;let{cam:e,w:n,h:s}=this.stage;t?e.setViewOffset(n,s,0,t,n,s):e.clearViewOffset()}resize(t,e){this.stage.size(t,e,this.ratio),this.tallScreen=t<e,this.stage.cam.fov=this.fov||(t<e?46:t/e<1.3?36:30),this.lift(this.up||0),this.stage.cam.updateProjectionMatrix()}pick(t,e,n=0){this.ray.setFromCamera(new ee(t*2-1,1-e*2),this.stage.cam),this.floor.constant=-n;let s=this.ray.ray.intersectPlane(this.floor,Pe(0,0,0));return s&&[s.x,s.z]}screen(t,e,n){let s=Pe(t,e,n).project(this.stage.cam);return[(s.x+1)/2,(1-s.y)/2,s.z]}frame(t){this.time+=t,De.uTime.value=this.time,this.sky.userData.t.value=this.time;let e=this.stage,n=this.view,s=this.want;if((this.moving||this.items.some(h=>this.time-(h.born??-9)<.5))&&this.pose(),this.path)this.path(t);else{let h=1-Math.exp(-t*7);for(let f in n)n[f]+=((s[f]??n[f])-n[f])*h;let u=Math.cos(n.p),p=Math.sin(n.p)*n.d;e.cam.position.set(n.x+Math.sin(n.a)*p,n.y+u*n.d,n.z+Math.cos(n.a)*p),e.cam.lookAt(n.x,n.y,n.z),e.focus=n.d,this.center=Pe(n.x,0,n.z)}this.sky.position.copy(e.cam.position);let r=this.center||Pe(0,0,0),a=Pe(Math.round(r.x/2)*2,0,Math.round(r.z/2)*2);Math.abs(r.x)<9&&a.set(0,0,0),(!this.keyAt||this.keyAt.distanceTo(a)>.1||!this.keyDir||this.keyDir.distanceTo(this.dir)>.002)&&(this.keyAt=a,this.keyDir=this.dir,e.key.target.position.copy(a),e.key.target.updateMatrixWorld(),this.shade()),e.key.position.copy(a).addScaledVector(this.dir,42),e.lend(this.lamps.filter(h=>(h.lit??1)>.4&&!h.soft),r,De.uLit.value*4.4);let o=new ne,l=new Le,c=(this.warm||[]).map(h=>[h,(h[0]-r.x)**2+(h[2]-r.z)**2]).sort((h,u)=>h[1]-u[1]).slice(0,this.q.steam);c.sort((h,u)=>h[0][2]-u[0][2]).forEach(([h],u)=>this.steam.setMatrixAt(u,o.compose(Pe(h[0],h[1]+h[4]/2,h[2]),l,Pe(h[3],h[4],h[3])))),this.steam.count=c.length,this.steam.instanceMatrix.needsUpdate=!0,e.draw()}};var wn=i=>new Mt(i),ds=(i,t,e)=>new H(i,t,e),Ox=ds(0,1,0);function W1({robe:i,over:t,head:e,skin:n,wrap:s="turban",tall:r=1,wide:a=1,staff:o=!1},l){let c=new zt,h=zt.detail<1?1.35:1,u=wn(i),p=wn(t),f=wn(e),x=wn(n),v=l?.34:.86,m=.052*h,d=(b,g,w)=>{let L=ge(g/(v+.5)),k=Math.atan2(w,b),B=(ve(.27,.165,se(0,.85,L))+.014*Math.sin(k*7+g*2)*(1-L))*a;return Math.max(Math.hypot(b,w/.82)-B,g-(v+.5),.015-g)},M=(b,g,w)=>be(je(b,g-.12,w-.14,.4*a,.13,.25),je(b,g-.17,w+.02,.25,.17,.24),.12),_=(b,g,w)=>{let L=l?be(M(b,g,w),Fe(b,g,w/.85,[0,.2,0],[0,v+.36,0],.17*a,.15),.12):d(b,g,w);return L=be(L,Fe(b,g,w,[-.13*a,v+.43,0],[.13*a,v+.43,0],.085),.1),L},y=[.09,v+(l?.05:.17),.21],R=(b,g,w)=>{let L=Math.abs(b);return be(Fe(L,g,w,[.19*a,v+.41,0],[.265*a,v+.2,.05],.068,.072),Fe(L,g,w,[.265*a,v+.2,.05],y,.075,.07),.05)};c.paint("cloth",i).soft((b,g,w)=>be(_(b,g,w),R(b,g,w),.04),[-.46,-.03,-.42],[.46,v+.56,.46],m,{color:(b,g,w)=>{let L=w>0&&g>(l?.3:.03)?1-se(.045,.085,Math.abs(b)):0,k=l?1-se(.24,.3,g):1-se(.09,.14,g);return p.clone().lerp(u,Math.max(L,k))},ao:(b,g)=>ve(.7,1,se(0,.4,g))}),c.paint("skin",n,{rough:.75});for(let b of[-1,1])c.turn(b*.055,y[1]-.035,y[2]+.035,[[0,0],[.034,.015],[.036,.04],[0,.065]],7);let C=v+.665,I=(b,g,w)=>je(b,g-C,w-.012,.092,.122,.1);if(c.soft((b,g,w)=>be(I(b,g,w),Fe(b,g,w,[0,v+.48,0],[0,C-.05,0],.045),.04),[-.12,v+.45,-.13],[.12,C+.15,.14],.034*(h>1?1.2:1),{color:()=>x}),s==="turban"){c.paint("cloth",e);for(let b=0;b<4;b++)c.place(0,C+.055+b*.026,-.01,()=>c.rope(Array.from({length:h>1?9:13},(g,w)=>{let L=w/(h>1?8:12)*Gt,k=.104-Math.abs(b-1)*.012;return[Math.cos(L)*k,.012*Math.sin(L*2+b),Math.sin(L)*k]}),.028,6),{rx:.16*(b%2?1:-1),ry:b});c.turn(0,C+.09,-.01,[[.1,0],[.07,.07],[0,.09]],10)}else s==="kufi"?c.paint("cloth",e).turn(0,C+.035,-.008,[[.103,0],[.106,.05],[.088,.1],[.04,.115],[0,.116]],14):c.paint("cloth",e).soft((b,g,w)=>{let L=je(b,g-C-.012,w+.022,.128,.152,.132),k=Fe(b,g,w*1.05,[0,v+.36,-.01],[0,C-.05,-.015],.215*a,.1);return Math.max(be(L,k,.09),-je(b,g-C+.002,w-.135,.072,.096,.09))},[-.26,v+.12,-.26],[.26,C+.18,.24],.042*(h>1?1.25:1),{color:()=>f});o&&c.paint("plank",F.pale).rope([[.27,0,.18],[.255,.6,.16],[.26,1.15,.14],[.3,1.24,.13],[.36,1.2,.13]],.016,6);let N=c.geometry();return N.scale(r,r,r),N}var Wa=[{id:"salma",wrap:"scarf",robe:"#e9d9b8",over:"#1f6d62",head:"#e2b355",skin:"#a9744a"},{id:"tariq",wrap:"turban",robe:"#efe6d2",over:"#24506c",head:"#efe6d2",skin:"#8a5a38"},{id:"karim",wrap:"kufi",robe:"#efe2c6",over:"#a4502f",head:"#f4ead4",skin:"#b07f55",wide:1.12},{id:"huda",wrap:"scarf",robe:"#d9c39c",over:"#6d5a3a",head:"#f0e6d0",skin:"#9c6a44",tall:.93,staff:!0},{id:"hamza",wrap:"turban",robe:"#e6dcc6",over:"#5c6b3c",head:"#c9a04a",skin:"#7d4f31",tall:.95,staff:!0},{id:"child",wrap:"kufi",robe:"#e7b04a",over:"#2b8076",head:"#e9e0cb",skin:"#a87449",tall:.68},{id:"nadia",wrap:"scarf",robe:"#f0dcae",over:"#a8352f",head:"#f2e3c4",skin:"#c0885c"},{id:"bakr",wrap:"kufi",robe:"#d8ccb0",over:"#3f5a4c",head:"#2b4b46",skin:"#5f3b25"},{id:"amna",wrap:"scarf",robe:"#c9d8c4",over:"#d08a2c",head:"#1f5f6b",skin:"#8c5b3a",tall:.97},{id:"girl",wrap:"scarf",robe:"#f3d9a4",over:"#c8503a",head:"#f0b64c",skin:"#b57e52",tall:.66},{id:"muezzin",wrap:"turban",robe:"#f7f1e2",over:"#f4ecd8",head:"#fffaf0",skin:"#94623e",tall:1.04},{id:"traveler",wrap:"turban",robe:"#cbb489",over:"#7a4a2c",head:"#b5472f",skin:"#76492d"}],$u=Wa.map(i=>i.id),Ju=["huda","hamza"],Dc=$u.filter(i=>!["huda","hamza","muezzin"].includes(i));function X1(){let i=new zt,t=wn("#8b7f73"),e=wn("#d8cdb8"),n=wn("#4a4038"),s=(a,o,l)=>{let c=je(a,o-.78,l,.47,.235,.2);c=be(c,je(a-.34,o-.8,l,.2,.22,.175),.12),c=be(c,je(a+.36,o-.8,l,.19,.22,.18),.12),c=be(c,Fe(a,o,l,[.42,.88,0],[.7,1.2,0],.145,.105),.14),c=be(c,Fe(a,o,l,[.72,1.24,0],[.98,1.05,0],.112,.074),.07),c=be(c,je(a-.985,o-1.03,l,.082,.078,.074),.05);let h=Math.abs(l);return c=be(c,Fe(a,o,h,[.68,1.3,.055],[.62,1.55,.125],.055,.03),.035),c=be(c,Fe(a,o,l,[-.5,.86,0],[-.6,.55,0],.03,.03),.05),c};i.paint("skin","#8b7f73",{rough:.95}).soft(s,[-.75,.4,-.3],[1.15,1.7,.3],.058,{color:(a,o,l)=>a>.92||o<.66&&Math.abs(a)<.4?e:a>.38&&a<.74&&Math.abs(l)<.035&&o>1||a<-.57?n:t}),i.paint("pile",F.red).sheet((a,o)=>{let l=(o-.5)*2.7;return[(a-.5)*.52,.785+Math.cos(l)*.25,-Math.sin(l)*.222*(1+.12*Math.abs(o-.5))]},4,12,{color:a=>Math.abs(a-.5)>.38?wn(F.gold):Math.abs(a-.5)<.07?wn(F.cream):wn(F.red)}),i.paint("cloth",F.rope);for(let a of[-.2,.2])i.rope([[.42,.88,a*.9],[0,.78,a*1.28],[-.62,.66,a*1.5],[-1.15,.52,a*1.4]],.014,4);i.rope(Array.from({length:11},(a,o)=>{let l=o/10*Gt;return[.47+Math.sin(l)*.1,.94+Math.sin(l)*.17,Math.cos(l)*.175]}),.026,5);let r=new zt;r.paint("skin","#8b7f73",{rough:.95}).turn(0,-.66,0,[[.052,0],[.054,.05],[.036,.09],[.034,.26],[.048,.34],[.05,.42],[.078,.58],[.05,.68],[0,.7]],8);for(let a=0;a<r.C.length;a+=3)r.P[a+1]<-.57&&(r.C[a]=n.r,r.C[a+1]=n.g,r.C[a+2]=n.b);return{body:i,leg:r}}function q1(){let i=new zt,t=wn("#e8923a"),e=wn("#c4691c"),n=wn("#fff0d2");i.paint("skin","#e8923a",{rough:.95}).soft((s,r,a)=>{let o=je(s,r-.1,a,.2,.115,.155);o=be(o,je(s-.12,r-.1,a-.1,.085,.078,.08),.04);let l=s-.12,c=a-.1;for(let[h,u]of[[-.045,-.035],[.05,-.02]])o=be(o,Fe(s,r,a,[.12+h,.15,.1+u],[.12+h*1.25,.2,.1+u*1.3],.026,.008),.02);for(let h=0;h<6;h++){let u=2.7+h*.42,p=u+.42;o=be(o,Fe(s,r,a,[Math.cos(u)*.2,.05,Math.sin(u)*.165],[Math.cos(p)*.2,.05,Math.sin(p)*.165],.036,.034),.02)}return o},[-.28,-.02,-.25],[.28,.25,.25],.026,{color:(s,r,a)=>Math.hypot(s-.17,r-.075,a-.15)<.055?n:Math.sin(s*46)>.55&&r>.12?e:t,ao:(s,r)=>ve(.6,1,se(0,.1,r))}),i.paint("cloth","#0f8a5f");for(let s of[-1,1])i.place(.06,.085,.165,()=>i.turn(s*.03,0,0,[[0,-.022],[.026,-.018],[.026,.018],[0,.022]],6),{});return i}function Y1(){let i=new zt;Pn(i,0,-.22,0,1.05,{lit:5});let t=e=>{let n=new zt;n.paint("cloth","#d8c79c",{glow:1});for(let s=0;s<4;s++)n.sheet((r,a)=>{let o=.36-s*.055,l=.75-s*.42,c=.075*Math.sin(Math.min(1,r*1.15+.08)*Math.PI);return[e*(.1+Math.cos(l)*o*r),.02+Math.sin(l)*o*r+(a-.5)*c*1.4,-.03-.03*s*r+.03*Math.sin(r*3)]},6,2);return n};return{body:i,left:t(-1),right:t(1)}}var Xa=class{constructor(t){this.world=t;let{scene:e}=t.stage,n=t.mat;this.list=[],this.meshes=[];let s=t.q.name==="low";if(s){let h=new zt;h.turn(0,0,0,[[.27,0],[.2,.7],[.24,1.28],[.1,1.42],[.13,1.62],[0,1.72]],6),this.shadows=new Rn(h.geometry(),new Oi({colorWrite:!1,depthWrite:!1}),60),this.shadows.castShadow=!0,this.shadows.count=0,this.shadows.frustumCulled=!1,e.add(this.shadows)}Wa.forEach((h,u)=>{for(let p of[0,1]){let f=us(W1(h,p),n,8);f.castShadow=!s,f.receiveShadow=!0,e.add(f),(this.meshes[u]||=[])[p]=f}});let r=X1();this.donkey=new xn;let a=new ae(r.body.geometry(),n);this.legs=[[.36,.1],[.36,-.1],[-.36,.1],[-.36,-.1]].map(([h,u])=>{let p=new ae(r.leg.geometry(),n);return p.position.set(h,.66,u),this.donkey.add(p),p}),this.donkey.add(a);let o=new zt;Sc(o),o.paint("plank",F.pale);for(let h of[-.3,.3])o.rope([[.7,.45,h],[1.2,.5,h],[1.75,.62,h*.9]],.026,6);let l=(h,u,p,f,x)=>{let v=new zt;Bt[h].make(v),o.add(v,u,p,f,{k:x})};o.place(0,.46,0,()=>yi(o,-.42,.02,.9,.1)),l("fruit",-.42,.66,.02,.95),l("dates",.05,.46,.12,1.1),l("bread",.45,.46,-.05,1),l("dates",0,.46,-.2,.9),this.cart=new ae(o.geometry(),n),this.cat=new ae(q1().geometry(),n);let c=Y1();this.noor=new xn,this.noor.add(new ae(c.body.geometry(),n),this.left=new ae(c.left.geometry(),n),this.right=new ae(c.right.geometry(),n));for(let h of[this.donkey,this.cart,this.cat,this.noor])h.traverse(u=>{u.castShadow=u.receiveShadow=!!u.isMesh}),e.add(h),h.visible=!1;this.noorAt=ds(0,1.6,2),this.noorTo=this.noorAt.clone()}add(t,e,n,s=0){let r=typeof t=="number"?t%Wa.length:$u.indexOf(t),a={k:r,x:e,z:n,y:0,face:s,sit:0,speed:1.25+Rt(this.list.length,r)*.35,path:null,phase:Rt(r,this.list.length)*6,wait:0};return this.list.push(a),a}clear(){this.list=[],this.show()}walk(t,e,n){t.path=e.slice(),t.then=n,t.sit=0,t.y=0}update(t){let e=!1;for(let s of this.list){if(s.wait>0){s.wait-=t;continue}if(!s.path)continue;e=!0;let r=s.path[0];if(!r){s.path=null,s.then?.(s);continue}let a=r[0]-s.x,o=r[1]-s.z,l=Math.hypot(a,o),c=s.speed*t;if(l<=c)s.x=r[0],s.z=r[1],s.path.shift(),s.path.length||(s.path=null,s.then?.(s));else{s.x+=a/l*c,s.z+=o/l*c;let u=Math.atan2(a,o)-s.face;u=Math.atan2(Math.sin(u),Math.cos(u)),s.face+=u*Math.min(1,t*8)}s.phase+=t*7.5*s.speed}this.show(e),this.moved=e;let n=this.world.time;if(this.noor.visible){this.noorAt.lerp(this.noorTo,1-Math.exp(-t*2.4)),this.noor.position.copy(this.noorAt),this.noor.position.y+=Math.sin(n*1.9)*.07;let s=Math.sin(n*13)*.42+.1;this.left.rotation.y=s,this.right.rotation.y=-s,this.noor.rotation.y=this.world.view.a+Math.sin(n*.7)*.25}return e}show(t=!0){let e=this.meshes.map(()=>[0,0]),n=new ne,s=new Le,r=new rn,a=this.world.time,o=0,l=this.list;if(this.shadows&&l.length>12){let c=this.world.stage.cam,h=ds(0,0,0);l=l.filter(u=>Math.abs(h.set(u.x,1,u.z).project(c).x)<1.2),l.length>20&&(l=l.slice().sort((u,p)=>p.z-u.z).slice(0,20))}for(let c of l){let h=c.sit?1:0,u=this.meshes[c.k][h],p=e[c.k][h]++;if(p>=8)continue;let f=c.path&&!(c.wait>0),x=f?Math.abs(Math.sin(c.phase))*.035:Math.sin(a*1.6+c.phase)*.004;if(r.set(f?.05:0,c.face,f?Math.sin(c.phase)*.045:0,"YXZ"),u.setMatrixAt(p,n.compose(ds(c.x,c.y+x,c.z),s.setFromEuler(r),ds(1,1,1))),this.shadows&&o<60){let v=Wa[c.k].tall||1;this.shadows.setMatrixAt(o++,n.compose(ds(c.x,c.y,c.z),s,ds(h?1.5:1,v*(h?.68:1),h?1.3:1)))}}this.shadows&&(this.shadows.count=o,this.shadows.instanceMatrix.needsUpdate=!0),this.meshes.forEach((c,h)=>c.forEach((u,p)=>{u.count=e[h][p],u.instanceMatrix.needsUpdate=!0})),t&&this.world.shade(!0)}drive(t,e,n,s,r){this.donkey.visible=this.cart.visible=!0;let a=Math.cos(s),o=Math.sin(s);this.donkey.position.set(t,e+Math.abs(Math.sin(r*2))*.012,n),this.donkey.rotation.y=s,this.cart.position.set(t-a*1.72,e,n+o*1.72),this.cart.rotation.y=s,this.cart.rotation.z=Math.sin(r*3.1)*.008,this.legs.forEach((l,c)=>{l.rotation.z=Math.sin(r*2+(c===0||c===3?0:Math.PI))*.38}),this.world.shade(!0)}park(){this.donkey.visible=this.cart.visible=!1,this.world.shade()}};var Z1=260,Uc=1,$1={sandstone:.042,startile:.05,brickpath:.045,deck:.075},dn=class{constructor(t=[]){this.items=[],this.back=[],this.ahead=[],this.load(t)}save(){let t=new Map(this.items.filter(e=>!e.on).map((e,n)=>[e,n]));return[...t.keys()].map(e=>[e.id,e.x,e.z,e.r]).concat(this.items.filter(e=>e.on).map(e=>[e.id,t.get(e.on),e.slot,e.r,1]))}load(t){let e=[];this.items=[];for(let n of Array.isArray(t)?t:[]){let s=Bt[n?.[0]];if(!s||s.layer==="top"||n[4])continue;let r={uid:Uc++,id:n[0],x:n[1]|0,z:n[2]|0,r:(n[3]|0)&3};e.push(r),this.fits(s,r.x,r.z,r.r)&&this.items.push(r)}for(let n of Array.isArray(t)?t:[]){let s=Bt[n?.[0]],r=n?.[4]&&e[n[1]];s?.layer==="top"&&r&&this.items.includes(r)&&Bt[r.id].slots[n[2]]&&!this.items.some(a=>a.on===r&&a.slot===n[2])&&this.items.push({uid:Uc++,id:n[0],on:r,slot:n[2],r:(n[3]|0)&3})}this.settle()}settle(){let t=new Map,e=new Map;for(let n of this.items)if(!n.on){let s=Bt[n.id].layer;if(s==="ground"&&t.set(n.x+","+n.z,$1[n.id]),s==="rug")for(let r of this.cells(n))e.set(r+"",1)}for(let n of this.items)if(!n.on){let s=Bt[n.id].layer,r=this.cells(n).map(a=>t.get(a+"")||0);n.y=s==="ground"?0:s==="rug"?Math.max(.004,...r):s==="over"?0:Math.min(...r)+(this.cells(n).every(a=>e.has(a+""))?.03:0)}for(let n of this.items)if(n.on){let[s,r,a]=Qn(n.on,Bt[n.on.id].slots[n.slot]);n.x=s+we/2-.5,n.z=a+Ie/2-.5,n.y=r}}cells(t,e=Bt[t.id]){let[n,s]=Rr(e,t.r),r=[];for(let a=0;a<n;a++)for(let o=0;o<s;o++)r.push([t.x+a,t.z+o]);return r}openCells(t){let e=Bt[t.id],[n,s]=e.size;return e.open.map(([r,a])=>{let o=r,l=a;return t.r===1&&([o,l]=[s-1-a,r]),t.r===2&&([o,l]=[n-1-r,s-1-a]),t.r===3&&([o,l]=[a,n-1-r]),[t.x+o,t.z+l]})}fits(t,e,n,s,r){let a=this.cells({x:e,z:n,r:s},t);if(a.some(([l,c])=>l<0||c<0||l>=we||c>=Ie))return!1;let o=new Set(a.map(String));return!this.items.some(l=>l!==r&&!l.on&&Bt[l.id].layer===t.layer&&this.cells(l).some(c=>o.has(c+"")))}near(t,e,n,s,r){let[a,o]=Rr(t,s),l=Math.round(e-a/2),c=Math.round(n-o/2),h=[];for(let p=-1;p<=1;p++)for(let f=-1;f<=1;f++){let x=Math.min(we-a,Math.max(0,l+p)),v=Math.min(Ie-o,Math.max(0,c+f));h.push([x,v,Math.hypot(x+a/2-e,v+o/2-n)])}h.sort((p,f)=>p[2]-f[2]);let u=h.find(([p,f])=>this.fits(t,p,f,s,r));return u?{x:u[0],z:u[1],ok:!0}:{x:h[0][0],z:h[0][1],ok:!1}}slot(t,e,n){let s=null,r=1.15;for(let a of this.items)!a.on&&a!==n&&Bt[a.id].slots.forEach((o,l)=>{if(this.items.some(p=>p.on===a&&p.slot===l&&p!==n))return;let[c,,h]=Qn(a,o),u=Math.hypot(c+we/2-t,h+Ie/2-e);u<r&&(r=u,s={on:a,slot:l})});return s}on(t){return this.items.filter(e=>e.on===t)}mark(){this.back.push(this.save()),this.back.length>60&&this.back.shift(),this.ahead=[]}put(t,e,n,s){if(this.items.length>=Z1)return null;let r={uid:Uc++,id:t,r:n,born:s,...e};return delete r.ok,this.items.push(r),this.settle(),r}take(t){let e=[t,...this.on(t)];return this.items=this.items.filter(n=>!e.includes(n)),this.settle(),e}turn(t,e){let n=Bt[t.id];if(t.on)return t.r=t.r+1&3,t.born=e,!0;let[s,r]=Rr(n,t.r),a=t.x+s/2,o=t.z+r/2;for(let l=1;l<4;l++){let c=t.r+l&3,h=this.near(n,a,o,c,t);if(h.ok)return Object.assign(t,{x:h.x,z:h.z,r:c,born:e}),this.settle(),!0}return!1}undo(){return this.back.length?(this.ahead.push(this.save()),this.load(this.back.pop()),!0):!1}redo(){return this.ahead.length?(this.back.push(this.save()),this.load(this.ahead.pop()),!0):!1}walls(){let t=new Set;for(let e of this.items)if(!e.on&&Bt[e.id].layer==="stand"){let n=new Set(this.openCells(e).map(String));for(let s of this.cells(e))n.has(s+"")||t.add(s+"")}return t}path(t,e){let n=this.walls(),s=(o,l)=>l===e[1]&&o===e[0]||(o>=0&&o<we&&l>=0&&l<Ie||Ac.includes(l)&&o>=-4&&o<we+3||o>=-1&&o<=we&&l>=-1&&l<=Ie)&&!n.has(o+","+l),r=new Map([[t+"",null]]),a=[t];for(;a.length;){let o=a.shift();if(o[0]===e[0]&&o[1]===e[1]){let l=[],c=o;for(;c;)l.unshift(c),c=r.get(c+"");return l}for(let[l,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=[o[0]+l,o[1]+c];!r.has(h+"")&&s(...h)&&(r.set(h+"",o),a.push(h))}}return null}count(t){return this.items.filter(e=>t(Bt[e.id],e)).length}stalls(){return this.items.filter(t=>t.id.startsWith("stall"))}seats(){let t=[],e=this.walls();for(let n of this.items)if(Bt[n.id].seats&&t.push({x:n.x,z:n.z,item:n,y:n.y+Bt[n.id].seats[0][1]}),n.id==="rug")for(let s of this.cells(n))e.has(s+"")||t.push({x:s[0],z:s[1],item:n,y:n.y+.03,rug:!0});return t}shaded(){let t=new Set;for(let e of this.items)if(Bt[e.id].shade){let n=this.cells(e);if(Bt[e.id].layer==="over")n.forEach(s=>t.add(s+""));else for(let[s,r]of n)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)t.add([s+a,r+o]+"")}return t}paved(){let t=new Set;for(let e of this.items)Bt[e.id].layer==="ground"&&t.add([e.x,e.z]+"");for(let e=0;e<we;e++)for(let n of Ac)t.add([e,n]+"");return t}longTable(){let t=this.items.filter(s=>s.id==="table"),e=new Set(t),n=[];for(;e.size;){let s=[e.values().next().value];e.delete(s[0]);for(let r=0;r<s.length;r++)for(let a of[...e])this.cells(s[r]).some(([o,l])=>this.cells(a).some(([c,h])=>Math.abs(o-c)+Math.abs(l-h)===1))&&(e.delete(a),s.push(a));s.length>n.length&&(n=s)}return n}};var Ku=["Tonight is the first night of Ramadan.","Your stall opens before the sun does."],ti={sehri:{name:"Sehri",prayer:"Fajr",start:"Serve everybody before Fajr!",end:"It is time for Fajr. Everybody goes to pray.",early:"All served, with time to spare before Fajr!",line:"The stars are still out, and people are hungry."},iftari:{name:"Iftari",prayer:"Maghrib",start:"Every plate has to be ready before Maghrib!",end:"The sun has set. Bismillah.",line:"Nobody eats yet. They take their plates to the mats and wait together."},after:{name:"After iftari",prayer:"Taraweeh",start:"Maghrib is over and everybody is hungry!",end:"It is time for Taraweeh. The pots can rest.",early:"All served, with time to walk to Taraweeh!",line:"This is the biggest crowd of the day."},eid:{name:"Eid morning",prayer:"",start:"Eid Mubarak! Sheer khurma for everybody!",end:"The whole bazaar has eaten. Eid Mubarak!",line:"No clock today, and nothing to pay."}},kc=["Shukran!","JazakAllah khair!","Still hot!","Just like my mother's!","MashaAllah!","You are quick!","Smells wonderful!","For my whole family!"],Qe={gift:"I have no money today.",giftThanks:"They paid with a smile, and the whole line feels lighter.",muezzin:"Quickly please, I call the adhan!",elder:"Elders first",elderThanks:"May Allah reward you, child.",miss:"Auntie Salma gave them dates.",late:"Everybody left gets dates to take along.",burn:["Too crispy! Chutney the goat says yes please.","Chutney calls it extra crunchy.","The goat has never eaten so well."],cousin:"Zaid saved it!",full:"Every pan is full.",no:"Nobody is asking for that right now.",tasting:["No tasting! You are fasting too.","It smells good. That is allowed."],quick:i=>`Quick hands! ${i} in a row`,almost:i=>`${i} is close!`,empty:"Empty! Tap it to fill it again."},Nc={paratha:"Somebody wants a paratha. Tap the dough!",flip:"Flip it!",ready:"It's golden. Tap it to serve!",chai:"Tap the kettle to pour chai.",scoop:"Tap it, and it goes to whoever is waiting.",pot:"Tap the pot to serve a plate.",pan:"Tap it to start cooking.",chop:"Tap three times to chop!",elder:"Let the elder go first. Tap them!"},Fc={egg:"Eggs share the tawa with the parathas, so watch the space.",yogurt:"Yogurt is ready at once.",lassi:"Lassi takes a little longer to pour.",water:"Water is ready at once.",samosa:"Samosas and pakoras share one karahi. Take turns!",sharbat:"Rose sharbat is cold, sweet and very pink.",chaat:"Tap the fruit three times to chop it.",jalebi:"Jalebis fry fast, and burn fast too.",kebab:"Kebabs go on the grill. Turn them once.",haleem:"Haleem cooks all day. The pot holds five plates.",shorba:"Hot lentil soup, with lemon. One pot fills six bowls.",halwa:"Sweet halwa keeps people going until sunset.",kunafa:"One tray of kunafa makes six slices. Then tap for a new tray.",ful:"Ful is slow-cooked beans with warm bread.",mint:"Mint lemonade is what everybody wants after a hot day.",dolma:"Vine leaf rolls are ready at once.",gulab:"Gulab jamun is ready at once, and very hard to stop eating."},ju={"7after":"A caravan has arrived, and every traveler wants chai.","11iftari":"The whole school is here, and children love rose sharbat!","16sehri":"It is a cold morning. Everybody wants hot parathas.","18after":"Many elders are out tonight. Let them go first!","20iftari":"Tonight many people have no money. Everybody eats at your stall!","22sehri":"The hens have been busy. Eggs for everybody!","24after":"People smelled your grill from the next village.","27after":"This is the biggest crowd you have ever seen!","29sehri":"Everybody is up early today!","30after":"Eid is tomorrow, and the whole town is out!"},Qu=[{at:[1,"sehri"],text:"The Prophet Muhammad ﷺ told people to eat sehri, because there is blessing in it.",from:["Bukhari 1923","https://sunnah.com/bukhari/30/32"]},{at:[1,"iftari"],text:"The Prophet Muhammad ﷺ broke his fast with fresh dates before he prayed. If there were none he had dry dates, and if there were none of those, a few sips of water.",from:["Abu Dawud 2356","https://sunnah.com/abudawud:2356"]},{at:[2,"iftari"],text:"The Prophet Muhammad ﷺ said that whoever feeds a fasting person earns the same reward, and the fasting person loses nothing.",from:["Tirmidhi 807","https://sunnah.com/tirmidhi:807"]},{at:[3,"after"],text:"The Prophet Muhammad ﷺ said that the food of two people is enough for three, and the food of three is enough for four.",from:["Bukhari 5392","https://sunnah.com/bukhari:5392"]},{at:[5,"sehri"],text:"The Prophet Muhammad ﷺ taught that being gentle with the young and honoring our elders is part of who we are.",from:["Tirmidhi 1920","https://sunnah.com/tirmidhi:1920"]},{at:[7,"after"],text:"The Prophet Muhammad ﷺ told his friend Abu Dharr (may Allah be pleased with him) to add water when he made broth, and to give some to his neighbors.",from:["Muslim 2625","https://sunnah.com/muslim:2625b"]},{at:[10,"iftari"],text:"The Prophet Muhammad ﷺ told of a man who climbed down a well to bring water to a thirsty dog. Allah thanked him and forgave him. There is a reward for kindness to every living thing.",from:["Bukhari 2363","https://sunnah.com/bukhari:2363"]},{at:[14,"sehri"],text:"The Prophet Muhammad ﷺ taught that clearing something harmful from the road is an act of charity.",from:["Bukhari 2989","https://sunnah.com/bukhari:2989"]}],ct={intro:"Cook, pour and serve the line before the call to prayer. Then get ready for the crowd after iftari!",open:(i,t)=>i>30?"Eid morning":`Day ${i}: ${t}`,first:"Open the stall",days:"All days",stall:"My stall",bazaar:"My bazaar",settings:"Settings",home:"Front page",close:"Close",back:"Back",next:i=>`Next: ${i}`,again:"Play again",nextDay:i=>`Day ${i}`,eidNext:"Eid morning!",go:"Start cooking",newFood:"New on the menu",special:"Today is special",keep:"A light to keep",source:"Where this comes from",served:(i,t)=>`${i} of ${t} people served`,coins:"Coins",quickBest:i=>`Best streak: ${i} in a row`,crispy:i=>i===1?"1 treat for Chutney the goat":`${i} treats for Chutney the goat`,stars:["Auntie Salma fed everybody you could not reach. Next time will go faster!","The line is very happy with you.","Nobody left hungry. What a cook!"],buy:"Buy",have:"You have this",shopText:"Coins come only from cooking. Nothing here costs real money.",shop:{pans:"Bigger pans",kettle:"A better kettle",fire:"A hotter fire",counter:"A longer counter",cousin:"Cousin Zaid",cloth:"New roof cloth"},speed:"Speed",speeds:{calm:"Calm",busy:"Busy",rush:"Rush"},speedText:{calm:"People wait a long time, and the food they want lights up.",busy:"A proper bazaar.",rush:"Very fast hands only."},day:i=>`Day ${i}`,eid:"Eid",locked:"Not yet",pause:"The stall is paused",carry:"Carry on",stop:"Close the stall",stopText:"This rush will start again from the beginning.",comfort:i=>`Your bazaar makes people ${i}% more patient.`,eidDone:"Thirty days and ninety rushes, and the whole bazaar is fed. Eid Mubarak!",tilSky:i=>`Until ${i}`,markets:["The first bazaar","The second bazaar","The third bazaar"],marketText:"The first bazaar is the one behind your stall. Lanterns, plants, water, seats and shade make people more patient.",empty:"Empty. Start something new.",pieces:i=>i===1?"1 piece":i+" pieces",clear:"Clear this bazaar",clearSure:"Clear everything here? Undo can bring it back.",yes:"Yes, clear it",no:"Keep it",needsTable:"Food and table lanterns need a stall, a cart or a table to sit on.",full:"There is no room there. Try the next square.",most:"This bazaar is full to the brim! Take something away to add more.",moved:"Now tap its new place.",taken:"Put away. Undo brings it back.",undo:"Undo",redo:"Do it again",turn:"Turn",move:"Move",away:"Put away",photo:"Take a picture",hours:["Afternoon","Sunset","Night"],sound:"Sounds",voice:"Read aloud",calm:"Less movement",looks:"Picture quality",look:{auto:"Best for this device",low:"Fast",medium:"Good",high:"Beautiful"},reload:"The game opens again to change this. Everything is saved.",photoTip:"Turn and zoom to find a good view. Then press the button.",blur:"Make it look tiny",save:"Save the picture",another:"Another one",skip:"Tap to skip",noSave:"This browser is not letting the game save. You can still play, but your stall will be gone when you close it.",help:["Tap the food on your counter to cook it, pour it or serve it. It goes to the person who has waited longest.","On a keyboard, the number keys tap the food, and Space turns or lifts whatever is ready.","In My bazaar, drag to look around. On a phone, one finger moves along the square and two turn it."],no3d:"This browser cannot show 3D pictures. Try another browser, or update this one."},Oc=["Try a path of star tiles around the fountain.","Paper lanterns look lovely close together.","Press Night to see your bazaar with the lanterns lit.","An archway makes a good front door for a bazaar.","Leave a cushion free. Biscuit the cat will find it."];function tf(i){let{$:t,el:e,sound:n,toast:s,S:r,keep:a,open:o,shut:l,button:c}=i,h=t("#view"),u=new dn([]),p=0,f=null,x=null,v=null,m="stalls",d=null,M,_=()=>i.world,y=()=>i.people,R=()=>i.mode==="build",C=()=>R()||i.mode==="photo",I=()=>_().tallScreen?{x:0,z:.4,a:.05,p:.72,d:25,y:.4}:{x:0,z:.5,a:.14,p:.84,d:22.5,y:.4};function N(U){p=U,l(),Z(),i.go("build"),y().clear(),y().park(),u=new dn(r.free[U]),_().want=I(),_().view={..._().want},b()}function b(){i.mode="build",i.show("#hud"),_().fov=0,_().resize(innerWidth,innerHeight),_().path=null,_().stage.blur=0,M=void 0,_().setHour(r.set.hour||0),ye("#hours"),L(),Et(),i.beds(),y().noor.visible=!0,y().noorTo.set(-3,2.5,3),g()}function g(){i.biscuit(u)}let w=new Map;function L(){t("#tabs").replaceChildren(...Bu.map(([U,O])=>e("button",{role:"tab",textContent:O,"aria-selected":String(U===m),onclick:()=>{n.wake(),n.tap(),m=U,L()}}))),t("#pieces").replaceChildren(...Ba.filter(U=>U.tray===m).map(U=>{let O=w.get(U.id)||e("canvas",{width:184,height:136});return w.set(U.id,O),e("button",{role:"option","aria-selected":String(f?.id===U.id&&!f.carry),"data-id":U.id,onclick:()=>{if(n.wake(),f?.id===U.id&&!f.carry)return Z();n.tap(),B(U.id)}},O,U.name)})),t("#pieces").scrollLeft=0,i.measure()}function k(){let U=Ba.find(K=>K.tray===m&&w.has(K.id)&&!w.get(K.id).done);if(!U)return;let O=w.get(U.id);O.done=!0,_().thumb(U.id,O)}function B(U,O=0){f?.carry&&it(),Wt(null),f={id:U,r:O},$(),Y()}function Z(){f?.carry&&it(),f=null,_()&&(_().ghost(null),$(),R()&&Y())}function $(){document.querySelectorAll("#pieces button").forEach(U=>U.setAttribute("aria-selected",String(!!f&&!f.carry&&U.dataset.id===f.id)))}function it(){f=null,u.undo(),u.ahead=[],ut()}function Y(){let U=[];if(f&&Bt[f.id].layer!=="top"&&U.push({x:0,z:0,w:we,d:Ie,kind:2}),x){let O=x.on?[[Math.round(x.x*2)/2,Math.round(x.z*2)/2]]:u.cells(x),K=Math.min(...O.map(ot=>ot[0])),rt=Math.min(...O.map(ot=>ot[1]));U.push({x:K,z:rt,w:Math.max(...O.map(ot=>ot[0]))-K+1,d:Math.max(...O.map(ot=>ot[1]))-rt+1,kind:1})}v&&U.push({x:v[0],z:v[1],kind:1}),_().marks(U)}function lt(U,O){let K=Bt[f.id];if(K.layer==="top"){let rt=u.slot(U,O);return rt&&{...rt,ok:!0}}return u.near(K,U,O,f.r)}function pt(U,O){let K=_().pick(U,O,f&&Bt[f.id].layer==="top"?.62:0);return K&&[K[0]+we/2,K[1]+Ie/2]}function wt(U,O){if(!f)return;let K=lt(U,O);if(!K)return _().ghost(null);let rt={id:f.id,r:f.r,x:K.x,z:K.z,y:0,...K};if(K.on){let ot={id:f.id,r:f.r,on:K.on,slot:K.slot};u.items.push(ot),u.settle(),u.items.pop(),Object.assign(rt,ot)}_().ghost(f.id,rt,K.ok)}function Vt(U,O,K){let rt=lt(U,O),ot=Bt[f.id];if(!rt)return n.no(),s(ct.needsTable),!1;if(!rt.ok)return K||(n.no(),s(ct.full)),!1;if(K&&(rt.x!==Math.floor(U)||rt.z!==Math.floor(O)))return!1;if(f.carry){let[ft,...nt]=f.carry;delete rt.ok,rt.on?Object.assign(ft,rt):Object.assign(ft,{x:rt.x,z:rt.z}),ft.r=f.r,ft.born=_().time,u.items.push(ft,...nt),u.settle(),f=null,_().ghost(null)}else if(u.mark(),!u.put(f.id,rt,f.r,_().time))return u.back.pop(),s(ct.most),!1;return n.put(ot.tray),Et(),$(),Y(),u.items.length>=10&&i.quest("my-bazaar"),!0}function Wt(U){x=U,t("#bar").hidden=!U,U&&(t("#bar b").textContent=Bt[U.id].name,n.tap(),t("#status").textContent=Bt[U.id].name),R()&&Y()}function st(U){let O=x;if(O){if(U==="close")return Wt(null);if(u.mark(),U==="turn"&&(u.turn(O,_().time)?n.put(Bt[O.id].tray):(u.back.pop(),n.no(),s(ct.full)),Et(),Y()),U==="away"&&(u.take(O),Wt(null),n.away(),Et(),s(ct.taken,!1)),U==="move"){let K=u.take(O);Wt(null),f={id:O.id,r:O.r,carry:K},ut(),Y(),s(ct.moved,!1)}}}function ut(){_().arrange(u.items),y().catSeat&&!u.items.includes(y().catSeat)&&g()}function Et(){ut(),t("#bUndo").disabled=!u.back.length,t("#bRedo").disabled=!u.ahead.length,r.free[p]=u.save(),a(),n.bed("water",u.count(U=>U.water)?.7:0),Y()}function mt(){if(f?.carry)return Z();Wt(null),u.undo()&&(n.away(),Et())}function Ft(){Wt(null),u.redo()&&(n.tap(),Et())}function Ht(){n.bell(.07,2),s(Oc[(Ht.n=(Ht.n??-1)+1)%Oc.length])}function jt(){Z(),Wt(null),i.mode="photo",i.show("#snap"),_().stage.blur=he()?1.1:0,_().marks([]),t("#snap p").textContent=ct.photoTip,t("#snapClose").textContent=ct.back,ye("#snapHours"),t("#shutter").focus()}let he=()=>t("#snapBlur").getAttribute("aria-pressed")==="true",$t=[0,.5,1];function ye(U){t(U).replaceChildren(...ct.hours.map((O,K)=>e("button",{textContent:O,"aria-pressed":String(Math.abs((M??_().hour)-$t[K])<.26),onclick:()=>{n.tap(),M=$t[K],r.set.hour=$t[K],a(),[...t(U).children].forEach((rt,ot)=>rt.setAttribute("aria-pressed",String(ot===K)))}})))}function G(){n.bell(.1,3);let U=he(),O=_().stage,K=O.w,rt=O.h,ot=Math.min(2.5,1920/Math.max(K,rt)),ft=O.ratio;O.q.post&&O.size(K,rt,ot),_().frame(0);let nt=e("canvas",{width:O.r.domElement.width,height:O.r.domElement.height}),xt=nt.getContext("2d");if(xt.drawImage(O.r.domElement,0,0),U&&!O.q.post){let St=(Xt,fe)=>{let z=e("canvas",{width:nt.width>>Xt,height:nt.height>>Xt}),A=z.getContext("2d");return A.imageSmoothingQuality="high",A.drawImage(fe,0,0,z.width,z.height),z},At=St(0,St(2,St(5,St(2,nt)))),yt=At.getContext("2d");yt.globalCompositeOperation="destination-in";let Jt=yt.createLinearGradient(0,0,0,At.height);Jt.addColorStop(0,"#000f"),Jt.addColorStop(.3,"#0000"),Jt.addColorStop(.68,"#0000"),Jt.addColorStop(1,"#000f"),yt.fillStyle=Jt,yt.fillRect(0,0,At.width,At.height),xt.drawImage(At,0,0)}O.q.post&&O.size(K,rt,ft),nt.toBlob(St=>{if(!St)return;let At=URL.createObjectURL(St);d&&URL.revokeObjectURL(d),d=At,o(e("img",{src:At,alt:"Your bazaar"}),e("div",{className:"doors"},c(ct.save,()=>{let yt=e("a",{href:At,download:"My Ramadan Bazaar.jpg"});document.body.append(yt),yt.click(),yt.remove()},"big gold"),c(ct.another,l)))},"image/jpeg",.92)}let Ee=new Map,Ot=null,Qt=U=>{let O=h.getBoundingClientRect();return[(U.clientX-O.left)/O.width,(U.clientY-O.top)/O.height]},Nt=()=>{let[U,O]=[...Ee.values()];return O?{d:Math.hypot(U[0]-O[0],U[1]-O[1]),x:(U[0]+O[0])/2,y:(U[1]+O[1])/2,t:Math.atan2(O[1]-U[1],O[0]-U[0]),w:{..._().want}}:null},ue=(U,O)=>{let K=_().want,rt=2*K.d*Math.tan(_().stage.cam.fov*Math.PI/360)/innerHeight,ot=Math.cos(K.a),ft=Math.sin(K.a),nt=O*Math.min(2,1/Math.cos(K.p));K.x=ge(K.x-(U*ot+nt*ft)*rt,-7.5,7.5),K.z=ge(K.z-(-U*ft+nt*ot)*rt,-5,6)},It=(U,O)=>{let K=_().want;K.a=ge(K.a-U,-.95,.82),K.p=ge(K.p-O,.32,1.22)};h.addEventListener("pointerdown",U=>{n.wake(),C()&&(h.setPointerCapture(U.pointerId),Ee.set(U.pointerId,[U.clientX,U.clientY]),v=null,Ot=Ee.size===1?{far:0,pan:U.button===2||U.shiftKey||U.pointerType!=="mouse"&&_().tallScreen&&R(),paint:R()&&f&&!f.carry&&Bt[f.id].layer==="ground"&&U.button===0,done:new Set}:{...Ot,far:99,pinch:Nt(),paint:!1})}),h.addEventListener("pointermove",U=>{let O=Ee.get(U.pointerId);if(!O){if(R()&&f&&U.pointerType==="mouse"){let ft=pt(...Qt(U));ft&&wt(...ft)}return}let K=U.clientX-O[0],rt=U.clientY-O[1];if(Ee.set(U.pointerId,[U.clientX,U.clientY]),!Ot||!C())return;let ot=_().want;if(Ee.size>1&&Ot.pinch){let ft=Nt(),nt=Ot.pinch;ft&&(ot.d=ge(nt.w.d*nt.d/Math.max(20,ft.d),6,28),ue(ft.x-nt.x,ft.y-nt.y),It(-Math.atan2(Math.sin(ft.t-nt.t),Math.cos(ft.t-nt.t)),0),Object.assign(nt,{x:ft.x,y:ft.y,t:ft.t}));return}if(Ot.far+=Math.abs(K)+Math.abs(rt),!(Ot.far<9)){if(Ot.paint){let ft=pt(...Qt(U));if(ft&&ft[0]>0&&ft[1]>0&&ft[0]<we&&ft[1]<Ie){let nt=Math.floor(ft[0])+","+Math.floor(ft[1]);Ot.done.has(nt)||(Ot.done.add(nt),u.fits(Bt[f.id],Math.floor(ft[0]),Math.floor(ft[1]),0)&&Vt(...ft,!0))}return}Ot.pan?ue(K,rt):It(K*.0052,rt*.0042)}});let P=U=>{if(!Ee.delete(U.pointerId)||!Ot)return;if(Ee.size){Ot.pinch=null;return}let K=Ot;if(Ot=null,K.far>9||U.type==="pointercancel"||!R()||U.button===2){U.button===2&&K.far<=9&&Z();return}J(...Qt(U))};h.addEventListener("pointerup",P),h.addEventListener("pointercancel",P),h.addEventListener("contextmenu",U=>U.preventDefault()),h.addEventListener("wheel",U=>{U.preventDefault(),C()&&(_().want.d=ge(_().want.d*Math.exp(ge(U.deltaY,-90,90)*.0016),6,28))},{passive:!1});function S(U,O){let K=_().touch(U,O);if(K)return K;let rt=_().pick(U,O,0);if(!rt)return null;let ot=Math.floor(rt[0]+we/2),ft=Math.floor(rt[1]+Ie/2);return u.items.find(nt=>!nt.on&&Bt[nt.id].layer==="stand"&&u.cells(nt).some(xt=>xt[0]===ot&&xt[1]===ft))||null}function J(U,O){if(f){let ft=pt(U,O);if(!ft)return;let nt=ft[0]>-.6&&ft[1]>-.6&&ft[0]<we+.6&&ft[1]<Ie+.6;if((nt&&lt(...ft))?.ok)return Vt(...ft);let St=!f.carry&&_().touch(U,O);if(St&&Bt[f.id].layer!=="top")return Z(),Wt(St);nt&&Vt(...ft);return}let K=S(U,O);if(x)return Wt(K===x?null:K);if(K)return Wt(K);let rt=y().noor.position,ot=_().screen(rt.x,rt.y,rt.z);y().noor.visible&&Math.hypot(ot[0]-U,ot[1]-O)<.06&&Ht()}function at(U){let O=_().want,K=U.key.toLowerCase(),rt=document.activeElement!==h&&document.activeElement!==document.body;if(K==="q")O.a=ge(O.a-.16,-.95,.82);else if(K==="e")O.a=ge(O.a+.16,-.95,.82);else if(K==="+"||K==="=")O.d=ge(O.d*.88,6,28);else if(K==="-")O.d=ge(O.d*1.14,6,28);else if(R())if((U.ctrlKey||U.metaKey)&&K==="z")U.shiftKey?Ft():mt();else if((U.ctrlKey||U.metaKey)&&K==="y")Ft();else if(K==="escape")x?Wt(null):Z(),v=null,Y();else if(K==="r")f?(f.r=f.r+1&3,v&&wt(v[0]+.5,v[1]+.5)):st("turn");else if(K==="m"&&x)st("move");else if((K==="delete"||K==="backspace")&&x)st("away");else if(K.startsWith("arrow")&&!rt){v||=[8,6];let ot={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[K];v=[ge(v[0]+ot[0],0,we-1),ge(v[1]+ot[1],0,Ie-1)],f&&wt(v[0]+.5,v[1]+.5),Y()}else if((K==="enter"||K===" ")&&!rt&&v)if(f)Vt(v[0]+.5,v[1]+.5);else{let[ot,ft]=v,nt=u.items.filter(St=>St.on?Math.abs(St.x-ot)<.6&&Math.abs(St.z-ft)<.6:u.cells(St).some(At=>At[0]===ot&&At[1]===ft)),xt={over:0,ground:1,rug:2,stand:3,top:4};nt.sort((St,At)=>xt[Bt[At.id].layer]-xt[Bt[St.id].layer]),Wt(nt[(nt.indexOf(x)+1)%Math.max(1,nt.length)]||null)}else return;else{K==="escape"&&b();return}U.preventDefault()}t("#bUndo").onclick=mt,t("#bRedo").onclick=Ft,t("#bHint").onclick=Ht,t("#bPhoto").onclick=()=>{n.tap(),jt()};for(let U of document.querySelectorAll("#bar button"))U.textContent=ct[U.dataset.do],U.onclick=()=>st(U.dataset.do);return t("#snapClose").onclick=()=>{n.tap(),b()},t("#shutter").onclick=G,t("#snapBlur").textContent=ct.blur,t("#snapBlur").onclick=U=>{let O=!he();U.currentTarget.setAttribute("aria-pressed",String(O)),_().stage.blur=O?1.1:0},{enter:N,key:at,HOME:I,get market(){return u},get hand(){return f},leave(){Z(),Wt(null),_().marks([])},clear(){u.mark(),u.items=[],Wt(null),Et()},resize(){R()&&(_().want=I())},tick(U){if(M!==void 0){let O=_(),K=M-O.hour;Math.abs(K)<.004?(O.setHour(M),M=void 0):O.setHour(O.hour+Math.sign(K)*Math.min(Math.abs(K),U*.4))}R()&&k()}}}var ie={paratha:{name:"Paratha",raw:"Dough",rush:"sehri",day:1,how:"pan",pan:"tawa",cook:[2.4,1.9],burn:5,price:4},chai:{name:"Chai",rush:"both",day:1,how:"pour",time:1.3,price:2},egg:{name:"Eggs",raw:"Eggs",rush:"sehri",day:2,how:"pan",pan:"tawa",cook:[2.6],burn:4.5,price:4},yogurt:{name:"Yogurt",rush:"sehri",day:3,how:"scoop",price:2},lassi:{name:"Lassi",rush:"sehri",day:5,how:"pour",time:1.7,price:3},dates:{name:"Dates",rush:"iftari",day:1,how:"scoop",price:1},pakora:{name:"Pakoras",raw:"Batter",rush:"iftari",day:1,how:"pan",pan:"karahi",batch:3,cook:[3.6],burn:5,price:4},water:{name:"Water",rush:"iftari",day:1,how:"scoop",price:1},samosa:{name:"Samosas",raw:"Samosas",rush:"iftari",day:3,how:"pan",pan:"karahi",batch:3,cook:[4.4],burn:5,price:5},sharbat:{name:"Rose sharbat",rush:"iftari",day:2,how:"pour",time:1.3,price:3},chaat:{name:"Fruit chaat",rush:"iftari",day:6,how:"chop",taps:3,price:4},biryani:{name:"Biryani",rush:"after",day:1,how:"pot",plates:6,refill:3.6,price:6},jalebi:{name:"Jalebi",raw:"Jalebi mix",rush:"after",day:2,how:"pan",pan:"karahi",batch:3,cook:[3.2],burn:4.5,price:4},kebab:{name:"Kebab and naan",raw:"Skewers",rush:"after",day:4,how:"pan",pan:"grill",cook:[2.3,2],burn:5,price:6},haleem:{name:"Haleem",rush:"after",day:8,how:"pot",plates:5,refill:4,price:6},shorba:{name:"Lentil soup",rush:"iftari",day:9,how:"pot",plates:6,refill:3.4,price:4},halwa:{name:"Halwa",rush:"sehri",day:10,how:"pot",plates:5,refill:3.4,price:5},kunafa:{name:"Kunafa",rush:"after",day:12,how:"pot",flat:!0,plates:6,refill:3.6,price:6},ful:{name:"Ful and bread",rush:"sehri",day:13,how:"pot",plates:5,refill:3.8,price:5},mint:{name:"Mint lemonade",rush:"after",day:14,how:"pour",time:1.4,price:3},dolma:{name:"Vine leaf rolls",rush:"iftari",day:15,how:"scoop",price:4},gulab:{name:"Gulab jamun",rush:"after",day:17,how:"scoop",price:3},sheer:{name:"Sheer khurma",rush:"eid",day:31,how:"scoop",price:0}},nr=["sehri","iftari","after"],qn=30,J1={sehri:["paratha","chai"],iftari:["dates","water","pakora"],after:["chai","biryani"]},ef=6;function Ya(i,t){if(i==="eid")return["chai","dates","sheer"];let e=Object.keys(ie).filter(r=>{let a=ie[r];return(a.rush===i||a.rush==="both"&&i!=="iftari")&&a.day<=t});if(e.length<=ef)return e;let n=new Set(e.filter(r=>J1[i].includes(r)||r===nf[t+i]?.food||ie[r].day===t&&t>1)),s=e.filter(r=>!n.has(r));for(let r=0;n.size<ef;r++)n.add(s[(t*2+r)%s.length]);return e.filter(r=>n.has(r))}var nf={"7after":{food:"chai",look:"traveler"},"11iftari":{food:"sharbat",look:"child"},"16sehri":{food:"paratha"},"18after":{guest:"elder"},"20iftari":{guest:"gift"},"22sehri":{food:"egg"},"24after":{food:"kebab"},"27after":{crowd:1.2},"29sehri":{crowd:1.2},"30after":{crowd:1.15}},zc=(i,t)=>Ya(i,t).filter(e=>ie[e].day===t&&t>1&&!(e==="chai"&&i==="after")),Za={calm:{wait:2.4,come:1.9},busy:{wait:1.12,come:1},rush:{wait:.78,come:.74}},K1=i=>{let t=ie[i];return t.how==="chop"?t.taps:t.how!=="pan"?1:t.batch?1.7:1+t.cook.length},Bc=[{id:"kettle",price:[150,1200],what:["Cups fill faster","Cups fill in a blink"]},{id:"pans",price:[300,2e3],what:["Room for one more on every pan","Room for two more, and a second karahi"]},{id:"fire",price:[500,2600],what:["Food cooks faster","Food cooks much faster"]},{id:"counter",price:[900],what:["Four people can order at once"]},{id:"cousin",price:[1600],what:["Cousin Zaid saves food before it burns, and refills the big pots"]},{id:"cloth",price:[300,300,300],what:["A red roof for the stall","A gold roof for the stall","A teal roof with gold stripes"]}],j1=(i,t)=>i[Math.floor(t()*i.length)%i.length];function Q1(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var qa=class{constructor({kind:t="sehri",day:e=1,speed:n="busy",have:s={},comfort:r=0,seed:a}={}){let o=this.r=Q1(a??e*97+t.length*13),l=Za[n],c=Math.min(30,e),h=c/30;Object.assign(this,{kind:t,day:e,speed:n,have:s,t:0,coins:0,happy:0,missed:0,combo:0,best:0,since:9,elders:0,gifts:0,crispy:0,fast:0,out:[],over:!1}),this.foods=Ya(t,e),this.eid=t==="eid";let[u,p]={sehri:[12,.6],iftari:[13,.62],after:[16,.72],eid:[30,0]}[t],f=this.today=nf[e+t]||{};this.total=Math.round((u+c*p)*(f.crowd||1));let x=Array.from({length:this.total},(y,R)=>this.guest(R,o,h)),v=x.reduce((y,R)=>y+R.want.reduce((C,I)=>C+K1(I.food),0),0);this.long=Math.round(v/(.6+.58*Math.sqrt(h))*l.come+12),this.wait=(25-h*8)*l.wait*(1+Math.min(.35,r)),this.places=s.counter?4:3;let m=1+(s.pans||0);this.pans={};for(let y of this.foods){let R=ie[y].pan;R&&(this.pans[R]||=Array.from({length:R==="karahi"?(s.pans||0)>1?2:1:1+m},()=>null))}this.cups=Object.fromEntries(this.foods.filter(y=>ie[y].how==="pour").map(y=>[y,[]])),this.pots=Object.fromEntries(this.foods.filter(y=>ie[y].how==="pot").map(y=>[y,{plates:ie[y].plates,fill:0}])),this.board=Object.fromEntries(this.foods.filter(y=>ie[y].how==="chop").map(y=>[y,0])),this.shelf=[],this.trays=Object.fromEntries(this.foods.filter(y=>ie[y].batch).map(y=>[y,0])),this.fire=[1,1.22,1.5][s.fire||0],this.pour=[1,.68,.4][s.kettle||0],this.coming=[];let d=.5,M=this.long*.8;for(let y=0;y<this.total;y++){this.coming.push({at:d,...x[y]});let R=o()<.2+h*.25;d+=y<2?1.3:R?.6:M/this.total*(.75+o()*.8)}let _=M/Math.max(M,d);this.coming.forEach((y,R)=>R>2&&(y.at*=_)),this.line=[],this.at=Array(this.places).fill(null),this.id=0}guest(t,e,n){let s=this.eid?null:t===Math.floor(this.total*.55)&&this.kind!=="after"&&this.day>1?"muezzin":t>1&&e()<(this.today.guest==="elder"?.45:.14)?"elder":t>2&&e()<(this.today.guest==="gift"?.45:.1)?"gift":null,r={sehri:.3,iftari:.75,after:.7,eid:.4}[this.kind],a=Math.min(3,1+(e()<r+n*.5?1:0)+(e()<r*.2+n*.45?1:0)),o=[],l=this.foods.slice();for(let c of zc(this.kind,this.day))l.push(c,c);if(this.today.food)for(let c=0;c<6;c++)l.push(this.today.food);for(;o.length<(this.day===1&&t<(this.kind==="sehri"?3:2)?1:a);){let c=t===0&&!o.length?this.foods[0]:j1(l,e);o.push({food:c,done:!1})}return{special:s,want:o,look:Math.floor(e()*1e6),as:e()<.7?this.today.look:""}}say(t,e={}){this.out.push({type:t,...e})}news(){let t=this.out;return this.out=[],t}update(t){if(this.over)return;for(this.t+=t,this.since+=t,this.since>5.5&&this.combo&&(this.combo=0);this.coming.length&&this.coming[0].at<=this.t;){let n=this.coming.shift();n.id=this.id++,n.lamp=1,n.state="line",n.long=this.wait*(.8+.2*n.want.length)*(n.special==="muezzin"?.62:1),this.line.push(n),this.say("come",{c:n})}for(let n=0;n<this.places;n++)if(!this.at[n]&&this.line.length){let s=this.line.shift();s.state="walk",s.walk=.9,s.place=n,this.at[n]=s,this.say("step",{c:s})}for(let n of this.line)this.eid||(n.lamp=Math.max(.35,n.lamp-t/n.long*.18));for(let n of this.at){if(!n)continue;if(n.state==="walk"){if(n.walk-=t,n.walk<=0){n.state="order",this.say("order",{c:n});for(let r of[...this.shelf])n.state==="order"&&this.who(r.food)&&this.give(r.food,"shelf",()=>this.shelf.splice(this.shelf.indexOf(r),1));for(let r in this.cups)for(let a of this.cups[r])a.full&&!a.gone&&this.give(r,"s:"+r,()=>a.gone=!0)}continue}if(this.eid)continue;let s=n.lamp;n.lamp-=t/n.long,s>.3&&n.lamp<=.3&&this.say("low",{c:n}),n.lamp<=0&&this.go(n,!1)}for(let n in this.pans)this.pans[n].forEach((s,r)=>{if(!s)return;let a=ie[s.food];if(s.t+=t*(s.state==="cook"?this.fire:1),s.state==="cook"&&s.t>=a.cook[s.side])s.t=0,s.state=s.side<a.cook.length-1?"flip":"ready",this.say("ready",{at:`p:${n}:${r}`,food:s.food,flip:s.state==="flip"});else if(s.state!=="cook"&&s.t>=a.burn){if(this.have.cousin){s.state==="flip"?(s.side++,s.state="cook",s.t=0):a.batch||this.who(s.food)||this.shelf.length<3?this.tap(`p:${n}:${r}`):s.t=0,this.say("cousin",{at:`p:${n}:${r}`});return}this.pans[n][r]=null,this.crispy++,this.combo=0,this.say("burn",{at:`p:${n}:${r}`,food:s.food})}});for(let n in this.cups){for(let s of this.cups[n])s.full||(s.t+=t/(ie[n].time*this.pour),s.t>=1&&(s.full=!0,this.say("full",{at:"s:"+n,food:n}),this.give(n,"s:"+n,()=>s.gone=!0)));this.cups[n]=this.cups[n].filter(s=>!s.gone)}for(let n in this.pots){let s=this.pots[n];s.fill>0?(s.fill-=t,s.fill<=0&&(s.fill=0,s.plates=ie[n].plates,this.say("ready",{at:"s:"+n,food:n}))):!s.plates&&this.have.cousin&&(s.fill=ie[n].refill,this.say("fill",{at:"s:"+n,food:n}))}let e=this.coming.length+this.line.length+this.at.filter(Boolean).length;if(!e||this.t>=this.long&&!this.eid){for(let n of[...this.at,...this.line])n&&this.go(n,!1,!0);this.coming=[],this.over=!0,this.say("end",{early:!e})}}get stars(){let t=this.happy/Math.max(1,this.total);return this.eid||t>=.88?3:t>=.65?2:1}get sky(){return Math.min(1,this.t/this.long)}who(t){return this.at.filter(e=>e?.state==="order"&&e.want.some(n=>n.food===t&&!n.done)).sort((e,n)=>e.lamp-n.lamp)[0]}give(t,e,n){let s=this.who(t);return s?(n?.(),s.want.find(r=>r.food===t&&!r.done).done=!0,this.say("give",{food:t,from:e,c:s}),s.want.every(r=>r.done)?this.go(s,!0):s.lamp=Math.min(1,s.lamp+.12),!0):!1}go(t,e,n){let s=this.at.indexOf(t);if(s>=0?this.at[s]=null:this.line=this.line.filter(r=>r!==t),t.state="gone",e){this.happy++,this.combo=this.since<5.5?this.combo+1:1,this.since=0,this.best=Math.max(this.best,this.combo);let r=0;if(t.special==="gift"){this.gifts++;for(let a of[...this.at,...this.line])a&&(a.lamp=Math.min(1,a.lamp+.3))}else this.eid||(r=t.want.reduce((a,o)=>a+ie[o.food].price,0)+Math.round(t.lamp*3)+Math.min(5,this.combo-1));this.coins+=r,this.say("happy",{c:t,coins:r,combo:this.combo})}else this.missed++,n||(this.combo=0),this.say("miss",{c:t,late:n})}tap(t){if(this.over)return"";let[e,n,s]=t.split(":");if(e==="c"){let a=this.line.find(o=>o.id===+n);return!a||a.special!=="elder"||a.first?"":(this.line=[a,...this.line.filter(o=>o!==a)],a.first=!0,a.lamp=1,this.elders++,this.say("elder",{c:a}),"elder")}if(e==="p"){let a=this.pans[n]?.[+s];if(!a)return"";let o=ie[a.food];if(a.state==="cook")return"";if(a.state==="flip")return a.side++,a.state="cook",a.t=0,this.say("flip",{at:t}),"flip";if(o.batch)return this.pans[n][+s]=null,this.trays[a.food]+=o.batch,this.say("lift",{at:t,food:a.food}),this.give(a.food,t)&&this.trays[a.food]--,"lift";if(!this.give(a.food,t))if(this.shelf.length<3)this.shelf.push({food:a.food}),this.say("shelf",{food:a.food,from:t});else return"full";return this.pans[n][+s]=null,"give"}let r=ie[n];if(!r||!this.foods.includes(n))return"";if(r.how==="scoop")return this.give(n,t)?"give":"no";if(r.how==="pour"){let a=this.cups[n].find(o=>o.full&&!o.gone);return a&&this.give(n,t,()=>a.gone=!0)?(this.cups[n]=this.cups[n].filter(o=>!o.gone),"give"):this.cups[n].length>=2?"full":(this.cups[n].push({t:0}),this.say("pour",{at:t,food:n}),"pour")}if(r.how==="pot"){let a=this.pots[n];return a.fill>0?"":a.plates?this.give(n,t)?(--a.plates===0&&this.say("empty",{at:t,food:n}),"give"):"no":(a.fill=r.refill,this.say("fill",{at:t,food:n}),"fill")}if(r.how==="chop")return this.who(n)?(this.board[n]++,this.say("chop",{at:t,food:n,n:this.board[n]}),this.board[n]>=r.taps?(this.board[n]=0,this.give(n,t),"give"):"chop"):"no";if(r.how==="pan"){if(this.trays[n]&&this.give(n,t))return this.trays[n]--,"give";if(this.trays[n]>=6)return"no";let a=this.pans[r.pan].indexOf(null);return a<0?"full":(this.pans[r.pan][a]={food:n,state:"cook",side:0,t:0},this.say("start",{at:`p:${r.pan}:${a}`,food:n,from:t}),"start")}return""}advise(){for(let s in this.pans)for(let[r,a]of this.pans[s].entries())if(a&&(a.state==="flip"||a.state==="ready"&&this.who(a.food)))return`p:${s}:${r}`;let t=this.line.find(s=>s.special==="elder"&&!s.first);if(t)return"c:"+t.id;let e={},n=this.at.filter(s=>s?.state==="order").sort((s,r)=>s.lamp-r.lamp);for(let s of n)for(let r of s.want)r.done||(e[r.food]=(e[r.food]||0)+1);for(let s of n)for(let r of s.want)if(!r.done){let a=ie[r.food],o="s:"+r.food;if(a.how==="scoop"||a.how==="chop")return o;if(a.how==="pot"){if(!this.pots[r.food].fill)return o;continue}if(a.how==="pour"){if(this.cups[r.food].length<Math.min(2,e[r.food]))return o;continue}if(this.trays[r.food]||this.pans[a.pan].filter(c=>c?.food===r.food).length*(a.batch||1)<e[r.food]&&this.pans[a.pan].includes(null))return o}for(let s in this.pans)for(let[r,a]of this.pans[s].entries())if(a?.state==="ready"&&this.shelf.length<3&&(ie[a.food].batch||1)===1)return`p:${s}:${r}`;for(let s in this.pans)for(let[r,a]of this.pans[s].entries())if(a?.state==="ready"&&ie[a.food].batch)return`p:${s}:${r}`;for(let s in this.pots)if(!this.pots[s].plates&&!this.pots[s].fill)return"s:"+s;return""}};var ni=(i,t,e,n,s)=>{zt.detail<1&&(n=Math.round(n*.65));for(let r=0;r<n;r++){let a=r*2.4,o=Math.sqrt((r+.4)/n);s(Math.cos(a)*o*t,e+(1-o*o)*t*.5,Math.sin(a)*o*t,r)}},ei=(i,t=.2,e="#f0e6cf")=>i.paint("smooth",e,{rough:.28}).turn(0,0,0,[[t*.6,0],[t*.95,t*.12],[t,t*.17],[t*.93,t*.17],[t*.6,t*.07],[0,t*.06]],20).paint("smooth",F.teal,{rough:.25}).turn(0,.002,0,[[t*.94,t*.175],[t*.87,t*.155]],20),Sn=(i,t=.15,e=F.clay,n=.75)=>i.paint("plaster",e,{rough:.55}).turn(0,0,0,[[t*.5,0],[t*.6,t*.08],[t*.95,t*n*.7],[t,t*n],[t*.9,t*n],[t*.82,t*n*.7]],18),Ze=(i,t,e,n,s=.3)=>i.paint("skin",n,{rough:s}).turn(0,0,0,[[t,e],[t*.6,e+t*.1],[0,e+t*.13]],16),qi=(i,t,e,n,s=.85)=>{i.paint("smooth","#dfeae6",{rough:.12}).turn(0,0,0,[[t*.72,0],[t*1.02,e],[t*.94,e],[t*.9,e*s]],12),i.paint("smooth",n,{rough:.2}).turn(0,0,0,[[t*.74,e*.06],[t*.99,e*s],[0,e*s]],12)},ze=(i,t,e,n,s,r,a="#4f8f3a")=>{i.paint("skin",a,{rough:.6}),i.place(t,e,n,()=>{let o=[[0,0,0],[.018,.008,.02],[0,.004,.048],[-.018,.008,.02]].map(l=>i.put(...l,0,1,0,l[0],l[2]));i.tri(o[0],o[2],o[1]),i.tri(o[0],o[3],o[2]),i.tri(o[0],o[1],o[2]),i.tri(o[0],o[2],o[3])},{ry:r,k:s})},Pr=(i,t,e,n,s=1,r=.05)=>{let a=[[t*.94,0],[t,e*.4],[t*.93,e*.9],[t*.5,e],[0,e*.98]];i.paint("skin",n,{rough:.72}).turn(0,0,0,a,20,{ribs:r*.5})},Hc=(i,t,e,n,s,r=.03,a=0)=>{i.paint("skin",s,{rough:.8});for(let o=0;o<n;o++){let l=o*2.4+a,c=Math.sqrt((o+.5)/n)*t*.82;i.place(Math.cos(l)*c,e,Math.sin(l)*c,()=>i.plate(0,0,0,Ue(r*(.6+Rt(o,a)*.7),r*.5,5,o),.001))}},Gc=(i,t,e,n,s,r,a)=>i.paint("skin",r,{rough:.5}).place(t,e,n,()=>i.turn(0,0,0,[[0,-s*.7],[s*.8,-s*.45],[s*(.9+Rt(a)*.25),.05*s],[s*.7,s*.55],[0,s*.75]],7,{ribs:.09}),{ry:a,rx:Rt(a,2)-.5}),Wc=(i,t,e,n,s,r,a)=>{i.paint("skin",a,{rough:.5}),i.place(t,e,n,()=>{let o=[[.062,0,.036],[-.062,0,.036],[0,0,-.072]],l=[0,.066,0],c=(h,u,p)=>{let f=u[0]-h[0],x=u[1]-h[1],v=u[2]-h[2],m=p[0]-h[0],d=p[1]-h[1],M=p[2]-h[2],_=x*M-v*d,y=v*m-f*M,R=f*d-x*m;i.tri(i.put(...h,_,y,R,h[0],h[2]),i.put(...u,_,y,R,u[0],u[2]),i.put(...p,_,y,R,p[0],p[2]))};c(o[1],o[0],l),c(o[0],o[2],l),c(o[2],o[1],l)},{ry:r,rx:(Rt(r)-.5)*.5,k:s})},sf=(i,t,e,n,s,r,a)=>i.paint("smooth",r,{rough:.14}).place(t,e,n,()=>i.rope(Array.from({length:22},(o,l)=>{let c=l/21,h=c*Gt*2.6+a,u=s*(.2+.8*c);return[Math.cos(h)*u,.004*Math.sin(h*3),Math.sin(h)*u]}),s*.15,5)),Lr=(i,t,e,n,s,r,a=0)=>i.place(t,e,n,()=>{i.paint("plank",F.pale).rope([[0,0,-s*.62],[0,0,s*.62]],.007,4),i.paint("skin",r,{rough:.55}),i.rope(Array.from({length:13},(o,l)=>[0,0,-s*.42+l/12*s*.84]),o=>.034+.006*Math.sin(o*40)-.02*Math.max(0,Math.abs(o-.5)*2-.86)*7,7)},{ry:a}),rf=(i,t,e,n)=>{Ze(i,t,e,"#efdcae",.7),i.paint("smooth","#fff3d6",{rough:.5});let s=["#fff6e0","#f3b63a","#ffefc8","#e8872c"];ni(i,t*.95,e+.015,n,(r,a,o,l)=>{i.paint("smooth",s[l%4],{rough:.45}),i.box(r,a,o,.036,.009,.01,{ry:l*1.7,rz:(Rt(l)-.5)*.8,bevel:0})});for(let r=0;r<3;r++)Gc(i,Math.cos(r*2.1)*t*.45,e+t*.42,Math.sin(r*2.1)*t*.45,t*.2,"#7a3d1c",r+2);for(let r=0;r<5;r++)ze(i,Math.cos(r*1.4)*t*.5,e+t*.5,Math.sin(r*1.4)*t*.5,1,r)},af=(i,t,e,n)=>{for(let s=0;s<n;s++)i.paint("skin",s%3?"#f3e2bd":"#6f9c3c",{rough:.6}).box(Math.cos(s*2.4)*t*Math.sqrt((s+.5)/n),e,Math.sin(s*2.4)*t*Math.sqrt((s+.5)/n),.026,.007,.012,{ry:s*1.9,bevel:0})},Vc=(i,t,e,n,s=.11)=>i.place(t,e,n,()=>i.turn(0,-s,0,[[0,0],[.026,.008],[.031,s],[.026,s*2-.008],[0,s*2]],8),{rx:Math.PI/2}),of=i=>[[0,-i],[i*.7,-i*.7],[i,0],[i*.7,i*.7],[0,i]],tx=(i,t,e)=>{let s=[[0,-t*.6],[Math.sin(.5)*t,Math.cos(.5)*t-t*.6],[0,t*.42],[-Math.sin(.5)*t,Math.cos(.5)*t-t*.6]];i.paint("skin","#f4dfae",{rough:.6}).plate(0,0,0,s,e*.7),i.paint("pile","#e2832a",{rough:.5}).plate(0,e*.7,0,s.map(r=>[r[0]*.99,r[1]*.99]),e*.3)},lf={paratha:i=>{ei(i);for(let t=0;t<2;t++)i.place(.01*t,.03+t*.022,0,()=>Pr(i,.165,.022,"#cf9446",t),{ry:t});Hc(i,.16,.076,12,"#8d5220",.022)},egg:i=>{ei(i),i.paint("skin","#fbf4e2",{rough:.35}).soft((t,e,n)=>Math.hypot(t,e*5,n)-.125-.018*Math.sin(Math.atan2(n,t)*5),[-.17,-.01,-.17],[.17,.05,.17],.022,{}),i.place(0,.03,0,()=>{}),i.paint("smooth","#f2a51f",{rough:.16}).turn(.01,.024,.01,[[.05,0],[.045,.02],[.02,.034],[0,.036]],14),ze(i,.09,.03,.05,1,1),ze(i,-.08,.03,.06,1,3)},chai:i=>{i.paint("smooth",F.cream,{rough:.3}).turn(0,0,0,[[.07,0],[.12,.012],[.125,.02],[.07,.014],[0,.014]],16),i.place(0,.014,0,()=>{i.paint("plaster","#b9693c",{rough:.6}).turn(0,0,0,[[.042,0],[.062,.05],[.072,.115],[.064,.115],[.06,.095]],14),i.paint("smooth","#b5763a",{rough:.18}).turn(0,0,0,[[.061,.098],[0,.1]],14)})},yogurt:i=>{Sn(i,.13),Ze(i,.115,.07,"#fbf6e8",.35),i.paint("skin","#a5562a");for(let t=0;t<6;t++)i.box(Math.cos(t*2)*.05,.083,Math.sin(t*2)*.05,.012,.004,.012,{bevel:0});ze(i,.03,.088,0,1,2)},lassi:i=>{qi(i,.066,.2,"#fbf1dc"),i.paint("smooth","#fffaf0",{rough:.6}).turn(0,.168,0,[[.062,0],[.05,.022],[0,.028]],12),i.paint("skin","#5a8a36");for(let t=0;t<5;t++)i.box(Math.cos(t*2.2)*.03,.192,Math.sin(t*2.2)*.03,.012,.004,.007,{bevel:0,ry:t})},dates:i=>{ei(i,.18),i.paint("skin","#5b2712",{rough:.26}),ni(i,.11,.045,14,(t,e,n,s)=>i.place(t,e,n,()=>i.turn(0,-.034,0,[[0,0],[.02,.014],[.023,.034],[.018,.056],[0,.068]],7),{rx:1.35+Rt(s)*.4,ry:Rt(s,3)*6}))},water:i=>qi(i,.066,.17,"#a9d6dc",.8),sharbat:i=>{qi(i,.064,.2,"#d8364a",.86),i.paint("smooth","#ffe9e4",{rough:.1}).box(.015,.165,.01,.034,.03,.034,{ry:.5,bevel:.006}),ze(i,-.02,.18,0,1.2,1),ze(i,-.01,.182,.01,1.1,3)},pakora:i=>{ei(i),ni(i,.13,.055,9,(t,e,n,s)=>Gc(i,t,e,n,.045,s%3?"#c67c24":"#d99237",s+1)),ze(i,.12,.06,.06,1.2,2)},samosa:i=>{ei(i);for(let t=0;t<3;t++)Wc(i,Math.cos(t*2.1)*.08,.03,Math.sin(t*2.1)*.08,1.35,t*2,"#cf8a34");i.paint("smooth","#4f8a34",{rough:.2}).turn(0,.02,0,[[.04,0],[.045,.02],[0,.02]],10)},chaat:i=>{Sn(i,.14,"#2a6f7b");let t=["#d9402f","#f2a52c","#f7ecc4","#7dab3c","#c93a52","#f3d04a"];ni(i,.11,.075,22,(e,n,s,r)=>i.paint("skin",t[r%6],{rough:.3}).box(e,n,s,.036,.032,.036,{ry:r,rx:Rt(r)*.8,bevel:.007})),ze(i,0,.15,0,1.3,2)},biryani:i=>{ei(i,.21),i.place(0,.015,0,()=>rf(i,.15,.02,46))},jalebi:i=>{ei(i);for(let t=0;t<3;t++)sf(i,Math.cos(t*2.1)*.065,.045+t*.012,Math.sin(t*2.1)*.065,.075,"#e8801a",t)},kebab:i=>{ei(i,.21),i.place(-.03,.02,0,()=>Pr(i,.155,.02,"#dcae6a",2,.1),{kz:1.15,kx:.95}),Hc(i,.13,.042,8,"#9a6228",.02),Lr(i,.03,.075,0,.28,"#6b2f17",.25),Lr(i,.1,.07,0,.28,"#74351a",.18),ze(i,-.08,.05,.08,1.3,1)},haleem:i=>{Sn(i,.145),Ze(i,.125,.078,"#9a5a24",.45),i.paint("skin","#5a2a10");for(let t=0;t<9;t++)i.box(Math.cos(t*2.4)*.06,.092,Math.sin(t*2.4)*.06,.03,.005,.006,{ry:t,bevel:0});ze(i,.02,.1,.02,1.2,1),i.paint("smooth","#f2cf3c",{rough:.3}).box(-.05,.095,0,.045,.02,.02,{ry:.6})},shorba:i=>{Sn(i,.145,"#2a6f7b"),Ze(i,.125,.078,"#e3a22e",.35),i.paint("skin","#f6dd62",{rough:.4}).turn(.045,.092,.02,[[.034,0],[.034,.008],[0,.009]],10),ze(i,-.05,.095,0,1.4,1),ze(i,-.03,.097,.03,1.2,3),i.paint("skin","#b5441f");for(let t=0;t<6;t++)i.box(Math.cos(t*2.4)*.05-.01,.094,Math.sin(t*2.4)*.05,.01,.003,.01,{bevel:0})},halwa:i=>{Sn(i,.14,F.cream),Ze(i,.122,.082,"#d98a26",.4),af(i,.07,.1,9)},ful:i=>{Sn(i,.15),Ze(i,.13,.076,"#7d4a26",.4),i.paint("skin","#5d3018",{rough:.4}),ni(i,.09,.085,11,(t,e,n,s)=>i.turn(t,e-.012,n,[[0,0],[.018,.01],[0,.024]],6)),ze(i,.03,.115,.02,1.3,1),i.place(.1,.05,-.06,()=>Pr(i,.1,.016,"#dcae6a",3),{rx:-.7,rz:-.3})},dolma:i=>{ei(i),i.paint("skin","#4d6b2c",{rough:.42});for(let[t,e,n]of[[-.07,.05,0],[0,.05,0],[.07,.05,0],[-.035,.1,0],[.035,.1,0]])Vc(i,t,e,n);i.paint("skin","#f3d04a",{rough:.4}).turn(.1,.045,.1,[[.032,0],[.032,.012],[0,.013]],10)},kunafa:i=>{ei(i,.2),i.place(0,.03,-.02,()=>tx(i,.22,.05)),i.paint("skin","#6f9c3c",{rough:.7});for(let t=0;t<14;t++){let e=.02+Rt(t)*.12;i.box((Rt(t,2)-.5)*e*.9,.083,e-.06,.012,.007,.012,{ry:t,bevel:0})}},mint:i=>{qi(i,.064,.2,"#c6d877",.86),i.paint("smooth","#f4fbe8",{rough:.1}).box(.018,.165,.008,.034,.03,.034,{ry:.5,bevel:.006});for(let t=0;t<4;t++)ze(i,-.02,.178,0,1.4,t*1.4)},gulab:i=>{Sn(i,.14,F.cream),Ze(i,.12,.062,"#d08a2c",.12);for(let t=0;t<4;t++)i.paint("skin","#7d3612",{rough:.2}).turn(t<3?Math.cos(t*2.1)*.055:0,t<3?.095:.14,t<3?Math.sin(t*2.1)*.055:0,of(.044),10);i.paint("skin","#6f9c3c");for(let t=0;t<5;t++)i.box(Math.cos(t*2)*.02,.183,Math.sin(t*2)*.02,.01,.005,.01,{bevel:0})},sheer:i=>{Sn(i,.14,F.cream),Ze(i,.122,.076,"#fff1d2",.3),i.paint("smooth","#f0d8a0");for(let t=0;t<12;t++)i.box(Math.cos(t*2.4)*.06,.09,Math.sin(t*2.4)*.06,.05,.003,.004,{ry:t*1.3,bevel:0});i.paint("skin","#6b3416",{rough:.3});for(let t=0;t<4;t++)i.box(Math.cos(t*1.7)*.05,.094,Math.sin(t*1.7)*.05,.022,.01,.012,{ry:t});i.paint("skin","#6e9a3c");for(let t=0;t<6;t++)i.box(Math.cos(t*2.9)*.07,.092,Math.sin(t*2.9)*.07,.014,.006,.008,{ry:t,bevel:0})}},cf={paratha:i=>{Pr(i,.2,.026,"#d29a50",1),Hc(i,.19,.026,13,"#8d5220",.026)},egg:i=>ex(i),pakora:i=>ni(i,.17,.02,9,(t,e,n,s)=>Gc(i,t,.025,n,.05,s%3?"#c67c24":"#d99237",s+1)),samosa:i=>{for(let t=0;t<6;t++)Wc(i,Math.cos(t*1.05)*.13,.005,Math.sin(t*1.05)*.13,1.25,t*2,"#cf8a34")},jalebi:i=>{for(let t=0;t<5;t++)sf(i,t?Math.cos(t*1.57)*.125:0,.02,t?Math.sin(t*1.57)*.125:0,.068,"#e8801a",t)},kebab:i=>{Lr(i,-.05,.03,0,.42,"#6b2f17"),Lr(i,.05,.03,0,.42,"#74351a")}};function ex(i){i.paint("skin","#fbf4e2",{rough:.35}).soft((t,e,n)=>Math.hypot(t,e*5,n)-.15-.022*Math.sin(Math.atan2(n,t)*5),[-.2,-.01,-.2],[.2,.06,.2],.026,{}),i.paint("smooth","#f2a51f",{rough:.16}).turn(.01,.022,.01,[[.055,0],[.05,.022],[.022,.036],[0,.038]],14)}var nx=(i,t)=>{i.paint("smooth","#ff7a2a",{glow:3,rough:.9}).turn(0,.05,0,[[t,0],[0,.02]],10),i.paint("earth","#2a211c");for(let e=0;e<9;e++)i.box(Math.cos(e*2.4)*t*.3*Math.sqrt(e),.05,Math.sin(e*2.4)*t*.3*Math.sqrt(e),.07,.05,.06,{ry:e,bevel:.012})},Mi=(i,t,e=.2)=>{i.paint("plaster","#a5653f",{rough:.9}).turn(0,0,0,[[t*1.04,0],[t*1.1,e*.3],[t*1.02,e*.9],[t*.92,e],[t*.84,e*.94],[t*.8,e*.2]],20),nx(i,t*.8)},Ir=(i,t,e,n="#b9693a")=>{i.paint("brass",n,{metal:1,rough:.32}).turn(0,0,0,[[t*.62,0],[t*.98,e*.14],[t*1.05,e*.5],[t*.86,e*.86],[t*.97,e],[t*.91,e],[t*.8,e*.84]],26);for(let s of[-1,1])i.rope([[s*t*1.02,e*.62,-.06],[s*t*1.2,e*.68,-.03],[s*t*1.2,e*.68,.03],[s*t*1.02,e*.62,.06]],.014,6)},Ja={tawa:{w:1.25,make:i=>{Mi(i,.5),i.paint("brass","#3a3735",{metal:.85,rough:.42}).turn(0,.2,0,[[.54,0],[.585,.028],[.57,.04],[.3,.05],[0,.052]],30),i.rope([[0,.235,.56],[0,.26,.74],[0,.25,.86]],.02,6)},top:.255,spots:i=>i===2?[[-.24,0],[.24,0]]:i===3?[[-.23,.13],[.23,.13],[0,-.26]]:[[-.23,-.21],[.23,-.21],[-.23,.21],[.23,.21]],k:1.04},karahi:{w:1,make:i=>{Mi(i,.38,.17),i.paint("brass","#3a3735",{metal:.85,rough:.4}).turn(0,.14,0,[[.16,0],[.36,.1],[.45,.21],[.46,.225],[.44,.225],[.34,.11]],26);for(let t of[-1,1])i.rope([[t*.44,.33,-.07],[t*.54,.37,-.05],[t*.54,.37,.05],[t*.44,.33,.07]],.015,6);i.paint("smooth","#d08a1e",{rough:.08}).turn(0,0,0,[[.4,.305],[0,.307]],24)},top:.305,spots:()=>[[0,0]],k:1.35},grill:{w:1.25,make:i=>{i.paint("brass","#4a433c",{metal:.7,rough:.55}),i.box(0,0,-.27,1.12,.24,.03,{bevel:.008}),i.box(0,0,.27,1.12,.24,.03,{bevel:.008});for(let t of[-.55,.55])i.box(t,0,0,.03,.24,.55,{bevel:.008});i.box(0,0,0,1.1,.03,.53,{bevel:0}),i.paint("smooth","#ff7a2a",{glow:3,rough:.9}).box(0,.09,0,1.06,.02,.5,{bevel:0,skip:"yY".replace("y","")}),i.paint("earth","#2a211c");for(let t=0;t<34;t++)i.box((Rt(t)-.5)*1.02,.095,(Rt(t,3)-.5)*.46,.085,.05,.07,{ry:t,bevel:.014})},top:.235,spots:i=>Array.from({length:i},(t,e)=>[((e+.5)/i-.5)*1,0]),k:1.12}},$a=(i,t,e,n,s=2)=>{for(let r=0;r<s;r++)i.place(t+r*.13,0,e+r%2*.05,()=>n(i))},hf={paratha:i=>{on(i,0,0,0,.68,.035,.46,3,F.pale),i.paint("smooth","#f2e4c6",{rough:.85}),ni(i,.17,.075,7,(t,e,n)=>i.turn(t-.09,e-.02,n,[[.045,-.03],[.066,0],[.05,.035],[0,.05]],12)),i.paint("plank",F.pale).rope([[.14,.075,-.2],[.16,.075,-.13]],.018,7),i.rope([[.16,.075,-.13],[.2,.075,.1]],.036,9),i.rope([[.2,.075,.1],[.215,.075,.18]],.018,7)},egg:i=>{i.paint("wicker","#b98b4e").turn(0,0,0,[[.2,0],[.28,.05],[.3,.13],[.285,.135],[.24,.06]],20),i.paint("cloth","#d9c79a").turn(0,0,0,[[.26,.09],[0,.11]],14),ni(i,.17,.125,9,(t,e,n,s)=>{i.paint("smooth",s%3?"#f3e3c8":"#d9a878",{rough:.45}),i.place(t,e,n,()=>i.turn(0,-.045,0,[[0,0],[.034,.016],[.045,.045],[.034,.082],[0,.11]],10),{rx:.5+Rt(s),ry:s})})},chai:i=>{i.place(-.08,0,0,()=>{Mi(i,.19,.1),i.paint("brass","#c9923c",{metal:1,rough:.24}).turn(0,.1,0,[[.13,0],[.205,.07],[.215,.16],[.14,.27],[.09,.295],[.1,.31],[.05,.35],[.018,.37],[.028,.4],[0,.42]],20),i.rope([[.16,.2,0],[.27,.27,0],[.31,.38,0],[.35,.4,0]],t=>.034-t*.014,8),i.rope([[-.15,.32,0],[-.12,.48,0],[0,.53,0],[.12,.48,0],[.13,.33,0]],.013,6)})},yogurt:i=>{i.place(-.06,0,-.02,()=>{Sn(i,.25,F.clay,.62),Ze(i,.22,.13,"#fbf6e8",.3),i.paint("plank",F.pale).rope([[.05,.15,.02],[.16,.25,.08],[.24,.34,.12]],.013,5)});for(let t=0;t<3;t++)i.place(.25,t*.04,.12,()=>Sn(i,.085,"#a55d38"))},lassi:i=>{i.paint("plaster","#b56b3f",{rough:.7}).turn(-.06,0,-.02,[[.1,0],[.21,.08],[.23,.2],[.17,.32],[.13,.36],[.16,.4],[.14,.4],[.115,.36]],18),i.paint("smooth","#fffaf0",{rough:.6}).turn(-.06,0,-.02,[[.13,.375],[0,.39]],14),i.paint("plank",F.dark).post(-.06,.3,-.02,.015,.34,6),$a(i,.2,.13,t=>qi(t,.05,.15,"#dfeae6",.1),1)},dates:i=>{let t=new zt;Bt.dates.make(t),i.add(t,0,0,0,{k:1.25})},water:i=>{i.paint("smooth","#2f8c9a",{rough:.16}).turn(-.07,0,-.03,[[.1,0],[.17,.05],[.185,.17],[.11,.3],[.065,.39],[.095,.45],[.08,.445],[.05,.39]],18),i.paint("smooth",F.gold,{rough:.3});for(let t=0;t<8;t++){let e=t/8*Gt;i.place(-.07+Math.cos(e)*.186,.17,-.03+Math.sin(e)*.186,()=>i.plate(0,0,0,Ue(.035,.024,8),.003),{rx:Math.PI/2,ry:Math.PI/2-e})}$a(i,.16,.12,t=>qi(t,.05,.13,"#a9d6dc",.75))},sharbat:i=>{i.place(-.07,0,-.02,()=>{i.paint("smooth","#dfeae6",{rough:.1}).turn(0,0,0,[[.12,0],[.155,.04],[.15,.26],[.11,.33],[.125,.38],[.11,.375]],18),i.paint("smooth","#d02c42",{rough:.16}).turn(0,0,0,[[.118,.012],[.157,.05],[.152,.25],[0,.255]],18),i.rope([[-.13,.32,0],[-.24,.3,0],[-.25,.16,0],[-.15,.09,0]],.016,6);for(let t=0;t<4;t++)ze(i,Math.cos(t*1.6)*.05,.27,Math.sin(t*1.6)*.05,2,t)}),$a(i,.17,.12,t=>qi(t,.05,.14,"#dfeae6",.1))},pakora:i=>{i.place(-.05,0,0,()=>{Sn(i,.23,"#2a6f7b",.66),Ze(i,.2,.125,"#dba83e",.35);for(let t=0;t<7;t++)ze(i,Math.cos(t*2.4)*.11,.15,Math.sin(t*2.4)*.11,1.4,t,t%2?"#5f8f3a":"#a5622a");i.paint("plank",F.pale).rope([[.03,.15,0],[.16,.24,.06],[.27,.32,.1]],.014,5)}),i.paint("skin","#a5622a",{rough:.35}).turn(.26,.05,.13,[[0,-.05],[.04,-.03],[.05,0],[.03,.035],[0,.055]],10)},samosa:i=>{on(i,0,0,0,.62,.03,.44,3,F.timber);for(let t=0;t<8;t++)Wc(i,(t%4-1.5)*.14,.03,t<4?-.1:.1,1.15,t*1.3,"#ecd9ae")},jalebi:i=>{i.place(-.08,0,0,()=>{Sn(i,.2,F.cream,.7),Ze(i,.17,.118,"#ef8f22",.2)}),i.paint("cloth",F.cream).place(.2,.05,.02,()=>i.turn(0,0,0,[[.012,0],[.085,.16],[.07,.22],[.03,.25],[.05,.29],[0,.3]],12,{ribs:.05}),{rx:1.15,ry:.5})},kebab:i=>{on(i,0,0,0,.62,.03,.46,3,F.pale);for(let t=0;t<6;t++)Lr(i,-.23+t*.092,.065,0,.36,"#b0573a",.08);ze(i,.24,.04,.12,2,1)},chaat:i=>{on(i,0,0,0,.62,.035,.44,3,F.pale);let t=[["#c9302a",.052,-.18,-.08],["#f0a02a",.055,-.06,-.12],["#7d9a34",.05,.07,-.1]];for(let[e,n,s,r]of t)i.paint("skin",e,{rough:.32}).turn(s,.035+n,r,[[0,-n],[n*.8,-n*.6],[n,0],[n*.75,n*.66],[0,n*.88]],12);i.paint("skin","#f0cf3f",{rough:.5}).rope([[.13,.07,-.1],[.2,.08,-.04],[.23,.07,.06]],e=>.03*Math.sin(Math.min(1,e*.8+.18)*3.1)+.006,7),ni(i,.09,.05,12,(e,n,s,r)=>i.paint("skin",["#d9402f","#f2a52c","#f7ecc4","#7dab3c"][r%4],{rough:.3}).box(e-.1,n,s+.1,.034,.03,.034,{ry:r,bevel:.006})),i.paint("smooth","#dfe6e4",{rough:.18,metal:.9}).box(.1,.037,.13,.2,.006,.04,{ry:.3,bevel:0}),i.paint("plank",F.dark).box(.24,.035,.085,.11,.024,.03,{ry:.3})},biryani:i=>{Mi(i,.27,.12),i.place(0,.12,0,()=>{Ir(i,.34,.36),rf(i,.28,.3,70),i.paint("brass",F.brass,{metal:1}).rope([[.08,.4,.05],[.22,.52,.1],[.34,.62,.14]],.014,6)})},haleem:i=>{Mi(i,.25,.12),i.place(0,.12,0,()=>{Ir(i,.31,.32,"#8d8578"),Ze(i,.26,.268,"#96551f",.4);for(let t=0;t<6;t++)ze(i,Math.cos(t*2.4)*.12,.31,Math.sin(t*2.4)*.12,1.5,t);i.paint("plank",F.pale).rope([[.04,.3,.02],[.1,.5,.05],[.15,.68,.08]],.018,6)})},shorba:i=>{Mi(i,.27,.12),i.place(0,.12,0,()=>{Ir(i,.33,.33,"#c98a3c"),Ze(i,.27,.27,"#e3a22e",.35);for(let t=0;t<5;t++)ze(i,Math.cos(t*2.4)*.13,.315,Math.sin(t*2.4)*.13,1.6,t);i.paint("brass",F.brass,{metal:1}).rope([[.06,.3,.03],[.14,.5,.07],[.2,.68,.1]],.016,6)})},halwa:i=>{Mi(i,.27,.12),i.place(0,.12,0,()=>{Ir(i,.33,.28,"#b9693a"),Ze(i,.27,.235,"#d98a26",.4),af(i,.2,.275,16),i.paint("plank",F.pale).rope([[.05,.27,.03],[.17,.42,.08],[.28,.55,.13]],.018,6)})},ful:i=>{Mi(i,.25,.12),i.paint("brass","#c07a45",{metal:1,rough:.34}).turn(0,.12,0,[[.16,0],[.29,.07],[.31,.18],[.2,.31],[.17,.36],[.22,.42],[.2,.42],[.15,.37]],22),i.place(0,.12,0,()=>{Ze(i,.165,.37,"#7d4a26",.4),i.paint("plank",F.pale).rope([[.02,.36,.02],[.1,.55,.05],[.17,.72,.08]],.016,6)});for(let t=0;t<3;t++)i.place(.34,.01+t*.022,.16,()=>Pr(i,.13,.02,"#dcae6a",t+4),{ry:t})},dolma:i=>{on(i,0,0,0,.62,.03,.46,3,F.timber),i.paint("skin","#4d6b2c",{rough:.42});for(let t=0;t<7;t++)Vc(i,-.21+t*.07,.062,-.02,.13);for(let t=0;t<5;t++)Vc(i,-.14+t*.07,.118,-.02,.12);i.paint("skin","#f3d04a",{rough:.4});for(let t of[-.12,.08])i.turn(t,.03,.18,[[.045,0],[.045,.015],[0,.016]],12)},kunafa:i=>{i.paint("brass","#c9923c",{metal:1,rough:.28}).turn(0,0,0,[[.34,0],[.38,.05],[.365,.055],[.34,.03]],26),i.paint("pile","#e2832a",{rough:.45}).turn(0,0,0,[[.345,.03],[.34,.055],[0,.06]],24),i.paint("skin","#6f9c3c",{rough:.8});for(let t=0;t<26;t++){let e=.13*Math.sqrt((t+.4)/26);i.box(Math.cos(t*2.4)*e,.058,Math.sin(t*2.4)*e,.022,.009,.018,{ry:t,bevel:0})}i.paint("skin","#b5601c");for(let t=0;t<3;t++)i.box(0,.056,0,.66,.005,.008,{ry:t*Math.PI/3,bevel:0})},mint:i=>{i.place(-.07,0,-.02,()=>{i.paint("smooth","#dfeae6",{rough:.1}).turn(0,0,0,[[.12,0],[.155,.04],[.15,.26],[.11,.33],[.125,.38],[.11,.375]],18),i.paint("smooth","#bcd166",{rough:.16}).turn(0,0,0,[[.118,.012],[.157,.05],[.152,.25],[0,.255]],18),i.rope([[-.13,.32,0],[-.24,.3,0],[-.25,.16,0],[-.15,.09,0]],.016,6);for(let t=0;t<7;t++)ze(i,Math.cos(t*2.4)*.05,.36+t%3*.02,Math.sin(t*2.4)*.05,2.2,t)}),$a(i,.2,.13,t=>qi(t,.05,.15,"#c6d877"))},gulab:i=>{Sn(i,.27,F.cream,.55),Ze(i,.235,.125,"#d08a2c",.12),i.paint("skin","#7d3612",{rough:.2}),ni(i,.17,.16,11,(t,e,n)=>i.turn(t,e,n,of(.055),9)),i.paint("skin","#6f9c3c");for(let t=0;t<9;t++)i.box(Math.cos(t*2.4)*.06,.29-t%3*.008,Math.sin(t*2.4)*.06,.012,.006,.012,{bevel:0})},sheer:i=>{Mi(i,.27,.12),i.place(0,.12,0,()=>{Ir(i,.34,.32,"#d2a24a"),Ze(i,.28,.265,"#fff1d2",.3),i.paint("skin","#6b3416",{rough:.3});for(let t=0;t<9;t++)i.box(Math.cos(t*2.4)*.15,.3,Math.sin(t*2.4)*.15,.035,.014,.02,{ry:t})})}};function uf(){let i=new zt,t="#efe5d2",e="#8a5a38";i.paint("skin",t,{rough:.95}).soft((n,s,r)=>{let a=Math.abs(r),o=je(n,s-.55,r,.36,.2,.17);o=be(o,Fe(n,s,r,[.28,.62,0],[.42,.86,0],.1,.075),.1),o=be(o,Fe(n,s,r,[.43,.9,0],[.6,.78,0],.082,.052),.05),o=be(o,Fe(n,s,a,[.4,.92,.06],[.36,.83,.19],.03,.022),.03),o=be(o,Fe(n,s,r,[.57,.74,0],[.55,.62,0],.024,.006),.03),o=be(o,Fe(n,s,r,[-.34,.64,0],[-.42,.76,0],.03,.015),.04);for(let l of[-.22,.22])o=be(o,Fe(n,s,a,[l,.5,.1],[l,.03,.1],.044,.03),.05);return o},[-.5,-.02,-.28],[.72,1.05,.28],.046,{color:(n,s,r)=>new zt().paint("smooth",n<.02+.1*Math.sin(s*9+r*6)&&s>.36||n>.33&&s>.86?e:s<.07?"#3a2c22":t).s.color}),i.paint("skin","#8d7a60",{rough:.6});for(let n of[-1,1])i.rope([[.4,.95,n*.035],[.35,1.05,n*.05],[.27,1.08,n*.065]],s=>.022-s*.014,6);return i.paint("cloth",F.red).rope(Array.from({length:11},(n,s)=>{let r=s/10*Gt;return[.34+Math.sin(r)*.05,.74+Math.sin(r)*.075,Math.cos(r)*.1]}),.017,5),i.paint("brass",F.brass,{metal:1}).turn(.4,.62,0,[[.03,0],[.03,.03],[.012,.055],[0,.06]],8),i}var ix=[[1,"stallgreen",1,0,0],[1,"rug",1,4,0],[1,"rug",1,5,0],[1,"stringlights",5,6,0],[1,"table",12,4,0],[1,"cushions",12,3,2],[1,"cushions",13,3,2],[1,"cushions",12,5,0],[1,"cushions",13,5,0],[1,"lamppost",4,2,0],[1,"stallgold",12,0,0],[2,"paperlanterns",8,5,0],[2,"rug",3,4,0],[2,"palm",0,2,0],[3,"fanous",11,2,0],[3,"stallred",4,0,0],[4,"paperlanterns",5,4,0],[4,"rug",3,5,0],[5,"lamppost",11,6,0],[5,"jasmine",0,0,0],[6,"fountain",7,0,0],[7,"stringlights",2,6,0],[8,"banner",8,3,0],[9,"olive",15,2,0],[10,"paperlanterns",11,7,0],[10,"moonlamp",0,6,0],[12,"table",14,4,0],[12,"cushions",14,5,0],[12,"cushions",15,5,0],[12,"cushions",14,3,2],[13,"paperlanterns",2,3,0],[14,"lemon",11,0,0],[15,"shade",1,4,0],[16,"stringlights",11,3,0],[18,"rose",6,1,0],[18,"rose",10,1,0],[20,"paperlanterns",5,2,0],[21,"fanous",5,3,0],[22,"banner",5,5,0],[24,"paperlanterns",8,6,0],[26,"stringlights",8,4,0],[28,"paperlanterns",1,7,0],[30,"fanous",10,3,0],[30,"banner",11,5,0],...[[6,0],[6,1],[6,2],[7,0],[8,0],[9,0],[10,0],[10,1],[10,2],[6,3],[7,3],[8,3],[9,3],[10,3],[7,1],[8,1],[9,1],[7,2],[8,2],[9,2]].map(([i,t])=>[6,"startile",i,t,0])];function ps(i){let t=ix.filter(o=>o[0]<=i).map(o=>o.slice(1)),e=(o,l=0)=>t.filter(c=>!c[4]).map((c,h)=>[c[0],h]).filter(c=>c[0]===o)[l]?.[1],n=(o,l,c)=>l!==void 0&&t.push([o,l,c,0,1]),s=e("stallgreen"),r=e("stallgold"),a=e("table");return n("dates",s,0),n("fruit",s,1),n("bread",s,2),n("sweets",r,0),n("tea",r,1),n("samosas",r,2),n("bread",a,0),n("tablelamp",a,1),n("water",a,2),t}var ff=i=>{let t=[],e=new Map;return i.forEach((n,s)=>{if(n[4])return;let r=Bt[n[0]];if(!r)return;let[a,o]=n[3]%2?[r.size[1],r.size[0]]:r.size;!(r.layer==="stand"&&n[1]<11&&n[1]+a>5&&n[2]+o>6)&&!(r.layer==="over"&&n[2]+o>10)&&(e.set(s,t.length),t.push(n))}),t.concat(i.filter(n=>n[4]&&e.has(n[1])).map(n=>[n[0],e.get(n[1]),n[2],n[3],1]))};function Dr(i){let t=(e,n)=>Math.min(n,i.filter(s=>e(Bt[s.id])).length);return Math.min(.35,t(e=>e.lamps.length,8)*.018+t(e=>e.tray==="plants"&&!e.water,5)*.014+t(e=>e.water,1)*.05+t(e=>e.seats||e.id==="rug",8)*.01+t(e=>e.shade,2)*.02)}var df=ps(30);var bi=(i,t,e)=>new H(i,t,e),Yn=.92,sx={paratha:[1.5,2.6,6],egg:[.86,.93,.95],pakora:[1.7,2.3,4],samosa:[1.45,2.6,6],jalebi:[1.15,2,6],kebab:[4.2,2.4,2.6]};function pf(i){let{$:t,el:e,sound:n,toast:s,S:r}=i,a=()=>i.world,o=()=>i.people,l=null,c="",h=0,u=null,p=!0,f=[],x={},v={},m={},d=[],M=new Map,_=[],y=new Map,R=0,C=0,I={},N=null,b=new Map,g=null,w=0,L=null,k=null,B="",Z=1,$=new Map,it=(A,T)=>{if(!$.has(A)){let D=new zt;T(D),$.set(A,D.geometry())}return $.get(A)},Y=(A,T,D,W,j=1)=>{let V=new ae(A,a().mat);return V.position.set(T,D,W),V.scale.setScalar(j),V.castShadow=V.receiveShadow=!0,u.add(V),V},lt=A=>it("plate "+A,lf[A]);function pt(A){b.has(A)||b.set(A,e("canvas",{width:128,height:112}));let T=b.get(A);T.done||(T.done=!0,a().thumb("plate",T,{geometry:lt(A),layer:"plate",back:"#f7ebcf"}));let D=e("canvas",{width:128,height:112});return D.getContext("2d").drawImage(T,0,0),D}let wt=A=>ie[A].how==="pot"&&!ie[A].flat||A==="sheer";function Vt(){p=innerWidth/innerHeight>1.12;let A=[],T=[];for(let me in l.pans)l.pans[me].length&&(me==="karahi"?l.pans[me].forEach((ln,qe)=>A.push({pan:me,i:qe,w:Ja[me].w})):A.push({pan:me,i:-1,w:Ja[me].w}));let D=!p&&A.length>1;for(let me of l.foods.slice().sort((ln,qe)=>D*(wt(qe)-wt(ln))))(wt(me)&&!D||me==="sheer"?A:T).push({food:me,w:wt(me)?.95:.9});let W=p?6.2:3.75,j=!p&&T.length>3,V=p?[7.98,8.95]:j?[8,9.08,10.1]:[8.05,9.5],vt=A.reduce((me,ln)=>me+ln.w,0),Ct=Math.min(p||j?1.2:1.45,(W-.35)/(vt+.12*A.length)),et=-(vt+.12*(A.length-1))*Ct/2;for(let me of A)me.x=et+me.w*Ct/2,me.z=V[0],me.k=Ct,et+=(me.w+.12)*Ct;let Pt=p?T.length:Math.ceil(T.length/(V.length-1));T.forEach((me,ln)=>{let qe=Math.floor(ln/Pt),si=Math.min(Pt,T.length-qe*Pt),Nn=Math.min(p?1.12:1.5,(W-.55-(qe?.35:0))/si);me.x=(ln-qe*Pt-(si-1)/2)*Nn,me.z=V[qe+1],me.k=Math.min(p?1.12:1.4,Nn/.86)});let Kt=V[V.length-1]+(p||j?.62:.85),ke=p?[0,3.6,12.35]:[0,5.05,13.55],kn=innerWidth/innerHeight,tn=p?53:2*Math.atan(Math.tan(.55)*Math.min(1,Math.max(.68,.57/kn)))*(180/Math.PI),ii=(tn/2-.5)*(Math.PI/180)-Math.atan2(ke[1]-Yn,ke[2]-Kt);return L={from:ke,fov:tn,to:[0,ke[1]+Math.tan(ii)*6,ke[2]-6]},{back:A,front:T,CW:W,end:Kt}}function Wt(){u&&a().stage.scene.remove(u),u=new xn,a().stage.scene.add(u),f=[],x={};for(let et of Object.values(v))et.dispose();v={},m={},d=[];let A=Vt(),T=new zt,D=Math.round((A.end-7.5)/.3);T.paint("plank",F.pale);for(let et=0;et<D;et++)T.box(0,Yn-.07,7.52+(et+.5)*(A.end-7.52)/D,A.CW,.07,(A.end-7.52)/D-.012,{bevel:.012});on(T,0,0,7.56,A.CW-.1,Yn-.07,.05,12,F.timber),T.paint("cloth",F.red).sheet((et,Pt)=>[(et-.5)*(A.CW-.4),Yn-.02-Pt*.55,7.5-.014*Math.sin(et*60)],24,3,{});let W=A.CW/2+.1;T.paint("plank",F.dark);for(let et of[-1,1])T.box(et*W,0,7.6,.1,3.5,.1,{bevel:.012});T.box(0,3.42,7.6,A.CW+.4,.08,.08,{bevel:.012}),T.place(0,0,7.62,()=>Er(T,A.CW+.3,.3,3.56,...[[F.emerald,F.cream],[F.red,F.cream],[F.gold,F.cream],[F.teal,F.gold]][r.have.cloth||0],{drop:.12,front:.12,stripes:p?15:9}));for(let et of[-1,1])Pn(T,et*(W-.02),2.35,7.82,1.05);T.paint("brass",F.iron,{metal:.8});for(let et of[-1,1])T.rope([[et*W,3.05,7.6],[et*(W-.02),3.06,7.74],[et*(W-.02),2.93,7.82]],.014,5);let j=p?-4.3:-2.55;T.place(j,0,6.75,()=>{yi(T,0,0,1.5,.1);let et=new zt;Bt.dates.make(et),T.add(et,0,.42,0,{k:1.2})}),Y(T.geometry(),0,0,0);for(let et of A.back)if(et.pan){let Pt=Ja[et.pan];Y(it("pan "+et.pan,Pt.make),et.x,Yn,et.z,et.k);let Kt=Pt.spots(et.i<0?l.pans[et.pan].length:1);Kt.forEach(([ke,kn],tn)=>{let ii=et.i<0?tn:et.i;x[`p:${et.pan}:${ii}`]={x:et.x+ke*et.k,y:Yn+Pt.top*et.k,z:et.z+kn*et.k,k:Pt.k*et.k*(et.pan==="tawa"&&Kt.length>2?.86:1),r:et.pan==="karahi"?.46*et.k:et.pan==="grill"?.5*et.k*Math.min(1,2/Kt.length):.25*et.k}})}else st(et);for(let et of A.front)st(et);for(let et of l.foods)if(ie[et].pan){let Pt=us(it("in "+et,cf[et]).clone(),a().mat,4);Pt.setColorAt(0,new Mt(1,1,1)),Pt.castShadow=Pt.receiveShadow=!0,u.add(Pt),v[et]=Pt}g=Y(it("goat",et=>{let Pt=uf();et.add(Pt)}),p?4.2:2.35,0,p?6.7:6.9,1.15),g.rotation.y=Math.PI*.86;let V=A.CW/2;a().extra=[{x:-V,y:2.55,z:7.85,power:1.25,reach:5.5},{x:V,y:2.55,z:7.85,power:1.25,reach:5.5},{x:0,y:2.2,z:8.6,power:1.7,reach:5.5,glow:0,soft:!0}];let vt=Math.tan(L.fov*Math.PI/360)*(innerWidth/innerHeight),Ct=a().q.name!=="low"?N.items:N.items.filter(et=>{let[Pt,Kt]=Bt[et.id].size,ke=et.x+Pt/2-we/2,kn=et.z+Kt/2-Ie/2;return Bt[et.id].layer!=="top"&&Math.abs(ke)<(L.from[2]-kn)*vt+1.4+Pt/2});a().arrange(Ct),a().town_west.visible=a().q.name!=="low",ut(),Et()}function st(A){Y(it("station "+A.food,hf[A.food]),A.x,Yn,A.z,A.k),f.push({id:"s:"+A.food,food:A.food,x:A.x,y:Yn+(A.w>.92?.34:.12)*A.k,z:A.z,r:(A.w>.92?.42:.4)*A.k,k:A.k})}function ut(){let A=t("#spots");A.replaceChildren();let T=0;for(let D of f){let W=ie[D.food];D.key=++T,D.badge=e("i",{className:"badge"}),D.ring=e("i",{className:"ring"}),D.b=e("button",{className:"spot","aria-label":(W.raw||W.name)+(W.raw&&W.raw!==W.name?", for "+W.name:"")},D.ring,D.badge,e("b",{},e("kbd",{textContent:D.key}),W.raw||W.name)),D.b.addEventListener("pointerdown",j=>{j.preventDefault(),ot(D.id)}),D.b.addEventListener("click",j=>{j.detail===0&&ot(D.id)}),A.append(D.b)}for(let D in x){let W=x[D];W.ring=e("i",{className:"ring"}),W.b=e("button",{className:"spot pan","aria-label":"Pan"},W.ring,W.sign=e("i",{className:"sign"})),W.b.addEventListener("pointerdown",j=>{j.preventDefault(),ot(D)}),W.b.addEventListener("click",j=>{j.detail===0&&ot(D)}),A.append(W.b)}}function Et(){let A=a();A.fov=L.fov,A.up=0,A.resize(innerWidth,innerHeight),mt(L.from,L.to),A.stage.cam.updateMatrixWorld();let T=(D,W,j,V,vt,Ct)=>{let[et,Pt]=A.screen(W,j,V),[Kt]=A.screen(W+vt,j,V),ke=Math.max(Ct,(Kt-et)*innerWidth*2);D.style.cssText=`left:${(et*innerWidth).toFixed(1)}px;top:${(Pt*innerHeight).toFixed(1)}px;width:${ke.toFixed(0)}px;height:${(ke*.92).toFixed(0)}px`};for(let D of f)T(D.b,D.x,D.y,D.z,D.r,58);for(let D in x){let W=x[D];T(W.b,W.x,W.y+.03,W.z,W.r,46)}}function mt(A,T){let D=a(),W=D.stage.cam;W.position.set(...A),W.lookAt(...T),D.center={x:0,z:Math.min(5,T[2])},D.stage.focus=Math.hypot(A[1]-1.2,A[2]-7.2)}function Ft(A,T,D){k=D,i.go("stall"),l=new qa({kind:T,day:A,speed:r.speed,have:r.have,comfort:r.free[0].length>5?Dr(new dn(r.free[0]).items):Dr(new dn(ps(A)).items)*.6,seed:Date.now()%1e6}),c="intro",h=0,R=0,B="",o().clear(),o().park(),o().noor.visible=!1,M=new Map,y.forEach(V=>V.remove()),y=new Map,t("#bubbles").replaceChildren(),t("#stall").classList.remove("over"),t("#stall").classList.toggle("four",l.places>3),N=new dn(ff(r.free[0].length>5?r.free[0]:ps(A))),a().marks([]),i.biscuit(N),a().stage.blur=0,Wt(),xt(),nt(),_=N.seats().filter(V=>V.item!==o().catSeat||V.rug).map(V=>({x:V.x+.5-we/2,z:V.z+.5-Ie/2,y:V.y-.02,face:Math.atan2(-(V.x+.5-we/2)*.4,1)})).filter(V=>Math.abs(V.x)>1.8||V.z<0);for(let V=0;V<14;V++)_.push({x:(V%2?1:-1)*(2.6+V%7*.75),z:1.4-Math.floor(V/7)*1.1,y:0,face:0});let W=o().add("salma",p?-4.3:-2.6,6.05,.5);if(W.stay=!0,r.have.cousin){let V=o().add("bakr",p?3.35:2,7,Math.PI);V.stay=!0}let j=ti[T];P(j.start,2.6,j.name),n.drum(),i.voice(j.start),i.show("#stall"),t("#skyName").textContent=j.prayer,t("#sky").className=T,Ht(),o().show(),i.beds(),l.coming.slice(0,3).forEach((V,vt)=>G(V,.3+vt*.3))}let Ht=(A=l.coins)=>t("#coins b").textContent=r.coins+A;function jt(){c="outro",h=0,Z=l.sky;let A=ti[l.kind];t("#stall").classList.add("over"),y.forEach(T=>T.remove()),y.clear(),P("",0);for(let[T,D]of M)T.state!=="seated"&&Nt(D,T,l.kind==="iftari");if(n.sizzle(0),n.bell(.12,0),i.caption(Z<.93&&l.kind!=="iftari"&&!l.eid?A.early:A.end),l.kind==="iftari"){for(let T of o().list)if(!T.stay&&!T.sit){let D=_.shift();D&&Qt(T,D)}}}let he=()=>a().q.name==="low",$t=A=>[(A-(l.places-1)/2)*(p?l.places>3?1.45:1.75:l.places>3?.98:1.24),6.85],ye=A=>{let T=Math.floor(A/3),D=p?1.25:.95;return A<9?[(A%3-1)*D+(T%2?.42:-.3),5.55-T*1]:[-3.2-(A-9)*.7,3.5+A%2*.4]};function G(A,T){let D=A.special==="elder"?Ju[A.look%2]:A.special==="muezzin"?"muezzin":A.as==="child"?["child","girl"][A.look%2]:A.as||Dc[A.look%Dc.length],W=A.look%3>0,j=o().add(D,T?A.look%5*.5-1:W?-9.6:9.9,T?5.2-T:3.5,0);return j.c=A,M.set(A,j),Ee(j,...ye(Math.min(9,l.line.length+(T?T*3-1:2))),Math.max(.6,T||A.at-l.t)),j}function Ee(A,T,D,W,j){A.gx===T&&A.gz===D||(A.gx=T,A.gz=D,A.speed=ge(Math.hypot(A.x-T,A.z-D)/Math.max(.35,W),1.3,4.2),A.sit=0,A.y=0,o().walk(A,[[T,D]],V=>{V.face=j?V.face:0,j?.(V)}))}let Ot=A=>{o().list=o().list.filter(T=>T!==A)};function Qt(A,T){A.c&&(A.c.state="seated"),A.gx=void 0,A.speed=2,o().walk(A,[[ge(T.x,-3,3),Math.max(T.z,2.6)],[T.x,T.z]],D=>{D.sit=1,D.x=T.x,D.z=T.z,D.y=T.y,D.face=T.face})}function Nt(A,T,D){M.delete(T);let W=!he()||o().list.length<24;if(D||W&&(l.kind==="iftari"&&T.done||T.done&&l.kind!=="sehri"&&_.length>6&&T.look%2)){let V=_.shift();if(V)return Qt(A,V)}let j=T.look%2?1:-1;A.speed=2.2,A.gx=void 0,o().walk(A,[[j*(p?3.1:2.3),5.9],[j*5,3.6],[j*10.4,3.5]],Ot)}function ue(A){let T=e("div",{className:"order"+(A.special?" "+A.special:""),role:"group","aria-label":"Order: "+A.want.map(D=>ie[D.food].name).join(", ")},e("div",{className:"foods"},...A.want.map(D=>{let W=e("span",{},pt(D.food));return D.k=W,W})),e("i",{className:"lamp"},e("i")));return A.special==="gift"&&T.append(e("small",{textContent:Qe.gift})),A.special==="muezzin"&&T.append(e("small",{textContent:Qe.muezzin})),t("#bubbles").append(T),T.lamp=T.querySelector(".lamp i"),y.set(A,T),T}function It(A,T,D,W,j=""){let[V,vt]=a().screen(A,T,D),Ct=e("div",{className:"pop "+j,textContent:W});Ct.style.left=V*100+"%",Ct.style.top=vt*100+"%",t("#pops").append(Ct),setTimeout(()=>Ct.remove(),1300)}function P(A,T=1.4,D=""){let W=t("#shout");W.replaceChildren(...D?[e("strong",{textContent:D})]:[],A),W.classList.toggle("on",!!A),C=T}let S=A=>{if(A==="shelf")return bi(J(0)[0],Yn+.1,7.75);let T=x[A]||f.find(D=>D.id===A);return T?bi(T.x,T.y+.1,T.z):bi(0,1.2,8)},J=A=>[(p?2.82:1.62)-A*.4,Yn,7.72];function at(A,T,D,W,j=1.15){let V=new ae(lt(A),a().mat);V.castShadow=!0,V.scale.setScalar(j),u.add(V),d.push({m:V,a:T,b:D,t:0,then:W})}let U=(A,T)=>{let D=l;setTimeout(()=>l===D&&A(),T)};function O(A){let{c:T}=A,D=T&&M.get(T);if(A.type==="come"&&(D||G(T,.8),T.special==="elder"&&K(T)),A.type==="step"){let W=D||G(T,.5);Ee(W,...$t(T.place),.85),rt(T)}if(A.type==="order"&&(ue(T),n.tap(),t("#status").textContent="Order: "+T.want.map(W=>ie[W.food].name).join(", ")),A.type==="give"){let W=T.want.find(V=>V.food===A.food&&V.done&&!V.seen);W&&(W.seen=!0);let j=$t(T.place);at(A.food,S(A.from),bi(j[0],1.18,j[1]+.32),()=>{W?.k?.classList.add("done"),n.plate()}),R=0}if(A.type==="happy"){T.done=!0;let W=$t(T.place),j=y.get(T);U(()=>{j?.classList.add("bye"),U(()=>j?.remove(),350)},260),y.delete(T),U(()=>{It(W[0],1.95,W[1],T.special==="gift"?"♥":l.eid?"Eid Mubarak!":"+"+A.coins,T.special==="gift"?"heart":"coin"),T.special==="gift"?n.glad():n.coin(A.combo),Ht()},380),T.special==="gift"?(P(Qe.giftThanks,2.6),i.quest("a-free-meal")):[3,6,10,15,20,25,30,40].includes(A.combo)?P(Qe.quick(A.combo),1.3):Rt(T.look)>.72&&It(W[0],2.35,W[1],kc[T.look%kc.length],"words"),A.combo>=12&&i.quest("quick-hands"),U(()=>D&&Nt(D,T),420)}if(A.type==="miss"&&(y.get(T)?.remove(),y.delete(T),rt(T),D&&!A.late&&(M.delete(T),D.gx=void 0,D.speed=2,It(D.x,1.9,D.z,Qe.miss,"words"),o().walk(D,[[p?-3.6:-2.1,5.9]],W=>{W.wait=1.2,o().walk(W,[[-5,3.6],[-10.6,3.5]],Ot)}),n.no())),A.type==="low"&&(y.get(T)?.classList.add("low"),n.tone(330,.12,.05,{to:300})),A.type==="start"&&n.hiss(3200,.5,.35,.16),A.type==="flip"&&n.hiss(2600,.6,.25,.14),A.type==="ready"&&n.ding(A.flip?0:2),A.type==="pour"&&n.pour(ie[A.food].time*l.pour),A.type==="full"&&n.ding(1),A.type==="fill"&&n.pour(1.4),A.type==="empty"&&It(...Object.values(S(A.at)),Qe.empty,"words"),A.type==="chop"&&n.chop(),A.type==="lift"&&n.hiss(4200,.5,.3,.12),A.type==="cousin"&&It(...Object.values(S(A.at)),Qe.cousin,"words"),A.type==="burn"){let W=Qe.burn[l.crispy%Qe.burn.length];at(A.food,S(A.at),bi(g.position.x,.95,g.position.z+.3),()=>{w=1.6,n.bleat()},.9),P(W,2.2)}A.type==="shelf"&&(R=0,n.plate()),A.type==="elder"&&(rt(T),P(Qe.elderThanks,2),n.glad(),r.elders=(r.elders||0)+1,r.elders>=5&&i.quest("elders-first"),D&&(D.gx=void 0)),A.type==="end"&&jt()}function K(A){let T=e("button",{className:"tag",textContent:Qe.elder});T.addEventListener("pointerdown",D=>{D.preventDefault(),ot("c:"+A.id)}),T.addEventListener("click",D=>D.detail===0&&ot("c:"+A.id)),t("#bubbles").append(T),A.tag=T}let rt=A=>{A.tag?.remove(),A.tag=null};function ot(A){if(n.wake(),c!=="run")return;let[T,D,W]=A.split(":");if(T==="p"&&!(l.pans[D][+W]?.state!=="cook"&&l.pans[D][+W])){let vt=l.pans[D].map((Ct,et)=>[Ct&&Ct.state!=="cook"?Ct.t/ie[Ct.food].burn:-1,et]).sort((Ct,et)=>et[0]-Ct[0])[0];vt[0]>=0&&(A=`p:${D}:${vt[1]}`)}let j=l.tap(A);R=0;let V=x[A]?.b||f.find(vt=>vt.id===A)?.b;V&&j&&j!=="no"&&j!=="full"&&(V.classList.remove("hit"),V.offsetWidth,V.classList.add("hit")),(j==="pour"||j==="start")&&n.tap(),j==="full"&&(n.no(),P(Qe.full,1.2)),j==="no"&&(n.no(),V&&(V.classList.remove("shake"),V.offsetWidth,V.classList.add("shake")),l.kind==="iftari"&&Math.random()<.3?P(Qe.tasting[l.happy%2],1.6):P(Qe.no,1.2)),ft()}let ft=()=>l.news().forEach(O);function nt(A=l.sky){let T=a();l.kind==="sehri"?T.setSky("night","dawn",se(.12,1,A)):l.kind==="iftari"?T.setSky("day","sunset",se(.05,1,A)):l.kind==="eid"?T.setSky("dawn","day",.45+.55*se(0,1,A)):T.setSky("night","night",0)}function xt(){let A=[];for(let T in x){let[,D,W]=T.split(":");l.pans[D][+W]&&A.push([x[T].x,x[T].y,x[T].z,.36,.75])}for(let T of f){let D=ie[T.food];wt(T.food)&&A.push([T.x,T.y+.05,T.z,.5,.95]),T.food==="chai"&&A.push([T.x,T.y+.32,T.z,.26,.6])}a().warm=A}function St(){let A=l.day===1&&r.day===1?1.1:l.speed==="calm"?4:8,T=R>A?l.advise():"";if(T===B||(B=T,document.querySelectorAll(".tip").forEach(Ct=>Ct.classList.remove("tip")),!T))return;let[D,W,j]=T.split(":");if((D==="p"?x[T]?.b:D==="s"?f.find(Ct=>Ct.id===T)?.b:l.line.find(Ct=>Ct.id===+W)?.tag)?.classList.add("tip"),l.day>3)return;let vt=D==="c"?"elder":D==="p"?l.pans[W][+j]?.state==="flip"?"flip":"ready":W==="paratha"||W==="chai"?W:ie[W].how;(I[vt]=(I[vt]||0)+1)<3&&(P(Nc[vt]||"",3.2),i.voice(Nc[vt]))}function At(A){if(!l)return;h+=A;let T=a();if(C>0&&(C-=A)<=0&&t("#shout").classList.remove("on"),c==="intro"&&h>1.5&&(c="run",h=0),c==="run"&&(l.update(A),R+=A,ft(),c==="run"&&(St(),nt())),c!=="outro"){l.line.forEach((D,W)=>{let j=M.get(D);j&&Ee(j,...ye(W),.8)});for(let D of l.coming){if(D.at-l.t>3.6)break;!M.has(D)&&o().list.length<(he()?24:34)&&G(D)}}for(let[D,W]of y){if(!M.get(D))continue;let[V,vt]=T.screen($t(D.place)[0],1.86,6.85);W.style.transform=`translate(calc(${(V*innerWidth).toFixed(1)}px - 50%), calc(${(vt*innerHeight).toFixed(1)}px - 100%))`,W.lamp.style.transform=`scaleX(${ge(D.lamp).toFixed(3)})`,D.lamp>.34&&W.classList.remove("low")}for(let D of l.line)if(D.tag){let W=M.get(D);if(W){let[j,V]=T.screen(W.x,1.95,W.z);D.tag.style.transform=`translate(calc(${(j*innerWidth).toFixed(1)}px - 50%), calc(${(V*innerHeight).toFixed(1)}px - 100%))`}}if(z(A),c==="run"){t("#sun").style.left=l.sky*100+"%";let D=l.total-l.happy-l.missed;t("#left").textContent=D,l.sky>.8&&!l.told&&!l.eid&&(l.told=!0,P(Qe.almost(ti[l.kind].prayer),2),n.drum())}if(c==="outro"){h<1.35&&nt(ve(Z,1,se(0,1.3,h)));let D=l.kind==="iftari"||l.eid?7:3.6,W=i.calm()?h>.3?1:0:se(.2,D*.75,h);if(l.kind==="iftari"||l.eid){let V=L.from.map((Ct,et)=>ve(Ct,p?[0,6.2,11.6][et]:[0,8.6,14][et],W)),vt=L.to.map((Ct,et)=>ve(Ct,p?[0,.6,.6][et]:[0,0,1][et],W));mt(V,vt),T.stage.focus=10,T.stage.blur=i.calm()?0:.7*W,l.kind==="iftari"&&h>1.3&&T.setSky("sunset","night",se(1.3,5.4,h)*.8)}else mt(L.from,L.to);h>D&&(c="done",t("#caption").classList.remove("on"),n.bed("people",.2),k?.(l))}else c!=="done"&&mt(L.from,L.to)}let yt=new Mt,Jt=new ne,Xt=new Le,fe=bi(0,1,0);function z(A){let T=0,D={},W=a().time;for(let V in x){let[,vt,Ct]=V.split(":"),et=l.pans[vt][+Ct],Pt=x[V];if(!et){Pt.is!==""&&(Pt.is="",Pt.b.className="spot pan",Pt.b.setAttribute("aria-label","Empty pan"));continue}let Kt=ie[et.food],ke=Kt.cook.length,kn=v[et.food],tn=D[et.food]=(D[et.food]??-1)+1,ii=et.state==="cook"?et.t/Kt.cook[et.side]:1,me=ge((et.side+ii)/ke),ln=et.state!=="cook"?et.t/Kt.burn:0;T++;let qe=sx[et.food],si=se(0,1,me),Nn=1-.8*se(.55,1,ln);yt.setRGB(ve(qe[0],1,si)*Nn,ve(qe[1],1,si)*Nn,ve(qe[2],1,si)*Nn);let gs=et.side&&et.state==="cook"&&et.t<.3?Math.sin(et.t/.3*Math.PI):0,Nr=vt==="karahi"?Math.sin(W*9)*.008:0;kn.setMatrixAt(tn,Jt.compose(bi(Pt.x,Pt.y+.01+gs*.42+Nr,Pt.z),Xt.setFromAxisAngle(gs?bi(1,0,0):fe,gs?et.t/.3*Math.PI*2:+Ct*1.7),bi(Pt.k,Pt.k,Pt.k))),kn.setColorAt(tn,yt);let ir="spot pan "+et.state+(ln>.55?" hurry":"");if(Pt.is!==ir){Pt.is=ir;let io=Pt.b.classList.contains("tip");Pt.b.className=ir+(io?" tip":""),Pt.b.setAttribute("aria-label",`${Kt.name}: ${et.state==="cook"?"cooking":et.state==="flip"?"turn it":"ready"}`)}Pt.ring.style.setProperty("--p",(et.state==="cook"?et.t/Kt.cook[et.side]:1-ln).toFixed(3))}for(let V in v){let vt=v[V];vt.count=(D[V]??-1)+1,vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0)}T!==z.n&&(z.n=T,n.sizzle(c==="run"?T:0),xt());let j=new Map;for(let V of f){let vt=ie[V.food],Ct=0,et="";if(vt.how==="pour"&&(l.cups[V.food].forEach((Kt,ke)=>{j.set(V.food+ke,[V.food,V.x+.3*V.k+ke*.02,V.z+(ke?.26:.08)*V.k,.95*V.k]),Kt.full?Ct=1:Ct=Math.max(Ct,Kt.t)}),V.b.classList.toggle("ready",l.cups[V.food].some(Kt=>Kt.full))),vt.how==="pot"){let Kt=l.pots[V.food];Ct=Kt.fill>0?1-Kt.fill/vt.refill:0,et=Kt.fill>0?"":Kt.plates||"!",V.b.classList.toggle("empty",!Kt.plates&&!Kt.fill)}if(vt.how==="chop"&&(Ct=l.board[V.food]/vt.taps),vt.batch){let Kt=l.trays[V.food];et=Kt||"",Kt&&j.set(V.food+"t",[V.food,V.x+.24*V.k,V.z-.2*V.k,.95*V.k]),V.b.classList.toggle("ready",Kt>0&&!!l.who(V.food))}V.was!==et&&(V.was=et,V.badge.textContent=et),V.ring.style.setProperty("--p",Ct.toFixed(3)),V.b.classList.toggle("busy",Ct>0);let Pt=l.speed==="calm"&&!!l.who(V.food);V.wanted!==Pt&&V.b.classList.toggle("wanted",V.wanted=Pt)}l.shelf.forEach((V,vt)=>j.set("shelf"+vt,[V.food,J(vt)[0],J(vt)[2],.9]));for(let V in m)(!j.has(V)||m[V].food!==j.get(V)[0])&&(u.remove(m[V]),delete m[V]);for(let[V,[vt,Ct,et,Pt]]of j)m[V]||(m[V]=Y(lt(vt),Ct,Yn,et,Pt),m[V].food=vt);for(let V of[...d]){V.t+=A/.36;let vt=Math.min(1,V.t);V.m.position.lerpVectors(V.a,V.b,vt),V.m.position.y+=Math.sin(vt*Math.PI)*.55,V.m.rotation.y=vt*3,vt>=1&&(u.remove(V.m),d.splice(d.indexOf(V),1),V.then?.())}g&&(w=Math.max(0,w-A),g.rotation.x=w?Math.sin(W*16)*.05:0,g.position.y=w?Math.abs(Math.sin(W*9))*.05:0)}return{start:Ft,tick:At,tap:ot,get rush(){return l},get phase(){return c},icon:pt,get order(){return f.map(A=>A.food)},get panOrder(){return Object.keys(x)},close(){u&&a()?.stage.scene.remove(u),u=null,l=null,c="",n.sizzle(0),t("#bubbles").replaceChildren(),t("#spots").replaceChildren(),y.clear(),M.clear(),a()&&(a().fov=0,a().warm=[],a().extra=null,a().town_west.visible=!0)},resize(){if(l&&u){let A=M;Wt(),M=A,xt()}},key(A){let T=+A.key;if(T&&f[T-1])ot(f[T-1].id);else if(A.key===" "){let D=Object.keys(x).find(W=>{let[,j,V]=W.split(":"),vt=l.pans[j][+V];return vt&&vt.state!=="cook"});D&&ot(D)}else return;A.preventDefault()},foods:(A,T)=>Ya(A,T)}}var Ka=class{constructor(){this.on=!0,this.c=null,this.beds={}}wake(){if(this.on){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.c=new t}catch{return}this.out=this.c.createGain(),this.out.gain.value=.8,this.out.connect(this.c.destination);let e=this.c.sampleRate*2;this.noise=this.c.createBuffer(1,e,this.c.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;for(let s in this.wanted||{})this.bed(s,this.wanted[s])}this.c.state==="suspended"&&!this.held&&this.c.resume()}}set(t){this.on=t,t?(this.wake(),this.held||this.c?.resume()):this.c?.suspend()}hold(t){this.held=t,this.c&&(t?this.c.suspend():this.on&&this.c.resume())}tone(t,e,n,{type:s="sine",to:r=t,at:a=0,soft:o=.004}={}){let l=this.c;if(!l||!this.on)return;let c=l.currentTime+a,h=l.createOscillator(),u=l.createGain();h.type=s,h.frequency.setValueAtTime(t,c),r!==t&&h.frequency.exponentialRampToValueAtTime(r,c+e),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(n,c+o),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u).connect(this.out),h.start(c),h.stop(c+e+.05)}hiss(t,e,n,s,r=0){let a=this.c;if(!a||!this.on)return;let o=a.currentTime+r,l=a.createBufferSource(),c=a.createBiquadFilter(),h=a.createGain();l.buffer=this.noise,c.type="bandpass",c.frequency.value=t,c.Q.value=e,h.gain.setValueAtTime(s,o),h.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c).connect(h).connect(this.out),l.start(o,Math.random()),l.stop(o+n+.05)}tap(){this.tone(520,.06,.07,{to:420})}put(t){let e={walls:170,stalls:260,food:420,lights:640,plants:230}[t]||260;this.tone(e,.12,.2,{to:e*.62,type:"triangle"}),this.hiss(e*5,.8,.07,.16),t==="lights"&&this.bell(.09,1),t==="plants"&&this.hiss(3800,.6,.2,.05)}away(){this.tone(360,.13,.1,{to:540,type:"triangle"})}no(){this.tone(300,.14,.06,{to:280})}bell(t=.12,e=0){let n=[784,880,988,1175,1319][e%5];for(let[s,r,a]of[[1,1,1.5],[2.01,.4,.9],[2.98,.22,.6],[4.2,.1,.35]])this.tone(n*s,a,t*r,{soft:.003})}glad(){[0,2,3,4].forEach((t,e)=>setTimeout(()=>this.bell(.1,t),e*170))}plate(){this.tone(1650,.05,.05,{to:1500}),this.tone(620,.07,.07,{type:"triangle"})}ding(t=0){let e=[880,1175,1320][t];this.tone(e,.35,.09),this.tone(e*2,.2,.03)}coin(t=1){let e=1100*Math.pow(1.06,Math.min(10,t));this.tone(e,.08,.07,{type:"triangle"}),this.tone(e*1.5,.26,.07,{at:.07,type:"triangle"})}chop(){this.hiss(1400,1.2,.04,.3),this.tone(210,.05,.16,{to:120,type:"triangle"})}pour(t){if(!(!this.c||!this.on)){for(let n=0;n<t;n+=.045)this.tone(500+n/t*700+Math.random()*160,.05,.025,{at:n,to:900+n/t*700});this.hiss(2400,.7,t,.05)}}drum(){for(let[t,e,n]of[[0,110,.4],[.24,170,.2],[.36,170,.2],[.6,110,.4],[.84,170,.24]])this.tone(e,.2,n,{to:e*.55,at:t}),this.hiss(e*12,.8,.05,n*.3,t)}bleat(){let t=this.c;if(!t||!this.on)return;let e=t.currentTime,n=t.createOscillator(),s=t.createGain(),r=t.createOscillator(),a=t.createGain(),o=t.createBiquadFilter();n.type="sawtooth",n.frequency.setValueAtTime(430,e),n.frequency.linearRampToValueAtTime(350,e+.6),r.frequency.value=11,a.gain.value=45,r.connect(a).connect(n.frequency),o.type="bandpass",o.frequency.value=1100,o.Q.value=1.4,s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.13,e+.05),s.gain.exponentialRampToValueAtTime(1e-4,e+.62),n.connect(o).connect(s).connect(this.out),n.start(e),r.start(e),n.stop(e+.7),r.stop(e+.7);for(let l=0;l<4;l++)this.hiss(3e3,1,.05,.12,.75+l*.16)}sizzle(t){this.bed("pan",Math.min(1,t*.3))}hoof(){this.tone(190,.05,.16,{to:110,type:"triangle"}),this.hiss(900,1.5,.04,.12)}bed(t,e){(this.wanted||={})[t]=e;let n=this.c;if(!n)return;let s=this.beds[t];if(!s){if(!e)return;let r=n.createGain();r.gain.value=0,r.connect(this.out),s=this.beds[t]={g:r};let a=(o,l,c,h)=>{let u=n.createBufferSource(),p=n.createBiquadFilter(),f=n.createGain();return u.buffer=this.noise,u.loop=!0,p.type=o,p.frequency.value=l,p.Q.value=c,f.gain.value=h,u.connect(p).connect(f).connect(r),u.start(0,Math.random()),[p,f]};if(t==="water"&&(a("bandpass",1500,.5,.1),a("highpass",5200,.4,.025),s.beat=()=>this.tone(700+Math.random()*900,.05,.016*s.loud,{to:1700}),s.every=.16),t==="day"){let[o]=a("lowpass",420,.3,.05);s.beat=()=>{let l=2300+Math.random()*1500,c=2+(Math.random()*4|0);for(let h=0;h<c;h++)this.tone(l*(1+.12*Math.random()),.09,.018*s.loud,{to:l*1.25,at:h*.13})},s.every=3.4}if(t==="night"&&(a("lowpass",300,.3,.04),s.beat=()=>{for(let o=0;o<5;o++)this.tone(4300,.03,.009*s.loud,{at:o*.055,type:"triangle"})},s.every=.95),t==="pan"&&(a("bandpass",5200,.35,.085),a("bandpass",2600,.6,.03),s.beat=()=>this.hiss(4e3+Math.random()*3500,2,.03,.07*s.loud),s.every=.09),t==="people")for(let[o,l]of[[230,3],[430,3.5],[760,3]]){let[,c]=a("bandpass",o,l,.13),h=n.createOscillator(),u=n.createGain();h.frequency.value=1.7+Math.random()*2.2,u.gain.value=.07,h.connect(u).connect(c.gain),h.start()}}s.loud=e,s.g.gain.setTargetAtTime(e,n.currentTime,t==="pan"?.12:.9)}beat(t){if(!(!this.c||!this.on||this.held))for(let e in this.beds){let n=this.beds[e];!n.beat||!n.loud||(n.t=(n.t??1)-t,n.t<=0&&(n.t=n.every*(.5+Math.random()),n.beat()))}}};function mf(i){let t=window.speechSynthesis;if(!t)return;t.cancel();let e=new SpeechSynthesisUtterance(i.replace(/ﷺ/g,", peace be upon him,"));e.lang="en-US",e.rate=.92,t.speak(e)}var ja=()=>window.speechSynthesis?.cancel();var Qa=class{constructor(t,e){this.name=t,this.works=!0,this.data=e;try{let n=localStorage.getItem(t);if(n){let s=JSON.parse(n);s&&typeof s=="object"&&(this.data={...e,...s,set:{...e.set,...s.set}})}localStorage.setItem(t,JSON.stringify(this.data))}catch{this.works=!1}}keep(){try{localStorage.setItem(this.name,JSON.stringify(this.data)),this.works=!0}catch{this.works=!1}return this.works}};var Se=i=>document.querySelector(i),gt=(i,t={},...e)=>{let n=Object.assign(document.createElement(i),t);for(let s in t)(s.includes("-")||s==="role")&&n.setAttribute(s,t[s]);return n.append(...e.filter(s=>s!=null)),n},eo=new URLSearchParams(location.search),Ur=window.NoorBridge||{completeQuest(){},busy(){},onMessage(){}},_f=new Qa("noor-ramadan-bazaar",{v:2,day:1,step:0,stars:{},coins:0,have:{},speed:"busy",elders:0,quests:[],free:[[],[],[]],opened:!1,set:{sound:!0,voice:!1,calm:matchMedia("(prefers-reduced-motion: reduce)").matches,look:"auto",hour:0}}),Tt=_f.data,_e=new Ka,rx=Se("#view");_e.on=Tt.set.sound;Za[Tt.speed]||(Tt.speed="busy");var En=null,Zc=!1,gf,xf,ax=["#front","#hud","#stall","#snap","#film"],ht={$:Se,el:gt,sound:_e,S:Tt,mode:"front",world:null,people:null,calm:()=>Tt.set.calm,voice:i=>i&&Tt.set.voice&&mf(i),toast(i,t=!0){let e=Se("#toast");e.textContent=i,e.classList.add("on"),Se("#status").textContent=i,clearTimeout(gf),gf=setTimeout(()=>e.classList.remove("on"),2600+i.length*42),t&&ht.voice(i)},keep(){!_f.keep()&&!ht.told&&(ht.told=!0,ht.toast(ct.noSave))},show(i){for(let t of ax)Se(t).hidden=t!==i;Se("#caption").classList.remove("on"),Se("#toast").classList.remove("on"),ht.measure()},measure(){if(!ht.world)return;let i=Se("#hud").hidden?0:Se("#tray").offsetHeight;document.documentElement.style.setProperty("--trayH",i+"px"),ht.world.lift(i/2)},caption(i){let t=Se("#caption");clearTimeout(xf),t.classList.remove("on"),i&&(xf=setTimeout(()=>{t.textContent=i,t.classList.add("on"),ht.voice(i)},60))},quest(i){Tt.quests.includes(i)||(Tt.quests.push(i),ht.keep()),Ur.completeQuest(i)},open(...i){Se("#cardBody").replaceChildren(...i.filter(Boolean)),Ln.open||Ln.showModal(),Ln.scrollTop=0},shut(){Ln.open&&Ln.close()},button:(i,t,e="big")=>gt("button",{className:e,textContent:i,onclick:()=>{_e.wake(),_e.tap(),t()}}),beds(){let i=ht.world.now,t=i[0]==="night"||i[1]==="night"?1:0,e=ht.mode==="stall";_e.bed("day",t?0:.8),_e.bed("night",t?.8:0),_e.bed("water",0),_e.bed("people",e?.55:0)},biscuit(i){let t=i.items.find(n=>n.id==="cushions"&&Rt(n.x,n.z)>.4)||i.items.find(n=>n.id==="rug"),e=ht.people.cat;e.visible=!0,t?(e.position.set(t.x+.5-we/2,t.y+(t.id==="rug"?.03:.17),t.z+.5-Ie/2+.03),ht.people.catSeat=t):(e.position.set(6.6,0,-6.6),ht.people.catSeat=null),e.rotation.y=.6,ht.world.shade()},go(i){ht.mode==="stall"&&Un.close(),(ht.mode==="build"||ht.mode==="photo")&&Dn.leave(),En=null,ht.world.path=null,ht.mode=i,Ur.busy(i!=="front")}},{open:Si,shut:Zn,button:$e}=ht,Ln=Se("#card"),Dn=tf(ht),Un=pf(ht),kr=(i,t)=>Tt.stars[i+t]||0,ox=(i,t)=>i>qn?"":ti[nr[t]].name;function ms(){ht.go("front"),ht.people.clear(),ht.people.park(),ht.people.noor.visible=!1;let i=new dn(Tt.free[0].length>24?Tt.free[0]:df),t=ht.world;t.fov=0,t.resize(innerWidth,innerHeight),t.arrange(i.items),t.setHour(.8),t.marks([]),ht.biscuit(i),t.stage.blur=ht.calm()?0:1.15,t.want={...Dn.HOME(),...t.tallScreen?{d:19,a:-.3,x:.6,z:.6,p:.98}:{d:15.5,a:-.34,x:-2.4,z:1,p:1.08}},t.view={...t.want},ht.show("#front"),Se("#toStall").textContent=Tt.day===1&&!Tt.step?ct.first:ct.open(Tt.day,ox(Tt.day,Tt.step)),Se("#purse b").textContent=Tt.coins,Se("#purse").hidden=!Tt.coins,$c(Se("#speed")),ht.beds()}function $c(i){i.replaceChildren(...Object.keys(Za).map(t=>gt("button",{textContent:ct.speeds[t],title:ct.speedText[t],"aria-pressed":String(Tt.speed===t),onclick:()=>{_e.wake(),_e.tap(),Tt.speed=t,ht.keep(),$c(i)}})))}function wi(i,t){Zn();let e=i>qn?"eid":nr[t];if(i===1&&t===0&&!Tt.opened)return cx(()=>wi(i,t));let n=e==="eid"?[]:zc(e,i).filter(a=>Fc[a]),s=ju[i+e],r=()=>{Zn(),Un.start(i,e,a=>lx(a,i,t))};if(!n.length&&!s||kr(i,e))return r();ht.go("stall"),ht.show("#stall"),Se("#spots").replaceChildren(),Se("#bubbles").replaceChildren(),Si(gt("h2",{textContent:n.length?ct.newFood:ct.special}),s&&gt("p",{className:"lead",textContent:s}),...n.map(a=>{let o=Un.icon(a);return o.className="dish",gt("div",{className:"new"},o,gt("p",{},gt("strong",{textContent:ie[a].name})," ",Fc[a]))}),gt("div",{className:"doors"},$e(ct.go,r,"big gold")))}function lx(i,t,e){let n=i.kind,s=kr(t,n),r=!s,a=i.stars;Tt.coins+=i.coins,Tt.stars[t+n]=Math.max(s,a),t===Tt.day&&e===Tt.step&&(t>qn?Tt.step=0:++Tt.step>2&&(Tt.step=0,Tt.day++)),ht.keep(),n==="eid"?ht.quest("eid-morning"):ht.quest({sehri:"first-sehri",iftari:"first-iftari",after:"after-iftari-rush"}[n]),Tt.day>10&&ht.quest("ten-days"),Tt.day>20&&ht.quest("twenty-days"),_e.glad(),Ur.busy(!1);let o=t>qn?null:e<2?[t,e+1]:[t+1,0],l=Qu.find(h=>h.at[0]===t&&h.at[1]===n),c=Bc.find(h=>h.price[Tt.have[h.id]||0]<=Tt.coins);Si(gt("h2",{textContent:n==="eid"?ti.eid.name:`${ct.day(t)}: ${ti[n].name}`}),gt("div",{className:"big3",role:"img","aria-label":`${a} of 3 stars`},...[1,2,3].map(h=>gt("i",{className:h<=a?"on":""}))),gt("p",{textContent:n==="eid"?ct.eidDone:ct.stars[a-1]}),gt("ul",{className:"facts"},gt("li",{textContent:ct.served(i.happy,i.total)}),i.coins?gt("li",{},gt("b",{className:"coin",textContent:"+"+i.coins})," "+ct.coins.toLowerCase()):null,i.best>2?gt("li",{textContent:ct.quickBest(i.best)}):null,i.crispy&&!(l&&r)?gt("li",{textContent:ct.crispy(i.crispy)}):null),l&&r?gt("div",{className:"keep"},gt("h3",{textContent:ct.keep}),gt("p",{textContent:l.text}),gt("p",{className:"from"},ct.source+": ",gt("a",{href:l.from[1],target:"_blank",rel:"noopener",textContent:l.from[0]}))):null,gt("div",{className:"doors"},o?$e(o[0]>qn?ct.eidNext:o[1]?ct.next(ti[nr[o[1]]].name):ct.next(ct.day(o[0])),()=>wi(...o),"big gold"):$e(ct.bazaar,()=>Dn.enter(0),"big gold"),c&&o?$e(ct.stall,()=>Jc(()=>wi(...o)),"big"):$e(ct.again,()=>wi(t,e))),gt("div",{className:"small"},c&&o?$e(ct.again,()=>wi(t,e),"plain"):null,$e(ct.home,()=>{Zn(),ms()},"plain")))}function cx(i){ht.go("opening"),ht.people.clear(),ht.people.noor.visible=!1;let t=ht.world;t.fov=0,t.resize(innerWidth,innerHeight),t.arrange(new dn(ps(1)).items),t.marks([]),ht.show("#film"),Se("#skip").textContent=ct.skip,_e.bed("day",.6),_e.bed("night",0);let e=8.4,n=-34,s=()=>{Tt.opened=!0,ht.keep(),En=null,ht.people.park(),ht.caption(""),i()},r=0,a=0;En={t:0,end:s,tick(o){let l=ge(o/e),c=n+o*2.75,h=c<-10?er(c):3.5,u=c+.8<-10?er(c+.8):3.5,p=o*4.4;ht.people.drive(c,.01,h,-Math.atan2(u-h,.8),p),p>r&&(r=p+.78,_e.hoof()),t.setSky("sunset","night",se(.1,1,l));let f=[c+3.4,1.5,h+5.2,c-.6,1,h],x=[c-5.5,3.6,h+4.2,c+3,1.3,h-.3],v=ht.calm()?f:f.map((m,d)=>ve(m,x[d],se(.15,.85,l)));hx(...v),t.stage.blur=ht.calm()?0:1,a<2&&o>[.5,4.4][a]&&ht.caption(Ku[a++]),o>e&&s()}}}function hx(i,t,e,n,s,r){let a=ht.world,o=a.stage.cam;o.position.set(i,t,e),o.lookAt(n,s,r),a.center={x:n,z:r},a.stage.focus=Math.hypot(i-n,t-s,e-r)}function Jc(i){let t=()=>Jc(i),e=Tt.free[0].length>5?new dn(Tt.free[0]).items:new dn(ps(Tt.day)).items;Si(gt("h2",{textContent:ct.stall}),gt("p",{className:"purse"},gt("b",{className:"coin",textContent:Tt.coins})," "+ct.coins.toLowerCase()+". "+ct.shopText),...Bc.map(n=>{let s=Tt.have[n.id]||0,r=n.price[s];return gt("div",{className:"line"},gt("span",{},gt("strong",{textContent:ct.shop[n.id]}),gt("small",{textContent:n.what[Math.min(s,n.what.length-1)]})),r?gt("button",{className:"buy",disabled:r>Tt.coins,"aria-label":`${ct.buy} ${ct.shop[n.id]}, ${r} ${ct.coins.toLowerCase()}`,onclick:()=>{Tt.coins-=r,Tt.have[n.id]=s+1,ht.keep(),_e.glad(),t()}},gt("b",{className:"coin",textContent:r})):gt("em",{textContent:ct.have}))}),gt("p",{className:"line",textContent:ct.comfort(Math.round(Dr(e)*(Tt.free[0].length>5?100:60)))}),gt("div",{className:"doors"},$e(i?ct.carry:ct.close,()=>{if(i)return i();Zn(),ms()},"big gold")))}function Mf(){let i=t=>{let e=t>qn?["eid"]:nr,n=t<Tt.day||t===Tt.day,s=e.reduce((r,a)=>r+kr(t,a),0);return gt("button",{className:"day"+(t===Tt.day?" now":"")+(s===e.length*3?" full":""),disabled:!n,"aria-label":`${t>qn?ct.eid:ct.day(t)}. ${n?s+" of "+e.length*3+" stars":ct.locked}`,onclick:()=>{_e.tap(),t>qn?wi(t,0):ux(t)}},gt("b",{textContent:t>qn?ct.eid:t}),gt("span",{},...e.map(r=>gt("i",{className:"s"+kr(t,r)}))))};Si(gt("h2",{textContent:ct.days}),gt("div",{className:"month"},...Array.from({length:qn+1},(t,e)=>i(e+1))),gt("div",{className:"doors"},$e(ct.close,Zn)))}function ux(i){Si(gt("h2",{textContent:ct.day(i)}),gt("div",{className:"steps"},...nr.map((t,e)=>{let n=i<Tt.day||e<=Tt.step;return gt("button",{disabled:!n,onclick:()=>{_e.wake(),_e.tap(),wi(i,e)}},ti[t].name,gt("span",{className:"mini"},...[1,2,3].map(s=>gt("i",{className:s<=kr(i,t)?"on":""}))))})),gt("div",{className:"doors"},$e(ct.back,Mf)))}function fx(){Si(gt("h2",{textContent:ct.bazaar}),gt("p",{textContent:ct.marketText}),gt("div",{className:"steps"},...Tt.free.map((i,t)=>gt("button",{onclick:()=>{_e.wake(),Dn.enter(t)}},ct.markets[t],gt("small",{textContent:i.length?ct.pieces(i.length):ct.empty})))),gt("div",{className:"doors"},$e(ct.close,Zn)))}function Yi(){let i=(n,s,r)=>gt("div",{className:"line"},gt("span",{textContent:n}),gt("div",{className:"choice",role:"group","aria-label":n},...[["On",!0],["Off",!1]].map(([a,o])=>gt("button",{textContent:a,"aria-pressed":String(Tt.set[s]===o),onclick:()=>{Tt.set[s]=o,ht.keep(),r?.(o),_e.tap(),Yi()}})))),t=gt("div",{className:"choice",role:"group","aria-label":ct.speed});$c(t);let e=gt("div",{className:"choice",role:"group","aria-label":ct.looks},...Object.entries(ct.look).map(([n,s])=>gt("button",{textContent:s,"aria-pressed":String(Tt.set.look===n),onclick:()=>{Tt.set.look!==n&&(Tt.set.look=n,delete Tt.set.guess,ht.keep(),Yi.again=!0,Yi())}})));Si(gt("h2",{textContent:ct.settings}),gt("div",{className:"line"},gt("span",{textContent:ct.speed}),t),i(ct.sound,"sound",n=>_e.set(n)),i(ct.voice,"voice",n=>!n&&ja()),i(ct.calm,"calm"),gt("div",{className:"line"},gt("span",{textContent:ct.looks}),e),Yi.again?gt("p",{textContent:ct.reload}):null,gt("ul",{},...ct.help.map(n=>gt("li",{textContent:n}))),ht.mode==="build"?$e(ct.clear,()=>Si(gt("p",{textContent:ct.clearSure}),gt("div",{className:"doors"},$e(ct.no,Zn,"big gold"),$e(ct.yes,()=>{Dn.clear(),Zn()}))),"plain"):null,gt("div",{className:"doors"},$e(Yi.again?ct.go:ct.close,()=>{if(Yi.again)return location.reload();Zn(),ht.mode==="front"&&ms()},"big gold")))}function Kc(){Si(gt("h2",{textContent:ct.pause}),gt("div",{className:"doors"},$e(ct.carry,Zn,"big gold"),$e(ct.stop,()=>{Zn(),ms()})),gt("p",{textContent:ct.stopText}))}Se("#intro").textContent=ct.intro;for(let[i,t,e]of[["#toStall",ct.first,()=>wi(Tt.day,Tt.step)],["#toDays",ct.days,Mf],["#toShop",ct.stall,()=>Jc()],["#toBazaar",ct.bazaar,fx],["#toSettings",ct.settings,Yi],["#bHome","",ms],["#bGear","",Yi],["#bPause","",Kc]])t&&(Se(i).textContent=t),Se(i).onclick=()=>{_e.wake(),_e.tap(),e()};Se("#skip").onclick=()=>En?.end();Se("#film").addEventListener("pointerdown",i=>{_e.wake(),i.target.id!=="skip"&&En?.end()});Ln.addEventListener("close",ja);Ln.addEventListener("cancel",i=>{ht.mode==="stall"&&Un.phase!=="run"&&Un.phase!=="intro"&&i.preventDefault()});addEventListener("keydown",i=>{if(!(Ln.open||i.repeat)){if(En){["Escape","Enter"," "].includes(i.key)&&(i.preventDefault(),En.end());return}if(ht.mode==="stall")return i.key==="Escape"||i.key.toLowerCase()==="p"?(i.preventDefault(),Kc()):Un.key(i);(ht.mode==="build"||ht.mode==="photo")&&Dn.key(i)}});addEventListener("keydown",i=>{i.repeat&&!Ln.open&&ht.mode==="build"&&/^Arrow|^[qe+-]$/i.test(i.key)&&Dn.key(i)});var no=0,Xc=0,vf=0,to=0,qc=eo.has("robot");function bf(i){if(requestAnimationFrame(bf),Zc||document.hidden){no=i;return}let t=(i-no)/1e3;if(no=i,qc)return;let e=Math.min(.1,t);if(Yc(e),_e.beat(e),t<.5&&!Ln.open&&(Xc+=t,++vf===70)){let n=Xc/70,s=ht.world.q.name==="low"?1/27:1/34;if(n>s&&to<4){to++;let r=ht.world.stage;ht.world.ratio=r.ratio*.84,ht.world.resize(innerWidth,innerHeight),to===2&&(ht.world.q=r.q={...r.q,steam:1}),to===4&&Tt.set.look==="auto"&&r.q.name!=="low"&&(Tt.set.guess=r.q.name==="high"?"medium":"low",ht.keep())}Xc=vf=0}}function Yc(i){let t=ht.world;Ln.open&&ht.mode==="stall"&&["run","intro"].includes(Un.phase)&&(i=0);let n=En||ht.mode==="stall"&&Un.rush;En&&(En.t+=i,En.tick(En.t)),t.path=n?()=>{}:null,ht.mode==="front"&&!ht.calm()&&(t.want.a=-.34+Math.sin(t.time*.07)*.2),ht.people.update(i),ht.mode==="stall"&&Un.tick(i),Dn.tick(i),t.frame(i)}addEventListener("resize",()=>{ht.world&&(ht.world.resize(innerWidth,innerHeight),ht.measure(),ht.mode==="stall"?Un.resize():Dn.resize())});Ur.onMessage((i,t)=>{i==="pause"&&(Zc=t,_e.hold(t),t&&(ja(),ht.keep()))});document.addEventListener("visibilitychange",()=>{_e.hold(document.hidden||Zc),document.hidden&&ht.mode==="stall"&&Un.phase==="run"&&!Ln.open&&Kc()});function yf(){let i=eo.get("q")||(Tt.set.look!=="auto"?Tt.set.look:Tt.set.guess||Lu());try{ht.world=new Ga(rx,i)}catch(t){console.error(t),Se("#front").hidden=!1,Se("#intro").textContent=ct.no3d;for(let e of document.querySelectorAll("#front button, #speed"))e.hidden=!0;return}eo.get("r")&&(ht.world.ratio=+eo.get("r")),ht.people=new Xa(ht.world),ht.world.resize(innerWidth,innerHeight);for(let t of Tt.quests)Ur.completeQuest(t);ms(),qc&&(window.BAZAAR={g:ht,S:Tt,stall:Un,builder:Dn,get mode(){return ht.mode},get market(){return Dn.market},get hand(){return Dn.hand},pieceTray:t=>Bt[t].tray,get world(){return ht.world},get film(){return En},play:wi,front:ms,step(t,e=.1,n=1){let s=ht.world.stage.draw;n||(ht.world.stage.draw=()=>{});for(let r=0;r<t-1e-6;r+=e)Yc(e);ht.world.stage.draw=s}}),requestAnimationFrame(t=>{no=t,bf(t),qc&&Yc(.016)})}document.readyState==="loading"?addEventListener("DOMContentLoaded",yf):yf();})();
