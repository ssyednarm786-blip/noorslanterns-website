(()=>{var _p=0,_d=1,Mp=2;var Nu=1,gc=2,vi=3,$i=0,pn=1,bi=2,qi=0,oa=1,da=2,Md=3,Sd=4,Sp=5,ws=100,Tp=101,Ep=102,Ap=103,Cp=104,Rp=200,Ip=201,kp=202,Pp=203,Kl=204,Zl=205,Lp=206,Dp=207,Np=208,Up=209,Fp=210,Bp=211,Op=212,zp=213,Hp=214,Ql=0,Jl=1,jl=2,ua=3,eh=4,th=5,nh=6,ih=7,yc=0,Vp=1,Wp=2,Xi=0,Gp=1,qp=2,Xp=3,Yp=4,$p=5,Kp=6,Zp=7;var Uu=300,fa=301,pa=302,sh=303,ah=304,Go=306,rh=1e3,bs=1001,oh=1002,xn=1003,Qp=1004;var Or=1005;var jn=1006,ml=1007;var xs=1008;var Si=1009,Fu=1010,Bu=1011,hr=1012,wc=1013,_s=1014,ei=1015,pr=1016,vc=1017,bc=1018,ma=1020,Ou=35902,zu=1021,Hu=1022,Gn=1023,Vu=1024,Wu=1025,la=1026,ga=1027,xc=1028,_c=1029,Gu=1030,Mc=1031;var Sc=1033,vo=33776,bo=33777,xo=33778,_o=33779,lh=35840,hh=35841,ch=35842,dh=35843,uh=36196,fh=37492,ph=37496,mh=37808,gh=37809,yh=37810,wh=37811,vh=37812,bh=37813,xh=37814,_h=37815,Mh=37816,Sh=37817,Th=37818,Eh=37819,Ah=37820,Ch=37821,Mo=36492,Rh=36494,Ih=36495,qu=36283,kh=36284,Ph=36285,Lh=36286;var To=2300,Dh=2301,gl=2302,Td=2400,Ed=2401,Ad=2402;var Jp=3200,jp=3201;var Xu=0,e0=1,Gi="",un="srgb",Ca="srgb-linear",qo="linear",pt="srgb";var Hs=7680;var Cd=519,t0=512,n0=513,i0=514,Yu=515,s0=516,a0=517,r0=518,o0=519,Nh=35044;var Rd="300 es",_i=2e3,Eo=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var So=Math.PI/180,Uh=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function fn(n,e,t){return Math.max(e,Math.min(t,n))}function l0(n,e){return(n%e+e)%e}function yl(n,e,t){return(1-t)*n+t*e}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var He=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,s,a,r,o,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,u)}set(e,t,i,s,a,r,o,l,u){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=a,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],u=i[1],c=i[4],d=i[7],h=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],w=s[1],v=s[4],b=s[7],A=s[2],C=s[5],T=s[8];return a[0]=r*y+o*w+l*A,a[3]=r*m+o*v+l*C,a[6]=r*p+o*b+l*T,a[1]=u*y+c*w+d*A,a[4]=u*m+c*v+d*C,a[7]=u*p+c*b+d*T,a[2]=h*y+f*w+g*A,a[5]=h*m+f*v+g*C,a[8]=h*p+f*b+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*o*u-i*a*c+i*o*l+s*a*u-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=c*r-o*u,h=o*l-c*a,f=u*a-r*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*u-c*i)*y,e[2]=(o*i-s*r)*y,e[3]=h*y,e[4]=(c*t-s*l)*y,e[5]=(s*a-o*t)*y,e[6]=f*y,e[7]=(i*l-u*t)*y,e[8]=(r*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),u=Math.sin(a);return this.set(i*l,i*u,-i*(l*r+u*o)+r+e,-s*u,s*l,-s*(-u*r+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wl.makeScale(e,t)),this}rotate(e){return this.premultiply(wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wl=new qe;function $u(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h0(){let n=Ao("canvas");return n.style.display="block",n}var Id={};function rr(n){n in Id||(Id[n]=!0,console.warn(n))}function c0(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function d0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function u0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=ha(n.r),n.g=ha(n.g),n.b=ha(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gi?qo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ha(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var kd=[.64,.33,.3,.6,.15,.06],Pd=[.2126,.7152,.0722],Ld=[.3127,.329],Dd=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[Ca]:{primaries:kd,whitePoint:Ld,transfer:qo,toXYZ:Dd,fromXYZ:Nd,luminanceCoefficients:Pd,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:kd,whitePoint:Ld,transfer:pt,toXYZ:Dd,fromXYZ:Nd,luminanceCoefficients:Pd,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});var Vs,Fh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=Ao("canvas")),Vs.width=e.width,Vs.height=e.height;let i=Vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ao("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Mi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f0=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(vl(s[r].image)):a.push(vl(s[r]))}else a=vl(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function vl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p0=0,mn=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=bs,s=bs,a=jn,r=xs,o=Gn,l=Si,u=n.DEFAULT_ANISOTROPY,c=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Yi(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rh:e.x=e.x-Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case oh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rh:e.y=e.y-Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case oh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Uu;mn.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,u=l[0],c=l[4],d=l[8],h=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(u+1)/2,b=(f+1)/2,A=(p+1)/2,C=(c+h)/4,T=(d+y)/4,R=(g+m)/4;return v>b&&v>A?v<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(v),s=C/i,a=T/i):b>A?b<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(b),i=C/s,a=R/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=T/a,s=R/a),this.set(i,s,a,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-c)*(h-c));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-y)/w,this.z=(h-c)/w,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bh=class extends Ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Co(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Bh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ro=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oh=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],u=i[s+1],c=i[s+2],d=i[s+3],h=a[r+0],f=a[r+1],g=a[r+2],y=a[r+3];if(o===0){e[t+0]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==h||u!==f||c!==g){let m=1-o,p=l*h+u*f+c*g+d*y,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),C=Math.atan2(A,p*w);m=Math.sin(m*C)/A,o=Math.sin(o*C)/A}let b=o*w;if(l=l*m+h*b,u=u*m+f*b,c=c*m+g*b,d=d*m+y*b,m===1-o){let A=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=A,u*=A,c*=A,d*=A}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],u=i[s+2],c=i[s+3],d=a[r],h=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+c*d+l*f-u*h,e[t+1]=l*g+c*h+u*d-o*f,e[t+2]=u*g+c*f+o*h-l*d,e[t+3]=c*g-o*d-l*h-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(s/2),d=o(a/2),h=l(i/2),f=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=h*c*d+u*f*g,this._y=u*f*d-h*c*g,this._z=u*c*g+h*f*d,this._w=u*c*d-h*f*g;break;case"YXZ":this._x=h*c*d+u*f*g,this._y=u*f*d-h*c*g,this._z=u*c*g-h*f*d,this._w=u*c*d+h*f*g;break;case"ZXY":this._x=h*c*d-u*f*g,this._y=u*f*d+h*c*g,this._z=u*c*g+h*f*d,this._w=u*c*d-h*f*g;break;case"ZYX":this._x=h*c*d-u*f*g,this._y=u*f*d+h*c*g,this._z=u*c*g-h*f*d,this._w=u*c*d+h*f*g;break;case"YZX":this._x=h*c*d+u*f*g,this._y=u*f*d+h*c*g,this._z=u*c*g-h*f*d,this._w=u*c*d-h*f*g;break;case"XZY":this._x=h*c*d-u*f*g,this._y=u*f*d-h*c*g,this._z=u*c*g+h*f*d,this._w=u*c*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],u=t[2],c=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-l)*f,this._y=(a-u)*f,this._z=(r-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+u)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(a-u)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(r-s)/f,this._x=(a+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*o+s*u-a*l,this._y=s*c+r*l+a*o-i*u,this._z=a*c+r*u+i*l-s*o,this._w=r*c-i*o-s*l-a*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,a=this._z,r=this._w,o=r*e._w+i*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=i,this._y=s,this._z=a,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),d=Math.sin((1-t)*c)/u,h=Math.sin(t*c)/u;return this._w=r*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=a*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*s-o*i),c=2*(o*t-a*s),d=2*(a*i-r*t);return this.x=t+l*u+r*d-o*c,this.y=i+l*c+o*u-a*d,this.z=s+l*d+a*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bl.copy(this).projectOnVector(e),this.sub(bl)}reflect(e){return this.sub(bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new D,Ud=new Zi,qn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,zn):zn.fromBufferAttribute(a,r),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zr.copy(i.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ka),Hr.subVectors(this.max,Ka),Ws.subVectors(e.a,Ka),Gs.subVectors(e.b,Ka),qs.subVectors(e.c,Ka),Bi.subVectors(Gs,Ws),Oi.subVectors(qs,Gs),ds.subVectors(Ws,qs);let t=[0,-Bi.z,Bi.y,0,-Oi.z,Oi.y,0,-ds.z,ds.y,Bi.z,0,-Bi.x,Oi.z,0,-Oi.x,ds.z,0,-ds.x,-Bi.y,Bi.x,0,-Oi.y,Oi.x,0,-ds.y,ds.x,0];return!xl(t,Ws,Gs,qs,Hr)||(t=[1,0,0,0,1,0,0,0,1],!xl(t,Ws,Gs,qs,Hr))?!1:(Vr.crossVectors(Bi,Oi),t=[Vr.x,Vr.y,Vr.z],xl(t,Ws,Gs,qs,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new D,new D,new D,new D,new D,new D,new D,new D],zn=new D,zr=new qn,Ws=new D,Gs=new D,qs=new D,Bi=new D,Oi=new D,ds=new D,Ka=new D,Hr=new D,Vr=new D,us=new D;function xl(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){us.fromArray(n,a);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),u=t.dot(us),c=i.dot(us);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var m0=new qn,Za=new D,_l=new D,Ei=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):m0.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(_l)),this.expandByPoint(Za.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new D,Ml=new D,Wr=new D,zi=new D,Sl=new D,Gr=new D,Tl=new D,ya=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ml.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Ml);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Wr),o=zi.dot(this.direction),l=-zi.dot(Wr),u=zi.lengthSq(),c=Math.abs(1-r*r),d,h,f,g;if(c>0)if(d=r*l-o,h=r*o-l,g=a*c,d>=0)if(h>=-g)if(h<=g){let y=1/c;d*=y,h*=y,f=d*(d+r*h+2*o)+h*(r*d+h+2*l)+u}else h=a,d=Math.max(0,-(r*h+o)),f=-d*d+h*(h+2*l)+u;else h=-a,d=Math.max(0,-(r*h+o)),f=-d*d+h*(h+2*l)+u;else h<=-g?(d=Math.max(0,-(-r*a+o)),h=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+h*(h+2*l)+u):h<=g?(d=0,h=Math.min(Math.max(-a,-l),a),f=h*(h+2*l)+u):(d=Math.max(0,-(r*a+o)),h=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+h*(h+2*l)+u);else h=r>0?-a:a,d=Math.max(0,-(r*h+o)),f=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ml).addScaledVector(Wr,h),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let i=mi.dot(this.direction),s=mi.dot(mi)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),c>=0?(a=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c):(a=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,s,a){Sl.subVectors(t,e),Gr.subVectors(i,e),Tl.crossVectors(Sl,Gr);let r=this.direction.dot(Tl),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zi.subVectors(this.origin,e);let l=o*this.direction.dot(Gr.crossVectors(zi,Gr));if(l<0)return null;let u=o*this.direction.dot(Sl.cross(zi));if(u<0||l+u>r)return null;let c=-o*zi.dot(Tl);return c<0?null:this.at(c/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class n{constructor(e,t,i,s,a,r,o,l,u,c,d,h,f,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,u,c,d,h,f,g,y,m)}set(e,t,i,s,a,r,o,l,u,c,d,h,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),a=1/Xs.setFromMatrixColumn(e,1).length(),r=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let h=r*c,f=r*d,g=o*c,y=o*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=f+g*u,t[5]=h-y*u,t[9]=-o*l,t[2]=y-h*u,t[6]=g+f*u,t[10]=r*l}else if(e.order==="YXZ"){let h=l*c,f=l*d,g=u*c,y=u*d;t[0]=h+y*o,t[4]=g*o-f,t[8]=r*u,t[1]=r*d,t[5]=r*c,t[9]=-o,t[2]=f*o-g,t[6]=y+h*o,t[10]=r*l}else if(e.order==="ZXY"){let h=l*c,f=l*d,g=u*c,y=u*d;t[0]=h-y*o,t[4]=-r*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*c,t[9]=y-h*o,t[2]=-r*u,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let h=r*c,f=r*d,g=o*c,y=o*d;t[0]=l*c,t[4]=g*u-f,t[8]=h*u+y,t[1]=l*d,t[5]=y*u+h,t[9]=f*u-g,t[2]=-u,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let h=r*l,f=r*u,g=o*l,y=o*u;t[0]=l*c,t[4]=y-h*d,t[8]=g*d+f,t[1]=d,t[5]=r*c,t[9]=-o*c,t[2]=-u*c,t[6]=f*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=r*l,f=r*u,g=o*l,y=o*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=h*d+y,t[5]=r*c,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*c,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g0,e,y0)}lookAt(e,t,i){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Hi.crossVectors(i,vn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Hi.crossVectors(i,vn)),Hi.normalize(),qr.crossVectors(vn,Hi),s[0]=Hi.x,s[4]=qr.x,s[8]=vn.x,s[1]=Hi.y,s[5]=qr.y,s[9]=vn.y,s[2]=Hi.z,s[6]=qr.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],u=i[12],c=i[1],d=i[5],h=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],w=i[3],v=i[7],b=i[11],A=i[15],C=s[0],T=s[4],R=s[8],x=s[12],M=s[1],P=s[5],V=s[9],O=s[13],X=s[2],j=s[6],$=s[10],se=s[14],q=s[3],de=s[7],be=s[11],Pe=s[15];return a[0]=r*C+o*M+l*X+u*q,a[4]=r*T+o*P+l*j+u*de,a[8]=r*R+o*V+l*$+u*be,a[12]=r*x+o*O+l*se+u*Pe,a[1]=c*C+d*M+h*X+f*q,a[5]=c*T+d*P+h*j+f*de,a[9]=c*R+d*V+h*$+f*be,a[13]=c*x+d*O+h*se+f*Pe,a[2]=g*C+y*M+m*X+p*q,a[6]=g*T+y*P+m*j+p*de,a[10]=g*R+y*V+m*$+p*be,a[14]=g*x+y*O+m*se+p*Pe,a[3]=w*C+v*M+b*X+A*q,a[7]=w*T+v*P+b*j+A*de,a[11]=w*R+v*V+b*$+A*be,a[15]=w*x+v*O+b*se+A*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],u=e[13],c=e[2],d=e[6],h=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+a*l*d-s*u*d-a*o*h+i*u*h+s*o*f-i*l*f)+y*(+t*l*f-t*u*h+a*r*h-s*r*f+s*u*c-a*l*c)+m*(+t*u*d-t*o*f-a*r*d+i*r*f+a*o*c-i*u*c)+p*(-s*o*c-t*l*d+t*o*h+s*r*d-i*r*h+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],d=e[9],h=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],w=d*m*u-y*h*u+y*l*f-o*m*f-d*l*p+o*h*p,v=g*h*u-c*m*u-g*l*f+r*m*f+c*l*p-r*h*p,b=c*y*u-g*d*u+g*o*f-r*y*f-c*o*p+r*d*p,A=g*d*l-c*y*l-g*o*h+r*y*h+c*o*m-r*d*m,C=t*w+i*v+s*b+a*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return e[0]=w*T,e[1]=(y*h*a-d*m*a-y*s*f+i*m*f+d*s*p-i*h*p)*T,e[2]=(o*m*a-y*l*a+y*s*u-i*m*u-o*s*p+i*l*p)*T,e[3]=(d*l*a-o*h*a-d*s*u+i*h*u+o*s*f-i*l*f)*T,e[4]=v*T,e[5]=(c*m*a-g*h*a+g*s*f-t*m*f-c*s*p+t*h*p)*T,e[6]=(g*l*a-r*m*a-g*s*u+t*m*u+r*s*p-t*l*p)*T,e[7]=(r*h*a-c*l*a+c*s*u-t*h*u-r*s*f+t*l*f)*T,e[8]=b*T,e[9]=(g*d*a-c*y*a-g*i*f+t*y*f+c*i*p-t*d*p)*T,e[10]=(r*y*a-g*o*a+g*i*u-t*y*u-r*i*p+t*o*p)*T,e[11]=(c*o*a-r*d*a-c*i*u+t*d*u+r*i*f-t*o*f)*T,e[12]=A*T,e[13]=(c*y*s-g*d*s+g*i*h-t*y*h-c*i*m+t*d*m)*T,e[14]=(g*o*s-r*y*s-g*i*l+t*y*l+r*i*m-t*o*m)*T,e[15]=(r*d*s-c*o*s+c*i*l-t*d*l-r*i*h+t*o*h)*T,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,u=a*r,c=a*o;return this.set(u*r+i,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+i,c*l-s*r,0,u*l-s*o,c*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,u=a+a,c=r+r,d=o+o,h=a*u,f=a*c,g=a*d,y=r*c,m=r*d,p=o*d,w=l*u,v=l*c,b=l*d,A=i.x,C=i.y,T=i.z;return s[0]=(1-(y+p))*A,s[1]=(f+b)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-b)*C,s[5]=(1-(h+p))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(g+v)*T,s[9]=(m-w)*T,s[10]=(1-(h+y))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,a=Xs.set(s[0],s[1],s[2]).length(),r=Xs.set(s[4],s[5],s[6]).length(),o=Xs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);let u=1/a,c=1/r,d=1/o;return Hn.elements[0]*=u,Hn.elements[1]*=u,Hn.elements[2]*=u,Hn.elements[4]*=c,Hn.elements[5]*=c,Hn.elements[6]*=c,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,t.setFromRotationMatrix(Hn),i.x=a,i.y=r,i.z=o,this}makePerspective(e,t,i,s,a,r,o=_i){let l=this.elements,u=2*a/(t-e),c=2*a/(i-s),d=(t+e)/(t-e),h=(i+s)/(i-s),f,g;if(o===_i)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Eo)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=_i){let l=this.elements,u=1/(t-e),c=1/(i-s),d=1/(r-a),h=(t+e)*u,f=(i+s)*c,g,y;if(o===_i)g=(r+a)*d,y=-2*d;else if(o===Eo)g=a*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Xs=new D,Hn=new ut,g0=new D(0,0,0),y0=new D(1,1,1),Hi=new D,qr=new D,vn=new D,Fd=new ut,Bd=new Zi,ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],u=s[5],c=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-fn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w0=0,Od=new D,Ys=new Zi,gi=new ut,Xr=new D,Qa=new D,v0=new D,b0=new Zi,zd=new D(1,0,0),Hd=new D(0,1,0),Vd=new D(0,0,1),Wd={type:"added"},x0={type:"removed"},$s={type:"childadded",child:null},El={type:"childremoved",child:null},It=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ti,i=new Zi,s=new D(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(zd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xr.copy(e):Xr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Qa,Xr,this.up):gi.lookAt(Xr,Qa,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(gi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x0),El.child=e,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,v0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,b0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let d=l[u];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),d=r(e.shapes),h=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};It.DEFAULT_UP=new D(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new D,yi=new D,Al=new D,wi=new D,Ks=new D,Zs=new D,Gd=new D,Cl=new D,Rl=new D,Il=new D,kl=new gt,Pl=new gt,Ll=new gt,xi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vn.subVectors(e,t),s.cross(Vn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Vn.subVectors(s,t),yi.subVectors(i,t),Al.subVectors(e,t);let r=Vn.dot(Vn),o=Vn.dot(yi),l=Vn.dot(Al),u=yi.dot(yi),c=yi.dot(Al),d=r*u-o*o;if(d===0)return a.set(0,0,0),null;let h=1/d,f=(u*l-o*c)*h,g=(r*c-o*l)*h;return a.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,wi.x),l.addScaledVector(r,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return kl.setScalar(0),Pl.setScalar(0),Ll.setScalar(0),kl.fromBufferAttribute(e,t),Pl.fromBufferAttribute(e,i),Ll.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(kl,a.x),r.addScaledVector(Pl,a.y),r.addScaledVector(Ll,a.z),r}static isFrontFacing(e,t,i,s){return Vn.subVectors(i,t),yi.subVectors(e,t),Vn.cross(yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Vn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Ks.subVectors(s,i),Zs.subVectors(a,i),Cl.subVectors(e,i);let l=Ks.dot(Cl),u=Zs.dot(Cl);if(l<=0&&u<=0)return t.copy(i);Rl.subVectors(e,s);let c=Ks.dot(Rl),d=Zs.dot(Rl);if(c>=0&&d<=c)return t.copy(s);let h=l*d-c*u;if(h<=0&&l>=0&&c<=0)return r=l/(l-c),t.copy(i).addScaledVector(Ks,r);Il.subVectors(e,a);let f=Ks.dot(Il),g=Zs.dot(Il);if(g>=0&&f<=g)return t.copy(a);let y=f*u-l*g;if(y<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector(Zs,o);let m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return Gd.subVectors(a,s),o=(d-c)/(d-c+(f-g)),t.copy(s).addScaledVector(Gd,o);let p=1/(m+y+h);return r=y*p,o=h*p,t.copy(i).addScaledVector(Ks,r).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Dl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=l0(e,1),t=fn(t,0,1),i=fn(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Dl(r,a,e+1/3),this.g=Dl(r,a,e),this.b=Dl(r,a,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=un){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=Ku[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return st.fromWorkingColorSpace(jt.copy(this),e),Math.round(fn(jt.r*255,0,255))*65536+Math.round(fn(jt.g*255,0,255))*256+Math.round(fn(jt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(jt.copy(this),t);let i=jt.r,s=jt.g,a=jt.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,u,c=(o+r)/2;if(o===r)l=0,u=0;else{let d=r-o;switch(u=c<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=un){st.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,s=jt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Yr);let i=yl(Vi.h,Yr.h,t),s=yl(Vi.s,Yr.s,t),a=yl(Vi.l,Yr.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Le;Le.NAMES=Ku;var _0=0,ni=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Yi(),this.name="",this.blending=oa,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=Zl,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==oa&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kl&&(i.blendSrc=this.blendSrc),this.blendDst!==Zl&&(i.blendDst=this.blendDst),this.blendEquation!==ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ua&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pn=class extends ni{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new D,$r=new He,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nh,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),a=mt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nh&&(e.usage=this.usage),e}};var Io=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ko=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var kn=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},M0=0,In=new ut,Nl=new It,Qs=new D,bn=new qn,Ja=new qn,Vt=new D,sn=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($u(e)?ko:Io)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new kn(i,3))}else{for(let i=0,s=t.count;i<s;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];bn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Ja.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(bn.min,Ja.min),bn.expandByPoint(Vt),Vt.addVectors(bn.max,Ja.max),bn.expandByPoint(Vt)):(bn.expandByPoint(Ja.min),bn.expandByPoint(Ja.max))}bn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Vt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Vt.fromBufferAttribute(o,u),l&&(Qs.fromBufferAttribute(e,u),Vt.add(Qs)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new D,l[R]=new D;let u=new D,c=new D,d=new D,h=new He,f=new He,g=new He,y=new D,m=new D;function p(R,x,M){u.fromBufferAttribute(i,R),c.fromBufferAttribute(i,x),d.fromBufferAttribute(i,M),h.fromBufferAttribute(a,R),f.fromBufferAttribute(a,x),g.fromBufferAttribute(a,M),c.sub(u),d.sub(u),f.sub(h),g.sub(h);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(y.copy(c).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(P),o[R].add(y),o[x].add(y),o[M].add(y),l[R].add(m),l[x].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,x=w.length;R<x;++R){let M=w[R],P=M.start,V=M.count;for(let O=P,X=P+V;O<X;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new D,b=new D,A=new D,C=new D;function T(R){A.fromBufferAttribute(s,R),C.copy(A);let x=o[R];v.copy(x),v.sub(A.multiplyScalar(A.dot(x))).normalize(),b.crossVectors(C,x);let P=b.dot(l[R])<0?-1:1;r.setXYZW(R,v.x,v.y,v.z,P)}for(let R=0,x=w.length;R<x;++R){let M=w[R],P=M.start,V=M.count;for(let O=P,X=P+V;O<X;O+=3)T(e.getX(O+0)),T(e.getX(O+1)),T(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new D,a=new D,r=new D,o=new D,l=new D,u=new D,c=new D,d=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,y),r.fromBufferAttribute(t,m),c.subVectors(r,a),d.subVectors(s,a),c.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,m),o.add(c),l.add(c),u.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,a),d.subVectors(s,a),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,d=o.normalized,h=new u.constructor(l.length*c),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*c;for(let p=0;p<c;p++)h[g++]=u[f++]}return new qt(h,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let a=this.morphAttributes;for(let o in a){let l=[],u=a[o];for(let c=0,d=u.length;c<d;c++){let h=u[c],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){let f=u[d];c.push(f.toJSON(e.data))}c.length>0&&(s[l]=c,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(t))}let a=e.morphAttributes;for(let u in a){let c=[],d=a[u];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let d=r[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qd=new ut,fs=new ya,Kr=new Ei,Xd=new D,Zr=new D,Qr=new D,Jr=new D,Ul=new D,jr=new D,Yd=new D,eo=new D,Gt=class extends It{constructor(e=new sn,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){jr.set(0,0,0);for(let l=0,u=a.length;l<u;l++){let c=o[l],d=a[l];c!==0&&(Ul.fromBufferAttribute(d,e),r?jr.addScaledVector(Ul,c):jr.addScaledVector(Ul.sub(t),c))}t.add(jr)}return t}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(a),fs.copy(e.ray).recast(e.near),!(Kr.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Kr,Xd)===null||fs.origin.distanceToSquared(Xd)>(e.far-e.near)**2))&&(qd.copy(a).invert(),fs.copy(e.ray).applyMatrix4(qd),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,u=a.attributes.uv,c=a.attributes.uv1,d=a.attributes.normal,h=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=r[m.materialIndex],w=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,A=v;b<A;b+=3){let C=o.getX(b),T=o.getX(b+1),R=o.getX(b+2);s=to(this,p,e,i,u,c,d,C,T,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let w=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);s=to(this,r,e,i,u,c,d,w,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=r[m.materialIndex],w=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,A=v;b<A;b+=3){let C=b,T=b+1,R=b+2;s=to(this,p,e,i,u,c,d,C,T,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let w=m,v=m+1,b=m+2;s=to(this,r,e,i,u,c,d,w,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function S0(n,e,t,i,s,a,r,o){let l;if(e.side===pn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===$i,o),l===null)return null;eo.copy(o),eo.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(eo);return u<t.near||u>t.far?null:{distance:u,point:eo.clone(),object:n}}function to(n,e,t,i,s,a,r,o,l,u){n.getVertexPosition(o,Zr),n.getVertexPosition(l,Qr),n.getVertexPosition(u,Jr);let c=S0(n,e,t,i,Zr,Qr,Jr,Yd);if(c){let d=new D;xi.getBarycoord(Yd,Zr,Qr,Jr,d),s&&(c.uv=xi.getInterpolatedAttribute(s,o,l,u,d,new He)),a&&(c.uv1=xi.getInterpolatedAttribute(a,o,l,u,d,new He)),r&&(c.normal=xi.getInterpolatedAttribute(r,o,l,u,d,new D),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new D,materialIndex:0};xi.getNormal(Zr,Qr,Jr,h.normal),c.face=h,c.barycoord=d}return c}var _n=class n extends sn{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],u=[],c=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new kn(u,3)),this.setAttribute("normal",new kn(c,3)),this.setAttribute("uv",new kn(d,2));function g(y,m,p,w,v,b,A,C,T,R,x){let M=b/T,P=A/R,V=b/2,O=A/2,X=C/2,j=T+1,$=R+1,se=0,q=0,de=new D;for(let be=0;be<$;be++){let Pe=be*P-O;for(let Ke=0;Ke<j;Ke++){let yt=Ke*M-V;de[y]=yt*w,de[m]=Pe*v,de[p]=X,u.push(de.x,de.y,de.z),de[y]=0,de[m]=0,de[p]=C>0?1:-1,c.push(de.x,de.y,de.z),d.push(Ke/T),d.push(1-be/R),se+=1}}for(let be=0;be<R;be++)for(let Pe=0;Pe<T;Pe++){let Ke=h+Pe+j*be,yt=h+Pe+j*(be+1),J=h+(Pe+1)+j*(be+1),le=h+(Pe+1)+j*be;l.push(Ke,yt,le),l.push(yt,J,le),q+=6}o.addGroup(f,q,x),f+=q,h+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=wa(n[t]);for(let s in i)e[s]=i[s]}return e}function T0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var E0={clone:wa,merge:nn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends ni{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=C0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wa(e.uniforms),this.uniformsGroups=T0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Po=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new D,$d=new He,Kd=new He,Wt=class extends Po{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uh*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,$d,Kd),t.subVectors(Kd,$d)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,js=1,zh=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Js,js,e,t);s.layers=this.layers,this.add(s);let a=new Wt(Js,js,e,t);a.layers=this.layers,this.add(a);let r=new Wt(Js,js,e,t);r.layers=this.layers,this.add(r);let o=new Wt(Js,js,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Js,js,e,t);l.layers=this.layers,this.add(l);let u=new Wt(Js,js,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let u of t)this.remove(u);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,r),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,c),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Lo=class extends mn{constructor(e,t,i,s,a,r,o,l,u,c){e=e!==void 0?e:[],t=t!==void 0?t:fa,super(e,t,i,s,a,r,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hh=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Lo(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),a=new ii({name:"CubemapFromEquirect",uniforms:wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:qi});a.uniforms.tEquirect.value=t;let r=new Gt(s,a),o=t.minFilter;return t.minFilter===xs&&(t.minFilter=jn),new zh(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,i,s){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},Fl=new D,R0=new D,I0=new qe,Wn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Fl.subVectors(i,t).cross(R0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||I0.getNormalMatrix(e),s=this.coplanarPoint(Fl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Ei,no=new D,dr=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,a=new Wn,r=new Wn){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i){let i=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],l=s[3],u=s[4],c=s[5],d=s[6],h=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],w=s[13],v=s[14],b=s[15];if(i[0].setComponents(l-a,h-u,m-f,b-p).normalize(),i[1].setComponents(l+a,h+u,m+f,b+p).normalize(),i[2].setComponents(l+r,h+c,m+g,b+w).normalize(),i[3].setComponents(l-r,h-c,m-g,b-w).normalize(),i[4].setComponents(l-o,h-d,m-y,b-v).normalize(),t===_i)i[5].setComponents(l+o,h+d,m+y,b+v).normalize();else if(t===Eo)i[5].setComponents(o,d,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(no.x=s.normal.x>0?e.max.x:e.min.x,no.y=s.normal.y>0?e.max.y:e.min.y,no.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qu(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function k0(n){let e=new WeakMap;function t(o,l){let u=o.array,c=o.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),o.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,u){let c=l.array,d=l.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,c);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:s,remove:a,update:r}}var va=class n extends sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,c=l+1,d=e/o,h=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<c;p++){let w=p*h-r;for(let v=0;v<u;v++){let b=v*d-a;g.push(b,-w,0),y.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let v=w+u*p,b=w+u*(p+1),A=w+1+u*(p+1),C=w+1+u*p;f.push(v,b,C),f.push(b,A,C)}this.setIndex(f),this.setAttribute("position",new kn(g,3)),this.setAttribute("normal",new kn(y,3)),this.setAttribute("uv",new kn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,km=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Yg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,Zg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,Jg=`#define NORMAL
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
}`,jg=`#define PHONG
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
}`,ey=`#define PHONG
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
}`,ty=`#define STANDARD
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
}`,ny=`#define STANDARD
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
}`,iy=`#define TOON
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
}`,sy=`#define TOON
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
}`,ay=`uniform float size;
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
}`,ry=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ly=`uniform vec3 color;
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
}`,hy=`uniform float rotation;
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
}`,cy=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:N0,alphatest_fragment:U0,alphatest_pars_fragment:F0,aomap_fragment:B0,aomap_pars_fragment:O0,batching_pars_vertex:z0,batching_vertex:H0,begin_vertex:V0,beginnormal_vertex:W0,bsdfs:G0,iridescence_fragment:q0,bumpmap_pars_fragment:X0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Z0,color_fragment:Q0,color_pars_fragment:J0,color_pars_vertex:j0,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:am,emissivemap_fragment:rm,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:hm,envmap_fragment:cm,envmap_common_pars_fragment:dm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Sm,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:ym,fog_pars_fragment:wm,gradientmap_pars_fragment:vm,lightmap_pars_fragment:bm,lights_lambert_fragment:xm,lights_lambert_pars_fragment:_m,lights_pars_begin:Mm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Em,lights_phong_fragment:Am,lights_phong_pars_fragment:Cm,lights_physical_fragment:Rm,lights_physical_pars_fragment:Im,lights_fragment_begin:km,lights_fragment_maps:Pm,lights_fragment_end:Lm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Fm,map_fragment:Bm,map_pars_fragment:Om,map_particle_fragment:zm,map_particle_pars_fragment:Hm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Gm,morphcolor_vertex:qm,morphnormal_vertex:Xm,morphtarget_pars_vertex:Ym,morphtarget_vertex:$m,normal_fragment_begin:Km,normal_fragment_maps:Zm,normal_pars_fragment:Qm,normal_pars_vertex:Jm,normal_vertex:jm,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:ag,packing:rg,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:hg,dithering_pars_fragment:cg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:yg,skinning_pars_vertex:wg,skinning_vertex:vg,skinnormal_vertex:bg,specularmap_fragment:xg,specularmap_pars_fragment:_g,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:Tg,transmission_pars_fragment:Eg,uv_pars_fragment:Ag,uv_pars_vertex:Cg,uv_vertex:Rg,worldpos_vertex:Ig,background_vert:kg,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ng,cube_frag:Ug,depth_vert:Fg,depth_frag:Bg,distanceRGBA_vert:Og,distanceRGBA_frag:zg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Wg,linedashed_frag:Gg,meshbasic_vert:qg,meshbasic_frag:Xg,meshlambert_vert:Yg,meshlambert_frag:$g,meshmatcap_vert:Kg,meshmatcap_frag:Zg,meshnormal_vert:Qg,meshnormal_frag:Jg,meshphong_vert:jg,meshphong_frag:ey,meshphysical_vert:ty,meshphysical_frag:ny,meshtoon_vert:iy,meshtoon_frag:sy,points_vert:ay,points_frag:ry,shadow_vert:oy,shadow_frag:ly,sprite_vert:hy,sprite_frag:cy},ce={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Qn={basic:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:nn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:nn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:nn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:nn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:nn([ce.points,ce.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:nn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:nn([ce.common,ce.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:nn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:nn([ce.sprite,ce.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:nn([ce.common,ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:nn([ce.lights,ce.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Qn.physical={uniforms:nn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var io={r:0,b:0,g:0},ms=new ti,dy=new ut;function uy(n,e,t,i,s,a,r){let o=new Le(0),l=a===!0?0:1,u,c,d=null,h=0,f=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?t:e).get(v)),v}function y(w){let v=!1,b=g(w);b===null?p(o,l):b&&b.isColor&&(p(b,1),v=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===Go)?(c===void 0&&(c=new Gt(new _n(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:wa(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ms.copy(v.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dy.makeRotationFromEuler(ms)),c.material.toneMapped=st.getTransfer(b.colorSpace)!==pt,(d!==b||h!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,h=b.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(u===void 0&&(u=new Gt(new va(2,2),new ii({name:"BackgroundMaterial",uniforms:wa(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=b,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.toneMapped=st.getTransfer(b.colorSpace)!==pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),u.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,h=b.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null))}function p(w,v){w.getRGB(io,Zu(n)),i.buffers.color.setClear(io.r,io.g,io.b,v,r)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:y,addToRenderList:m}}function fy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(M,P,V,O,X){let j=!1,$=d(O,V,P);a!==$&&(a=$,u(a.object)),j=f(M,O,V,X),j&&g(M,O,V,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||r)&&(r=!1,b(M,P,V,O),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function u(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function d(M,P,V){let O=V.wireframe===!0,X=i[M.id];X===void 0&&(X={},i[M.id]=X);let j=X[P.id];j===void 0&&(j={},X[P.id]=j);let $=j[O];return $===void 0&&($=h(l()),j[O]=$),$}function h(M){let P=[],V=[],O=[];for(let X=0;X<t;X++)P[X]=0,V[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,P,V,O){let X=a.attributes,j=P.attributes,$=0,se=V.getAttributes();for(let q in se)if(se[q].location>=0){let be=X[q],Pe=j[q];if(Pe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor)),be===void 0||be.attribute!==Pe||Pe&&be.data!==Pe.data)return!0;$++}return a.attributesNum!==$||a.index!==O}function g(M,P,V,O){let X={},j=P.attributes,$=0,se=V.getAttributes();for(let q in se)if(se[q].location>=0){let be=j[q];be===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(be=M.instanceColor));let Pe={};Pe.attribute=be,be&&be.data&&(Pe.data=be.data),X[q]=Pe,$++}a.attributes=X,a.attributesNum=$,a.index=O}function y(){let M=a.newAttributes;for(let P=0,V=M.length;P<V;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let V=a.newAttributes,O=a.enabledAttributes,X=a.attributeDivisors;V[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),X[M]!==P&&(n.vertexAttribDivisor(M,P),X[M]=P)}function w(){let M=a.newAttributes,P=a.enabledAttributes;for(let V=0,O=P.length;V<O;V++)P[V]!==M[V]&&(n.disableVertexAttribArray(V),P[V]=0)}function v(M,P,V,O,X,j,$){$===!0?n.vertexAttribIPointer(M,P,V,X,j):n.vertexAttribPointer(M,P,V,O,X,j)}function b(M,P,V,O){y();let X=O.attributes,j=V.getAttributes(),$=P.defaultAttributeValues;for(let se in j){let q=j[se];if(q.location>=0){let de=X[se];if(de===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(de=M.instanceColor)),de!==void 0){let be=de.normalized,Pe=de.itemSize,Ke=e.get(de);if(Ke===void 0)continue;let yt=Ke.buffer,J=Ke.type,le=Ke.bytesPerElement,Ce=J===n.INT||J===n.UNSIGNED_INT||de.gpuType===wc;if(de.isInterleavedBufferAttribute){let pe=de.data,Fe=pe.stride,ze=de.offset;if(pe.isInstancedInterleavedBuffer){for(let Ze=0;Ze<q.locationSize;Ze++)p(q.location+Ze,pe.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ze=0;Ze<q.locationSize;Ze++)m(q.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Ze=0;Ze<q.locationSize;Ze++)v(q.location+Ze,Pe/q.locationSize,J,be,Fe*le,(ze+Pe/q.locationSize*Ze)*le,Ce)}else{if(de.isInstancedBufferAttribute){for(let pe=0;pe<q.locationSize;pe++)p(q.location+pe,de.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let pe=0;pe<q.locationSize;pe++)m(q.location+pe);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let pe=0;pe<q.locationSize;pe++)v(q.location+pe,Pe/q.locationSize,J,be,Pe*le,Pe/q.locationSize*pe*le,Ce)}}else if($!==void 0){let be=$[se];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(q.location,be);break;case 3:n.vertexAttrib3fv(q.location,be);break;case 4:n.vertexAttrib4fv(q.location,be);break;default:n.vertexAttrib1fv(q.location,be)}}}}w()}function A(){R();for(let M in i){let P=i[M];for(let V in P){let O=P[V];for(let X in O)c(O[X].object),delete O[X];delete P[V]}delete i[M]}}function C(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let V in P){let O=P[V];for(let X in O)c(O[X].object),delete O[X];delete P[V]}delete i[M.id]}function T(M){for(let P in i){let V=i[P];if(V[M.id]===void 0)continue;let O=V[M.id];for(let X in O)c(O[X].object),delete O[X];delete V[M.id]}}function R(){x(),r=!0,a!==s&&(a=s,u(a.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function py(n,e,t){let i;function s(u){i=u}function a(u,c){n.drawArrays(i,u,c),t.update(c,i,1)}function r(u,c,d){d!==0&&(n.drawArraysInstanced(i,u,c,d),t.update(c,i,d))}function o(u,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];t.update(f,i,1)}function l(u,c,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u.length;g++)r(u[g],c[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,u,0,c,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=c[y]*h[y];t.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function my(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==Gn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let R=T===pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Si&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ei&&!R)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:A,maxSamples:C}}function gy(n){let e=this,t=null,i=0,s=!1,a=!1,r=new Wn,o=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||a&&!m)a?c(null):u();else{let w=a?0:i,v=w*4,b=p.clippingState||null;l.value=b,b=c(g,h,v,f);for(let A=0;A!==v;++A)b[A]=t[A];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,b=f;v!==y;++v,b+=4)r.copy(d[v]).applyMatrix4(w,o),r.normal.toArray(m,b),m[b+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function yy(n){let e=new WeakMap;function t(r,o){return o===sh?r.mapping=fa:o===ah&&(r.mapping=pa),r}function i(r){if(r&&r.isTexture){let o=r.mapping;if(o===sh||o===ah)if(e.has(r)){let l=e.get(r).texture;return t(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new Hh(l.height);return u.fromEquirectangularTexture(n,r),e.set(r,u),r.addEventListener("dispose",s),t(u.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var ba=class extends Po{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,r=a+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ra=4,Zd=[.125,.215,.35,.446,.526,.582],vs=20,Bl=new ba,Qd=new Le,Ol=null,zl=0,Hl=0,Vl=!1,ys=(1+Math.sqrt(5))/2,ea=1/ys,Jd=[new D(-ys,ea,0),new D(ys,ea,0),new D(-ea,0,ys),new D(ea,0,ys),new D(0,ys,-ea),new D(0,ys,ea),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Do=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ol=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ol,zl,Hl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fa||e.mapping===pa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ol=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:pr,format:Gn,colorSpace:Ca,depthBuffer:!1},s=jd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jd(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wy(a)),this._blurMaterial=vy(a,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,Bl)}_sceneToCubeUV(e,t,i,s){let o=new Wt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,h=c.toneMapping;c.getClearColor(Qd),c.toneMapping=Xi,c.autoClear=!1;let f=new Pn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Gt(new _n,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(Qd),y=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(u[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,u[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,u[p]));let v=this._cubeSize;so(s,w*v,p>2?v:0,v,v),c.setRenderTarget(s),y&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=h,c.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fa||e.mapping===pa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eu());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new Gt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let l=this._cubeSize;so(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Bl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Jd[(s-a-1)%Jd.length];this._blur(e,a-1,a,r,o)}t.autoClear=i}_blur(e,t,i,s,a){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new Gt(this._lodPlanes[s],u),h=u.uniforms,f=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*vs-1),y=a/g,m=isFinite(a)?1+Math.floor(c*y):vs;m>vs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vs}`);let p=[],w=0;for(let T=0;T<vs;++T){let R=T/y,x=Math.exp(-R*R/2);p.push(x),T===0?w+=x:T<m&&(w+=2*x)}for(let T=0;T<p.length;T++)p[T]=p[T]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=r==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-i;let b=this._sizeLods[s],A=3*b*(s>v-ra?s-v+ra:0),C=4*(this._cubeSize-b);so(t,A,C,3*b,2*b),l.setRenderTarget(t),l.render(d,Bl)}};function wy(n){let e=[],t=[],i=[],s=n,a=n-ra+1+Zd.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let l=1/o;r>n-ra?l=Zd[r-n+ra-1]:r===0&&(l=0),i.push(l);let u=1/(o-2),c=-u,d=1+u,h=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,y=3,m=2,p=1,w=new Float32Array(y*g*f),v=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let C=0;C<f;C++){let T=C%3*2/3-1,R=C>2?0:-1,x=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];w.set(x,y*g*C),v.set(h,m*g*C);let M=[C,C,C,C,C,C];b.set(M,p*g*C)}let A=new sn;A.setAttribute("position",new qt(w,y)),A.setAttribute("uv",new qt(v,m)),A.setAttribute("faceIndex",new qt(b,p)),e.push(A),s>ra&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jd(n,e,t){let i=new Ti(n,e,t);return i.texture.mapping=Go,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function so(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function vy(n,e,t){let i=new Float32Array(vs),s=new D(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function eu(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function tu(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}function by(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,u=l===sh||l===ah,c=l===fa||l===pa;if(u||c){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Do(n)),d=u?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return u&&f&&f.height>0||c&&f&&s(f)?(t===null&&(t=new Do(n)),d=u?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let l=0,u=6;for(let c=0;c<u;c++)o[c]!==void 0&&l++;return l===u}function a(o){let l=o.target;l.removeEventListener("dispose",a);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function xy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _y(n,e,t,i){let s={},a=new WeakMap;function r(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let y=h.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}h.removeEventListener("dispose",r),delete s[h.id];let f=a.get(h);f&&(e.remove(f),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function u(d){let h=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let w=f.array;y=f.version;for(let v=0,b=w.length;v<b;v+=3){let A=w[v+0],C=w[v+1],T=w[v+2];h.push(A,C,C,T,T,A)}}else if(g!==void 0){let w=g.array;y=g.version;for(let v=0,b=w.length/3-1;v<b;v+=3){let A=v+0,C=v+1,T=v+2;h.push(A,C,C,T,T,A)}}else return;let m=new($u(h)?ko:Io)(h,1);m.version=y;let p=a.get(d);p&&e.remove(p),a.set(d,m)}function c(d){let h=a.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&u(d)}else u(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function My(n,e,t){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,f){n.drawElements(i,f,a,h*r),t.update(f,i,1)}function u(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,a,h*r,g),t.update(f,i,g))}function c(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(h,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)u(h[p]/r,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,a,h,0,y,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*y[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Sy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Ty(n,e,t){let i=new WeakMap,s=new gt;function a(r,o,l){let u=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,h=i.get(o);if(h===void 0||h.count!==d){let x=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let b=o.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let C=new Float32Array(b*A*4*d),T=new Ro(C,b,A,d);T.type=ei,T.needsUpdate=!0;let R=v*4;for(let M=0;M<d;M++){let P=m[M],V=p[M],O=w[M],X=b*A*4*M;for(let j=0;j<P.count;j++){let $=j*R;f===!0&&(s.fromBufferAttribute(P,j),C[X+$+0]=s.x,C[X+$+1]=s.y,C[X+$+2]=s.z,C[X+$+3]=0),g===!0&&(s.fromBufferAttribute(V,j),C[X+$+4]=s.x,C[X+$+5]=s.y,C[X+$+6]=s.z,C[X+$+7]=0),y===!0&&(s.fromBufferAttribute(O,j),C[X+$+8]=s.x,C[X+$+9]=s.y,C[X+$+10]=s.z,C[X+$+11]=O.itemSize===4?s.w:1)}}h={count:d,texture:T,size:new He(b,A)},i.set(o,h),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let y=0;y<u.length;y++)f+=u[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function Ey(n,e,t,i){let s=new WeakMap;function a(l){let u=i.render.frame,c=l.geometry,d=e.get(l,c);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function r(){s=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:r}}var No=class extends mn{constructor(e,t,i,s,a,r,o,l,u,c=la){if(c!==la&&c!==ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===la&&(i=_s),i===void 0&&c===ga&&(i=ma),super(null,s,a,r,o,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ju=new mn,nu=new No(1,1),ju=new Ro,ef=new Oh,tf=new Lo,iu=[],su=[],au=new Float32Array(16),ru=new Float32Array(9),ou=new Float32Array(4);function Ra(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=iu[s];if(a===void 0&&(a=new Float32Array(s),iu[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xo(n,e){let t=su[e];t===void 0&&(t=new Int32Array(e),su[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ay(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;ou.set(i),n.uniformMatrix2fv(this.addr,!1,ou),Ut(t,i)}}function Py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;ru.set(i),n.uniformMatrix3fv(this.addr,!1,ru),Ut(t,i)}}function Ly(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;au.set(i),n.uniformMatrix4fv(this.addr,!1,au),Ut(t,i)}}function Dy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function Fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function By(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function Vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(nu.compareFunction=Yu,a=nu):a=Ju,t.setTexture2D(e||a,s)}function Wy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ef,s)}function Gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||tf,s)}function qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ju,s)}function Xy(n){switch(n){case 5126:return Ay;case 35664:return Cy;case 35665:return Ry;case 35666:return Iy;case 35674:return ky;case 35675:return Py;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Fy;case 5125:return By;case 36294:return Oy;case 36295:return zy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return qy}}function Yy(n,e){n.uniform1fv(this.addr,e)}function $y(n,e){let t=Ra(e,this.size,2);n.uniform2fv(this.addr,t)}function Ky(n,e){let t=Ra(e,this.size,3);n.uniform3fv(this.addr,t)}function Zy(n,e){let t=Ra(e,this.size,4);n.uniform4fv(this.addr,t)}function Qy(n,e){let t=Ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jy(n,e){let t=Ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jy(n,e){let t=Ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function e1(n,e){n.uniform1iv(this.addr,e)}function t1(n,e){n.uniform2iv(this.addr,e)}function n1(n,e){n.uniform3iv(this.addr,e)}function i1(n,e){n.uniform4iv(this.addr,e)}function s1(n,e){n.uniform1uiv(this.addr,e)}function a1(n,e){n.uniform2uiv(this.addr,e)}function r1(n,e){n.uniform3uiv(this.addr,e)}function o1(n,e){n.uniform4uiv(this.addr,e)}function l1(n,e,t){let i=this.cache,s=e.length,a=Xo(t,s);Nt(i,a)||(n.uniform1iv(this.addr,a),Ut(i,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Ju,a[r])}function h1(n,e,t){let i=this.cache,s=e.length,a=Xo(t,s);Nt(i,a)||(n.uniform1iv(this.addr,a),Ut(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||ef,a[r])}function c1(n,e,t){let i=this.cache,s=e.length,a=Xo(t,s);Nt(i,a)||(n.uniform1iv(this.addr,a),Ut(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||tf,a[r])}function d1(n,e,t){let i=this.cache,s=e.length,a=Xo(t,s);Nt(i,a)||(n.uniform1iv(this.addr,a),Ut(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||ju,a[r])}function u1(n){switch(n){case 5126:return Yy;case 35664:return $y;case 35665:return Ky;case 35666:return Zy;case 35674:return Qy;case 35675:return Jy;case 35676:return jy;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return a1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return d1}}var Vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xy(t.type)}},Wh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=u1(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function lu(n,e){n.seq.push(e),n.map[e.id]=e}function f1(n,e,t){let i=n.name,s=i.length;for(Wl.lastIndex=0;;){let a=Wl.exec(i),r=Wl.lastIndex,o=a[1],l=a[2]==="]",u=a[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===s){lu(t,u===void 0?new Vh(o,n,e):new Wh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Gh(o),lu(t,d)),t=d}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);f1(a,r,this)}}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function hu(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var p1=37297,m1=0;function g1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var cu=new qe;function y1(n){st._getMatrix(cu,st.workingColorSpace,n);let e=`mat3( ${cu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case qo:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function du(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+g1(n.getShaderSource(e),r)}else return s}function w1(n,e){let t=y1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v1(n,e){let t;switch(e){case Gp:t="Linear";break;case qp:t="Reinhard";break;case Xp:t="Cineon";break;case Yp:t="ACESFilmic";break;case Kp:t="AgX";break;case Zp:t="Neutral";break;case $p:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ao=new D;function b1(){st.getLuminanceCoefficients(ao);let n=ao.x.toFixed(4),e=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function _1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function M1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function or(n){return n!==""}function uu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(n){return n.replace(S1,E1)}var T1=new Map;function E1(n,e){let t=Ye[e];if(t===void 0){let i=T1.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return qh(t)}var A1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(n){return n.replace(A1,C1)}function C1(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function mu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function I1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fa:case pa:e="ENVMAP_TYPE_CUBE";break;case Go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===pa&&(e="ENVMAP_MODE_REFRACTION"),e}function P1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yc:e="ENVMAP_BLENDING_MULTIPLY";break;case Vp:e="ENVMAP_BLENDING_MIX";break;case Wp:e="ENVMAP_BLENDING_ADD";break}return e}function L1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function D1(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=R1(t),u=I1(t),c=k1(t),d=P1(t),h=L1(t),f=x1(t),g=_1(a),y=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[mu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Xi?v1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,w1("linearToOutputTexel",t.outputColorSpace),b1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),r=qh(r),r=uu(r,t),r=fu(r,t),o=qh(o),o=uu(o,t),o=fu(o,t),r=pu(r),o=pu(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+m+r,b=w+p+o,A=hu(s,s.VERTEX_SHADER,v),C=hu(s,s.FRAGMENT_SHADER,b);s.attachShader(y,A),s.attachShader(y,C),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(P){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(A).trim(),X=s.getShaderInfoLog(C).trim(),j=!0,$=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,A,C);else{let se=du(s,A,"vertex"),q=du(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+se+`
`+q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||X==="")&&($=!1);$&&(P.diagnostics={runnable:j,programLog:V,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(A),s.deleteShader(C),R=new ca(s,y),x=M1(s,y)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,p1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=m1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=C,this}var N1=0,Xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yh(e),t.set(e,i)),i}},Yh=class{constructor(e){this.id=N1++,this.code=e,this.usedTimes=0}};function U1(n,e,t,i,s,a,r){let o=new cr,l=new Xh,u=new Set,c=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return u.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,V,O){let X=V.fog,j=O.geometry,$=x.isMeshStandardMaterial?V.environment:null,se=(x.isMeshStandardMaterial?t:e).get(x.envMap||$),q=se&&se.mapping===Go?se.image.height:null,de=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let be=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pe=be!==void 0?be.length:0,Ke=0;j.morphAttributes.position!==void 0&&(Ke=1),j.morphAttributes.normal!==void 0&&(Ke=2),j.morphAttributes.color!==void 0&&(Ke=3);let yt,J,le,Ce;if(de){let dt=Qn[de];yt=dt.vertexShader,J=dt.fragmentShader}else yt=x.vertexShader,J=x.fragmentShader,l.update(x),le=l.getVertexShaderID(x),Ce=l.getFragmentShaderID(x);let pe=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),ze=O.isInstancedMesh===!0,Ze=O.isBatchedMesh===!0,Ct=!!x.map,nt=!!x.matcap,Pt=!!se,B=!!x.aoMap,Cn=!!x.lightMap,je=!!x.bumpMap,et=!!x.normalMap,Ne=!!x.displacementMap,_t=!!x.emissiveMap,De=!!x.metalnessMap,I=!!x.roughnessMap,S=x.anisotropy>0,H=x.clearcoat>0,ee=x.dispersion>0,ie=x.iridescence>0,Q=x.sheen>0,Re=x.transmission>0,me=S&&!!x.anisotropyMap,xe=H&&!!x.clearcoatMap,it=H&&!!x.clearcoatNormalMap,ae=H&&!!x.clearcoatRoughnessMap,_e=ie&&!!x.iridescenceMap,Ue=ie&&!!x.iridescenceThicknessMap,Be=Q&&!!x.sheenColorMap,Me=Q&&!!x.sheenRoughnessMap,tt=!!x.specularMap,Xe=!!x.specularColorMap,wt=!!x.specularIntensityMap,N=Re&&!!x.transmissionMap,fe=Re&&!!x.thicknessMap,Z=!!x.gradientMap,te=!!x.alphaMap,we=x.alphaTest>0,ge=!!x.alphaHash,We=!!x.extensions,Rt=Xi;x.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Rt=n.toneMapping);let Qt={shaderID:de,shaderType:x.type,shaderName:x.name,vertexShader:yt,fragmentShader:J,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Ze,batchingColor:Ze&&O._colorsTexture!==null,instancing:ze,instancingColor:ze&&O.instanceColor!==null,instancingMorph:ze&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Ca,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:nt,envMap:Pt,envMapMode:Pt&&se.mapping,envMapCubeUVHeight:q,aoMap:B,lightMap:Cn,bumpMap:je,normalMap:et,displacementMap:h&&Ne,emissiveMap:_t,normalMapObjectSpace:et&&x.normalMapType===e0,normalMapTangentSpace:et&&x.normalMapType===Xu,metalnessMap:De,roughnessMap:I,anisotropy:S,anisotropyMap:me,clearcoat:H,clearcoatMap:xe,clearcoatNormalMap:it,clearcoatRoughnessMap:ae,dispersion:ee,iridescence:ie,iridescenceMap:_e,iridescenceThicknessMap:Ue,sheen:Q,sheenColorMap:Be,sheenRoughnessMap:Me,specularMap:tt,specularColorMap:Xe,specularIntensityMap:wt,transmission:Re,transmissionMap:N,thicknessMap:fe,gradientMap:Z,opaque:x.transparent===!1&&x.blending===oa&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:we,alphaHash:ge,combine:x.combine,mapUv:Ct&&y(x.map.channel),aoMapUv:B&&y(x.aoMap.channel),lightMapUv:Cn&&y(x.lightMap.channel),bumpMapUv:je&&y(x.bumpMap.channel),normalMapUv:et&&y(x.normalMap.channel),displacementMapUv:Ne&&y(x.displacementMap.channel),emissiveMapUv:_t&&y(x.emissiveMap.channel),metalnessMapUv:De&&y(x.metalnessMap.channel),roughnessMapUv:I&&y(x.roughnessMap.channel),anisotropyMapUv:me&&y(x.anisotropyMap.channel),clearcoatMapUv:xe&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:it&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Me&&y(x.sheenRoughnessMap.channel),specularMapUv:tt&&y(x.specularMap.channel),specularColorMapUv:Xe&&y(x.specularColorMap.channel),specularIntensityMapUv:wt&&y(x.specularIntensityMap.channel),transmissionMapUv:N&&y(x.transmissionMap.channel),thicknessMapUv:fe&&y(x.thicknessMap.channel),alphaMapUv:te&&y(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(et||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(Ct||te),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Fe,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ke,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===pt,decodeVideoTextureEmissive:_t&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bi,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||Ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Qt.vertexUv1s=u.has(1),Qt.vertexUv2s=u.has(2),Qt.vertexUv3s=u.has(3),u.clear(),Qt}function p(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(w(M,x),v(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function w(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function v(x,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),x.push(o.mask)}function b(x){let M=g[x.type],P;if(M){let V=Qn[M];P=E0.clone(V.uniforms)}else P=x.uniforms;return P}function A(x,M){let P;for(let V=0,O=c.length;V<O;V++){let X=c[V];if(X.cacheKey===M){P=X,++P.usedTimes;break}}return P===void 0&&(P=new D1(n,M,x,a),c.push(P)),P}function C(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),x.destroy()}}function T(x){l.remove(x)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:A,releaseProgram:C,releaseShaderCache:T,programs:c,dispose:R}}function F1(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function B1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function gu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function yu(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(d,h,f,g,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function o(d,h,f,g,y,m){let p=r(d,h,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,h,f,g,y,m){let p=r(d,h,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function u(d,h){t.length>1&&t.sort(d||B1),i.length>1&&i.sort(h||gu),s.length>1&&s.sort(h||gu)}function c(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:c,sort:u}}function O1(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new yu,n.set(i,[r])):s>=a.length?(r=new yu,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function z1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function H1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var V1=0;function W1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function G1(n){let e=new z1,t=H1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);let s=new D,a=new ut,r=new ut;function o(u){let c=0,d=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,w=0,v=0,b=0,A=0,C=0,T=0;u.sort(W1);for(let x=0,M=u.length;x<M;x++){let P=u[x],V=P.color,O=P.intensity,X=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=V.r*O,d+=V.g*O,h+=V.b*O;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],O);T++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let se=P.shadow,q=t.get(P);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=P.shadow.matrix,w++}i.directional[f]=$,f++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(V).multiplyScalar(O),$.distance=X,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[y]=$;let se=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,se.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[y]=se.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=j,b++}y++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(V).multiplyScalar(O),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=$,m++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let se=P.shadow,q=t.get(P);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,q.shadowCameraNear=se.camera.near,q.shadowCameraFar=se.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=$,g++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(O),$.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[p]=$,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;let R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==v||R.numSpotShadows!==b||R.numSpotMaps!==A||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+A-C,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=v,R.numSpotShadows=b,R.numSpotMaps=A,R.numLightProbes=T,i.version=V1++)}function l(u,c){let d=0,h=0,f=0,g=0,y=0,m=c.matrixWorldInverse;for(let p=0,w=u.length;p<w;p++){let v=u[p];if(v.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),d++}else if(v.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),r.identity(),a.copy(v.matrixWorld),a.premultiply(m),r.extractRotation(a),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function wu(n){let e=new G1(n),t=[],i=[];function s(c){u.camera=c,t.length=0,i.length=0}function a(c){t.push(c)}function r(c){i.push(c)}function o(){e.setup(t)}function l(c){e.setupView(t,c)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function q1(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new wu(n),e.set(s,[o])):a>=r.length?(o=new wu(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var $h=class extends ni{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kh=class extends ni{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`;function $1(n,e,t){let i=new dr,s=new He,a=new He,r=new gt,o=new $h({depthPacking:jp}),l=new Kh,u={},c=t.maxTextureSize,d={[$i]:pn,[pn]:$i,[bi]:bi},h=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:X1,fragmentShader:Y1}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new sn;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Gt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nu;let p=this.type;this.render=function(C,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let x=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),V=n.state;V.setBlending(qi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=p!==vi&&this.type===vi,X=p===vi&&this.type!==vi;for(let j=0,$=C.length;j<$;j++){let se=C[j],q=se.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let de=q.getFrameExtents();if(s.multiply(de),a.copy(q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(a.x=Math.floor(c/de.x),s.x=a.x*de.x,q.mapSize.x=a.x),s.y>c&&(a.y=Math.floor(c/de.y),s.y=a.y*de.y,q.mapSize.y=a.y)),q.map===null||O===!0||X===!0){let Pe=this.type!==vi?{minFilter:xn,magFilter:xn}:{};q.map!==null&&q.map.dispose(),q.map=new Ti(s.x,s.y,Pe),q.map.texture.name=se.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let be=q.getViewportCount();for(let Pe=0;Pe<be;Pe++){let Ke=q.getViewport(Pe);r.set(a.x*Ke.x,a.y*Ke.y,a.x*Ke.z,a.y*Ke.w),V.viewport(r),q.updateMatrices(se,Pe),i=q.getFrustum(),b(T,R,q.camera,se,this.type)}q.isPointLightShadow!==!0&&this.type===vi&&w(q,R),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,M,P)};function w(C,T){let R=e.update(y);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ti(s.x,s.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(T,null,R,h,y,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(T,null,R,f,y,null)}function v(C,T,R,x){let M=null,P=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)M=P;else if(M=R.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let V=M.uuid,O=T.uuid,X=u[V];X===void 0&&(X={},u[V]=X);let j=X[O];j===void 0&&(j=M.clone(),X[O]=j,T.addEventListener("dispose",A)),M=j}if(M.visible=T.visible,M.wireframe=T.wireframe,x===vi?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=n.properties.get(M);V.light=R}return M}function b(C,T,R,x,M){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===vi)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let O=e.update(C),X=C.material;if(Array.isArray(X)){let j=O.groups;for(let $=0,se=j.length;$<se;$++){let q=j[$],de=X[q.materialIndex];if(de&&de.visible){let be=v(C,de,x,M);C.onBeforeShadow(n,C,T,R,O,be,q),n.renderBufferDirect(R,null,O,be,C,q),C.onAfterShadow(n,C,T,R,O,be,q)}}}else if(X.visible){let j=v(C,X,x,M);C.onBeforeShadow(n,C,T,R,O,j,null),n.renderBufferDirect(R,null,O,j,C,null),C.onAfterShadow(n,C,T,R,O,j,null)}}let V=C.children;for(let O=0,X=V.length;O<X;O++)b(V[O],T,R,x,M)}function A(C){C.target.removeEventListener("dispose",A);for(let R in u){let x=u[R],M=C.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var K1={[Ql]:Jl,[jl]:nh,[eh]:ih,[ua]:th,[Jl]:Ql,[nh]:jl,[ih]:eh,[th]:ua};function Z1(n,e){function t(){let N=!1,fe=new gt,Z=null,te=new gt(0,0,0,0);return{setMask:function(we){Z!==we&&!N&&(n.colorMask(we,we,we,we),Z=we)},setLocked:function(we){N=we},setClear:function(we,ge,We,Rt,Qt){Qt===!0&&(we*=Rt,ge*=Rt,We*=Rt),fe.set(we,ge,We,Rt),te.equals(fe)===!1&&(n.clearColor(we,ge,We,Rt),te.copy(fe))},reset:function(){N=!1,Z=null,te.set(-1,0,0,0)}}}function i(){let N=!1,fe=!1,Z=null,te=null,we=null;return{setReversed:function(ge){if(fe!==ge){let We=e.get("EXT_clip_control");fe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Rt=we;we=null,this.setClear(Rt)}fe=ge},getReversed:function(){return fe},setTest:function(ge){ge?pe(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(ge){Z!==ge&&!N&&(n.depthMask(ge),Z=ge)},setFunc:function(ge){if(fe&&(ge=K1[ge]),te!==ge){switch(ge){case Ql:n.depthFunc(n.NEVER);break;case Jl:n.depthFunc(n.ALWAYS);break;case jl:n.depthFunc(n.LESS);break;case ua:n.depthFunc(n.LEQUAL);break;case eh:n.depthFunc(n.EQUAL);break;case th:n.depthFunc(n.GEQUAL);break;case nh:n.depthFunc(n.GREATER);break;case ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=ge}},setLocked:function(ge){N=ge},setClear:function(ge){we!==ge&&(fe&&(ge=1-ge),n.clearDepth(ge),we=ge)},reset:function(){N=!1,Z=null,te=null,we=null,fe=!1}}}function s(){let N=!1,fe=null,Z=null,te=null,we=null,ge=null,We=null,Rt=null,Qt=null;return{setTest:function(dt){N||(dt?pe(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(dt){fe!==dt&&!N&&(n.stencilMask(dt),fe=dt)},setFunc:function(dt,Bn,ui){(Z!==dt||te!==Bn||we!==ui)&&(n.stencilFunc(dt,Bn,ui),Z=dt,te=Bn,we=ui)},setOp:function(dt,Bn,ui){(ge!==dt||We!==Bn||Rt!==ui)&&(n.stencilOp(dt,Bn,ui),ge=dt,We=Bn,Rt=ui)},setLocked:function(dt){N=dt},setClear:function(dt){Qt!==dt&&(n.clearStencil(dt),Qt=dt)},reset:function(){N=!1,fe=null,Z=null,te=null,we=null,ge=null,We=null,Rt=null,Qt=null}}}let a=new t,r=new i,o=new s,l=new WeakMap,u=new WeakMap,c={},d={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,w=null,v=null,b=null,A=null,C=null,T=new Le(0,0,0),R=0,x=!1,M=null,P=null,V=null,O=null,X=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,se=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=se>=2);let de=null,be={},Pe=n.getParameter(n.SCISSOR_BOX),Ke=n.getParameter(n.VIEWPORT),yt=new gt().fromArray(Pe),J=new gt().fromArray(Ke);function le(N,fe,Z,te){let we=new Uint8Array(4),ge=n.createTexture();n.bindTexture(N,ge),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<Z;We++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(fe+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return ge}let Ce={};Ce[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pe(n.DEPTH_TEST),r.setFunc(ua),je(!1),et(_d),pe(n.CULL_FACE),B(qi);function pe(N){c[N]!==!0&&(n.enable(N),c[N]=!0)}function Fe(N){c[N]!==!1&&(n.disable(N),c[N]=!1)}function ze(N,fe){return d[N]!==fe?(n.bindFramebuffer(N,fe),d[N]=fe,N===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=fe),N===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ze(N,fe){let Z=f,te=!1;if(N){Z=h.get(fe),Z===void 0&&(Z=[],h.set(fe,Z));let we=N.textures;if(Z.length!==we.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,We=we.length;ge<We;ge++)Z[ge]=n.COLOR_ATTACHMENT0+ge;Z.length=we.length,te=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,te=!0);te&&n.drawBuffers(Z)}function Ct(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let nt={[ws]:n.FUNC_ADD,[Tp]:n.FUNC_SUBTRACT,[Ep]:n.FUNC_REVERSE_SUBTRACT};nt[Ap]=n.MIN,nt[Cp]=n.MAX;let Pt={[Rp]:n.ZERO,[Ip]:n.ONE,[kp]:n.SRC_COLOR,[Kl]:n.SRC_ALPHA,[Fp]:n.SRC_ALPHA_SATURATE,[Np]:n.DST_COLOR,[Lp]:n.DST_ALPHA,[Pp]:n.ONE_MINUS_SRC_COLOR,[Zl]:n.ONE_MINUS_SRC_ALPHA,[Up]:n.ONE_MINUS_DST_COLOR,[Dp]:n.ONE_MINUS_DST_ALPHA,[Bp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Hp]:n.ONE_MINUS_CONSTANT_ALPHA};function B(N,fe,Z,te,we,ge,We,Rt,Qt,dt){if(N===qi){y===!0&&(Fe(n.BLEND),y=!1);return}if(y===!1&&(pe(n.BLEND),y=!0),N!==Sp){if(N!==m||dt!==x){if((p!==ws||b!==ws)&&(n.blendEquation(n.FUNC_ADD),p=ws,b=ws),dt)switch(N){case oa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case da:n.blendFunc(n.ONE,n.ONE);break;case Md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case da:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,v=null,A=null,C=null,T.set(0,0,0),R=0,m=N,x=dt}return}we=we||fe,ge=ge||Z,We=We||te,(fe!==p||we!==b)&&(n.blendEquationSeparate(nt[fe],nt[we]),p=fe,b=we),(Z!==w||te!==v||ge!==A||We!==C)&&(n.blendFuncSeparate(Pt[Z],Pt[te],Pt[ge],Pt[We]),w=Z,v=te,A=ge,C=We),(Rt.equals(T)===!1||Qt!==R)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Qt),T.copy(Rt),R=Qt),m=N,x=!1}function Cn(N,fe){N.side===bi?Fe(n.CULL_FACE):pe(n.CULL_FACE);let Z=N.side===pn;fe&&(Z=!Z),je(Z),N.blending===oa&&N.transparent===!1?B(qi):B(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let te=N.stencilWrite;o.setTest(te),te&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),_t(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function et(N){N!==_p?(pe(n.CULL_FACE),N!==P&&(N===_d?n.cullFace(n.BACK):N===Mp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),P=N}function Ne(N){N!==V&&($&&n.lineWidth(N),V=N)}function _t(N,fe,Z){N?(pe(n.POLYGON_OFFSET_FILL),(O!==fe||X!==Z)&&(n.polygonOffset(fe,Z),O=fe,X=Z)):Fe(n.POLYGON_OFFSET_FILL)}function De(N){N?pe(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function I(N){N===void 0&&(N=n.TEXTURE0+j-1),de!==N&&(n.activeTexture(N),de=N)}function S(N,fe,Z){Z===void 0&&(de===null?Z=n.TEXTURE0+j-1:Z=de);let te=be[Z];te===void 0&&(te={type:void 0,texture:void 0},be[Z]=te),(te.type!==N||te.texture!==fe)&&(de!==Z&&(n.activeTexture(Z),de=Z),n.bindTexture(N,fe||Ce[N]),te.type=N,te.texture=fe)}function H(){let N=be[de];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(N){yt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),yt.copy(N))}function Me(N){J.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function tt(N,fe){let Z=u.get(fe);Z===void 0&&(Z=new WeakMap,u.set(fe,Z));let te=Z.get(N);te===void 0&&(te=n.getUniformBlockIndex(fe,N.name),Z.set(N,te))}function Xe(N,fe){let te=u.get(fe).get(N);l.get(fe)!==te&&(n.uniformBlockBinding(fe,te,N.__bindingPointIndex),l.set(fe,te))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},de=null,be={},d={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,w=null,v=null,b=null,A=null,C=null,T=new Le(0,0,0),R=0,x=!1,M=null,P=null,V=null,O=null,X=null,yt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:pe,disable:Fe,bindFramebuffer:ze,drawBuffers:Ze,useProgram:Ct,setBlending:B,setMaterial:Cn,setFlipSided:je,setCullFace:et,setLineWidth:Ne,setPolygonOffset:_t,setScissorTest:De,activeTexture:I,bindTexture:S,unbindTexture:H,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:_e,texImage3D:Ue,updateUBOMapping:tt,uniformBlockBinding:Xe,texStorage2D:it,texStorage3D:ae,texSubImage2D:Q,texSubImage3D:Re,compressedTexSubImage2D:me,compressedTexSubImage3D:xe,scissor:Be,viewport:Me,reset:wt}}function vu(n,e,t,i){let s=Q1(i);switch(t){case zu:return n*e;case Vu:return n*e;case Wu:return n*e*2;case xc:return n*e/s.components*s.byteLength;case _c:return n*e/s.components*s.byteLength;case Gu:return n*e*2/s.components*s.byteLength;case Mc:return n*e*2/s.components*s.byteLength;case Hu:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case Sc:return n*e*4/s.components*s.byteLength;case vo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hh:case dh:return Math.max(n,16)*Math.max(e,8)/4;case lh:case ch:return Math.max(n,8)*Math.max(e,8)/2;case uh:case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ah:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mo:case Rh:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qu:case kh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ph:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q1(n){switch(n){case Si:case Fu:return{byteLength:1,components:1};case hr:case Bu:case pr:return{byteLength:2,components:1};case vc:case bc:return{byteLength:2,components:4};case _s:case wc:case ei:return{byteLength:4,components:1};case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function J1(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new He,c=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):Ao("canvas")}function y(I,S,H){let ee=1,ie=De(I);if((ie.width>H||ie.height>H)&&(ee=H/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(ee*ie.width),Re=Math.floor(ee*ie.height);d===void 0&&(d=g(Q,Re));let me=S?g(Q,Re):d;return me.width=Q,me.height=Re,me.getContext("2d").drawImage(I,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Re+")."),me}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(I,S,H,ee,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=S;if(S===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),S===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),S===n.RGBA){let Re=ie?qo:st.getTransfer(ee);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=Re===pt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(I,S){let H;return I?S===null||S===_s||S===ma?H=n.DEPTH24_STENCIL8:S===ei?H=n.DEPTH32F_STENCIL8:S===hr&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_s||S===ma?H=n.DEPTH_COMPONENT24:S===ei?H=n.DEPTH_COMPONENT32F:S===hr&&(H=n.DEPTH_COMPONENT16),H}function A(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==jn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function C(I){let S=I.target;S.removeEventListener("dispose",C),R(S),S.isVideoTexture&&c.delete(S)}function T(I){let S=I.target;S.removeEventListener("dispose",T),M(S)}function R(I){let S=i.get(I);if(S.__webglInit===void 0)return;let H=I.source,ee=h.get(H);if(ee){let ie=ee[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&x(I),Object.keys(ee).length===0&&h.delete(H)}i.remove(I)}function x(I){let S=i.get(I);n.deleteTexture(S.__webglTexture);let H=I.source,ee=h.get(H);delete ee[S.__cacheKey],r.memory.textures--}function M(I){let S=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ie=0;ie<S.__webglFramebuffer[ee].length;ie++)n.deleteFramebuffer(S.__webglFramebuffer[ee][ie]);else n.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)n.deleteFramebuffer(S.__webglFramebuffer[ee]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=I.textures;for(let ee=0,ie=H.length;ee<ie;ee++){let Q=i.get(H[ee]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),r.memory.textures--),i.remove(H[ee])}i.remove(I)}let P=0;function V(){P=0}function O(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function X(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function j(I,S){let H=i.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,I,S);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function $(I,S){let H=i.get(I);if(I.version>0&&H.__version!==I.version){J(H,I,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function se(I,S){let H=i.get(I);if(I.version>0&&H.__version!==I.version){J(H,I,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function q(I,S){let H=i.get(I);if(I.version>0&&H.__version!==I.version){le(H,I,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}let de={[rh]:n.REPEAT,[bs]:n.CLAMP_TO_EDGE,[oh]:n.MIRRORED_REPEAT},be={[xn]:n.NEAREST,[Qp]:n.NEAREST_MIPMAP_NEAREST,[Or]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[ml]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},Pe={[t0]:n.NEVER,[o0]:n.ALWAYS,[n0]:n.LESS,[Yu]:n.LEQUAL,[i0]:n.EQUAL,[r0]:n.GEQUAL,[s0]:n.GREATER,[a0]:n.NOTEQUAL};function Ke(I,S){if(S.type===ei&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===jn||S.magFilter===ml||S.magFilter===Or||S.magFilter===xs||S.minFilter===jn||S.minFilter===ml||S.minFilter===Or||S.minFilter===xs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,de[S.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,de[S.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,de[S.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,be[S.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,be[S.minFilter]),S.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===xn||S.minFilter!==Or&&S.minFilter!==xs||S.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function yt(I,S){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",C));let ee=S.source,ie=h.get(ee);ie===void 0&&(ie={},h.set(ee,ie));let Q=X(S);if(Q!==I.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ie[Q].usedTimes++;let Re=ie[I.__cacheKey];Re!==void 0&&(ie[I.__cacheKey].usedTimes--,Re.usedTimes===0&&x(S)),I.__cacheKey=Q,I.__webglTexture=ie[Q].texture}return H}function J(I,S,H){let ee=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=n.TEXTURE_3D);let ie=yt(I,S),Q=S.source;t.bindTexture(ee,I.__webglTexture,n.TEXTURE0+H);let Re=i.get(Q);if(Q.version!==Re.__version||ie===!0){t.activeTexture(n.TEXTURE0+H);let me=st.getPrimaries(st.workingColorSpace),xe=S.colorSpace===Gi?null:st.getPrimaries(S.colorSpace),it=S.colorSpace===Gi||me===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ae=y(S.image,!1,s.maxTextureSize);ae=_t(S,ae);let _e=a.convert(S.format,S.colorSpace),Ue=a.convert(S.type),Be=v(S.internalFormat,_e,Ue,S.colorSpace,S.isVideoTexture);Ke(ee,S);let Me,tt=S.mipmaps,Xe=S.isVideoTexture!==!0,wt=Re.__version===void 0||ie===!0,N=Q.dataReady,fe=A(S,ae);if(S.isDepthTexture)Be=b(S.format===ga,S.type),wt&&(Xe?t.texStorage2D(n.TEXTURE_2D,1,Be,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,Be,ae.width,ae.height,0,_e,Ue,null));else if(S.isDataTexture)if(tt.length>0){Xe&&wt&&t.texStorage2D(n.TEXTURE_2D,fe,Be,tt[0].width,tt[0].height);for(let Z=0,te=tt.length;Z<te;Z++)Me=tt[Z],Xe?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Me.width,Me.height,_e,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,Z,Be,Me.width,Me.height,0,_e,Ue,Me.data);S.generateMipmaps=!1}else Xe?(wt&&t.texStorage2D(n.TEXTURE_2D,fe,Be,ae.width,ae.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,_e,Ue,ae.data)):t.texImage2D(n.TEXTURE_2D,0,Be,ae.width,ae.height,0,_e,Ue,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xe&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Be,tt[0].width,tt[0].height,ae.depth);for(let Z=0,te=tt.length;Z<te;Z++)if(Me=tt[Z],S.format!==Gn)if(_e!==null)if(Xe){if(N)if(S.layerUpdates.size>0){let we=vu(Me.width,Me.height,S.format,S.type);for(let ge of S.layerUpdates){let We=Me.data.subarray(ge*we/Me.data.BYTES_PER_ELEMENT,(ge+1)*we/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,ge,Me.width,Me.height,1,_e,We)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Me.width,Me.height,ae.depth,_e,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Be,Me.width,Me.height,ae.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xe?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Me.width,Me.height,ae.depth,_e,Ue,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,Be,Me.width,Me.height,ae.depth,0,_e,Ue,Me.data)}else{Xe&&wt&&t.texStorage2D(n.TEXTURE_2D,fe,Be,tt[0].width,tt[0].height);for(let Z=0,te=tt.length;Z<te;Z++)Me=tt[Z],S.format!==Gn?_e!==null?Xe?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Me.width,Me.height,_e,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,Be,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xe?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,Me.width,Me.height,_e,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,Z,Be,Me.width,Me.height,0,_e,Ue,Me.data)}else if(S.isDataArrayTexture)if(Xe){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,Be,ae.width,ae.height,ae.depth),N)if(S.layerUpdates.size>0){let Z=vu(ae.width,ae.height,S.format,S.type);for(let te of S.layerUpdates){let we=ae.data.subarray(te*Z/ae.data.BYTES_PER_ELEMENT,(te+1)*Z/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,ae.width,ae.height,1,_e,Ue,we)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,_e,Ue,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,ae.width,ae.height,ae.depth,0,_e,Ue,ae.data);else if(S.isData3DTexture)Xe?(wt&&t.texStorage3D(n.TEXTURE_3D,fe,Be,ae.width,ae.height,ae.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,_e,Ue,ae.data)):t.texImage3D(n.TEXTURE_3D,0,Be,ae.width,ae.height,ae.depth,0,_e,Ue,ae.data);else if(S.isFramebufferTexture){if(wt)if(Xe)t.texStorage2D(n.TEXTURE_2D,fe,Be,ae.width,ae.height);else{let Z=ae.width,te=ae.height;for(let we=0;we<fe;we++)t.texImage2D(n.TEXTURE_2D,we,Be,Z,te,0,_e,Ue,null),Z>>=1,te>>=1}}else if(tt.length>0){if(Xe&&wt){let Z=De(tt[0]);t.texStorage2D(n.TEXTURE_2D,fe,Be,Z.width,Z.height)}for(let Z=0,te=tt.length;Z<te;Z++)Me=tt[Z],Xe?N&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,_e,Ue,Me):t.texImage2D(n.TEXTURE_2D,Z,Be,_e,Ue,Me);S.generateMipmaps=!1}else if(Xe){if(wt){let Z=De(ae);t.texStorage2D(n.TEXTURE_2D,fe,Be,Z.width,Z.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ue,ae)}else t.texImage2D(n.TEXTURE_2D,0,Be,_e,Ue,ae);m(S)&&p(ee),Re.__version=Q.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function le(I,S,H){if(S.image.length!==6)return;let ee=yt(I,S),ie=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let Q=i.get(ie);if(ie.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);let Re=st.getPrimaries(st.workingColorSpace),me=S.colorSpace===Gi?null:st.getPrimaries(S.colorSpace),xe=S.colorSpace===Gi||Re===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let it=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let te=0;te<6;te++)!it&&!ae?_e[te]=y(S.image[te],!0,s.maxCubemapSize):_e[te]=ae?S.image[te].image:S.image[te],_e[te]=_t(S,_e[te]);let Ue=_e[0],Be=a.convert(S.format,S.colorSpace),Me=a.convert(S.type),tt=v(S.internalFormat,Be,Me,S.colorSpace),Xe=S.isVideoTexture!==!0,wt=Q.__version===void 0||ee===!0,N=ie.dataReady,fe=A(S,Ue);Ke(n.TEXTURE_CUBE_MAP,S);let Z;if(it){Xe&&wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,tt,Ue.width,Ue.height);for(let te=0;te<6;te++){Z=_e[te].mipmaps;for(let we=0;we<Z.length;we++){let ge=Z[we];S.format!==Gn?Be!==null?Xe?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,0,0,ge.width,ge.height,Be,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,tt,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,0,0,ge.width,ge.height,Be,Me,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we,tt,ge.width,ge.height,0,Be,Me,ge.data)}}}else{if(Z=S.mipmaps,Xe&&wt){Z.length>0&&fe++;let te=De(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,tt,te.width,te.height)}for(let te=0;te<6;te++)if(ae){Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,_e[te].width,_e[te].height,Be,Me,_e[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,tt,_e[te].width,_e[te].height,0,Be,Me,_e[te].data);for(let we=0;we<Z.length;we++){let We=Z[we].image[te].image;Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,0,0,We.width,We.height,Be,Me,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,tt,We.width,We.height,0,Be,Me,We.data)}}else{Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Be,Me,_e[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,tt,Be,Me,_e[te]);for(let we=0;we<Z.length;we++){let ge=Z[we];Xe?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,0,0,Be,Me,ge.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,we+1,tt,Be,Me,ge.image[te])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Ce(I,S,H,ee,ie,Q){let Re=a.convert(H.format,H.colorSpace),me=a.convert(H.type),xe=v(H.internalFormat,Re,me,H.colorSpace),it=i.get(S),ae=i.get(H);if(ae.__renderTarget=S,!it.__hasExternalTextures){let _e=Math.max(1,S.width>>Q),Ue=Math.max(1,S.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,xe,_e,Ue,S.depth,0,Re,me,null):t.texImage2D(ie,Q,xe,_e,Ue,0,Re,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),et(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ie,ae.__webglTexture,0,je(S)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ie,ae.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(I,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),S.depthBuffer){let ee=S.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,Q=b(S.stencilBuffer,ie),Re=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=je(S);et(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,Q,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,I)}else{let ee=S.textures;for(let ie=0;ie<ee.length;ie++){let Q=ee[ie],Re=a.convert(Q.format,Q.colorSpace),me=a.convert(Q.type),xe=v(Q.internalFormat,Re,me,Q.colorSpace),it=je(S);H&&et(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,xe,S.width,S.height):et(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,xe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,xe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let ie=ee.__webglTexture,Q=je(S);if(S.depthTexture.format===la)et(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(S.depthTexture.format===ga)et(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ze(I){let S=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let ee=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=ee}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Fe(S.__webglFramebuffer,I)}else if(H){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=n.createRenderbuffer(),pe(S.__webglDepthbuffer[ee],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),pe(S.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(I,S,H){let ee=i.get(I);S!==void 0&&Ce(ee.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ze(I)}function Ct(I){let S=I.texture,H=i.get(I),ee=i.get(S);I.addEventListener("dispose",T);let ie=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Re=ie.length>1;if(Re||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=S.version,r.memory.textures++),Q){H.__webglFramebuffer=[];for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[me]=[];for(let xe=0;xe<S.mipmaps.length;xe++)H.__webglFramebuffer[me][xe]=n.createFramebuffer()}else H.__webglFramebuffer[me]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let me=0;me<S.mipmaps.length;me++)H.__webglFramebuffer[me]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Re)for(let me=0,xe=ie.length;me<xe;me++){let it=i.get(ie[me]);it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture(),r.memory.textures++)}if(I.samples>0&&et(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let me=0;me<ie.length;me++){let xe=ie[me];H.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[me]);let it=a.convert(xe.format,xe.colorSpace),ae=a.convert(xe.type),_e=v(xe.internalFormat,it,ae,xe.colorSpace,I.isXRRenderTarget===!0),Ue=je(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,_e,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,H.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,S);for(let me=0;me<6;me++)if(S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)Ce(H.__webglFramebuffer[me][xe],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,xe);else Ce(H.__webglFramebuffer[me],I,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let me=0,xe=ie.length;me<xe;me++){let it=ie[me],ae=i.get(it);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),Ke(n.TEXTURE_2D,it),Ce(H.__webglFramebuffer,I,it,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),m(it)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(me=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,ee.__webglTexture),Ke(me,S),S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)Ce(H.__webglFramebuffer[xe],I,S,n.COLOR_ATTACHMENT0,me,xe);else Ce(H.__webglFramebuffer,I,S,n.COLOR_ATTACHMENT0,me,0);m(S)&&p(me),t.unbindTexture()}I.depthBuffer&&ze(I)}function nt(I){let S=I.textures;for(let H=0,ee=S.length;H<ee;H++){let ie=S[H];if(m(ie)){let Q=w(I),Re=i.get(ie).__webglTexture;t.bindTexture(Q,Re),p(Q),t.unbindTexture()}}}let Pt=[],B=[];function Cn(I){if(I.samples>0){if(et(I)===!1){let S=I.textures,H=I.width,ee=I.height,ie=n.COLOR_BUFFER_BIT,Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(I),me=S.length>1;if(me)for(let xe=0;xe<S.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);let it=i.get(S[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,H,ee,0,0,H,ee,ie,n.NEAREST),l===!0&&(Pt.length=0,B.length=0,Pt.push(n.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pt.push(Q),B.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let xe=0;xe<S.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,Re.__webglColorRenderbuffer[xe]);let it=i.get(S[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,it,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function je(I){return Math.min(s.maxSamples,I.samples)}function et(I){let S=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(I){let S=r.render.frame;c.get(I)!==S&&(c.set(I,S),I.update())}function _t(I,S){let H=I.colorSpace,ee=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Ca&&H!==Gi&&(st.getTransfer(H)===pt?(ee!==Gn||ie!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=se,this.setTextureCube=q,this.rebindTextures=Ze,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Cn,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=et}function j1(n,e){function t(i,s=Gi){let a,r=st.getTransfer(s);if(i===Si)return n.UNSIGNED_BYTE;if(i===vc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fu)return n.BYTE;if(i===Bu)return n.SHORT;if(i===hr)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===_s)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===pr)return n.HALF_FLOAT;if(i===zu)return n.ALPHA;if(i===Hu)return n.RGB;if(i===Gn)return n.RGBA;if(i===Vu)return n.LUMINANCE;if(i===Wu)return n.LUMINANCE_ALPHA;if(i===la)return n.DEPTH_COMPONENT;if(i===ga)return n.DEPTH_STENCIL;if(i===xc)return n.RED;if(i===_c)return n.RED_INTEGER;if(i===Gu)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===Sc)return n.RGBA_INTEGER;if(i===vo||i===bo||i===xo||i===_o)if(r===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===vo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===vo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_o)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lh||i===hh||i===ch||i===dh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===lh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uh||i===fh||i===ph)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===uh||i===fh)return r===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ph)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===mh||i===gh||i===yh||i===wh||i===vh||i===bh||i===xh||i===_h||i===Mh||i===Sh||i===Th||i===Eh||i===Ah||i===Ch)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===mh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ah)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ch)return r===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===Rh||i===Ih)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Mo)return r===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qu||i===kh||i===Ph||i===Lh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Mo)return a.COMPRESSED_RED_RGTC1_EXT;if(i===kh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ph)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ma?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Zh=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qe=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},ew={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(u,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),f=.02,g=.005;u.inputState.pinching&&h>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ew)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nw=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new mn,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ii({vertexShader:tw,fragmentShader:nw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends Ki{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,u=null,c=null,d=null,h=null,f=null,g=null,y=new Qh,m=t.getContextAttributes(),p=null,w=null,v=[],b=[],A=new He,C=null,T=new Wt;T.viewport=new gt;let R=new Wt;R.viewport=new gt;let x=[T,R],M=new Zh,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=v[J];return le===void 0&&(le=new lr,v[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=v[J];return le===void 0&&(le=new lr,v[J]=le),le.getGripSpace()},this.getHand=function(J){let le=v[J];return le===void 0&&(le=new lr,v[J]=le),le.getHandSpace()};function O(J){let le=b.indexOf(J.inputSource);if(le===-1)return;let Ce=v[le];Ce!==void 0&&(Ce.update(J.inputSource,J.frame,u||r),Ce.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let J=0;J<v.length;J++){let le=b[J];le!==null&&(b[J]=null,v[J].disconnect(le))}P=null,V=null,y.reset(),e.setRenderTarget(p),f=null,h=null,d=null,s=null,w=null,yt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ti(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,Ce=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?ga:la,Ce=m.stencil?ma:_s);let Fe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Ti(h.textureWidth,h.textureHeight,{format:Gn,type:Si,depthTexture:new No(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(J){for(let le=0;le<J.removed.length;le++){let Ce=J.removed[le],pe=b.indexOf(Ce);pe>=0&&(b[pe]=null,v[pe].disconnect(Ce))}for(let le=0;le<J.added.length;le++){let Ce=J.added[le],pe=b.indexOf(Ce);if(pe===-1){for(let ze=0;ze<v.length;ze++)if(ze>=b.length){b.push(Ce),pe=ze;break}else if(b[ze]===null){b[ze]=Ce,pe=ze;break}if(pe===-1)break}let Fe=v[pe];Fe&&Fe.connect(Ce)}}let $=new D,se=new D;function q(J,le,Ce){$.setFromMatrixPosition(le.matrixWorld),se.setFromMatrixPosition(Ce.matrixWorld);let pe=$.distanceTo(se),Fe=le.projectionMatrix.elements,ze=Ce.projectionMatrix.elements,Ze=Fe[14]/(Fe[10]-1),Ct=Fe[14]/(Fe[10]+1),nt=(Fe[9]+1)/Fe[5],Pt=(Fe[9]-1)/Fe[5],B=(Fe[8]-1)/Fe[0],Cn=(ze[8]+1)/ze[0],je=Ze*B,et=Ze*Cn,Ne=pe/(-B+Cn),_t=Ne*-B;if(le.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(_t),J.translateZ(Ne),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Fe[10]===-1)J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let De=Ze+Ne,I=Ct+Ne,S=je-_t,H=et+(pe-_t),ee=nt*Ct/I*De,ie=Pt*Ct/I*De;J.projectionMatrix.makePerspective(S,H,ee,ie,De,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function de(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let le=J.near,Ce=J.far;y.texture!==null&&(y.depthNear>0&&(le=y.depthNear),y.depthFar>0&&(Ce=y.depthFar)),M.near=R.near=T.near=le,M.far=R.far=T.far=Ce,(P!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,V=M.far),T.layers.mask=J.layers.mask|2,R.layers.mask=J.layers.mask|4,M.layers.mask=T.layers.mask|R.layers.mask;let pe=J.parent,Fe=M.cameras;de(M,pe);for(let ze=0;ze<Fe.length;ze++)de(Fe[ze],pe);Fe.length===2?q(M,T,R):M.projectionMatrix.copy(T.projectionMatrix),be(J,M,pe)};function be(J,le,Ce){Ce===null?J.matrix.copy(le.matrixWorld):(J.matrix.copy(Ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(le.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Uh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let Pe=null;function Ke(J,le){if(c=le.getViewerPose(u||r),g=le,c!==null){let Ce=c.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let pe=!1;Ce.length!==M.cameras.length&&(M.cameras.length=0,pe=!0);for(let ze=0;ze<Ce.length;ze++){let Ze=Ce[ze],Ct=null;if(f!==null)Ct=f.getViewport(Ze);else{let Pt=d.getViewSubImage(h,Ze);Ct=Pt.viewport,ze===0&&(e.setRenderTargetTextures(w,Pt.colorTexture,h.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(w))}let nt=x[ze];nt===void 0&&(nt=new Wt,nt.layers.enable(ze),nt.viewport=new gt,x[ze]=nt),nt.matrix.fromArray(Ze.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ze.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ze===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),pe===!0&&M.cameras.push(nt)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let ze=d.getDepthInformation(Ce[0]);ze&&ze.isValid&&ze.texture&&y.init(e,ze,s.renderState)}}for(let Ce=0;Ce<v.length;Ce++){let pe=b[Ce],Fe=v[Ce];pe!==null&&Fe!==void 0&&Fe.update(pe,le,u||r)}Pe&&Pe(J,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let yt=new Qu;yt.setAnimationLoop(Ke),this.setAnimationLoop=function(J){Pe=J},this.dispose=function(){}}},gs=new ti,iw=new ut;function sw(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Zu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),d(m,p)):p.isMeshPhongMaterial?(a(m,p),c(m,p)):p.isMeshStandardMaterial?(a(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),y(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,v):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),v=w.envMap,b=w.envMapRotation;v&&(m.envMap.value=v,gs.copy(b),gs.x*=-1,gs.y*=-1,gs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(iw.makeRotationFromEuler(gs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function aw(n,e,t,i){let s={},a={},r=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let b=v.program;i.uniformBlockBinding(w,b)}function u(w,v){let b=s[w.id];b===void 0&&(g(w),b=c(w),s[w.id]=b,w.addEventListener("dispose",m));let A=v.program;i.updateUBOMapping(w,A);let C=e.render.frame;a[w.id]!==C&&(h(w),a[w.id]=C)}function c(w){let v=d();w.__bindingPointIndex=v;let b=n.createBuffer(),A=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,A,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function d(){for(let w=0;w<o;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let v=s[w.id],b=w.uniforms,A=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let C=0,T=b.length;C<T;C++){let R=Array.isArray(b[C])?b[C]:[b[C]];for(let x=0,M=R.length;x<M;x++){let P=R[x];if(f(P,C,x,A)===!0){let V=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],X=0;for(let j=0;j<O.length;j++){let $=O[j],se=y($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,V+X,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,X),X+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,v,b,A){let C=w.value,T=v+"_"+b;if(A[T]===void 0)return typeof C=="number"||typeof C=="boolean"?A[T]=C:A[T]=C.clone(),!0;{let R=A[T];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return A[T]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function g(w){let v=w.uniforms,b=0,A=16;for(let T=0,R=v.length;T<R;T++){let x=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,P=x.length;M<P;M++){let V=x[M],O=Array.isArray(V.value)?V.value:[V.value];for(let X=0,j=O.length;X<j;X++){let $=O[X],se=y($),q=b%A,de=q%se.boundary,be=q+de;b+=de,be!==0&&A-be<se.storage&&(b+=A-be),V.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=b,b+=se.storage}}}let C=b%A;return C>0&&(b+=A-C),w.__size=b,w.__cache={},this}function y(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let b=r.indexOf(v.__bindingPointIndex);r.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete a[v.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);r=[],s={},a={}}return{bind:l,update:u,dispose:p}}var xa=class{constructor(e={}){let{canvas:t=h0(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=Xi,this.toneMappingExposure=1;let b=this,A=!1,C=0,T=0,R=null,x=-1,M=null,P=new gt,V=new gt,O=null,X=new Le(0),j=0,$=t.width,se=t.height,q=1,de=null,be=null,Pe=new gt(0,0,$,se),Ke=new gt(0,0,$,se),yt=!1,J=new dr,le=!1,Ce=!1,pe=new ut,Fe=new ut,ze=new D,Ze=new gt,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Pt(){return R===null?q:1}let B=i;function Cn(E,U){return t.getContext(E,U)}try{let E={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ge,!1),B===null){let U="webgl2";if(B=Cn(U,E),B===null)throw Cn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let je,et,Ne,_t,De,I,S,H,ee,ie,Q,Re,me,xe,it,ae,_e,Ue,Be,Me,tt,Xe,wt,N;function fe(){je=new xy(B),je.init(),Xe=new j1(B,je),et=new my(B,je,e,Xe),Ne=new Z1(B,je),et.reverseDepthBuffer&&h&&Ne.buffers.depth.setReversed(!0),_t=new Sy(B),De=new F1,I=new J1(B,je,Ne,De,et,Xe,_t),S=new yy(b),H=new by(b),ee=new k0(B),wt=new fy(B,ee),ie=new _y(B,ee,_t,wt),Q=new Ey(B,ie,ee,_t),Be=new Ty(B,et,I),ae=new gy(De),Re=new U1(b,S,H,je,et,wt,ae),me=new sw(b,De),xe=new O1,it=new q1(je),Ue=new uy(b,S,H,Ne,Q,f,l),_e=new $1(b,Q,et),N=new aw(B,_t,et,Ne),Me=new py(B,je,_t),tt=new My(B,je,_t),_t.programs=Re.programs,b.capabilities=et,b.extensions=je,b.properties=De,b.renderLists=xe,b.shadowMap=_e,b.state=Ne,b.info=_t}fe();let Z=new Jh(b,B);this.xr=Z,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize($,se,!1))},this.getSize=function(E){return E.set($,se)},this.setSize=function(E,U,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,se=U,t.width=Math.floor(E*q),t.height=Math.floor(U*q),W===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set($*q,se*q).floor()},this.setDrawingBufferSize=function(E,U,W){$=E,se=U,q=W,t.width=Math.floor(E*W),t.height=Math.floor(U*W),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(Pe)},this.setViewport=function(E,U,W,G){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,U,W,G),Ne.viewport(P.copy(Pe).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(Ke)},this.setScissor=function(E,U,W,G){E.isVector4?Ke.set(E.x,E.y,E.z,E.w):Ke.set(E,U,W,G),Ne.scissor(V.copy(Ke).multiplyScalar(q).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){Ne.setScissorTest(yt=E)},this.setOpaqueSort=function(E){de=E},this.setTransparentSort=function(E){be=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(E=!0,U=!0,W=!0){let G=0;if(E){let F=!1;if(R!==null){let oe=R.texture.format;F=oe===Sc||oe===Mc||oe===_c}if(F){let oe=R.texture.type,ye=oe===Si||oe===_s||oe===hr||oe===ma||oe===vc||oe===bc,Te=Ue.getClearColor(),Ee=Ue.getClearAlpha(),Oe=Te.r,Ge=Te.g,Ae=Te.b;ye?(g[0]=Oe,g[1]=Ge,g[2]=Ae,g[3]=Ee,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=Oe,y[1]=Ge,y[2]=Ae,y[3]=Ee,B.clearBufferiv(B.COLOR,0,y))}else G|=B.COLOR_BUFFER_BIT}U&&(G|=B.DEPTH_BUFFER_BIT),W&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),xe.dispose(),it.dispose(),De.dispose(),S.dispose(),H.dispose(),Q.dispose(),wt.dispose(),N.dispose(),Re.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",pd),Z.removeEventListener("sessionend",md),cs.stop()};function te(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let E=_t.autoReset,U=_e.enabled,W=_e.autoUpdate,G=_e.needsUpdate,F=_e.type;fe(),_t.autoReset=E,_e.enabled=U,_e.autoUpdate=W,_e.needsUpdate=G,_e.type=F}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function We(E){let U=E.target;U.removeEventListener("dispose",We),Rt(U)}function Rt(E){Qt(E),De.remove(E)}function Qt(E){let U=De.get(E).programs;U!==void 0&&(U.forEach(function(W){Re.releaseProgram(W)}),E.isShaderMaterial&&Re.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,W,G,F,oe){U===null&&(U=Ct);let ye=F.isMesh&&F.matrixWorld.determinant()<0,Te=vp(E,U,W,G,F);Ne.setMaterial(G,ye);let Ee=W.index,Oe=1;if(G.wireframe===!0){if(Ee=ie.getWireframeAttribute(W),Ee===void 0)return;Oe=2}let Ge=W.drawRange,Ae=W.attributes.position,at=Ge.start*Oe,vt=(Ge.start+Ge.count)*Oe;oe!==null&&(at=Math.max(at,oe.start*Oe),vt=Math.min(vt,(oe.start+oe.count)*Oe)),Ee!==null?(at=Math.max(at,0),vt=Math.min(vt,Ee.count)):Ae!=null&&(at=Math.max(at,0),vt=Math.min(vt,Ae.count));let Mt=vt-at;if(Mt<0||Mt===1/0)return;wt.setup(F,G,Te,W,Ee);let dn,ot=Me;if(Ee!==null&&(dn=ee.get(Ee),ot=tt,ot.setIndex(dn)),F.isMesh)G.wireframe===!0?(Ne.setLineWidth(G.wireframeLinewidth*Pt()),ot.setMode(B.LINES)):ot.setMode(B.TRIANGLES);else if(F.isLine){let Ie=G.linewidth;Ie===void 0&&(Ie=1),Ne.setLineWidth(Ie*Pt()),F.isLineSegments?ot.setMode(B.LINES):F.isLineLoop?ot.setMode(B.LINE_LOOP):ot.setMode(B.LINE_STRIP)}else F.isPoints?ot.setMode(B.POINTS):F.isSprite&&ot.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ot.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))ot.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ie=F._multiDrawStarts,fi=F._multiDrawCounts,lt=F._multiDrawCount,On=Ee?ee.get(Ee).bytesPerElement:1,zs=De.get(G).currentProgram.getUniforms();for(let wn=0;wn<lt;wn++)zs.setValue(B,"_gl_DrawID",wn),ot.render(Ie[wn]/On,fi[wn])}else if(F.isInstancedMesh)ot.renderInstances(at,Mt,F.count);else if(W.isInstancedBufferGeometry){let Ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,fi=Math.min(W.instanceCount,Ie);ot.renderInstances(at,Mt,fi)}else ot.render(at,Mt)};function dt(E,U,W){E.transparent===!0&&E.side===bi&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Br(E,U,W),E.side=$i,E.needsUpdate=!0,Br(E,U,W),E.side=bi):Br(E,U,W)}this.compile=function(E,U,W=null){W===null&&(W=E),p=it.get(W),p.init(U),v.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==W&&E.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let G=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let oe=F.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let Te=oe[ye];dt(Te,W,F),G.add(Te)}else dt(oe,W,F),G.add(oe)}),v.pop(),p=null,G},this.compileAsync=function(E,U,W=null){let G=this.compile(E,U,W);return new Promise(F=>{function oe(){if(G.forEach(function(ye){De.get(ye).currentProgram.isReady()&&G.delete(ye)}),G.size===0){F(E);return}setTimeout(oe,10)}je.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Bn=null;function ui(E){Bn&&Bn(E)}function pd(){cs.stop()}function md(){cs.start()}let cs=new Qu;cs.setAnimationLoop(ui),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(E){Bn=E,Z.setAnimationLoop(E),E===null?cs.stop():cs.start()},Z.addEventListener("sessionstart",pd),Z.addEventListener("sessionend",md),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(U),U=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,U,R),p=it.get(E,v.length),p.init(U),v.push(p),Fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(Fe),Ce=this.localClippingEnabled,le=ae.init(this.clippingPlanes,Ce),m=xe.get(E,w.length),m.init(),w.push(m),Z.enabled===!0&&Z.isPresenting===!0){let oe=b.xr.getDepthSensingMesh();oe!==null&&pl(oe,U,-1/0,b.sortObjects)}pl(E,U,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(de,be),nt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,nt&&Ue.addToRenderList(m,E),this.info.render.frame++,le===!0&&ae.beginShadows();let W=p.state.shadowsArray;_e.render(W,E,U),le===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){let oe=U.cameras;if(F.length>0)for(let ye=0,Te=oe.length;ye<Te;ye++){let Ee=oe[ye];yd(G,F,E,Ee)}nt&&Ue.render(E);for(let ye=0,Te=oe.length;ye<Te;ye++){let Ee=oe[ye];gd(m,E,Ee,Ee.viewport)}}else F.length>0&&yd(G,F,E,U),nt&&Ue.render(E),gd(m,E,U);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(b,E,U),wt.resetDefaultState(),x=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],le===!0&&ae.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function pl(E,U,W,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){G&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Fe);let ye=Q.update(E),Te=E.material;Te.visible&&m.push(E,ye,Te,W,Ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let ye=Q.update(E),Te=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Ze.copy(ye.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(Fe)),Array.isArray(Te)){let Ee=ye.groups;for(let Oe=0,Ge=Ee.length;Oe<Ge;Oe++){let Ae=Ee[Oe],at=Te[Ae.materialIndex];at&&at.visible&&m.push(E,ye,at,W,Ze.z,Ae)}}else Te.visible&&m.push(E,ye,Te,W,Ze.z,null)}}let oe=E.children;for(let ye=0,Te=oe.length;ye<Te;ye++)pl(oe[ye],U,W,G)}function gd(E,U,W,G){let F=E.opaque,oe=E.transmissive,ye=E.transparent;p.setupLightsView(W),le===!0&&ae.setGlobalState(b.clippingPlanes,W),G&&Ne.viewport(P.copy(G)),F.length>0&&Fr(F,U,W),oe.length>0&&Fr(oe,U,W),ye.length>0&&Fr(ye,U,W),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function yd(E,U,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Ti(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?pr:Si,minFilter:xs,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let oe=p.state.transmissionRenderTarget[G.id],ye=G.viewport||P;oe.setSize(ye.z,ye.w);let Te=b.getRenderTarget();b.setRenderTarget(oe),b.getClearColor(X),j=b.getClearAlpha(),j<1&&b.setClearColor(16777215,.5),b.clear(),nt&&Ue.render(W);let Ee=b.toneMapping;b.toneMapping=Xi;let Oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),le===!0&&ae.setGlobalState(b.clippingPlanes,G),Fr(E,W,G),I.updateMultisampleRenderTarget(oe),I.updateRenderTargetMipmap(oe),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ae=0,at=U.length;Ae<at;Ae++){let vt=U[Ae],Mt=vt.object,dn=vt.geometry,ot=vt.material,Ie=vt.group;if(ot.side===bi&&Mt.layers.test(G.layers)){let fi=ot.side;ot.side=pn,ot.needsUpdate=!0,wd(Mt,W,G,dn,ot,Ie),ot.side=fi,ot.needsUpdate=!0,Ge=!0}}Ge===!0&&(I.updateMultisampleRenderTarget(oe),I.updateRenderTargetMipmap(oe))}b.setRenderTarget(Te),b.setClearColor(X,j),Oe!==void 0&&(G.viewport=Oe),b.toneMapping=Ee}function Fr(E,U,W){let G=U.isScene===!0?U.overrideMaterial:null;for(let F=0,oe=E.length;F<oe;F++){let ye=E[F],Te=ye.object,Ee=ye.geometry,Oe=G===null?ye.material:G,Ge=ye.group;Te.layers.test(W.layers)&&wd(Te,U,W,Ee,Oe,Ge)}}function wd(E,U,W,G,F,oe){E.onBeforeRender(b,U,W,G,F,oe),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(b,U,W,G,E,oe),F.transparent===!0&&F.side===bi&&F.forceSinglePass===!1?(F.side=pn,F.needsUpdate=!0,b.renderBufferDirect(W,U,G,F,E,oe),F.side=$i,F.needsUpdate=!0,b.renderBufferDirect(W,U,G,F,E,oe),F.side=bi):b.renderBufferDirect(W,U,G,F,E,oe),E.onAfterRender(b,U,W,G,F,oe)}function Br(E,U,W){U.isScene!==!0&&(U=Ct);let G=De.get(E),F=p.state.lights,oe=p.state.shadowsArray,ye=F.state.version,Te=Re.getParameters(E,F.state,oe,U,W),Ee=Re.getProgramCacheKey(Te),Oe=G.programs;G.environment=E.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||G.environment),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",We),Oe=new Map,G.programs=Oe);let Ge=Oe.get(Ee);if(Ge!==void 0){if(G.currentProgram===Ge&&G.lightsStateVersion===ye)return bd(E,Te),Ge}else Te.uniforms=Re.getUniforms(E),E.onBeforeCompile(Te,b),Ge=Re.acquireProgram(Te,Ee),Oe.set(Ee,Ge),G.uniforms=Te.uniforms;let Ae=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=ae.uniform),bd(E,Te),G.needsLights=xp(E),G.lightsStateVersion=ye,G.needsLights&&(Ae.ambientLightColor.value=F.state.ambient,Ae.lightProbe.value=F.state.probe,Ae.directionalLights.value=F.state.directional,Ae.directionalLightShadows.value=F.state.directionalShadow,Ae.spotLights.value=F.state.spot,Ae.spotLightShadows.value=F.state.spotShadow,Ae.rectAreaLights.value=F.state.rectArea,Ae.ltc_1.value=F.state.rectAreaLTC1,Ae.ltc_2.value=F.state.rectAreaLTC2,Ae.pointLights.value=F.state.point,Ae.pointLightShadows.value=F.state.pointShadow,Ae.hemisphereLights.value=F.state.hemi,Ae.directionalShadowMap.value=F.state.directionalShadowMap,Ae.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ae.spotShadowMap.value=F.state.spotShadowMap,Ae.spotLightMatrix.value=F.state.spotLightMatrix,Ae.spotLightMap.value=F.state.spotLightMap,Ae.pointShadowMap.value=F.state.pointShadowMap,Ae.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ge,G.uniformsList=null,Ge}function vd(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=ca.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function bd(E,U){let W=De.get(E);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function vp(E,U,W,G,F){U.isScene!==!0&&(U=Ct),I.resetTextureUnits();let oe=U.fog,ye=G.isMeshStandardMaterial?U.environment:null,Te=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ca,Ee=(G.isMeshStandardMaterial?H:S).get(G.envMap||ye),Oe=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ge=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ae=!!W.morphAttributes.position,at=!!W.morphAttributes.normal,vt=!!W.morphAttributes.color,Mt=Xi;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Mt=b.toneMapping);let dn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=dn!==void 0?dn.length:0,Ie=De.get(G),fi=p.state.lights;if(le===!0&&(Ce===!0||E!==M)){let Rn=E===M&&G.id===x;ae.setState(G,E,Rn)}let lt=!1;G.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==fi.state.version||Ie.outputColorSpace!==Te||F.isBatchedMesh&&Ie.batching===!1||!F.isBatchedMesh&&Ie.batching===!0||F.isBatchedMesh&&Ie.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ie.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ie.instancing===!1||!F.isInstancedMesh&&Ie.instancing===!0||F.isSkinnedMesh&&Ie.skinning===!1||!F.isSkinnedMesh&&Ie.skinning===!0||F.isInstancedMesh&&Ie.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ie.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ie.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ie.instancingMorph===!1&&F.morphTexture!==null||Ie.envMap!==Ee||G.fog===!0&&Ie.fog!==oe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ae.numPlanes||Ie.numIntersection!==ae.numIntersection)||Ie.vertexAlphas!==Oe||Ie.vertexTangents!==Ge||Ie.morphTargets!==Ae||Ie.morphNormals!==at||Ie.morphColors!==vt||Ie.toneMapping!==Mt||Ie.morphTargetsCount!==ot)&&(lt=!0):(lt=!0,Ie.__version=G.version);let On=Ie.currentProgram;lt===!0&&(On=Br(G,U,F));let zs=!1,wn=!1,Ya=!1,St=On.getUniforms(),Zn=Ie.uniforms;if(Ne.useProgram(On.program)&&(zs=!0,wn=!0,Ya=!0),G.id!==x&&(x=G.id,wn=!0),zs||M!==E){Ne.buffers.depth.getReversed()?(pe.copy(E.projectionMatrix),d0(pe),u0(pe),St.setValue(B,"projectionMatrix",pe)):St.setValue(B,"projectionMatrix",E.projectionMatrix),St.setValue(B,"viewMatrix",E.matrixWorldInverse);let Ui=St.map.cameraPosition;Ui!==void 0&&Ui.setValue(B,ze.setFromMatrixPosition(E.matrixWorld)),et.logarithmicDepthBuffer&&St.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&St.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,wn=!0,Ya=!0)}if(F.isSkinnedMesh){St.setOptional(B,F,"bindMatrix"),St.setOptional(B,F,"bindMatrixInverse");let Rn=F.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),St.setValue(B,"boneTexture",Rn.boneTexture,I))}F.isBatchedMesh&&(St.setOptional(B,F,"batchingTexture"),St.setValue(B,"batchingTexture",F._matricesTexture,I),St.setOptional(B,F,"batchingIdTexture"),St.setValue(B,"batchingIdTexture",F._indirectTexture,I),St.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&St.setValue(B,"batchingColorTexture",F._colorsTexture,I));let $a=W.morphAttributes;if(($a.position!==void 0||$a.normal!==void 0||$a.color!==void 0)&&Be.update(F,W,On),(wn||Ie.receiveShadow!==F.receiveShadow)&&(Ie.receiveShadow=F.receiveShadow,St.setValue(B,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Zn.envMap.value=Ee,Zn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Zn.envMapIntensity.value=U.environmentIntensity),wn&&(St.setValue(B,"toneMappingExposure",b.toneMappingExposure),Ie.needsLights&&bp(Zn,Ya),oe&&G.fog===!0&&me.refreshFogUniforms(Zn,oe),me.refreshMaterialUniforms(Zn,G,q,se,p.state.transmissionRenderTarget[E.id]),ca.upload(B,vd(Ie),Zn,I)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ca.upload(B,vd(Ie),Zn,I),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&St.setValue(B,"center",F.center),St.setValue(B,"modelViewMatrix",F.modelViewMatrix),St.setValue(B,"normalMatrix",F.normalMatrix),St.setValue(B,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Rn=G.uniformsGroups;for(let Ui=0,Fi=Rn.length;Ui<Fi;Ui++){let xd=Rn[Ui];N.update(xd,On),N.bind(xd,On)}}return On}function bp(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function xp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,U,W){De.get(E.texture).__webglTexture=U,De.get(E.depthTexture).__webglTexture=W;let G=De.get(E);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=W===void 0,G.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){let W=De.get(E);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,W=0){R=E,C=U,T=W;let G=!0,F=null,oe=!1,ye=!1;if(E){let Ee=De.get(E);if(Ee.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(B.FRAMEBUFFER,null),G=!1;else if(Ee.__webglFramebuffer===void 0)I.setupRenderTarget(E);else if(Ee.__hasExternalTextures)I.rebindTextures(E,De.get(E.texture).__webglTexture,De.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ae=E.depthTexture;if(Ee.__boundDepthTexture!==Ae){if(Ae!==null&&De.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(E)}}let Oe=E.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ye=!0);let Ge=De.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?F=Ge[U][W]:F=Ge[U],oe=!0):E.samples>0&&I.useMultisampledRTT(E)===!1?F=De.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[W]:F=Ge,P.copy(E.viewport),V.copy(E.scissor),O=E.scissorTest}else P.copy(Pe).multiplyScalar(q).floor(),V.copy(Ke).multiplyScalar(q).floor(),O=yt;if(Ne.bindFramebuffer(B.FRAMEBUFFER,F)&&G&&Ne.drawBuffers(E,F),Ne.viewport(P),Ne.scissor(V),Ne.setScissorTest(O),oe){let Ee=De.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,W)}else if(ye){let Ee=De.get(E.texture),Oe=U||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.__webglTexture,W||0,Oe)}x=-1},this.readRenderTargetPixels=function(E,U,W,G,F,oe,ye){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){Ne.bindFramebuffer(B.FRAMEBUFFER,Te);try{let Ee=E.texture,Oe=Ee.format,Ge=Ee.type;if(!et.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&W>=0&&W<=E.height-F&&B.readPixels(U,W,G,F,Xe.convert(Oe),Xe.convert(Ge),oe)}finally{let Ee=R!==null?De.get(R).__webglFramebuffer:null;Ne.bindFramebuffer(B.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(E,U,W,G,F,oe,ye){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=De.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(Te=Te[ye]),Te){let Ee=E.texture,Oe=Ee.format,Ge=Ee.type;if(!et.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-G&&W>=0&&W<=E.height-F){Ne.bindFramebuffer(B.FRAMEBUFFER,Te);let Ae=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.bufferData(B.PIXEL_PACK_BUFFER,oe.byteLength,B.STREAM_READ),B.readPixels(U,W,G,F,Xe.convert(Oe),Xe.convert(Ge),0);let at=R!==null?De.get(R).__webglFramebuffer:null;Ne.bindFramebuffer(B.FRAMEBUFFER,at);let vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await c0(B,vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ae),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,oe),B.deleteBuffer(Ae),B.deleteSync(vt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,W=0){E.isTexture!==!0&&(rr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);let G=Math.pow(2,-W),F=Math.floor(E.image.width*G),oe=Math.floor(E.image.height*G),ye=U!==null?U.x:0,Te=U!==null?U.y:0;I.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,ye,Te,F,oe),Ne.unbindTexture()},this.copyTextureToTexture=function(E,U,W=null,G=null,F=0){E.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,E=arguments[1],U=arguments[2],F=arguments[3]||0,W=null);let oe,ye,Te,Ee,Oe,Ge,Ae,at,vt,Mt=E.isCompressedTexture?E.mipmaps[F]:E.image;W!==null?(oe=W.max.x-W.min.x,ye=W.max.y-W.min.y,Te=W.isBox3?W.max.z-W.min.z:1,Ee=W.min.x,Oe=W.min.y,Ge=W.isBox3?W.min.z:0):(oe=Mt.width,ye=Mt.height,Te=Mt.depth||1,Ee=0,Oe=0,Ge=0),G!==null?(Ae=G.x,at=G.y,vt=G.z):(Ae=0,at=0,vt=0);let dn=Xe.convert(U.format),ot=Xe.convert(U.type),Ie;U.isData3DTexture?(I.setTexture3D(U,0),Ie=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),Ie=B.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),Ie=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let fi=B.getParameter(B.UNPACK_ROW_LENGTH),lt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),On=B.getParameter(B.UNPACK_SKIP_PIXELS),zs=B.getParameter(B.UNPACK_SKIP_ROWS),wn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Mt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ee),B.pixelStorei(B.UNPACK_SKIP_ROWS,Oe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);let Ya=E.isDataArrayTexture||E.isData3DTexture,St=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Zn=De.get(E),$a=De.get(U),Rn=De.get(Zn.__renderTarget),Ui=De.get($a.__renderTarget);Ne.bindFramebuffer(B.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ui.__webglFramebuffer);for(let Fi=0;Fi<Te;Fi++)Ya&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(E).__webglTexture,F,Ge+Fi),E.isDepthTexture?(St&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(U).__webglTexture,F,vt+Fi),B.blitFramebuffer(Ee,Oe,oe,ye,Ae,at,oe,ye,B.DEPTH_BUFFER_BIT,B.NEAREST)):St?B.copyTexSubImage3D(Ie,F,Ae,at,vt+Fi,Ee,Oe,oe,ye):B.copyTexSubImage2D(Ie,F,Ae,at,vt+Fi,Ee,Oe,oe,ye);Ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else St?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ie,F,Ae,at,vt,oe,ye,Te,dn,ot,Mt.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,F,Ae,at,vt,oe,ye,Te,dn,Mt.data):B.texSubImage3D(Ie,F,Ae,at,vt,oe,ye,Te,dn,ot,Mt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Ae,at,oe,ye,dn,ot,Mt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Ae,at,Mt.width,Mt.height,dn,Mt.data):B.texSubImage2D(B.TEXTURE_2D,F,Ae,at,oe,ye,dn,ot,Mt);B.pixelStorei(B.UNPACK_ROW_LENGTH,fi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,lt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,On),B.pixelStorei(B.UNPACK_SKIP_ROWS,zs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,wn),F===0&&U.generateMipmaps&&B.generateMipmap(Ie),Ne.unbindTexture()},this.copyTextureToTexture3D=function(E,U,W=null,G=null,F=0){return E.isTexture!==!0&&(rr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,G=arguments[1]||null,E=arguments[2],U=arguments[3],F=arguments[4]||0),rr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,W,G,F)},this.initRenderTarget=function(E){De.get(E).__webglFramebuffer===void 0&&I.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?I.setTextureCube(E,0):E.isData3DTexture?I.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?I.setTexture2DArray(E,0):I.setTexture2D(E,0),Ne.unbindTexture()},this.resetState=function(){C=0,T=0,R=null,Ne.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var _a=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qi=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new D,Uo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),a=mt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ji=class extends ni{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ta,ja=new D,na=new D,ia=new D,sa=new He,er=new He,nf=new ut,ro=new D,tr=new D,oo=new D,bu=new He,Gl=new He,xu=new He,Ms=class extends It{constructor(e=new Ji){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new sn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jh(t,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new Uo(i,3,0,!1)),ta.setAttribute("uv",new Uo(i,2,3,!1))}this.geometry=ta,this.material=e,this.center=new He(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let r=this.center;lo(ro.set(-.5,-.5,0),ia,r,na,s,a),lo(tr.set(.5,-.5,0),ia,r,na,s,a),lo(oo.set(.5,.5,0),ia,r,na,s,a),bu.set(0,0),Gl.set(1,0),xu.set(1,1);let o=e.ray.intersectTriangle(ro,tr,oo,!1,ja);if(o===null&&(lo(tr.set(-.5,.5,0),ia,r,na,s,a),Gl.set(0,1),o=e.ray.intersectTriangle(ro,oo,tr,!1,ja),o===null))return;let l=e.ray.origin.distanceTo(ja);l<e.near||l>e.far||t.push({distance:l,point:ja.clone(),uv:xi.getInterpolation(ja,ro,tr,oo,bu,Gl,xu,new He),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function lo(n,e,t,i,s,a){sa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(er.x=a*sa.x-s*sa.y,er.y=s*sa.x+a*sa.y):er.copy(sa),n.copy(e),n.x+=er.x,n.y+=er.y,n.applyMatrix4(nf)}var ec=class extends mn{constructor(e=null,t=1,i=1,s,a,r,o,l,u=xn,c=xn,d,h){super(null,r,o,l,u,c,s,a,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new ut,_u=new ut,ho=[],Mu=new qn,rw=new ut,nr=new Gt,ir=new Ei,Ma=class extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,rw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),Mu.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(Mu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),ir.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),e.ray.intersectsSphere(ir)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,aa),_u.multiplyMatrices(i,aa),nr.matrixWorld=_u,nr.raycast(e,ho);for(let r=0,o=ho.length;r<o;r++){let l=ho[r];l.instanceId=a,l.object=this,t.push(l)}ho.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(s*this.count),s,this.count,xc,ei));let a=this.morphTexture.source.data.data,r=0;for(let u=0;u<i.length;u++)r+=i[u];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ur=class extends ni{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Bo=new D,Oo=new D,Su=new ut,sr=new ya,co=new Ei,ql=new D,Tu=new D,tc=class extends It{constructor(e=new sn,t=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Bo.fromBufferAttribute(t,s-1),Oo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Bo.distanceTo(Oo);e.setAttribute("lineDistance",new kn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(s),co.radius+=a,e.ray.intersectsSphere(co)===!1)return;Su.copy(s).invert(),sr.copy(e.ray).applyMatrix4(Su);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let y=f,m=g-1;y<m;y+=u){let p=c.getX(y),w=c.getX(y+1),v=uo(this,e,sr,l,p,w);v&&t.push(v)}if(this.isLineLoop){let y=c.getX(g-1),m=c.getX(f),p=uo(this,e,sr,l,y,m);p&&t.push(p)}}else{let f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let y=f,m=g-1;y<m;y+=u){let p=uo(this,e,sr,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=uo(this,e,sr,l,g-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function uo(n,e,t,i,s,a){let r=n.geometry.attributes.position;if(Bo.fromBufferAttribute(r,s),Oo.fromBufferAttribute(r,a),t.distanceSqToSegment(Bo,Oo,ql,Tu)>i)return;ql.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ql);if(!(l<e.near||l>e.far))return{distance:l,point:Tu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Eu=new D,Au=new D,zo=class extends tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)Eu.fromBufferAttribute(t,s),Au.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Eu.distanceTo(Au);e.setAttribute("lineDistance",new kn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ss=class extends ni{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new ut,nc=new ya,fo=new Ei,po=new D,Sa=class extends It{constructor(e=new sn,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(s),fo.radius+=a,e.ray.intersectsSphere(fo)===!1)return;Cu.copy(s).invert(),nc.copy(e.ray).applyMatrix4(Cu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,d=i.attributes.position;if(u!==null){let h=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=h,y=f;g<y;g++){let m=u.getX(g);po.fromBufferAttribute(d,m),Ru(po,m,l,s,e,t,this)}}else{let h=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=h,y=f;g<y;g++)po.fromBufferAttribute(d,g),Ru(po,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Ru(n,e,t,i,s,a,r){let o=nc.distanceSqToPoint(n);if(o<t){let l=new D;nc.closestPointToPoint(n,l),l.applyMatrix4(i);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;a.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Ta=class extends mn{constructor(e,t,i,s,a,r,o,l,u){super(e,t,i,s,a,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mo=new D,go=new D,Xl=new D,yo=new xi,Ho=class extends sn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),a=Math.cos(So*t),r=e.getIndex(),o=e.getAttribute("position"),l=r?r.count:o.count,u=[0,0,0],c=["a","b","c"],d=new Array(3),h={},f=[];for(let g=0;g<l;g+=3){r?(u[0]=r.getX(g),u[1]=r.getX(g+1),u[2]=r.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);let{a:y,b:m,c:p}=yo;if(y.fromBufferAttribute(o,u[0]),m.fromBufferAttribute(o,u[1]),p.fromBufferAttribute(o,u[2]),yo.getNormal(Xl),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let w=0;w<3;w++){let v=(w+1)%3,b=d[w],A=d[v],C=yo[c[w]],T=yo[c[v]],R=`${b}_${A}`,x=`${A}_${b}`;x in h&&h[x]?(Xl.dot(h[x].normal)<=a&&(f.push(C.x,C.y,C.z),f.push(T.x,T.y,T.z)),h[x]=null):R in h||(h[R]={index0:u[w],index1:u[v],normal:Xl.clone()})}}for(let g in h)if(h[g]){let{index0:y,index1:m}=h[g];mo.fromBufferAttribute(o,y),go.fromBufferAttribute(o,m),f.push(mo.x,mo.y,mo.z),f.push(go.x,go.y,go.z)}this.setAttribute("position",new kn(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Mn=class extends ni{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function wo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ow(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ea=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ic=class extends Ea{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Td,endingEnd:Td}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ed:a=e,o=2*t-i;break;case Ad:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ed:r=e,l=2*i-t;break;case Ad:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=a*c,this._offsetNext=r*c}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,w=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,v=(-1-f)*m+(1.5+f)*y+.5*g,b=f*m-f*y;for(let A=0;A!==o;++A)a[A]=p*r[c+A]+w*r[u+A]+v*r[l+A]+b*r[d+A];return a}},sc=class extends Ea{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-t)/(s-t),d=1-c;for(let h=0;h!==o;++h)a[h]=r[u+h]*d+r[l+h]*c;return a}},ac=class extends Ea{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case To:t=this.InterpolantFactoryMethodDiscrete;break;case Dh:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Dh;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&ow(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*i,h=r*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,u=0;u!==i;++u)t[l+u]=t[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Dh;var Ts=class extends Xn{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=To;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Xn{};rc.prototype.ValueTypeName="color";var oc=class extends Xn{};oc.prototype.ValueTypeName="number";var lc=class extends Ea{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let c=u+o;u!==c;u+=4)Zi.slerpFlat(a,0,r,u-o,r,u,l);return a}},Vo=class extends Xn{InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Xn{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=To;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Xn{};hc.prototype.ValueTypeName="vector";var cc=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(c){o++,a===!1&&s.onStart!==void 0&&s.onStart(c,r,o),a=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){let d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){let f=u[d],g=u[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},lw=new cc,dc=class{constructor(e){this.manager=e!==void 0?e:lw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fr=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ji=class extends fr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yl=new ut,Iu=new D,ku=new D,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iu),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Pu=new ut,ar=new D,$l=new D,uc=class extends Wo{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new He(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ar.setFromMatrixPosition(e.matrixWorld),i.position.copy(ar),$l.copy(i.position),$l.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt($l),i.updateMatrixWorld(),s.makeTranslation(-ar.x,-ar.y,-ar.z),Pu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pu)}},As=class extends fr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fc=class extends Wo{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ec="\\[\\]\\.:\\/",hw=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",cw="[^"+Ec.replace("\\.","")+"]",dw=/((?:WC+[\/:])*)/.source.replace("WC",Ac),uw=/(WCOD+)?/.source.replace("WCOD",cw),fw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),pw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),mw=new RegExp("^"+dw+uw+fw+pw+"$"),gw=["material","materials","bones","map"],pc=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hw,"")}static parseTrackName(e){let t=mw.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);gw.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[s];if(r===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=pc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var Lu=new ut,Aa=class{constructor(e,t,i=0,s=1/0){this.ray=new ya(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lu),this}intersectObject(e,t=!0,i=[]){return mc(e,this,i,t),i.sort(Du),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)mc(e[s],this,i,t);return i.sort(Du),i}};function Du(n,e){return n.distance-e.distance}function mc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let r=0,o=a.length;r<o;r++)mc(a[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Cc={"before-dawn":[["A smoke covers the people. A creature comes out of the earth and speaks to them.","Q44:10-11 Q27:82"],["You think the mountains are solid, but they will drift past like clouds.","Q27:88"],["Someone asked: who can give life to bones that have crumbled? Say: the One who made them the first time.","Q36:78-79"],["The earth opens for Muhammad ﷺ before anyone else. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T3148 T3615"]],"white-plain":[["The whole world will feel as if it had lasted one hour, or one evening, or one morning.","Q10:45 Q79:46"],["Nobody is left behind. Everyone is brought before their Lord in rows.","Q18:47-48"],["Each person comes alone, just as they were first created, with everything they owned left behind.","Q6:94 Q19:93-95"],["All people, the first and the last, are on one level place. Everyone can hear the caller, and one look can take them all in.","B3340"],["People become three groups: those of the right, those of the left, and those who raced ahead. They are the ones brought near.","Q56:7-11"],["A pilgrim fell and died at Arafat. The Prophet ﷺ said he will be raised saying labbayk.","B1265"],["Someone wounded in Allah's cause comes with a wound the color of blood and the scent of musk.","B2803"],["Every human, jinn or creature that hears the call to prayer will be a witness for the one who called it.","B609"],["Those who are fair, in ruling and with their families, sit on pulpits of light.","M1827"],["The proud are gathered as small as specks, with shame covering them from every side.","T2492",1],["Whoever turned away from Allah's reminder is raised blind, and asks: my Lord, why, when I used to see?","Q20:124-126",1],["Everyone who betrayed a trust has a flag that shows what they did.","B6178 B3188",1],["What people greedily held back is hung around their necks. Whoever took land that was not theirs wears it, down through seven earths.","Q3:180 B2452",1],["Whoever stole from what belonged to everybody comes carrying it: a sheep bleating, a horse neighing, a camel grunting.","B3073",1],["Someone who kept begging from people comes with no flesh on his face.","B1474",1],["No friend asks after a friend. The guilty would give up everyone on earth to be saved.","Q70:10-14",1],["The wrongdoer bites his hands and says: I wish I had followed the Messenger. I wish I had not taken that one for a friend.","Q25:27-29",1],["Those who were followed turn away from those who followed them.","Q2:166-167",1],["Shaytan says: Allah's promise to you was true. I made you a promise, and I broke it. I only called you, and you answered. Blame yourselves.","Q14:22",1]],"long-wait":[["The banner of praise is in his hand ﷺ. Adam and every other prophet stand under it, and he says: this is no boast. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T3148 T3615"],["Whoever hears the call to prayer, and then asks Allah to raise Muhammad ﷺ to the Praised Station, will have his intercession.","B614"]],"blotted-page":[["The earth shines with the light of its Lord. The book is laid open, and the prophets and the witnesses are brought.","Q39:69"],["Every people is called with its record. Nobody is wronged by even as much as a thread.","Q17:71"],["Every secret is tested on that day.","Q86:9-10"],["Nobody carries the load of another. Each person sees what they worked for, and is repaid in full.","Q6:164 Q53:38-41"]],"five-lamps":[["A witness is brought from every people, and Muhammad ﷺ is brought as a witness.","Q4:41 Q16:89"],["Allah gathers the messengers and asks how people answered them. They say: we have no knowledge. You know everything unseen.","Q5:109"],["Allah asks Isa: did you tell people to worship you and your mother? He says: glory to You! I told them only what You commanded me: worship Allah, my Lord and your Lord.","Q5:116-117"],["Allah says: this is the day when truthful people are helped by their truth.","Q5:119"],["Allah will not look at a person who kept spare water from a traveler, one who gave his promise to a ruler only for gain, or one who swore a false oath to sell his goods.","B2358",1],["Someone who refused to believe is asked: if you had the whole earth in gold, would you give it to be free? Yes, he says. He is told: you were asked for something easier than that.","B6538 Q3:91",1]],"honest-merchant":[["Charity as small as one date, if it was earned honestly, Allah accepts and makes it grow until it is like a mountain.","B1410"],["People come forward in separate groups to be shown what they did.","Q99:6"],["The deeds of those who did not expect to meet Allah become like scattered dust.","Q25:21-23",1]],"bridge-of-lanterns":[["Before the bridge a caller says: let everyone follow what they used to worship. Those who worshipped the sun follow the sun. This people stays, and waits for its Lord.","B7437 B4581"],["On the day the Quran calls the day the Shin is uncovered, every believing man and woman bows down to Allah. Those who prayed only to be seen try to bow, and their backs stay stiff.","Q68:42-43 B4919"],["Among the first people to cross are the poor who left their homes for Allah.","M315"],["The Fire does not touch an eye that wept from awe of Allah, or an eye that stayed awake on guard for His sake.","T1639"],["A mother who lost young children, even two, is shielded from the Fire by them.","B1249",1]],home:[["There is a gate for those who prayed, a gate for those who strove, a gate for those who gave, and Ar-Rayyan for those who fasted. Abu Bakr asked if anyone would be called from all of them. The Prophet ﷺ said: yes, and I hope you will be one of them.","B1897"],["A man had nothing ready for that day except love for Allah and His Messenger. The Prophet ﷺ told him: you will be with those you love.","B3688 B6169"],["Whoever looks after an orphan is as near to the Prophet ﷺ in Paradise as two fingers of one hand.","B6005"],["Whoever raises two girls well until they are grown comes on that day side by side with him ﷺ.","M2631"],["The one who kept the Quran close is told: recite, and rise. Your place is at the last verse you recite.","AD1464 T2914"],["It is as wide as the heavens and the earth.","Q57:21"],["The people of Paradise call across: we found our Lord's promise true. Did you find it true? They say: yes. The people of the Fire call back: pour some water on us.","Q7:44 Q7:50",1],["The person who had the easiest life is dipped once in the Fire and remembers no comfort. The person who had the hardest life is dipped once in Paradise and remembers no hardship.","M2807",1]]};var an=[{id:"before-dawn",n:1,title:"Before Dawn",stage:"The Horn",ask:"If you had to leave tonight, whom would you want to say something kind to first?",verse:{ref:"36:51",say:"The Horn is blown, and at once they are hurrying from their graves to their Lord."},tell:[["You packed in a hurry, and you still stopped to say goodbye. That was wise."],["One day this whole world will come to its end. Nobody knows when. People asked the Prophet ﷺ, and he was told to say: only my Lord knows."],["It will come suddenly. Two people will be holding a cloth between them to buy and sell, and they will not finish folding it."],["An angel already holds the Horn to his lips, listening for the order. When the companions felt afraid, the Prophet ﷺ gave them words: Allah is enough for us, and He is the best to rely on."],["The Horn is blown once. Everyone in the heavens and on the earth falls, except whoever Allah wills."],["The sky splits and turns the color of a rose. The stars fall. The mountains drift apart like fluffed wool, until the earth is flat and bare."],["Allah holds the earth and folds up the heavens, and says: I am the King. Where are the kings of the earth?"],["Then rain comes down, and people grow again the way plants grow. The Horn is blown a second time, and everyone is standing."],["The One who made you once can make you again. That is not hard for Him."]],all:[["Only Allah knows when the Hour is. The Prophet ﷺ was told to say so.","Q7:187 Q31:34"],["It comes suddenly. Two people with a cloth between them will not finish their sale. Someone will lift food to his mouth and not eat it.","B6506"],["Ten great signs come before it: the smoke, the Dajjal, the beast, the sun rising from the west, the return of Isa son of Maryam, Gog and Magog, three great landslides in the east, the west and Arabia, and a fire from Yemen that drives people to their gathering place.","M2901"],["When the sun rises from the west everyone will believe, but belief that begins only then will not help.","B6506 Q6:158",1],["The last Hour will come on a Friday.","M854"],["The Horn is a thing that is blown into.","AD4742"],["The angel of the Horn has it at his lips, listening for the order. The Prophet ﷺ taught us to say: Allah is enough for us, and He is the best to rely on. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T2431"],["At the first blast, everyone in the heavens and on the earth falls, except whoever Allah wills.","Q39:68 Q27:87"],["People will be in the middle of an argument. They will have no time to leave a message or go home.","Q36:49-50"],["Between the two blasts is forty. Abu Hurairah would not say if it was days, months or years.","B4814 B4935"],["The sky splits and turns rose-red. The stars fall and scatter. The sun is wrapped up, and the sun and moon are joined.","Q55:37 Q81:1-2 Q82:1-2 Q75:8-9"],["The mountains are moved, become like fluffed wool, and vanish until the land is level. The seas burst out.","Q101:5 Q81:3 Q20:105-107 Q82:3"],["The earth shakes with its last earthquake, throws out what is inside it, and tells its news, because its Lord told it to.","Q99:1-5 Q84:1-5"],["This earth is changed for another earth, and the heavens too.","Q14:48"],["Allah holds the earth and rolls up the heavens and says: I am the King. Where are the kings of the earth?","B4812 Q39:67 Q21:104"],["Allah sends water from the sky, and bodies grow again. Everything of a person had turned to dust except one small bone at the base of the back, and from it they are made again.","B4935 B4814"],["At the second blast, all at once, everyone is standing and looking.","Q39:68 Q36:51 Q79:13-14"],["The Prophet ﷺ will be the first to wake, and will find Musa holding the side of the Throne.","B2411"],["The Quran gives that day many names: the Day of Decision, the Day of Gathering, the Day of Meeting, the Day of Regret, the Striking Calamity.","Q78:17 Q64:9 Q40:15 Q19:39 Q101:1-3"]]},{id:"white-plain",n:2,title:"The White Plain",stage:"The Gathering",ask:"Who could use a little shade from you this week?",verse:{ref:"21:103",say:"The greatest terror does not sadden them. The angels meet them: This is your day, the one you were promised."},tell:[["You gave seven tired people shade. Listen to why that number matters."],["On that day everyone who ever lived will be gathered on one wide, pale land, smooth as a loaf of bread, with nothing on it to hide behind."],["They come as they were first made, barefoot and with nothing. Aisha asked if people would not stare at each other. The Prophet ﷺ said it would be far too serious for that."],["The first to be given clothes will be Ibrahim."],["Every voice is hushed. You would hear only the whisper of footsteps."],["The sun is brought close, and people stand in their own sweat. For some it reaches the knees, for some the waist, for some the mouth.",1],["People run from their own brother, mother and father, because each has enough to think about.",1],["The angels stand in rows upon rows. The Fire is brought into view, held by seventy thousand reins.",1],["But there is shade. Allah will shade seven: a fair leader. Someone young who grew up worshipping Him. Someone whose heart is tied to the mosque."],["Two who love each other for Allah. Someone invited to do wrong who says, I fear Allah. Someone who gives so secretly that the left hand does not know. And someone who remembers Allah alone, and cries."],["To the people who believed, the angels say: this is your day. Nobody will be wronged today."]],all:[["People come out of their graves and hurry toward the caller, like locusts spreading.","Q36:51 Q54:7-8"],["They ask: who woke us from our sleeping place? The answer comes: this is what the Most Merciful promised.","Q36:52"],["They are gathered barefoot and unclothed, as they were first created. It will be too serious for anyone to look at another.","B6527 M2859 Q21:104"],["The first to be clothed is Ibrahim.","B3349"],["The land is reddish-white like a loaf of fine bread, with no landmarks.","B6521"],["Every voice is hushed before the Most Merciful. Only a whisper is heard.","Q20:108"],["The day is as long as fifty thousand years.","Q70:4 M987"],["The sun is brought within a mile. People sweat as much as their deeds deserve: some to the knees, some to the waist, some to the mouth.","M2864 B6532",1],["A person runs from his brother, his mother, his father, his wife and his children.","Q80:34-37",1],["That day turns the hair of children white, and a nursing mother forgets her baby.","Q73:17 Q22:1-2",1],["Every soul comes with one who drives it and one who bears witness.","Q50:21"],["The angels stand rank upon rank. Eight carry the Throne.","Q89:22 Q69:17"],["The Fire is brought into view with seventy thousand reins, and seventy thousand angels hold each rein.","Q89:23 M2842",1],["Some are gathered on their faces. The One who made them walk on two feet is able to do that.","B6523 Q17:97",1],["People are gathered in three ways: some hoping and fearing, some riding two, three or ten to a camel, and the rest driven by a fire that stays with them.","B6522",1],["Whose is the kingdom today? It is Allah's, the One. No injustice today.","Q40:16-17"],["Allah gives shade to seven: a fair ruler, a youth who grew up in worship, one whose heart is attached to the mosque, two who love each other for Allah, one who refuses temptation out of fear of Allah, one who gives in secret, and one who remembers Allah alone and weeps.","B660"],["Allah asks: where are those who loved each other for My glory? Today I shade them.","M2566"],["Whoever gives more time to someone who cannot pay a debt, or lets it go, is given that shade.","T1306"],["Surah Al-Baqarah and Surah Al Imran come like two clouds or two flocks of birds, pleading for those who recited them.","M804"],["Those who kept back the share of the poor are punished with that very gold and silver.","M987",1],["Some faces are bright, laughing at good news. Others are covered in dust.","Q80:38-41",1],["The greatest terror does not sadden the good. The angels meet them and say: this is your day.","Q21:101-103"]]},{id:"long-wait",n:3,title:"The Long Wait",stage:"The great intercession",ask:"When did somebody speak up for you?",verse:{ref:"17:79",say:"Rise from sleep to pray in part of the night, an extra gift for you. It may be that your Lord will raise you to a praised station."},tell:[["You listened to people nobody was listening to, and you spoke for them. There is a word for speaking for someone. It is intercession."],["On that day people will wait so long that they look for someone to speak to Allah for them."],["They go to Adam. He says, go to Nuh. Nuh says, go to Ibrahim. Ibrahim sends them to Musa, and Musa sends them to Isa."],["Isa says, go to Muhammad ﷺ. And he says yes."],["He bows down before Allah, and praises Him with words that Allah teaches him in that moment."],["Then it is said: Muhammad, raise your head. Ask, and you will be given. Speak for them, and it will be accepted. And he says: my people, my Lord. My people."],["Every prophet had one prayer that was sure to be answered. The others used theirs in this world. He ﷺ saved his for that day, for us."],["Nobody speaks for anyone unless Allah allows it. The angels will speak for people, and the prophets, and the believers. The Quran will speak for those who kept it close."],["Even people who had fallen into the Fire will be brought out, if there was a speck of faith in the heart.",1],["Abu Hurairah asked who would be happiest with this gift. The Prophet ﷺ said: whoever says La ilaha illallah and means it with the whole heart."]],all:[["People wait so long that they look for someone to ask their Lord to relieve them.","B7410"],["They go to Adam, then Nuh, Ibrahim, Musa and Isa. Each sends them on to the next.","B4712 B7410"],["Isa sends them to Muhammad ﷺ. He bows down and praises Allah with words Allah gives him then.","B4712 B7410"],["He is told: raise your head. Ask, and you will be given. Intercede, and it will be accepted. He says: my people, my Lord.","B4712"],["This is the Praised Station.","Q17:79 B4718"],["He ﷺ is the first to intercede, and the first whose intercession is accepted.","M2278"],["Every prophet had one prayer sure to be answered. He ﷺ kept his for his people on that day.","B6304 M199"],["He was given a choice: half of his people in Paradise, or intercession. He chose intercession, for everyone who dies without worshipping anything beside Allah.","T2441"],["The happiest with it is whoever says La ilaha illallah sincerely from the heart.","B99"],["It is also for those of his people who did major sins.","T2435 AD4739"],["Nobody intercedes except by Allah's permission.","Q2:255 Q20:109 Q21:28"],["The Quran comes as an intercessor for those who recited it.","M804"],["The angels, the prophets and the believers intercede.","M183 B7439"],["Whoever said La ilaha illallah with the weight of a barley grain of good in the heart is brought out of the Fire. Then the weight of a wheat grain. Then the weight of a speck.","B7410",1],["Then Allah says that by His might He will bring out everyone who said La ilaha illallah.","B7510",1],["Last of all, the Most Merciful brings out people who had never done any good.","M183",1],["Those who did wrong and never turned back will have no close friend and nobody to speak for them.","Q40:18",1]]},{id:"blotted-page",n:4,title:"The Blotted Page",stage:"The books",ask:"What is a mistake you were glad you put right?",verse:{ref:"69:19",say:"As for the one given his book in his right hand, he says: Here! Read my book!"},tell:[["You could have hidden that blot. You told her, and you wrote the page again. Now listen to this."],["Two noble angels write down what each of us does. If you mean to do something good and cannot, it is still written as good. If you do it, it is written ten times, and up to seven hundred times."],["If you think of doing wrong and stop yourself, that is written as good too."],["On that day the books are opened. Each person is told: read your own book. Nothing small or large is missing from it."],["Some are given their book in the right hand. They are so happy that they call out to everyone: here, read my book!"],["Some are given it in the left hand, or behind the back, and wish they had never seen it.",1],["If someone argues, his mouth is closed, and his hands and feet tell what they did.",1],["But listen to how Allah treats the one who believes. He brings him close and covers him, so nobody else can hear. He asks: do you remember this mistake? And this one?"],["Yes, my Lord, he says, and he thinks he is lost. Allah says: I hid these for you in the world, and today I forgive them."],["Another man is shown his small mistakes, and told that every one has been changed into a good deed. My Lord, he says, I did other things, and I don't see them here! When the Prophet ﷺ told this, he laughed until his teeth showed."],["Whoever covers someone's fault, Allah will cover his on that day."]],all:[["Noble angels write down everything we do and say.","Q82:10-12 Q50:17-18"],["A good deed you intend is written as one. Done, it is written as ten, and up to seven hundred times and more. A wrong you give up is written as a good deed. Done, it is written as one.","B6491 Q6:160"],["Each person's book is brought out, wide open: read your book.","Q17:13-14"],["It leaves out nothing, small or great. Everyone finds what they did in front of them.","Q18:49 Q3:30"],["Every nation is kneeling, and is called to its book.","Q45:28-29"],["Those given their book in the right hand say: here, read my book. Their account is easy, and they go back to their people happy.","Q69:19-22 Q84:7-9"],["Those given it in the left hand, or behind the back, wish they had never been given it.","Q69:25-29 Q84:10-12",1],["The record of the good is in Illiyyun. The record of the wicked is in Sijjin.","Q83:18-21 Q83:7-9"],["The easy account means only being shown your deeds. Whoever is questioned closely about them is ruined.","B6537",1],["Allah brings a believer close, covers him, and says: I hid these sins for you in the world, and I forgive them today.","B2441"],["A man is shown his small sins and told each is replaced by a good deed. He says: my Lord, I did things I do not see here.","M190"],["Whoever repents, believes and does good, Allah changes their bad deeds into good ones.","Q25:70"],["If someone denies, his mouth is sealed, and his hands, feet and skin speak.","Q36:65 Q41:20-21 M2969",1],["Whoever covers the fault of a Muslim, Allah covers his on the Day of Resurrection.","B2442"]]},{id:"five-lamps",n:5,title:"Five Lamps",stage:"The questions",ask:"What was the best hour of your day, and what made it good?",verse:{ref:"102:8",say:"Then on that day you will surely be asked about every comfort."},tell:[["Eight hours, and you lit all five lamps. Those five were not chosen by chance."],["The Prophet ﷺ said that nobody's feet will move on that day until they are asked. What did you do with your life? What did you do with your body, while it was strong?"],["What did you do with what you knew? And your money: how did you earn it, and where did you spend it?"],["Of all our deeds, the first to be looked at is prayer. If something is missing from it, Allah says: see if My servant prayed extra. And the gap is filled."],["We will be asked about comforts too. Once the Prophet ﷺ was hungry, and a friend gave him dates and cool water. He said: you will be asked about this."],["Allah will speak to each of us, with nobody in between."],["He will say: I was sick, and you did not visit Me. The person will say: how could I visit You, when You are the Lord of the worlds? And Allah will say: My servant was sick. If you had visited him, you would have found Me with him."],["Even the sheep with no horns will be given its rights from the sheep that butted it."],["Some will come with prayers and fasts, but they insulted this one and took from that one. Their good deeds are given away to the people they hurt, until nothing is left.",1],["The first to be judged are three who fought, taught and gave only so that people would praise them. They are thrown into the Fire.",1],["So give what you can, even half a date. And if you do not have that, give a kind word. The Prophet ﷺ said that even this protects you."]],all:[["Nobody's feet move until they are asked about their life, their knowledge, their wealth and how they earned and spent it, and their body. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T2417 T2416"],["The first deed looked at is prayer. If something is missing, it is completed from extra prayers.","AD864 T413"],["The first matter judged between people is the shedding of blood.","B6533",1],["Hearing, sight and the heart will all be asked about.","Q17:36"],["We will be asked about every comfort, even dates and cool water.","Q102:8 M2038"],["Allah will speak to each person with no translator between them.","B6539"],["Protect yourself from the Fire, even with half a date in charity. If you have none, with a good word.","B6540 M1016",1],["Allah will say: I was sick and you did not visit Me. I was hungry and you did not feed Me. I was thirsty and you did not give Me a drink. It was His servant who was sick, hungry and thirsty.","M2569"],["The truly bankrupt person comes with prayer, fasting and charity, but hurt so many people that his good deeds are given to them. When these run out, their sins are put on him.","M2581",1],["Every right is given back, even to the hornless sheep from the horned one.","M2582"],["The messengers are asked too. Nuh's people deny that he warned them, and the people of Muhammad ﷺ bear witness for him.","Q7:6 B4487 Q2:143"],["The first judged are a fighter, a scholar and a rich giver who did it all to be praised. They are thrown into the Fire.","M1905",1],["Whoever eases someone's hardship, Allah eases one of theirs on that day.","B2442"],["Doing wrong to others will be darkness on the Day of Resurrection.","B2447 M2578"],["Seventy thousand enter Paradise with no account at all, and with every thousand of them seventy thousand more.","B6541 T2437"]]},{id:"honest-merchant",n:6,title:"The Honest Merchant",stage:"The Scales",ask:"What small good thing did you see somebody do today?",verse:{ref:"99:7",say:"Whoever does a speck's weight of good will see it."},tell:[["You found the bag that was short. A cheating scale can fool a market. It cannot fool the One who made the market."],["The Quran says: woe to those who give less than they should. Do they not think they will be raised, for a mighty day?"],["On that day Allah sets up Scales that are perfectly fair. Nobody is wronged by anything, not even by the weight of a mustard seed. Allah brings it out and counts it."],["Whose scale is heavy with good will live in happiness."],["Whose scale is light has lost, and his home is the Fire.",1],["A big, important man may come and not weigh as much as a mosquito's wing.",1],["Do you know the heaviest thing on it? The Prophet ﷺ said: nothing is heavier than good character."],["Alhamdulillah fills the Scales. And there are two small phrases, light on the tongue and heavy there, that the Most Merciful loves: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim."],["One man will see ninety-nine scrolls of his mistakes, each as long as the eye can see. Then one small card is brought. It says: La ilaha illallah, Muhammad is His servant and messenger."],["What can one card do against all this, he asks. He is told: you will not be wronged. And the card outweighs every scroll."]],all:[["Allah sets up fair Scales. Nobody is wronged, not even by the weight of a mustard seed.","Q21:47"],["Those whose scales are heavy are the successful, in a pleasant life.","Q7:8 Q23:102 Q101:6-7"],["Those whose scales are light have lost themselves. Their home is the Fire.","Q7:9 Q23:103 Q101:8-11",1],["Nothing is heavier on the Scales than good character.","AD4799 T2002"],["Two phrases are light on the tongue, heavy on the Scales and loved by the Most Merciful: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim.","B7563"],["Alhamdulillah fills the Scales.","M223"],["A card with the testimony of faith outweighs ninety-nine scrolls of sins.","T2639"],["A huge man may not weigh a mosquito's wing before Allah.","B4729 Q18:105",1],["Whoever does a speck's weight of good will see it, and whoever does a speck's weight of wrong will see it.","Q99:7-8"],["A good deed is multiplied. A bad deed is repaid only with one like it.","Q4:40 Q6:160"],["The balance is in Allah's hand. He lowers and raises.","B7411"],["Woe to those who cheat in measuring. Do they not think they will be raised for a mighty day?","Q83:1-6"],["Anas asked the Prophet ﷺ where to find him on that day. He said: look for me first at the bridge, then at the Scales, then at the Basin.","T2433"]]},{id:"thirsty-caravan",n:7,title:"The Thirsty Caravan",stage:"The Basin",ask:"Who waits for you when you come home?",verse:{ref:"108:1",say:"We have given you al-Kawthar, the great abundance."},tell:[["You brought the water to everyone, even the last tent. Now I will tell you about water that ends all thirst."],["The Prophet ﷺ has a great Basin on that day. It takes a month to walk across."],["Its water is whiter than milk and sweeter than honey, and it smells better than musk. Its cups are more than the stars on a clear night."],["Two streams pour into it from Paradise. Whoever drinks from it will never be thirsty again."],["He said: I will be there before you. He will be waiting."],["His friends asked how he would know people he had never met. He said: your faces, hands and feet will shine from the water of wudu."],["Some will come near and be turned away. He will call for them, and be told: you do not know what they changed after you.",1],["In Paradise there is a river given to him, called al-Kawthar. Its banks are tents of hollow pearl, and its mud is musk."],["To people who were treated unfairly he said: be patient until you meet me at the Basin."]],all:[["The Basin takes a month to cross. Its water is whiter than milk, its smell better than musk, its cups like the stars. Whoever drinks is never thirsty again.","B6579"],["Its water is sweeter than honey, and two spouts from Paradise pour into it.","M2300"],["It is as wide as from Aila to Sana in Yemen.","B6580"],["He ﷺ goes there ahead of us.","B6575"],["He will know his people by their shining faces, hands and feet, from wudu.","M247"],["Some who had known him are turned away, because of what they changed after him.","B6582 B6585",1],["Al-Kawthar is a river given to him, with tents of hollow pearl on both banks and mud of musk.","Q108:1 B6581 M400"],["He ﷺ said: my pulpit is on my Basin.","B1196"],["Every prophet has a basin, and he ﷺ hopes his will have the most visitors.","T2443"],["Be patient until you meet me at the Basin.","B3792"]]},{id:"bridge-of-lanterns",n:8,title:"The Bridge of Lanterns",stage:"As-Sirat, the bridge",ask:"What is a promise you are glad you kept?",verse:{ref:"57:12",say:"On the day you see the believing men and women, their light running ahead of them and on their right: Good news for you today: gardens with rivers flowing beneath them, where you will stay forever. That is the great success."},tell:[["Everyone is across. Sit. There is another bridge we are told about."],["It is called As-Sirat. Before it there is darkness. On the other side is Jannah."],["It is laid over the Fire, and everyone must pass that way.",1],["It is slippery, and along its sides are hooks, like the thorns of the sa'dan plant. Only Allah knows how large they are.",1],["The Quran says the light of the believers will run ahead of them and on their right. They will say: our Lord, make our light complete, and forgive us."],["Those who only pretended to believe will call out: wait for us, let us share your light. And a wall is set between them, with a door. Inside it is mercy.",1],["Two things are sent to stand on either side of the bridge: trust, and family. That is why we keep promises. That is why we call our grandmothers."],["The Prophet ﷺ crosses first, with his people. Then he stands there asking for us: my Lord, save, save."],["Some cross like the blink of an eye. Some like lightning, some like the wind, some like birds and fast horses, some running, some walking. The last is dragged across."],["Some arrive safe. Some arrive scratched. And some fall.",1],["Those who are safe do not forget them. They plead: our Lord, our brothers! They prayed with us and fasted with us. And Allah says: go, and bring out anyone with faith in the heart, even the weight of a speck.",1],["They are put in the River of Life, and they grow again like seeds beside a stream. The very last one to leave the Fire is given as much as this world, and ten times more.",1],["Allah wrote: My mercy overcomes My anger. He kept ninety-nine parts of mercy for that day."],["So we gather light while we can. And we ask Allah to carry us, because nobody crosses without His mercy."]],all:[["The bridge is laid over the Fire.","B806 B7439",1],["Every one of you will come to it. Then Allah saves those who were mindful of Him, and leaves the wrongdoers there on their knees.","Q19:71-72 M2496",1],["People are in darkness beside the bridge when the earth is changed.","M315"],["The light of believing men and women runs ahead of them and on their right. They pray: our Lord, make our light complete.","Q57:12 Q66:8"],["The hypocrites ask to borrow their light. A wall with a door is set between them, with mercy inside and punishment outside.","Q57:13-15",1],["It is slippery, with clamps and hooks like the thorns of sa'dan, which catch people according to their deeds.","B806 B7439",1],["Abu Sa'id said he had been told it is thinner than a hair and sharper than a sword.","M183",1],["Muhammad ﷺ and his people are the first to cross.","B806"],["Nobody speaks then but the messengers. They say: O Allah, save, save.","B806 M195"],["Trust and family ties are sent to stand on the two sides of the path.","M195"],["People cross like the blink of an eye, like lightning, wind, birds, fast horses, running, walking, crawling, each by their deeds.","B7439 M195 T3159"],["Some are saved unharmed, some are saved after being scratched, and some fall into the Fire. The last to cross is dragged.","B7439",1],["Those who are safe plead for their brothers who prayed, fasted and did good with them. They are told to bring out whoever has a dinar's weight of faith, then half, then a speck.","B7439",1],["The Fire is not allowed to touch the marks of prostration, and the angels know people by them.","B806",1],["Those brought out are put in the River of Life and grow like seeds beside a stream.","B22 B6560 B806",1],["The last person out of the Fire is given what equals the world and ten times more.","B6571 M187",1],["The Fire has seven gates. Its fuel is people and stones. Nineteen angels are set over it.","Q15:44 Q66:6 Q74:30-31",1],["The fire we know is one part of seventy of its heat.","B3265",1],["Its lightest punishment is an ember under the arch of the foot that makes the brain boil.","B6561",1],["Those promised good by Allah are kept far from it, and do not hear its sound.","Q21:101-102"],["Whoever asks for Paradise three times, Paradise says: O Allah, let him in. Whoever asks three times to be saved from the Fire, the Fire says: O Allah, save him.","IM4340"],["Those who walk to the mosque in the dark are promised complete light.","AD561"],["Allah wrote: My mercy overcomes My anger.","B7404"],["Allah made mercy a hundred parts. One part is all the love in this world. Ninety-nine He kept for the Day of Resurrection.","M2752 M2753"],["Do not lose hope in Allah's mercy. He forgives all sins.","Q39:53"]]},{id:"the-archway",n:9,title:"The Archway",stage:"The last bridge",ask:"Is there someone you would like to make peace with?",verse:{ref:"15:47",say:"We take away any bitterness that was in their hearts. They are brothers, on couches, facing each other."},tell:[["Two friends walked in together who would not walk side by side this morning. That is what this last story is about."],["When the believers have crossed the great bridge, they are not taken straight in. They are stopped at one more bridge, between the Fire and the Garden."],["There, every wrong between them is settled. They give each other back what was owed, until nobody owes anybody."],["Only when they are clean of all of it are they let into Paradise. Nobody carries a grudge through that gate."],["And the Prophet ﷺ said that each of them will find the way to their home in Paradise better than they knew the way to their home here."],["He told us not to wait. If you have wronged someone, ask them today, before a day comes when there is no money to pay with, only good deeds."],["Every Monday and Thursday Allah forgives the people who believe in Him. But two who are angry with each other are left until they make peace."],["He said that putting things right between people is higher than fasting, prayer and charity. Scholars explain that he meant the extra ones. And he said that nobody forgives without Allah raising their honor."],["There are people who will stand on the Heights, between the two places, looking at the Garden and hoping. To them it is said: enter Paradise. No fear for you now, and no sadness."]],all:[["After crossing, the believers are stopped at a bridge between Paradise and the Fire. They settle the wrongs between them, and are let in when they are cleansed.","B2440 B6535"],["Each one knows their home in Paradise better than their home in this world.","B2440"],["Allah removes all bitterness from their hearts.","Q7:43 Q15:47"],["Ask forgiveness today from anyone you wronged, before a day with no money, when good deeds are taken to repay it.","B2449"],["Deeds are shown on Mondays and Thursdays, and people are forgiven, except two who hold a grudge. They are left until they make peace.","M2565"],["Mending things between people is higher than fasting, prayer and charity. (Al-Albani graded this sound, Zubair Ali Zai weak.)","AD4919"],["Whoever forgives, Allah raises in honor.","M2588"],["A dua from the Quran: our Lord, forgive us and our brothers who believed before us, and leave no bitterness in our hearts.","Q59:10"],["The people of the Heights stand between the two, greet the people of Paradise and long to enter. They are told: enter Paradise, with no fear and no sadness.","Q7:46-49"],["Close friends will be enemies that day, except those who were mindful of Allah.","Q43:67",1]]},{id:"home",n:10,title:"Home",stage:"The gates",ask:"Who do you want to walk in with?",verse:{ref:"89:27-30",say:"O soul at peace, return to your Lord, pleased and pleasing to Him. Come in among My servants. Come into My Garden."},tell:[["The sun is up, and you are home. This is the last campfire, so I saved the best for it."],["Paradise is brought near. It has eight gates. The Prophet ﷺ is the first to knock, and the keeper says: I was told not to open for anyone before you."],["His people came last in this world, and they go in first. The first group shine like the full moon. Seventy thousand of them walk in side by side, all at once."],["The poor go in before the rich, by half a day of that time. It is five hundred years."],["The gates are already open, and the angels say: peace be upon you. You did well. Come in, and stay forever."],["Parents, husbands, wives and children who were good come in together. Angels greet them from every gate: peace, because you were patient."],["There are no quarrels there. Their hearts are like one heart. They rest in the shade with the people they love."],["A voice calls: you will be well and never sick. You will live and never die. You will be young and never grow old."],["Then death itself is brought, in the shape of a ram, and it is ended. No more death, for anyone."],["And to the people of the Fire it is said as well: no more death. That is their sorrow.",1],["Allah asks: are you pleased? They say: how could we not be? He says: I will give you something better. I am pleased with you, and I will never be angry with you again."],["Then the veil is lifted, and they see their Lord, as clearly as you see the full moon. Nothing they were given is dearer to them than that."],["No eye has seen what is waiting there. So keep your lantern lit. Assalamu alaikum, traveler."]],all:[["Paradise is brought near to those who were mindful of Allah.","Q50:31 Q81:13"],["The Prophet ﷺ is the first to knock. The keeper was ordered to open for nobody before him.","M196 M197"],["It has eight gates. One, Ar-Rayyan, is for those who fasted.","B3257"],["The gates are open when they arrive. The keepers say: peace be upon you, you have done well, enter and stay forever.","Q39:73"],["The last community is the first to go in.","M855"],["The first group have faces like the full moon. The next are like the brightest star.","B3245 B3254"],["Seventy thousand, or seven hundred thousand, enter together, the first and last at the same moment.","B3247"],["The poor enter five hundred years before the rich, which is half a day.","T2353"],["He ﷺ hoped that his people would be half of all the people of Paradise.","B6528"],["They enter with the good among their parents, spouses and children. Angels greet them from every gate.","Q13:23-24"],["Children who followed in faith are joined with their parents, and nobody loses any of their reward.","Q52:21"],["They and their spouses rest in the shade on couches. It is said: enter Paradise, you and your spouses, full of joy.","Q36:55-58 Q43:70"],["Spouses there are made pure.","Q2:25 Q3:15"],["The Quran also speaks of the Hur, companions of Paradise, compared to pearls kept safe.","Q44:54 Q56:22-23"],["There are no quarrels and no hatred. Their hearts are like one heart.","B3245"],["They are told: you will be healthy and never sick, live and never die, stay young and never grow old, be happy and never be in need.","M2837 M2836"],["They thank Allah who took all sadness away from them.","Q35:34-35"],["Death is brought in the shape of a ram and ended. The people of Paradise are happier than ever.","B4730 B6548"],["For the people of the Fire there is also no more death, and it adds to their sorrow.","B6548",1],["Those who refused to believe are driven to the Fire in groups. Its keepers ask: did no messengers come to you?","Q39:71-72",1],["Allah says: I give you My pleasure, and I will never be angry with you again.","B6549"],["They see their Lord as clearly as the full moon. Nothing is dearer to them.","M181 B554 Q75:22-23 Q10:26"],["Allah said to Paradise: you are My mercy.","B4850"],["No eye has seen it, no ear has heard it, no heart has imagined it.","B3244 Q32:17"],["It has a hundred ranks. The highest is Al-Firdaws, where its rivers begin. Ask Allah for it by name.","T2531 B2790"],["Nobody enters by deeds alone, only by Allah's mercy.","B6463"],["O soul at peace, return to your Lord, pleased and pleasing. Enter My Garden.","Q89:27-30"]]}];for(let n of an)Cc[n.id]&&n.all.splice(n.all.length-1,0,...Cc[n.id]);var sf={B:["Bukhari","bukhari"],M:["Muslim","muslim"],T:["Tirmidhi","tirmidhi"],AD:["Abu Dawud","abudawud"],IM:["Ibn Majah","ibnmajah"]};function ka(n){return n.split(" ").map(e=>{let t=e.match(/^Q(\d+):(.+)$/);if(t)return{t:`Quran ${t[1]}:${t[2]}`,u:`https://quran.com/${t[1]}/${t[2]}`};let i=e.match(/^(AD|IM|B|M|T)(\d+)$/);return{t:`${sf[i[1]][0]} ${i[2]}`,u:`https://sunnah.com/${sf[i[1]][1]}:${i[2]}`}})}var af={"before-dawn":["وَنُفِخَ فِي ٱلصُّورِ فَإِذَا هُم مِّنَ ٱلۡأَجۡدَاثِ إِلَىٰ رَبِّهِمۡ يَنسِلُونَ"],"white-plain":["لَا يَحۡزُنُهُمُ ٱلۡفَزَعُ ٱلۡأَكۡبَرُ وَتَتَلَقَّىٰهُمُ ٱلۡمَلَـٰٓئِكَةُ هَٰذَا يَوۡمُكُمُ ٱلَّذِي كُنتُمۡ تُوعَدُونَ"],"long-wait":["وَمِنَ ٱلَّيۡلِ فَتَهَجَّدۡ بِهِۦ نَافِلَةً لَّكَ عَسَىٰٓ أَن يَبۡعَثَكَ رَبُّكَ مَقَامًا مَّحۡمُودًا"],"blotted-page":["فَأَمَّا مَنۡ أُوتِيَ كِتَٰبَهُۥ بِيَمِينِهِۦ فَيَقُولُ هَآؤُمُ ٱقۡرَءُواْ كِتَٰبِيَهۡ"],"five-lamps":["ثُمَّ لَتُسۡـَٔلُنَّ يَوۡمَئِذٍ عَنِ ٱلنَّعِيمِ"],"honest-merchant":["فَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٍ خَيۡرًا يَرَهُۥ"],"thirsty-caravan":["إِنَّآ أَعۡطَيۡنَٰكَ ٱلۡكَوۡثَرَ"],"bridge-of-lanterns":["يَوۡمَ تَرَى ٱلۡمُؤۡمِنِينَ وَٱلۡمُؤۡمِنَٰتِ يَسۡعَىٰ نُورُهُم بَيۡنَ أَيۡدِيهِمۡ وَبِأَيۡمَٰنِهِمۖ بُشۡرَىٰكُمُ ٱلۡيَوۡمَ جَنَّـٰتٌ تَجۡرِي مِن تَحۡتِهَا ٱلۡأَنۡهَٰرُ خَٰلِدِينَ فِيهَاۚ ذَٰلِكَ هُوَ ٱلۡفَوۡزُ ٱلۡعَظِيمُ"],"the-archway":["وَنَزَعۡنَا مَا فِي صُدُورِهِم مِّنۡ غِلٍّ إِخۡوَٰنًا عَلَىٰ سُرُرٍ مُّتَقَٰبِلِينَ"],home:["يَـٰٓأَيَّتُهَا ٱلنَّفۡسُ ٱلۡمُطۡمَئِنَّةُ","ٱرۡجِعِيٓ إِلَىٰ رَبِّكِ رَاضِيَةً مَّرۡضِيَّةً","فَٱدۡخُلِي فِي عِبَٰدِي","وَٱدۡخُلِي جَنَّتِي"]};var mr=new D;function Ln(n,e,t,i,s,a){let r=2*Math.PI*s/4,o=Math.max(a-2*s,0),l=Math.PI/4;mr.copy(e),mr[i]=0,mr.normalize();let u=.5*r/(r+o),c=1-mr.angleTo(n)/l;return Math.sign(mr[t])===1?c*u:o/(r+o)+u+u*(1-c)}var Pa=class extends _n{constructor(e=1,t=1,i=1,s=2,a=.1){if(s=s*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new D,l=new D,u=new D(e,t,i).divideScalar(2).subScalar(a),c=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,f=c.length/6,g=new D,y=.5/s;for(let m=0,p=0;m<c.length;m+=3,p+=2)switch(o.fromArray(c,m),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),c[m+0]=u.x*Math.sign(o.x)+l.x*a,c[m+1]=u.y*Math.sign(o.y)+l.y*a,c[m+2]=u.z*Math.sign(o.z)+l.z*a,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),h[p+0]=Ln(g,l,"z","y",a,i),h[p+1]=1-Ln(g,l,"y","z",a,t);break;case 1:g.set(-1,0,0),h[p+0]=1-Ln(g,l,"z","y",a,i),h[p+1]=1-Ln(g,l,"y","z",a,t);break;case 2:g.set(0,1,0),h[p+0]=1-Ln(g,l,"x","z",a,e),h[p+1]=Ln(g,l,"z","x",a,i);break;case 3:g.set(0,-1,0),h[p+0]=1-Ln(g,l,"x","z",a,e),h[p+1]=1-Ln(g,l,"z","x",a,i);break;case 4:g.set(0,0,1),h[p+0]=1-Ln(g,l,"x","y",a,e),h[p+1]=1-Ln(g,l,"y","x",a,t);break;case 5:g.set(0,0,-1),h[p+0]=Ln(g,l,"x","y",a,e),h[p+1]=1-Ln(g,l,"y","x",a,t);break}}};var rf=new Pa(1,1,1,1,.07),ww=new _n(1,1,1),Rc=new Map,vw=(n,e)=>{let t=n+(e?"e"+e:"");return Rc.has(t)||Rc.set(t,e?new Pn({color:n,fog:!1}):new Mn({color:n})),Rc.get(t)},z=(n,e,t,i,s,a,r,o)=>{let l=new Gt(i<.12||s<.12||a<.12?ww:rf,vw(r,o));return l.position.set(n,e,t),l.scale.set(i,s,a),l.castShadow=!o,l.receiveShadow=!o,l},Sn=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Yo=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Ta(n)})(),Ic=(n,e,t=.8)=>{let i=new Ms(new Ji({map:Yo,color:e,transparent:!0,opacity:t,depthWrite:!1,blending:da,fog:!1}));return i.scale.setScalar(n),i};function $t(n={}){let e=new Qe,t=new Qe;e.add(t);let{robe:i="#6b4a8a",trim:s="#e0b45c",hat:a="kufi",hatC:r="#f2e6cc",skin:o="#b98255",belt:l,size:u=1,staff:c,cloak:d}=n;t.add(z(0,.42,0,.52,.72,.38,i),z(0,.1,0,.6,.18,.46,i),z(0,.21,.005,.61,.05,.47,s)),l&&t.add(z(0,.5,0,.55,.09,.41,l)),d&&t.add(z(0,.45,-.21,.58,.78,.1,d));let h=new Qe,f=new Qe;h.position.set(-.33,.7,0),f.position.set(.33,.7,0);for(let y of[h,f])y.add(z(0,-.2,0,.16,.44,.2,i),z(0,-.45,0,.14,.13,.15,o));t.add(h,f);let g=new Qe;return g.position.y=.98,t.add(g),g.add(z(0,0,0,.42,.4,.38,o)),a==="kufi"&&g.add(z(0,.2,0,.45,.16,.41,r),z(0,.14,0,.47,.05,.43,s)),a==="turban"&&g.add(z(0,.2,0,.52,.16,.48,r),z(0,.32,0,.4,.12,.36,r)),a==="hijab"&&g.add(z(0,.13,-.03,.5,.26,.45,r),z(0,-.04,-.14,.52,.5,.2,r),z(-.23,-.06,.02,.08,.42,.36,r),z(.23,-.06,.02,.08,.42,.36,r),z(0,-.24,.05,.52,.14,.42,r)),a==="hood"&&g.add(z(0,.14,-.04,.52,.24,.48,r),z(0,-.02,-.18,.52,.46,.14,r),z(-.24,0,-.02,.07,.36,.42,r),z(.24,0,-.02,.07,.36,.42,r)),n.beard&&g.add(z(0,-.2,.1,.36,.2,.22,n.beard)),c&&f.add(z(.02,-.25,.14,.06,1.2,.06,"#7a5230")),e.scale.setScalar(u),e.userData={L:h,R:f,head:g,body:t,t:Math.random()*9,walk:0,sad:!!n.sad},e}function gr(n,e,t){let i=n.userData;i.t+=e*(t?9:1.6),i.walk+=((t?1:0)-i.walk)*Math.min(1,e*10);let s=Math.sin(i.t);i.L.rotation.x=s*.7*i.walk+(i.lift?-1.3:0),i.R.rotation.x=-s*.7*i.walk+(i.hold?-.9:i.lift?-1.3:0),i.body.position.y=Math.abs(Math.cos(i.t))*.06*i.walk,i.body.rotation.z=s*.03*i.walk,i.head.rotation.x+=((i.sad?.35:0)-i.head.rotation.x)*Math.min(1,e*3),t||(i.body.scale.y=1+s*.008)}function Cs(n=1,e=!0){let t=new Qe,i="#b98a3e";t.add(z(0,0,0,.26,.05,.26,i),z(0,.34,0,.26,.05,.26,i),z(0,.41,0,.14,.09,.14,i));for(let[o,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])t.add(z(o*.11,.17,l*.11,.03,.32,.03,i));let s=z(0,.17,0,.18,.26,.18,"#ffe3a0",1),a=z(0,.17,0,.18,.26,.18,"#394a5a"),r=Ic(1.5,"#ffc864",.7);return r.position.y=.18,t.add(s,a,r),t.scale.setScalar(n),t.userData.set=o=>{s.visible=r.visible=o,a.visible=!o},t.userData.set(e),t}function of(){let n=Cs(.9),e=t=>{let i=new Qe;return i.position.set(t*.14,.24,0),i.add(z(t*.16,.05,0,.3,.05,.2,"#fff2cf",1),z(t*.3,.09,0,.18,.04,.13,"#ffe3a0",1)),n.add(i),i};return n.userData.wings=[e(-1),e(1)],n}var $o=class{constructor(e){this.r=new xa({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=gc,this.scene=new Qi,this.cam=new Wt(34,1,.5,90),this.hemi=new ji("#8fa8d8","#2a2438",.7),this.moon=new es("#a9c0ff",.8),this.moon.castShadow=!0,this.moon.shadow.mapSize.set(1024,1024);let t=this.moon.shadow.camera;t.left=t.bottom=-13,t.right=t.top=13,t.far=50,this.moon.shadow.bias=-.002,this.moon.shadow.normalBias=.03,this.scene.add(this.hemi,this.moon,this.moon.target),this.pool=Array.from({length:5},()=>{let i=new As("#ffbf66",0,7,1.4);return this.scene.add(i),i}),this.lamp=new As("#ffb765",20,12,1.15),this.scene.add(this.lamp),this.halo=new Gt(new va(2,2),new Pn({map:Yo,color:"#ffb84d",transparent:!0,opacity:.32,depthWrite:!1,blending:da})),this.halo.rotation.x=-Math.PI/2,this.halo.position.y=.09,this.scene.add(this.halo),this.ray=new Aa,this.focus=new D,this.zoom=1,this.t=0,this.radius=5,this.radiusNow=5,this.sparks=[],this.root=new Qe,this.scene.add(this.root),this.hero=null,this.follow=null,this.shift=0,this.clear()}resize(e,t){this.w=e,this.h=t,this.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.dist=e/t<.8?21:e/t<1.2?18.5:16.5,this.cam.updateProjectionMatrix()}clear(){this.scene.remove(this.root),this.root.traverse(e=>{e.isInstancedMesh&&e.dispose()}),this.root=new Qe,this.scene.add(this.root),this.lights=[],this.mist={},this.anim=[],this.sparks=[],this.ents=[],this.water=null}build(e,t){this.clear(),this.th=t,this.H=e.length,this.W=Math.max(...e.map(h=>h.length)),this.map=e.map(h=>h.padEnd(this.W," ").split("")),this.pass=[],this.top=[],this.scene.fog=new _a(t.fog,this.dist+5,this.dist+26),this.hemi.color.set(t.amb[0]),this.hemi.groundColor.set(t.amb[1]),this.hemi.intensity=t.amb[2],this.moon.color.set(t.moon[0]),this.moon.intensity=t.moon[1];let i=[],s=[],a=[],r=(...h)=>i.push(h),o=(h,f,g,y=.06)=>{let m=new Le(h),p=1+(Sn(f,g)-.5)*2*y;return m.multiplyScalar(p)},l=(h,f)=>(this.map[f]||[])[h]??" ";for(let h=0;h<this.H;h++){this.pass.push([]);for(let f=0;f<this.W;f++){let g=l(f,h),y=Sn(f+3,h+9),m=!0;if(g===" "){this.pass[h].push(!1);continue}if(g==="~"){a.push([f,h]),r(f,-1.1,h,1,.8,1,o(t.deep||"#24506a",f,h)),this.pass[h].push(!1);continue}let p=g===","?t.path:g==="="?"#8a5f38":(f+h)%2?t.ground[0]:t.ground[1],w=g==="="?0:y*.05-.05;if(g==="="?r(f,-.06,h,.94,.12,1,o(p,f,h,.12)):(r(f,w-.5,h,1,1,1,o(p,f,h)),(l(f,h+1)===" "||l(f+1,h)===" "||l(f-1,h)===" ")&&(r(f,-1.5,h,.98,1,.98,o(t.under,f,h,.12)),y>.35&&r(f,-2.4,h,.8,1,.8,o(t.under,h,f,.16)))),g==="T"){m=!1;let v=.7+y*.5;r(f,v/2,h,.28,v,.28,o(t.trunk,f,h)),r(f,v+.35,h,1.05,.75,1.05,o(t.leaf,f,h,.14)),r(f+.08,v+.95,h-.04,.72,.6,.72,o(t.leaf,h,f,.2))}if(g==="P"){m=!1;let v=1.9+y*.6;for(let b=0;b<4;b++)r(f+b*.04,v*(b+.5)/4,h,.24-b*.02,v/4+.03,.24-b*.02,o(t.trunk,f+b,h,.1));for(let b=0;b<6;b++){let A=b*1.047+y*3;i.push([f+.14+Math.cos(A)*.48,v+.05,h+Math.sin(A)*.48,.95,.09,.28,o(t.leaf,f+b,h,.18),-A,-.35])}}if(g==="b"&&(m=!1,r(f,.25,h,.8,.55,.75,o(t.leaf,f,h,.2)),r(f+.15,.55,h+.05,.4,.3,.4,o(t.leaf,h,f,.25))),g==="#"){m=!1;let v=.7+y*1.1;r(f,v/2,h,.98,v,.98,o(t.rock,f,h,.1)),y>.5&&r(f+.1,v+.2,h,.6,.5,.6,o(t.rock,h,f,.14))}if(g==="f"||g==="."&&y>.93){let v=t.flower[Math.floor(y*97)%t.flower.length];for(let b=0;b<3;b++){let A=f+Sn(f+b,h)*.7-.35,C=h+Sn(h+b,f)*.7-.35;r(A,.1,C,.05,.2,.05,new Le("#4f8a45")),r(A,.22,C,.14,.1,.14,new Le(v))}}if(g==="s")for(let v=0;v<2;v++)r(f+Sn(f,v)*.6-.3,.08,h+Sn(h,v)*.6-.3,.26,.18,.22,o(t.rock,f,h+v));if(g==="F"){m=!1,r(f,.42,h,.14,.85,.14,o("#8a5f38",f,h));let v=l(f,h+1)==="F"||l(f,h-1)==="F",b=v?.07:1,A=v?1:.07;r(f,.55,h,b,.1,A,o("#9a6c42",f,h)),r(f,.28,h,b,.1,A,o("#9a6c42",f,h))}if(g==="H"||g==="K"){m=!1;let v=g==="K"?3:2;r(f,v/2,h,1,v,1,o(t.wall,f,h,.04)),r(f,v+.07,h,1.08,.16,1.08,o(t.roof,f,h,.06)),l(f,h+1)!==g&&l(f,h+1)!==" "&&(y>.6?(s.push([f,.62,h+.505,.46,1.1,.03,"#f3b04c"]),r(f,1.22,h+.52,.62,.1,.08,new Le(t.roof))):y>.22&&s.push([f,1.25,h+.505,.3,.42,.03,"#ffd484"]))}"123456".includes(g)&&(m=!1,(this.mist[g]||={cells:[],meshes:[],a:1}).cells.push([f,h])),g==="o"&&(m=!1),this.pass[h].push(m)}}let u=(h,f,g)=>{if(!h.length)return;let y=new Ma(rf,f,h.length),m=new It;return m.rotation.order="YXZ",h.forEach((p,w)=>{m.position.set(p[0],p[1],p[2]),m.rotation.set(0,p[7]||0,p[8]||0),m.scale.set(p[3],p[4],p[5]),m.updateMatrix(),y.setMatrixAt(w,m.matrix),y.setColorAt(w,p[6].isColor?p[6]:new Le(p[6]))}),y.castShadow=y.receiveShadow=g,y.frustumCulled=!1,this.root.add(y),y};u(i,new Mn({color:"#fff"}),!0),u(s,new Pn({color:"#fff"}),!1),a.length&&(this.water=u(a.map(([h,f])=>[h,-.3,f,1.001,.2,1.001,new Le(t.water||"#3f8fb0").multiplyScalar(.9+Sn(h,f)*.2)]),new Mn({color:"#fff",transparent:!0,opacity:.85}),!1),this.water.receiveShadow=!0);for(let h of Object.values(this.mist))for(let[f,g]of h.cells)for(let y=0;y<3;y++){let m=new Ms(new Ji({map:Yo,color:t.mist||"#1b2a44",transparent:!0,opacity:.85,depthWrite:!1,fog:!1}));m.position.set(f+Sn(f,y)-.5,.4+y*.45,g+Sn(g,y)-.5),m.scale.setScalar(2+Sn(f+y,g)),this.root.add(m),h.meshes.push(m)}let c=46,d=new Float32Array(c*3);for(let h=0;h<c;h++)d[h*3]=Sn(h,1)*this.W,d[h*3+1]=.5+Sn(h,2)*2.4,d[h*3+2]=Sn(h,3)*this.H;this.flies=new Sa(new sn().setAttribute("position",new qt(d,3)),new Ss({map:Yo,color:"#ffd98a",size:.2,transparent:!0,depthWrite:!1,blending:da})),this.root.add(this.flies)}put(e,t,i,s=0,a=0){return e.position.set(t,s,i),e.rotation.y=a,this.root.add(e),e}solid(e,t,i=!1){this.pass[t]?.[e]!==void 0&&(this.pass[t][e]=i)}light(e,t,i,s="#ffbf66",a=9,r=6){let o={p:new D(e,t,i),c:s,i:a,d:r,on:!0};return this.lights.push(o),o}clearMist(e){let t=this.mist[e];!t||t.off||(t.off=!0,t.cells.forEach(([i,s])=>this.solid(i,s,!0)))}lampPost(e,t,i=!1){let s=new Qe;s.add(z(0,.7,0,.13,1.4,.13,"#6b4a2c"),z(0,.08,0,.4,.16,.4,"#6f6a78"),z(.16,1.4,0,.42,.08,.08,"#6b4a2c"));let a=Cs(.95,i);a.position.set(.3,.92,0),s.add(a),this.put(s,e,t),this.solid(e,t);let r=this.light(e+.3,1.2,t);return r.on=i,s.userData.set=o=>{a.userData.set(o),r.on=o,o&&this.burst(e+.3,1.1,t)},s.userData.lit=a,s}campfire(e,t){let i=new Qe;for(let o=0;o<7;o++){let l=o*.9;i.add(z(Math.cos(l)*.42,.08,Math.sin(l)*.42,.22,.18,.2,"#6c6674"))}i.add(z(0,.1,0,.6,.12,.14,"#6b4526"),z(0,.14,0,.14,.12,.6,"#5c3a1f"));let s=new Qe;s.add(z(0,.32,0,.26,.4,.26,"#ff9a3c",1),z(.03,.44,.02,.15,.42,.15,"#ffd36b",1),z(-.1,.25,.08,.13,.26,.13,"#ff7a2c",1));let a=Ic(3.4,"#ff9a3c",.55);a.position.y=.4,s.add(a),i.add(s),s.visible=!1,this.put(i,e,t),this.solid(e,t);let r=this.light(e,1,t,"#ff9d4a",9,9);return r.on=!1,i.userData.set=o=>{s.visible=o,r.on=o},this.anim.push(o=>{s.visible&&(s.scale.set(1+Math.sin(o*9)*.06,1+Math.sin(o*13)*.14,1),r.i=9+Math.sin(o*11)*1.5)}),i}burst(e,t,i,s=14,a="#ffd98a"){for(let r=0;r<s;r++){let o=Ic(.22,a,1);o.position.set(e,t,i),this.root.add(o),this.sparks.push({s:o,v:new D(Math.random()-.5,Math.random()*1.2+.3,Math.random()-.5).multiplyScalar(2.4),l:1})}}free(e,t){return!!this.pass[t]?.[e]}path(e,t,i=0){let s=[Math.round(e.x),Math.round(e.z)],a=(d,h)=>d+h*100,r=new Map([[a(...s),null]]),o=[s],l=null,u=1e9;for(;o.length;){let[d,h]=o.shift(),f=Math.hypot(d-t.x,h-t.z);if(f<u-1e-6&&(u=f,l=[d,h]),f<=i+.01){l=[d,h];break}for(let[g,y]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let m=d+g,p=h+y;!this.free(m,p)||r.has(a(m,p))||g&&y&&!(this.free(d+g,h)&&this.free(d,h+y))||(r.set(a(m,p),[d,h]),o.push([m,p]))}}let c=[];for(let d=l;d;d=r.get(a(...d)))c.unshift({x:d[0],z:d[1]});return c.shift(),{cells:c,dist:u}}pick(e,t){this.ray.setFromCamera(new He(e/this.w*2-1,-(t/this.h)*2+1),this.cam);let i=new D;return this.ray.ray.intersectPlane(new Wn(new D(0,1,0),0),i)?i:null}project(e,t,i){let s=new D(e,t,i).project(this.cam);return{x:(s.x+1)/2*this.w,y:(1-s.y)/2*this.h,on:s.z<1&&Math.abs(s.x)<1.05&&Math.abs(s.y)<1.05}}edge(e){if(this.zoom<1)return e;let t=Math.min(this.W/2,.306*this.dist*(this.w/this.h)*.62);return Math.max(t-.5,Math.min(this.W-t-1.5,e))}snap(){this.follow&&(this.focus.x=this.edge(this.follow.x),this.focus.z=this.follow.z)}tick(e){this.t+=e;let t=this.t,i=this.follow;if(i){let o=Math.min(1,e*3.2);this.focus.x+=(this.edge(i.x)-this.focus.x)*o,this.focus.z+=(i.z-this.focus.z)*o}let s=this.dist*this.zoom,a=.78;this.cam.position.set(this.focus.x,s*Math.sin(a),this.focus.z+s*Math.cos(a)),this.cam.lookAt(this.focus.x,.4-this.shift,this.focus.z);{let o=this.th?.sun||[-7,15,5];this.moon.position.set(this.focus.x+o[0],o[1],this.focus.z+o[2])}if(this.moon.target.position.set(this.focus.x,0,this.focus.z),this.radiusNow+=(this.radius-this.radiusNow)*Math.min(1,e*1.6),this.hero){let o=this.hero.position,l=this.radiusNow,u=1+Math.sin(t*7)*.015;this.lamp.position.set(o.x+.25,2.5,o.z+.7),this.lamp.intensity=(13+l*2.6)*u*(this.th.lampK??1),this.lamp.distance=l*2,this.halo.position.x=o.x,this.halo.position.z=o.z,this.halo.scale.setScalar(l*u),this.halo.material.opacity=.24*(this.th.lampK??1)}let r=this.lights.filter(o=>o.on).sort((o,l)=>o.p.distanceToSquared(this.focus)-l.p.distanceToSquared(this.focus));this.pool.forEach((o,l)=>{let u=r[l];o.intensity=u?u.i:0,u&&(o.position.copy(u.p),o.color.set(u.c),o.distance=u.d)});for(let o of Object.values(this.mist))o.off&&o.a>0?(o.a=Math.max(0,o.a-e*.9),o.meshes.forEach(l=>{l.material.opacity=.85*o.a,l.position.y+=e,o.a||(l.visible=!1)})):o.off||o.meshes.forEach((l,u)=>{l.material.rotation=Math.sin(t*.3+u)*.5});for(let o of this.sparks)o.l-=e*.9,o.v.y-=e*1.4,o.s.position.addScaledVector(o.v,e),o.s.material.opacity=Math.max(0,o.l),o.l<=0&&this.root.remove(o.s);this.sparks=this.sparks.filter(o=>o.l>0),this.water&&(this.water.position.y=Math.sin(t*1.1)*.035),this.flies&&(this.flies.position.y=Math.sin(t*.7)*.15,this.flies.material.opacity=.45+Math.sin(t*1.7)*.25);for(let o of this.anim)o(t,e);this.r.render(this.scene,this.cam)}};var bw={ground:["#5d7d54","#577650"],path:"#b8996b",under:"#5a4636",rock:"#6f6c80",leaf:"#3f7a4c",trunk:"#6b4a30",wall:"#d8c3a0",roof:"#2f8f86",water:"#3f8fb0",flower:["#f2c9d6","#ffe08a","#cfe0ff"],sky:["#070b20","#20305e"],fog:"#141d3c",amb:["#8fa4e0","#2b2440",.85],moon:["#aebfff",.95],mist:"#18233f"},xw=n=>({...bw,...n}),Yn=(n,e)=>{let t={},i=n.map((s,a)=>[...s].map((r,o)=>r==="@"||r==="%"||/[a-z]/.test(r)&&!"bfs".includes(r)?(t[r]=[o,a],s[o-1]===","||s[o+1]===","?",":s[o-1]==="="?"=":"."):r).join(""));if(t["%"]){let[s,a]=t["%"];for(let r=a+1;r<=a+3;r++)i[r]&&(i[r]=[...i[r]].map((o,l)=>Math.abs(l-s)<3&&"TPb#H".includes(o)?".":o).join(""))}return{map:i,marks:t,start:t["@"],fire:t["%"],...e,theme:xw(e.theme||{})}},Ft=(...n)=>{let e=new Qe;return n.forEach(t=>e.add(t)),e},kc=(n,e)=>new Promise(t=>{let i=performance.now(),s=0,a=()=>{let r=Math.min(1,(performance.now()-i)/n);e(r<.5?2*r*r:1-(-2*r+2)**2/2),r<1?setTimeout(a,16):s++||t()};a()}),_w=(n,e,t)=>{let i=Ft(z(0,.4,0,1.7,.8,.8,"#8a5f38"),z(0,.84,0,1.85,.08,.95,"#a8784a"));for(let s of[-.85,.85])i.add(z(s,.95,-.35,.09,1.9,.09,"#6b4a2c"));for(let s=0;s<6;s++){let a=z(-.83+s*.333,1.95,.02,.34,.07,1.25,s%2?n:e);a.rotation.x=.22,i.add(a)}return t.forEach((s,a)=>i.add(z(-.6+a*.4,.98,a%2*.2-.05,.28,.2,.28,s))),i},lf=n=>{let e=new Qe;for(let t=0;t<5;t++)e.add(z(0,.16+t*.3,0,1.9-t*.36,.32,1.5-t*.24,t%2?n:"#e9dcc0"));return e.add(z(0,.42,.72,.44,.82,.12,"#3a2c3a")),e},Mw=(n="#c8764a",e=1)=>{let t=Ft(z(0,.2,0,.34,.4,.34,n),z(0,.44,0,.2,.12,.2,n),z(0,.52,0,.27,.06,.27,"#e0a070"));return t.scale.setScalar(e),t},Sw=(n,e)=>Ft(z(0,.2,0,.5,.36,.38,n),z(0,.41,0,.54,.09,.42,e),z(0,.3,.2,.1,.12,.05,"#f0c860")),hf=()=>Ft(z(0,.18,0,.3,.34,.2,"#8a5a34"),z(0,.4,0,.12,.12,.12,"#6b4426")),Tw=(n="#f0ece4")=>Ft(z(0,.2,0,.24,.26,.46,n),z(0,.4,.24,.24,.22,.2,n),z(-.07,.54,.24,.07,.1,.06,n),z(.07,.54,.24,.07,.1,.06,n),z(0,.4,-.27,.07,.36,.07,n)),cf=()=>{let n=new Qe;for(let e=0;e<8;e++){let t=e*.785,i=z(Math.cos(t)*.5,.25,Math.sin(t)*.5,.36,.5,.3,"#8d8798");i.rotation.y=-t,n.add(i)}return n.add(z(0,.3,0,.7,.1,.7,"#2d6f93"),z(-.55,.9,0,.1,1.5,.1,"#6b4a2c"),z(.55,.9,0,.1,1.5,.1,"#6b4a2c"),z(0,1.68,0,1.5,.12,.9,"#2f8f86")),n},rt={gran:{robe:"#7a5a8e",hat:"hijab",hatC:"#e9dcc6",skin:"#a87048",size:.92},zayd:{robe:"#c8773a",hat:"kufi",hatC:"#f2e6cc",skin:"#8a5a38",size:.7,sad:!0},safiya:{robe:"#2d5f8a",hat:"hijab",hatC:"#c94f5d",skin:"#c08a5e",cloak:"#234a6c"},mother:{robe:"#5b8a6a",hat:"hijab",hatC:"#f0d9a8",skin:"#9c6640"},healer:{robe:"#e8e0cc",hat:"turban",hatC:"#f6f0e0",skin:"#7d4d2d",beard:"#d8d4cc",staff:!0},layla:{robe:"#d0688a",hat:"hijab",hatC:"#fbe3c0",skin:"#c98f5f",size:.76},pusher:{robe:"#8a2f3a",hat:"turban",hatC:"#e0b45c",skin:"#b98255",beard:"#3a2a20",belt:"#e0b45c"},ferry:{robe:"#3a5a78",hat:"kufi",hatC:"#2a3e52",skin:"#8a5a38",beard:"#8a8580"},yasin:{robe:"#4f7a4a",hat:"kufi",hatC:"#fff3d8",skin:"#a56c42",beard:"#40301f"},umm:{robe:"#a8648a",hat:"hijab",hatC:"#dfe8f4",skin:"#a56c42"},keeper:{robe:"#6a5a3a",hat:"turban",hatC:"#d8c08a",skin:"#7d4d2d",beard:"#e6e2da",staff:!0,size:.96},umar:{robe:"#2f8f86",hat:"kufi",hatC:"#fff3d8",skin:"#c98f5f",beard:"#5a4028",belt:"#e0b45c"},jabir:{robe:"#6a4a7a",hat:"turban",hatC:"#c8b8e0",skin:"#a87048",beard:"#2c2220"},saeed:{robe:"#7d6a52",hat:"turban",hatC:"#efe6d2",skin:"#8a5a38",beard:"#eceae4",staff:!0,size:.95},tariq:{robe:"#3f7fae",hat:"kufi",hatC:"#fff3d8",skin:"#8a5a38",size:.78},salim:{robe:"#b0803a",hat:"kufi",hatC:"#fff3d8",skin:"#b98255",beard:"#3a2a20"},haris:{robe:"#4a6aa0",hat:"turban",hatC:"#e8d8b8",skin:"#7d4d2d",beard:"#201814"},trav:n=>({robe:["#7a5a8e","#b5653a","#4f7a4a","#3f7fae","#a8648a","#8a7a3a","#5a6a8a"][n%7],hat:["hijab","turban","kufi"][n%3],hatC:["#efe2c4","#e6c27a","#fff3d8"][n%3],skin:["#7d4d2d","#c98f5f","#a56c42","#e0b083"][n%4],size:.85+n*7%4*.05,sad:!0})},La={water:["Water",1],bread:["Bread",1],blanket:["Blanket",1],herbs:["Herbs",1],mirror:["Mirror",1],gold:["Gold chest",4]},Da=(n,e)=>n.S.bag.includes(e),ts={title:Yn(["      TT.....................   ","    T.........T.......T.......  ","   T..b.....................T   ","    ....,,,,,,.......,,,,,,...  ","  @,,,,,,....,,,,,,,,,....,,,,  ","   ..f......T......f........... ","    ......b......T......b....   ","       ..............f....      "],{theme:{sky:["#0a1030","#e08a5a"],fog:"#3a3458",amb:["#a0a4e0","#4a3048",.95],moon:["#ffc9a0",.9]},dress(n,{person:e,lanternMesh:t,noorMesh:i,block:s}){let a=e({robe:"#1f9e94",hat:"hood",hatC:"#167a72",skin:"#a56c42",belt:"#7a5230",cloak:"#145f59"}),r=t(.8),o=i();r.position.set(0,-.86,.05),a.userData.R.add(r),a.userData.R.rotation.x=-.9,n.put(a,15.4,5.1,0,.75),n.put(o,13.9,5,1.4),n.hero=a,n.zoom=.92,n.shift=0,n.follow=n.w/n.h<.8?{x:14.8,z:2.4}:{x:13.2,z:3.2},n.snap(),n.lampPost(19,5,!0),n.lampPost(24,3,!1),n.anim.push(l=>{o.position.y=1.4+Math.sin(l*2)*.12,o.userData.wings.forEach((u,c)=>u.rotation.z=(c?-1:1)*(Math.sin(l*13)*.35-.1))})}}),"before-dawn":Yn(["   TTTTTTTTTTTTTTTT         ","  T.HHH..HHHH..HHH.T   TTT  ","  T.HHH..HHHH..HHH.T  T...T ","  T..a..w..d....e..F  ....T ","  T,,,,,,,,,,,,,,,,F.f..... ","  T.n.,.x.,...p.,,,1,,,,,%. ","  Tb..,...,.~~..,..F....b.. ","  T.j.,...,.~~.z,..F ..f.T  ","  T...,,,,@,,,,,,..F  ...   ","   b.f...b...f..b.TF        "],{hints:{water:"Water, bread, something warm, something for a hurt. A road asks for small things. If you change your mind, tap the bag to put a thing back."},async play(n){let{flags:e,S:t}=n,i=this.marks,s={};t.bag=[];let a=()=>t.bag.reduce((h,f)=>h+La[f][1],0);n.W.lampPost(8,4,!0),n.W.put(cf(),11.5,6.5);let r=()=>{let h=document.querySelector("#bag");h.hidden=!1,h.textContent="";let f=0;for(let g of t.bag){let y=document.createElement("button");y.className="slot full",y.style.flexGrow=La[g][1],y.textContent=La[g][0],y.title="Put it back",y.onclick=()=>{n.busyNow?.()||(t.bag=t.bag.filter(m=>m!==g),s[g](),n.soft(),r())},h.append(y),f+=La[g][1]}for(;f<4;f++){let g=document.createElement("span");g.className="slot",h.append(g)}},o=(h,f,g)=>{let[y,m]=i[f],p=n.add({id:h,x:y,z:m,mesh:g,name:La[h][0],act:"Pack",y:1.1,solid:!1,use:async()=>{if(a()+La[h][1]>4)return n.toast(h==="gold"?"The chest needs the whole bag":"The bag is full. Tap something in it to put it back.");t.bag.push(h),g.visible=!1,p.on=!1,n.burst(y,m,.6),n.chime(),r()}});s[h]=()=>{g.visible=!0,p.on=!0}};o("water","w",hf()),o("bread","d",Ft(z(0,.12,0,.5,.14,.4,"#c98a45"),z(.04,.24,0,.42,.12,.34,"#dba05a"))),o("blanket","e",Ft(z(0,.12,0,.6,.2,.42,"#a83f4a"),z(0,.26,0,.56,.1,.4,"#e0b45c"))),o("herbs","n",Ft(z(0,.12,0,.3,.24,.22,"#e8dcc0"),z(0,.32,0,.24,.2,.16,"#5f9a50"))),o("mirror","j",Ft(z(0,.3,0,.36,.5,.06,"#e0b45c"),z(0,.31,.03,.27,.38,.04,"#cfe6f0"))),o("gold","x",Sw("#8a5a30","#b98a3e"));let l=0,u=0,c=0;for(n.folk("gran","Grandmother",...i.a,rt.gran,async()=>{if(l)return n.say("Grandmother","Go in peace, my heart. I will follow by the caravan road.");await n.say("Grandmother","So it is tonight. Did you think you could leave without a hug?"),await n.choose("You","Grandmother is holding your hands.",["Forgive me for anything I did wrong","Please make dua for me"]),await n.say("Grandmother","Always. When the road is dark, do one good thing. Then do the next one."),l=1,n.brighter()}),n.folk("zayd","Zayd",...i.z,rt.zayd,async(h,f)=>{if(u)return n.say("Zayd","Bring me back a story!");await n.say("Zayd","You stepped on my kite yesterday. You laughed."),await n.choose("You","Zayd is looking at the ground.",["It was only a kite","I am sorry. I should not have laughed."])===0&&(f.mesh.userData.sad=!0,await n.say("Zayd","I made it with my father."),await n.choose("You","He made it with his father.",["I am sorry, Zayd. Will you let me fix it?"])),f.mesh.userData.sad=!1,await n.say("Zayd","The stick only came loose. Look, it flies! Go on, before the stars leave."),u=1,n.brighter()}),n.folk("safiya","A traveler",...i.p,rt.safiya,async()=>{if(c)return n.say("Safiya","I will look for you at the great bridge.");await n.say("Safiya","Peace be upon you. I must run ahead tonight, and this is too precious to run with. Will you keep it for me?"),await n.choose("You","A small box, tied with string. It is heavier than it looks.",["I will keep it safe","Where will I find you?"]),await n.say("Safiya","At the great bridge, if Allah wills. You did not ask what is inside. I noticed that."),c=1,e.box=!0,n.brighter()}),await n.noorSays("Peace be upon you, traveler. I am Noor. The road home is long, and tonight it is dark."),await n.noorSays("My light is small. It grows when somebody is kind. Tap the ground to walk, and tap whatever has a golden light above it."),r();a()<4;){let h=a();if(n.goal("Pack four things for the road",["water","bread","blanket","herbs","mirror"].find(f=>!Da(n,f))),await n.until(()=>a()!==h),n.dead())return}let d=()=>l?u?c?null:["Someone is waiting near the gate","safiya"]:["Make things right with Zayd","zayd"]:["Say goodbye to Grandmother","gran"];for(let h;h=d();)if(n.goal(...h),await n.until(()=>d()?.[1]!==h[1]),n.dead())return;a()<4&&(n.goal("Fill the last place in the bag","bread"),await n.until(()=>a()>=4)),document.querySelector("#bag").hidden=!0,Da(n,"gold")&&(await n.choose("Noor","The chest fills the whole bag. There is no room for water.",["Leave the chest here","Take it anyway"])===0?(t.bag=["water","bread","blanket","herbs"],s.gold(),n.off("gold")):await n.noorSays("Then we will have to ask people for what we need. That is allowed too.")),Da(n,"water")||(await n.say("Zayd","Wait! You forgot water! Take mine."),t.bag.push("water")),n.light("1"),await n.noorSays("Look. The mist by the gate is letting us through.")}}),"white-plain":Yn(["   ..................     ...  ","  ....................  .....  ","  ...a.........i......  ..%... "," @,,,.jc.,,,,,,l,,,,,,,1,,,... ","  .w.d..n............. ......  ","  ........e...........  .....  ","  .........k.m........   ..    ","  ........h.g.........         ","   ..s............s..          "],{theme:{ground:["#efe6d4","#e6dcc8"],path:"#d9c7a4",under:"#a88f70",rock:"#c8b8a0",sky:["#5fa8d8","#fbe3b0"],stars:0,fog:"#f4e2bc",amb:["#fff6e0","#e0c090",1.5],moon:["#fff0c8",2.6],sun:[-1.5,18,2],lampK:.12,flower:["#d8c8a8"],mist:"#fff2d6"},hints:{wagon:"The cloths are in the wagon. One cloth covers one step in every direction around its pole.",poles:"Put a cloth between three people, not beside one. If a cloth covers only one, try another pole."},async play(n){let e=this.marks,t=n.W,i=[..."acdeghi"],s=["Old woman","Shepherd","Boy","Weaver","Porter","Girl","Teacher"],a=["Shade! May Allah shade you.","I thought nobody had seen me.","It's like a tiny house!","My hands had stopped working from the heat.","I can put my load down now.","Can I stay under here a while?","I was alone over here. You came anyway."],r=3,o={},l=new Set,u=Ft(z(0,.45,0,1.2,.4,.8,"#8a5f38"),z(-.35,.25,.42,.4,.4,.1,"#5c3f26"),z(.35,.25,.42,.4,.4,.1,"#5c3f26")),c=[0,1,2].map(m=>{let p=z(-.36+m*.36,.76,0,.26,.26,.7,["#c94f5d","#2f8f86","#e0a43c"][m]);return u.add(p),p}),d=m=>z(0,0,0,1.1,.24,.24,m),h=["#c94f5d","#2f8f86","#e0a43c"],f=[0,1,2],g=null,y=()=>{let m=new Set;for(let p of Object.values(o))p.cloth&&i.forEach((w,v)=>{Math.abs(e[w][0]-p.x)<=1&&Math.abs(e[w][1]-p.z)<=1&&m.add(v)});for(let p of m)l.has(p)||(l.add(p),t.burst(e[i[p]][0],1.2,e[i[p]][1]),n.ents.get("p"+p).mesh.userData.sad=!1);for(let p of[...l])m.has(p)||(l.delete(p),n.ents.get("p"+p).mesh.userData.sad=!0);m.size&&n.toast(m.size===7?"Everyone has shade":`${m.size} of 7 have shade`)};n.add({id:"wagon",x:e.w[0],z:e.w[1],mesh:u,name:"Wagon of cloth",act:"Take a cloth",r:1.3,use:async()=>{if(g!=null)return n.toast("Your hands are full. Hang this one first.");if(!f.length)return n.toast("The wagon is empty. Take a cloth back from a pole.");g=f.shift(),c[g].visible=!1,n.carry(d(h[g]))}});for(let m of"jklmn"){let[p,w]=e[m],v=o[m]={x:p,z:w,cloth:null},b=n.add({id:"pole"+m,x:p,z:w,mesh:Ft(z(0,.95,0,.12,1.9,.12,"#7a5230"),z(0,.06,0,.36,.12,.36,"#b0a088")),name:"Pole",act:"Hang the cloth",y:2.2,use:async()=>{if(v.cloth){if(g!=null)return n.toast("This pole already has a cloth");t.root.remove(v.cloth.m),g=v.cloth.c,v.cloth=null,n.carry(d(h[g])),b.act="Hang the cloth",n.soft(),y();return}if(g==null)return n.toast("Take a cloth from the wagon first");let A=g,C=Ft(z(0,1.92,0,3,.07,3,h[A]),z(0,1.97,0,2.2,.04,2.2,"#fff3d8"));C.children.forEach(T=>{T.material=T.material.clone(),T.material.transparent=!0,T.material.opacity=.74}),t.put(C,p,w),v.cloth={m:C,c:A},g=null,n.carry(null),b.act="Take the cloth down",n.chime(),y()}})}i.forEach((m,p)=>n.folk("p"+p,s[p],...e[m],rt.trav(p),async()=>l.has(p)?n.say(s[p],a[p]):p===0&&Da(n,"water")&&!n.flags.shared?(n.flags.shared=1,await n.say(s[0],"Is that water? I have not asked anyone. I did not want to trouble them."),await n.noorSays("You pour her half of yours. The bag feels lighter, and so do you."),n.brighter()):n.say(s[p],["The sun is standing right on my head.","I keep walking around my own shadow.","Is there any shade? Anywhere?","I can not go one step more.","I will rest when I find a tree. There are no trees.","My feet are hot.","Look after the others first."][p]))),await n.noorSays("The White Plain. Nothing grows here, so there is nowhere to hide from the sun."),await n.noorSays("Seven travelers, and only three cloths. Nobody should be left out."),n.goal("Take a cloth from the wagon","wagon"),await n.until(()=>g!=null||r<3||Object.values(o).some(m=>m.cloth)),n.goal("Hang three cloths so that all seven have shade",null),n.want="poles",await n.until(()=>l.size===7),await n.wait(500),n.brighter(1),n.light("1"),await n.say("Teacher","We will sleep now, and walk when it is cool. Go on. You gave us the whole afternoon.")}}),"long-wait":Yn(["TTT.TT...T..~~~~~~..T.TTT.T ","T..........,~~~~~~,......T  ","T.f.a...c..,~~~~~~,.f......  ","...........,=~~~~=,,,,,..... ","@,,,,,,,,,,g=~~~~=,.....%... ","....d...e..,~~~~~~,..f....T  "," ......f...,~~~~~~,......T   "," ...b....b..~~~~~~..b..T.T   "],{theme:{sky:["#241c4a","#d0718a"],fog:"#5a3f68",amb:["#d0a8d8","#4a3450",1.05],moon:["#ffb8a0",1.1],ground:["#6f8a58","#688252"],water:"#7a78b8",deep:"#3a3a70",mist:"#4a3862"},async play(n){let e=this.marks,t=new Set,i=n.W,s=Ft(z(0,-.02,0,1.9,.26,1.1,"#7a4f2c"),z(-1,.14,0,.3,.36,.8,"#8a5c34"),z(1,.14,0,.3,.36,.8,"#8a5c34"),z(0,.2,.55,1.9,.2,.1,"#9a6a3e"),z(0,.2,-.55,1.9,.2,.1,"#9a6a3e"));i.put(s,13.4,3.5);let a=(d,h)=>{let f=s.position.x;return kc(2600,g=>{s.position.x=f+(d-f)*g,s.position.y=Math.sin(i.t*3)*.04,h.forEach((y,m)=>{y.position.set(s.position.x-.4+m*.75,.12,3.5)})})},r=0;n.folk("mother","Mother with a child",...e.a,{...rt.mother,sad:!0},async()=>{t.add("mother"),await n.say("Mother",Da(n,"blanket")&&!n.flags.warm?"She is burning with fever, and she is shivering. I asked once. He did not hear me.":"She has a fever, and it is getting worse. I asked once. He did not hear me."),Da(n,"blanket")&&!n.flags.warm&&(n.flags.warm=1,await n.noorSays("You wrap your blanket around the little one."),n.brighter())}),n.ents.get("mother").mesh.add((()=>{let d=$t({robe:"#e6c27a",hat:"hijab",hatC:"#f6ead0",skin:"#9c6640",size:.5});return d.position.set(.42,.1,.1),d})()),n.folk("healer","Old man",...e.c,{...rt.healer,sad:!0},async()=>{let d=!t.has("healer");t.add("healer"),d&&(await n.say("Old man","Me? Oh, it is nothing. I am used to standing."),await n.choose("You","He is holding a bag that smells of mint.",["What is in your bag?","I have time. Tell me."])),await n.say("Old man","They call me Luqman. I am a healer, and there is fever in the village on the other side. I do not like to shout, so I wait.")}),n.folk("layla","Girl",...e.d,rt.layla,async()=>{t.add("layla"),await n.say("Layla","I'm going to my aunt. Tomorrow is fine for me, really. I like the frogs.")}),n.folk("pusher","Cloth merchant",...e.e,rt.pusher,async()=>{t.add("pusher"),await n.say("Merchant","Out of my way, child! I am next. My cloth sells for less every hour I stand here."),n.flags.pushed=1,await n.noorSays("He pushed past you. You are not hurt, only surprised.")}),n.folk("ferry","Ferryman",...e.g,{...rt.ferry,ry:-1.4},async()=>{if(r)return;if(t.size<4)return n.say("Ferryman",t.size?"I hear only shouting. If someone knows what these people need, let them tell me.":"Everybody talks at once. The loudest goes first. That is how it always is.");for(;;){let h=await n.choose("Ferryman","You listened to them all? Good. I have two seats before dark. Who cannot wait?",["The merchant with the cloth","The mother with the sick child","The girl going to her aunt"]);if(h===1)break;await n.say("Ferryman",h?"She told you herself that tomorrow is fine.":"He loses a little money. Is that the worst thing here?")}for(;;){let h=await n.choose("Ferryman","The child, of course. And the second seat?",["The merchant. He is the loudest.","Me","The old man. He is a healer, and he was too shy to say so."]);if(h===2)break;await n.say("Ferryman",h?"You? You may. But look at the old man's bag first.":"Loud is not the same as in need.")}await n.say("Ferryman","A healer, and he stood there all day! Come, grandfather. Come, sister.");let d=await n.choose("Ferryman","That leaves no seat for you.",["I can wait","Could I row?"]);await n.say("Ferryman",d?"Ha! Then row. It is hard work.":"Wait? No. Someone who speaks for others should not be left on the shore. Take the oar."),r=1}),await n.noorSays("The ferry. Look how many people are waiting, and how tired they are."),await n.noorSays("Listen to each of them. Some people never ask twice.");let o=[["mother","Mother"],["healer","Old man"],["layla","Girl"],["pusher","Merchant"]],l=()=>o.find(([d])=>!t.has(d));for(let d;d=l();){n.goal(`Listen to everyone who is waiting (${t.size} of 4)`,d[0]);let h=t.size;if(await n.until(()=>t.size>h&&!n.busyNow()),n.dead())return}n.goal("Speak to the ferryman for them","ferry"),await n.until(()=>r),n.goal("Crossing the river",null),n.brighter(1);for(let d of["mother","healer"])n.off(d),n.ents.get(d).mesh.rotation.y=1.57;n.off("ferry");let u=n.ents.get("mother").mesh,c=n.ents.get("healer").mesh;n.hero.rotation.y=1.57,await n.scene(()=>a(16.6,[u,c,n.hero])),u.position.set(19,0,2),c.position.set(20,0,5),n.ents.get("mother").x=19,n.ents.get("mother").z=2,n.ents.get("healer").x=20,n.ents.get("healer").z=5,u.userData.sad=c.userData.sad=!1,n.place(18,4),n.W.solid(17,3),n.W.solid(17,4),await n.say("Old man","Come, sister, bring her here. She will be well, if Allah wills. You spoke for me when I did not. I will not forget it.")}}),"blotted-page":Yn(["TTTTTTTTTTTTTTTTTTTTTTTTTT","T.HHH.....~~.....HHHH...T ","T.HHH..f..~~..f..HHHH..f. ","T...a.....~~.......c....  ","T@,,,,,,,,==,,,,,,,,,,... "," ..f..b...~~...b...f.,%.T "," .........~~..........  T ","  ...b..f.~~.f......b..   "],{theme:{sky:["#0a1430","#26506a"],fog:"#14304a",amb:["#8ab4d8","#243048",.85],ground:["#4f7a56","#497250"],leaf:"#2f6a4c",roof:"#a8553f",mist:"#16324a"},async play(n){let e=this.marks,t=n.W,i=0;t.lampPost(6,3,!0),t.lampPost(16,3,!0);let s=()=>z(0,0,0,.44,.04,.32,"#fbf3dc");n.folk("yasin","Yasin",...e.a,rt.yasin,async()=>{if(i===0){await n.say("Yasin","Peace be upon you! My arm is broken, and my sister across the stream is waiting for news. I wrote with the wrong hand. It took all day."),await n.say("Yasin","Would you carry this letter to her? She has worried for weeks."),n.carry(s()),i=1;return}if(i===3){await n.choose("You","He sees the wet page in your hand.",["I let it fall in the water. I am sorry.","It was my fault. Can we write it again?"]),await n.say("Yasin","All day it took me."),await n.say("Yasin","But you walked back to say so. Sit. Help me write it once more. I remember every line."),await n.panel.letter(),n.carry(s()),i=4,n.brighter(1);return}return n.say("Yasin",i<3?"The house with the red roof, past the stones.":"Go, go! She is waiting.")}),n.folk("umm","Yasin's sister",...e.c,{...rt.umm,sad:!0},async(r,o)=>{if(i===2){await n.say("Sister","From Yasin! Let me see. The baby came on... on... and she is... I cannot read it. Is she well? Is she not well?"),await n.choose("You","Her hands are shaking.",["The blot is my fault. I dropped it, and then I hid it.","I should have told you. I will go back and make it right."]),await n.say("Sister","Then please go quickly. Not knowing is worse than anything."),i=3;return}if(i===4){await n.say("Sister","The baby came on Friday, and she is well! Amina! They named her Amina!"),o.mesh.userData.sad=!1,n.carry(null),await n.say("Sister","Yasin writes that you came back to tell him. That is a harder walk than any road."),i=5,n.brighter(1);return}return n.say("Sister",i===5?"I am packing already!":"Is there any word from my brother?")}),await n.noorSays("Somebody is standing at that door, looking at the road. I think he is looking for you."),n.goal("Talk to Yasin","yasin"),await n.until(()=>i===1),n.goal("Take the letter across the stream","umm"),await n.until(()=>n.hero.position.x>9.6);let a=0;await n.scene(async()=>{await kc(500,r=>{n.held&&(n.held.position.y=1.45-r*1.2,n.held.rotation.z=r*2)}),n.soft(),t.burst(10.6,.3,4,10,"#9fd8f0"),await n.noorSays("Oh! It slipped. You caught it, but the water touched it first. The ink has run into one large blot."),n.held&&(n.held.position.y=1.45,n.held.rotation.z=0,n.held.add(z(.1,.7,0,.5,.6,.6,"#2a3a6a"))),a=await n.choose("You","Nobody saw.",["Fold it, so she sees only the clean side","Go back and tell Yasin"])}),a===0?(i=2,n.goal("Bring the letter to his sister","umm"),await n.until(()=>i===3)):i=3,n.goal("Go back to Yasin and tell him","yasin"),await n.until(()=>i===4),n.goal("Bring her the new letter","umm"),await n.until(()=>i===5),await n.noorSays("Two letters. The second one is better. It has the truth in it.")}}),"five-lamps":Yn(["   TT.......TTT.......TT   ","  T....................... "," T..h....f...i......j....T "," ....,......,,,......,.... ","@,,,,,,,,,a,,.,,,,,,,,,,%. "," .......,..,,,.....,...... "," .....k....f.......l..f.T  ","  .b..................bT   ","    ..T..........T...      "],{theme:{sky:["#12183e","#6a5a9a"],fog:"#2e2c5a",amb:["#a8a8e8","#342c50",.85],ground:["#5f7a5e","#597358"],mist:"#26264c"},async play(n){let e=this.marks,t=n.W,i=["Lamp of Life","Lamp of the Body","Lamp of Knowledge","Lamp of Earning","Lamp of Giving"],s=["Two hours beside an old friend. He told you the same story twice, and you laughed twice.","Your arms ache from the water jars. It is a good ache.","Zayd's cousin can write his name now. He wrote it on everything.","You carried stones for a wall, and the money in your hand is clean.","You ate half, and gave half. You are not even hungry."],a=0,r=new Set;t.put(cf(),13,4),t.solid(13,4);let o=[..."hijkl"].map((l,u)=>{let[c,d]=e[l],h=t.lampPost(c,d);return t.root.remove(h),n.add({id:"l"+u,x:c,z:d,mesh:h,name:i[u],act:"Light it",y:1.9,on:!1,use:async(f,g)=>{h.userData.set(!0),r.add(u),g.on=!1,n.brighter(.25),await n.say("Noor",s[u])}}),h});n.folk("keeper","Lamp keeper",...e.a,rt.keeper,async()=>{if(a)return n.say("Lamp keeper","Five lamps. Every person has the same five.");await n.say("Lamp keeper","Five lamps, and you have one day of oil. Eight hours, no more."),await n.say("Lamp keeper","How you spend the day is what lights them. Choose well. The day does not come back to be spent again."),await n.panel.hours(),a=1}),await n.noorSays("A crossroads with no light at all. Travelers get lost here."),n.goal("Talk to the lamp keeper","keeper"),await n.until(()=>a),await n.say("Lamp keeper","Eight hours, and not one wasted. Now take my flame and light them.");for(let l=0;l<5;l++)n.on("l"+l);for(;r.size<5;){let l=[0,1,2,3,4].find(c=>!r.has(c));n.goal(`Light the five lamps (${r.size} of 5)`,"l"+l);let u=r.size;if(await n.until(()=>r.size>u),n.dead())return}await n.say("Lamp keeper","Look at that. You can see every road from here.")}}),"honest-merchant":Yn(["  HHHH..KKK..HHHHH..HHH     ","  HHHH..KKK..HHHHH..HHH.TT  "," ...................,.....  "," .......,.........,.,....T  ","@,,,,,,,,,,,,,,,,,,,,,,,%.  "," ...g...,....f....,......T  "," .q.....,..r......,..f...   "," ....f......s....t...b.T    ","    ...b...T.....f..        "],{theme:{sky:["#0c1234","#4a3a78"],fog:"#241f4a",amb:["#a898e0","#3a2a44",.8],ground:["#9a8468","#927c62"],path:"#c2a67c",wall:"#cbb08a",roof:"#7a3f58",lampK:.75,mist:"#201c44"},hints:{w:"The weights are small and dark. Walk close to the walls and let your light find them."},async play(n){let e=this.marks,t=n.W,i=0,s=0;for(let[a,r,o,l,u]of[[5,2.6,"#c94f5d","#fff3d8",["#e0a43c","#c8553d","#e0a43c","#7aa850"]],[10,2.6,"#2f8f86","#fff3d8",["#7a5a8e","#c94f5d","#3f7fae","#e0b45c"]],[15,2.6,"#e0a43c","#8a2f3a",["#d8c3a0","#c8a878","#d8c3a0","#c8a878"]]]){t.put(_w(o,l,u),a,r);for(let c=-1;c<=1;c++)t.solid(a+c,2),t.solid(a+c,3)}t.lampPost(8,3,!0),t.lampPost(18,3,!0);for(let a=0;a<4;a++){let[r,o]=e["gqrt"[a]],l=[1,2,4,8][a],u=Ft(z(0,.14+a*.02,0,.24+a*.05,.24+a*.05,.24+a*.05,"#b98a3e"),z(0,.33+a*.05,0,.1,.1,.1,"#e0b45c"));n.add({id:"w"+a,x:r,z:o,mesh:u,name:`Weight of ${l}`,act:"Pick up",y:1,solid:!1,use:async(c,d)=>{u.visible=!1,d.on=!1,i++,n.chime(),n.burst(r,o,.5)}})}for(n.folk("umar","Umar the grocer",6,4,rt.umar,async()=>{if(s===0){await n.say("Umar","My weights! The cart hit my table and they rolled away in the dark. I cannot sell by guessing. That would be cheating."),s=1;return}if(s===1)return n.say("Umar",i<4?`Four weights. You have ${i}.`:"You have them all!");if(s===2){await n.say("Umar","All four! Will you help me weigh? The customers have waited long enough."),await n.panel.scales(1),await n.say("Umar","Exactly level. One more."),await n.panel.scales(2),s=3,n.brighter(1);return}return n.say("Umar","Give a little more than you must. Nobody ever lost by it.")}),n.folk("jabir","Jabir the grain seller",15,4,rt.jabir,async(a,r)=>{if(s<4)return n.say("Jabir","Grain! Full bags! All the same weight, on my word!");if(s===5)return n.say("Jabir","I am filling every bag again. All of them.");await n.say("Jabir","Four bags, all the same. Weigh them if you like."),await n.panel.bags(),await n.choose("You","One bag is short, and he knew it.",["Shout, so the whole market hears","Step close and tell him quietly"])===0&&(await n.noorSays("People turn to look. Jabir goes red and folds his arms. Now he is only thinking about them."),await n.choose("Noor","How would you want to be told?",["Quietly","By someone who wants good for me"])),await n.say("You","One of these is short. I think you want to put that right before someone buys it."),r.mesh.userData.sad=!0,await n.say("Jabir","My rent was short, and I made the bags short. I told myself nobody would notice."),r.mesh.userData.sad=!1,await n.say("Jabir","Somebody always sees. Thank you for not saying it loudly."),s=5,n.brighter(1)}),await n.noorSays("A night market. Smell the bread! But the grocer looks unhappy."),n.goal("Talk to Umar","umar"),await n.until(()=>s===1);i<4;){let a=[0,1,2,3].find(o=>n.ents.get("w"+o).on);n.goal(`Find the lost weights (${i} of 4)`,"w"+a);let r=i;if(await n.until(()=>i>r),n.dead())return}s=2,n.goal("Bring the weights to Umar","umar"),await n.until(()=>s===3),await n.say("Umar","Before you go. People say the grain bags across the way feel light. I do not like to accuse anyone. Would you look?"),s=4,n.goal("Look at the grain bags","jabir"),await n.until(()=>s===5)}}),"thirsty-caravan":Yn(["    P.........P......        ","  .......................P   "," .c..............e........   "," ...,..........,......,...1..","@,,,,,,,,,,,,,,,,,,,,,,,,,1.%"," ....,.....f..........,..... "," .a..........d......g....... ","  P.....P..................  ","     ........   ....P.       "],{theme:{ground:["#d8b27a","#d0aa72"],path:"#e6c894",under:"#8a6442",rock:"#a8845c",leaf:"#4a8a50",sky:["#0d1a44","#3f6a9a"],fog:"#2a4468",amb:["#a8c4f0","#5a4438",.9],moon:["#cfe0ff",1.2],lampK:.6,mist:"#24406a"},async play(n){let e=this.marks,t=n.W,i=0,s=0,a=Ft(z(-.4,.35,-.2,.7,.7,.6,"#8d8798"),z(.35,.25,-.25,.6,.5,.5,"#7d788a"),z(0,.12,.3,.9,.16,.6,"#5fc4e6"));t.lampPost(4,5,!0);let r=[["d","#b5653a"],["e","#4a6aa0"],["g","#7a5a8e"]].map(([l,u])=>{let c=lf(u);t.put(c,e[l][0],e[l][1]);for(let d of[-1,0,1])t.solid(e[l][0]+d,e[l][1]);return e[l]});r.forEach(([l,u],c)=>{let d=u<4?1:-1;n.folk("c"+c,["Camel driver","Cook","Drummer's mother"][c],l+(c===1?2:-2),u,rt.trav(c+2),async()=>n.say(["Camel driver","Cook","Mother"][c],i?["The camels drink first. They worked hardest.","Soup tonight! Soup for everyone!","He has stopped crying. Listen to that quiet."][c]:["Two days without a drop. The channels are all turned wrong.","I have lentils, salt and onions. And no water.","He is too thirsty to sleep."][c]))});let o=lf("#8a7a3a");t.put(o,24,1.4),t.solid(24,1),t.solid(23,1),n.folk("old","Woman in the last tent",23,2,{...rt.gran,robe:"#8a6a3a",sad:!0},async(l,u)=>{if(!s)return n.say("Old woman","The channel does not come this far. It never has. See to the others.");if(s===1){n.carry(null),u.mesh.userData.sad=!1,await n.say("Old woman","You carried it all this way? For me?"),await n.say("Old woman","I was sure I had been forgotten. May you never be thirsty, child."),s=2,n.brighter(1);return}return n.say("Old woman","Sweet water. The sweetest.")}),n.add({id:"spring",x:e.c[0],z:e.c[1],mesh:a,name:"Spring",act:"Look at the channels",r:1.3,y:1.4,use:async()=>{if(!i){await n.panel.channels(),i=1;for(let[l,u]of r)t.burst(l,.8,u,18,"#8fdcf5");["c0","c1","c2"].forEach(l=>n.ents.get(l).mesh.userData.sad=!1),n.ents.get("spring").act="Fill a waterskin";return}if(s===0&&n.askLast){let l=hf();l.scale.setScalar(1.5),n.carry(l),s=1,n.chime()}}}),await n.noorSays("A caravan, and it is far too quiet. They have run out of water."),await n.noorSays("There is a spring here, and old channels to carry it. Somebody has only to turn them."),n.goal("Look at the spring","spring"),await n.until(()=>i),n.brighter(1);for(let[l,u]of r)t.put(Ft(z(0,.05,0,.9,.1,.5,"#6b5a48"),z(0,.1,0,.76,.06,.36,"#5fc4e6")),l,u+(u<4?1:-1));await n.say("Camel driver","Water! Three tents have water!"),await n.noorSays("Three. But I count four tents."),n.askLast=!0,n.goal("Fill a waterskin for the last tent","spring"),await n.until(()=>s===1),n.goal("Carry it to the last tent","old"),await n.until(()=>s===2),n.light("1")}}),"bridge-of-lanterns":Yn([" ##TT.....               ...TT  "," #........              .......  "," ..a....t.              ....f... "," .......,.              ,,...... ","@,,,,,,,,,=============,,,,,,%.. "," ...,.....              ,....... "," .p.....c.              .......  "," #..q.....              ..f..TT  "," ##...b..                ...T    "],{theme:{sky:["#04060f","#16203c"],stars:.35,fog:"#0c1428",amb:["#6a80c0","#1c1a30",.62],moon:["#8aa0e0",.55],ground:["#4a6250","#455c4b"],leaf:"#2c5442",under:"#3a3040",mist:"#141d38"},hints:{bridge:"Hang the widest lantern first, somewhere near the middle, then fill the two ends."},async play(n){let e=this.marks,t=n.W,i=n.flags,s=0,a=0,r=0,o=0,l=0,u=Array.from({length:13},(m,p)=>10+p);u.forEach(m=>{if(t.solid(m,4),t.put(z(0,0,0,.05,.05,1,"#c8a878"),m,4.52,.72,1.571),t.put(z(0,0,0,.05,.05,1,"#c8a878"),m,3.48,.72,1.571),m%2)for(let p of[3.48,4.52])t.put(z(0,0,0,.05,.74,.05,"#a8845c"),m,p,.36)});let c=[];{let m=new Ji({map:t.halo.material.map,color:"#5a6a94",transparent:!0,opacity:.3,depthWrite:!1,fog:!1});for(let p=0;p<60;p++){let w=new Ms(m);w.position.set(9.6+p*7.3%14,-1.6+p%4*.22,p*3.7%10-1),w.scale.setScalar(3.4+p%3),t.root.add(w),c.push(w)}t.anim.push(p=>c.forEach((w,v)=>{w.position.y=-1.6+v%4*.22+Math.sin(p*.5+v)*.12}))}let d=m=>{let p=Ft(z(0,1,0,.4,2,.4,"#6b4a2c"),z(0,2.05,0,.55,.18,.55,"#b98a3e"),z(0,.12,0,.7,.24,.7,"#6f6a78")),w=Cs(.9,!1);return w.position.y=2.15,p.add(w),p.userData.set=w.userData.set,t.put(p,9,m),p},h=d(3),f=d(5);for(t.solid(9,3),t.solid(9,5),n.add({id:"pT",x:9,z:3,name:"Post named Trust",act:"Look",y:2.9,use:async()=>n.say("Noor",s?"The rope of Trust is tight.":i.box?"One word is carved in it: Trust. Its rope is loose. Are you keeping something that belongs to someone?":"One word is carved in it: Trust. Its rope is loose.")}),n.add({id:"pF",x:9,z:5,name:"Post named Family",act:"Look",y:2.9,use:async()=>n.say("Noor",a?"The rope of Family is tight.":"One word is carved in it: Family. Its rope is loose. Two people here are not looking at each other.")}),n.folk("safiya","Safiya",...e.t,rt.safiya,async()=>{if(s)return n.say("Safiya","I will walk behind you, if you don't mind.");await n.say("Safiya","You came! I have been counting travelers all night.");let m=await n.choose("You","The small box is still in your bag, still tied.",["Here it is, just as you gave it","It was heavy. I nearly left it, but I promised."]);await n.say("Safiya",m?"And you did not leave it.":"The knot is the same. You never opened it."),await n.say("Safiya","It holds letters from my mother. There is nothing else like it in the world."),s=1,h.userData.set(!0),t.burst(9,2.4,3,20),n.brighter(1)}),n.folk("saeed","Grandfather Saeed",...e.a,{...rt.saeed,sad:!0},async()=>{if(a)return n.say("Saeed","Hold my arm, Tariq. No, I am holding yours.");o=1,await n.say("Saeed","My grandson has not spoken to me since the spring. I sold his horse."),r?(await n.choose("You","Tariq thinks you did not care.",["Why did you sell it?"]),await n.say("Saeed","He was ill. The medicine cost as much as a horse. I never told him. I did not want him to feel he owed me."),o=2):await n.say("Saeed","He is over there. He will not hear it from me.")}),n.folk("tariq","Tariq",...e.c,{...rt.tariq,sad:!0},async(m,p)=>{if(a)return n.say("Tariq","He gave up his best horse. For me.");if(r=r||1,o<2)return n.say("Tariq","He sold Barq without a word. My horse! If he loved me he would have asked.");await n.choose("You","Tariq kicks a stone into the fog.",["He sold Barq to buy your medicine","Ask him what the money was for"]),await n.say("Tariq","The medicine? When I had the fever? He never said."),p.mesh.userData.sad=!1,a=1;let w=n.ents.get("saeed");n.goal("",null),await Promise.all([n.move("tariq",w.x+1,w.z)]),n.face("tariq",w.x,w.z),n.face("saeed",p.x,p.z),w.mesh.userData.sad=!1,p.mesh.userData.lift=w.mesh.userData.lift=!0,await n.say("Tariq","Grandfather. I am sorry. I should have asked you."),await n.say("Saeed","And I should have told you."),p.mesh.userData.lift=w.mesh.userData.lift=!1,f.userData.set(!0),t.burst(9,2.4,5,20),n.brighter(1)}),[["r0",e.p[0],e.p[1]],["r1",e.q[0],e.q[1]],["r2",5,1],["r3",6,7]].forEach(([m,p,w],v)=>n.folk(m,["Runner","Potter","Widow","Old soldier"][v],p,w,rt.trav(v+1),async()=>n.say(["Runner","Potter","Widow","Old soldier"][v],["I can run it in ten breaths. If I could see it.","I will walk slowly. Somebody has to be last.","Is there anything on the other side?","I have crossed worse. My knees have not."][v]))),i.box||(i.box=!0,await n.noorSays("Safiya gave you a small box to keep, on the first night. It is still in your bag.")),await n.noorSays("The great bridge. The other side is home country."),await n.noorSays("It hangs from two posts, and both ropes are loose. And it is so dark that nobody dares to step on it."),await n.noorSays("There is only fog below, and a river somewhere. Nobody will fall. The bridge simply waits until it is ready."),n.goal("Read the two posts at the bridge","pT"),await n.until(()=>n.near("pT")||s||o||r),n.goal("Give Safiya her box","safiya"),await n.until(()=>s);!a;){let m=o===0?"saeed":r===0?"tariq":o===1?"saeed":"tariq",p=[o,r].join();if(n.goal("Bring Saeed and Tariq back together",m),await n.until(()=>a||[o,r].join()!==p),n.dead())return}await n.noorSays("Both ropes are tight. Trust on one side, and family on the other. Now it needs light."),n.add({id:"bridge",x:9,z:4,name:"Dark bridge",act:"Hang the lanterns",y:1.6,mesh:null,use:async()=>{(await n.panel.lanterns()).forEach(([p,w])=>{let v=Cs(.9+w*.12),b=9+p;t.put(z(0,0,0,.09,1.7,.09,"#6b4a2c"),b,3.42,.85),t.put(v,b,3.42,1.7),t.light(b,1.6,3.8,"#ffbf66",9+w*3,3+w*1.6),t.burst(b,2,3.5)}),l=1,n.off("bridge")}}),n.goal("Hang the lanterns on the bridge","bridge"),await n.until(()=>l),u.forEach(m=>t.solid(m,4,!0)),n.brighter(1),n.goal("Cross the bridge",null),n.add({id:"far",x:24,z:4,name:"The other side",y:1.2,solid:!1}),n.want="far",await n.say("Everyone","It is light! We can go!");let y=[["r0",25,2,5.2],["tariq",26,6,2.6],["saeed",25,6,2.4],["safiya",27,3,2.9],["r2",24,6,2],["r3",26,1,1.6],["r1",25,7,1.3]];y.forEach(([m,p,w,v],b)=>{n.off(m),setTimeout(()=>{n.dead()||(n.ents.get(m).ghost=!0,n.ents.get(m).mesh.userData.sad=!1,n.move(m,p,w,v))},b*700)}),await n.until(()=>n.hero.position.x>22.6),n.off("far"),await n.noorSays("Some ran, some walked, and the potter is still coming. Look back. Everyone is on their way."),await n.until(()=>y.every(([m])=>n.ents.get(m).mesh.position.x>22.5))}}),"the-archway":Yn(["  TT......T....KKKKK KKKK   "," T.............KKKKK KKKK   "," ....a..........F.....F.... "," .......,.......F.....F.... ","@,,,,,,,,,,,,,,,1,,,,,,,,%. "," ....,.....p....F.....F.... "," .c........f....F.....F.... "," ......q......r.F  ..fF.T   ","  .b.......b...TF    TTF    "],{theme:{sky:["#142a4e","#d99a86"],stars:.5,fog:"#4a4a6a",amb:["#b8c0e8","#4a3a4c",1.05],moon:["#ffd0b0",1],ground:["#6a8a60","#64835a"],wall:"#dcc8a4",roof:"#3f8f9a",mist:"#5a5474"},hints:{shard:"The pieces are lying in the grass, away from the path. Let your light touch them."},async play(n){let e=this.marks,t=n.W,i=0,s=0,a=!n.flags.pushed,r=0,o=0;for(let l of[2.7,5.3])t.put(Ft(z(0,1.4,0,.8,2.8,.8,"#dcc8a4"),z(0,2.85,0,1,.16,1,"#3f8f9a")),16,l);t.put(z(0,0,0,.8,.5,3.6,"#dcc8a4"),16,4,3.1),t.put(z(0,0,0,1,.14,3.9,"#3f8f9a"),16,4,3.42),[3,5].forEach(l=>t.solid(16,l)),t.lampPost(14,3,!0),[["q",0],["r",1],[null,2]].forEach(([l,u])=>{let[c,d]=l?e[l]:[10,1],h=z(0,.1,0,.3,.12,.22,"#4f9ab0");h.rotation.y=u,n.add({id:"s"+u,x:c,z:d,mesh:h,my:.1,name:"Piece of a jar",act:"Pick up",y:.9,on:!1,solid:!1,use:async(f,g)=>{h.visible=!1,g.on=!1,i++,n.chime(),n.burst(c,d,.4)}})}),n.folk("salim","Salim",...e.a,{...rt.salim,sad:!0},async()=>{if(s===9)return n.say("Salim","He tells the same joke every day. I missed it.");if(!r)return r=1,n.say("Salim","Haris lent my jar to strangers, and it came back in pieces. My grandfather made that jar.");if(s===1&&i===3&&n.told){for(;!await n.choose("You","What will you carry from Haris to Salim?",["He says it was only a jar","It hurt him that you called him a thief in front of everyone"]);)await n.say("Salim","Only a jar! You see? You see how he is?"),await n.noorSays("That is true, but it is not the true thing. Try again.");await n.say("Salim","I did call him that. I was so angry I did not hear myself."),s=2;return}return n.say("Salim","I have nothing to say to him.")}),n.folk("haris","Haris",...e.c,{...rt.haris,sad:!0},async()=>{if(s===9)return n.say("Haris","Walk slowly, Salim. I am carrying the jar.");if(!o)return o=1,n.say("Haris","Travelers were thirsty, so I lent them a jar. It broke. And he called me a thief, in front of my children.");if(s===1&&i===3&&!n.told){for(;!await n.choose("You","What will you carry from Salim to Haris?",["Salim is furious with you","It was the last thing he had from his grandfather"]);)await n.say("Haris","Good. I am furious with him too."),await n.noorSays("Words can carry fire or water. Try again.");await n.say("Haris","His grandfather's? He never told me. I thought it came from the market."),n.told=1;return}return n.say("Haris","Let him come to me first.")}),n.folk("pusher","Cloth merchant",...e.p,{...rt.pusher,sad:!0},async(l,u)=>{if(a===2)return n.say("Merchant","Peace go with you.");await n.say("Merchant","You. From the ferry. I have been standing here hoping you would come this way."),await n.say("Merchant","I pushed a child so I could sell cloth an hour sooner. I am ashamed of it. Will you forgive me?"),await n.choose("You","He is waiting for your answer.",["I forgive you","It upset me. Thank you for saying it."])?(await n.say("Merchant","You are right to say so. I will wait as long as you need."),await n.noorSays("You can take your time. When you are ready, it is lighter to put it down than to carry it.")):await n.say("Merchant","May Allah raise you for it. I will let others go first from now on."),u.mesh.userData.sad=!1,a=2,n.brighter(1)}),await n.noorSays("The city gate, at last. But look at those two. They came all this way together, and now each looks at a different wall."),await n.noorSays("I do not think that archway will feel like coming home while they stand like that."),n.goal("Listen to Salim","salim"),await n.until(()=>r),n.goal("Listen to Haris","haris"),await n.until(()=>o),await n.noorSays("Three pieces of the jar must be here in the grass. A mended thing helps people talk."),s=1;for(let l=0;l<3;l++)n.on("s"+l);for(;i<3;){let l=[0,1,2].find(c=>n.ents.get("s"+c).on);n.goal(`Find the pieces of the jar (${i} of 3)`,"s"+l);let u=i;if(await n.until(()=>i>u),n.dead())return}n.goal("Take the right words to Haris","haris"),await n.until(()=>n.told),n.goal("Take the right words to Salim","salim"),await n.until(()=>s===2),n.goal("",null),await n.scene(async()=>{await Promise.all([n.move("salim",8,4),n.move("haris",6,4)]),n.face("salim",6,4),n.face("haris",8,4),n.place(7,5),await n.choose("You","They are standing face to face. The mended jar is in your hands.",["Salim, would you like to tell him yourself?"]),await n.say("Salim","I called you a thief. You were giving water to thirsty people. Forgive me."),await n.say("Haris","I broke something you loved. Forgive me.");for(let l of["salim","haris"]){let u=n.ents.get(l).mesh.userData;u.sad=!1,u.lift=!0}n.brighter(1),t.burst(7,1.4,4,30),await n.wait(900);for(let l of["salim","haris"])n.ents.get(l).mesh.userData.lift=!1;s=9}),a!==2&&(n.goal("Someone from the ferry is waiting","pusher"),await n.until(()=>a===2)),n.light("1"),await n.noorSays("Now the gate looks like a gate.")}}),home:Yn(["   HHHHH..HHHHHP.HHHHH..HHHHH.KKKKK ","   HHHHH..HHHHHP.HHHHH..HHHHH.KKKKK "," ....d.......h.....g.....e......,..."," .......,........,.......,......,...","@,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.%."," .......,..~~~...,.......,......,..."," ..x.v..,..~~~...,..w..y.,..f..b...."," ....f.....~~~....f.......... ...   ","   ..b..f.......b....f..b..f.       "],{theme:{sky:["#3a4a80","#ffb070"],stars:.25,fog:"#b88a80",amb:["#ffd8c0","#6a4a50",1.15],moon:["#ffc890",1.3],ground:["#d8c09a","#d0b892"],path:"#ecd9b4",wall:"#f0e0c0",roof:"#2f9a90",mist:"#d8a890",lampK:.42},async play(n){let e=this.marks,t=n.W,i=t,s=null,a=new Set,r={layla:["d","Aunt",{...rt.umm},"Layla! Look how tall you are!"],healer:["h","Luqman's wife",{...rt.mother},"You are late for supper by eleven days. Come here."],safiya:["g","Safiya's brothers",{...rt.haris},"You carried mother's letters all this way? Come in, come in!"],tariq:["e","Tariq's mother",{...rt.gran,robe:"#3f7fae"},"Tariq! Your grandfather is inside already, telling everyone what you did for him."]},o={layla:["Layla","x",rt.layla,"My aunt hangs a blue cloth beside her door."],healer:["Luqman","v",rt.healer,"My wife planted a palm tree by our step. It must be tall now."],safiya:["Safiya","w",rt.safiya,"My brothers have a white cat. It sits outside, always."],tariq:["Tariq","y",rt.tariq,"Our house is the one with all the pots. My mother makes them."]};t.put(z(0,0,0,.7,1.1,.06,"#3f7fd0"),e.d[0]+1,1.56,1.15),t.put(Tw(),e.g[0]+1,e.g[1]),t.solid(e.g[0]+1,e.g[1]);for(let d=0;d<4;d++)t.put(Mw(["#c8764a","#4f9ab0","#c8764a","#e0a43c"][d],.9+d%2*.25),e.e[0]+1+d*.55,e.e[1]+d%2*.3);[1,2].forEach(d=>t.solid(e.e[0]+d,e.e[1])),t.put(Ft(z(0,.25,0,.9,.5,.9,"#e8dcc4"),z(0,.7,0,.3,.5,.3,"#e8dcc4"),z(0,1,0,.6,.1,.6,"#8fdcf5")),12,6);for(let[d,[h,f,g,y]]of Object.entries(o))n.folk(d,h,...e[f],g,async()=>{if(a.has(d))return n.say(h,"We are home.");s=d,await n.say(h,y),n.toast(`${h} is looking to you. Find the door.`)});for(let[d,[h,f,g,y]]of Object.entries(r))n.folk("f"+d,f,...e[h],g,async(m,p)=>{if(a.has(d))return n.say(f,"Stay and eat. There is plenty.");if(!s)return n.say(f,"We have been listening for the gate all night.");if(s!==d)return n.say(f,`${o[s][0]}? Not one of ours, but what a dear face. Keep looking.`);s=null;let[w,v]=[p.x+(d==="healer"?1:-1),p.z];n.ents.get(d).ghost=!0,await n.move(d,w,v,5),n.face(d,p.x,p.z),n.face("f"+d,w,v);let b=n.ents.get(d).mesh.userData,A=p.mesh.userData;b.lift=A.lift=!0,a.add(d),t.burst(p.x,1.3,p.z,24),n.chime(),await n.say(f,y),b.lift=A.lift=!1,n.brighter(.4)});for(await n.noorSays("We are inside the walls. Do you hear that? Every door is open, and everyone is looking for somebody."),await n.noorSays("Our friends from the road do not know the way in the dark. Ask what they remember about home.");a.size<4;){let d=s||Object.keys(o).find(g=>!a.has(g));n.goal(s?`Find ${o[s][0]}'s door`:`Bring everyone home (${a.size} of 4)`,s?null:d),s&&(n.want="door");let h=a.size,f=s;if(await n.until(()=>a.size>h||s!==f),n.dead())return}await n.noorSays("Everyone is home. Except one."),await n.noorSays("Look up.");let l=[new Le("#ffd8c0"),new Le("#fff3d8")],u=document.documentElement.style;await kc(4200,d=>{i.hemi.intensity=1.15+d*.9,i.hemi.color.lerpColors(l[0],l[1],d),i.moon.intensity=1.3+d*1.5,i.th.lampK=.42*(1-d),u.setProperty("--sky1",`rgb(${58+d*60},${74+d*90},${128+d*92})`),u.setProperty("--sky2",`rgb(255,${176+d*40},${112+d*60})`)}),document.querySelector("#stars").style.opacity=0,n.folk("gran","Grandmother",32,2,{...rt.gran,stay:!0},async()=>{}),await n.move("gran",30,4,3),n.goal("Go to her","gran");let c=0;n.ents.get("gran").use=async(d,h)=>{c||(n.hero.userData.lift=h.mesh.userData.lift=!0,t.burst(h.x,1.4,h.z,40),n.chime(),await n.say("Grandmother","There you are. I came by the caravan road, and I have been at this gate since midnight."),await n.say("Grandmother","Look at that lantern! It was no bigger than a spark when you left."),await n.choose("You","She is holding both your hands.",["I did one good thing, and then the next one","I was not alone"]),await n.say("Grandmother","Come. Everybody is waiting for you."),n.hero.userData.lift=h.mesh.userData.lift=!1,c=1)},await n.until(()=>c),n.brighter(2)}})};var Ve=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i},si=n=>document.querySelector(n),ue=Ve,Pc=n=>(t,i,s)=>new Promise(a=>{let r=si("#panel"),o=si("#panelBody");r.hidden=!1,si("#panelTitle").textContent=t,si("#panelNote").textContent=i,o.textContent="",si("#panelMsg").textContent="",si("#panelBox").scrollTop=0;let l=n();l.hold(),l.speak?.(i);let u=si("#panelDone"),c=si("#panelHelp");u.hidden=!0,c.hidden=!1;let d={msg:h=>si("#panelMsg").textContent=h,win:(h,f)=>{si("#panelMsg").textContent=h,l.chime(),u.hidden=!1,c.hidden=!0,o.classList.add("won"),u.focus({preventScroll:!0}),u.onclick=()=>{r.hidden=!0,o.classList.remove("won"),l.free(a,f)}}};c.onclick=s(o,d,l)});function Ko(n){let e=Pc(n);return{letter(){let t=["Peace be upon you, my dear sister.","The baby came on Friday, and she is well.","We have named her Amina.","Please come to us before the rain.","Bring nothing but yourself. Your brother, Yasin."],i=[3,0,4,2,1];return e("Write the letter again","Tap the lines in the order Yasin would write them. Tap a line on the page to take it back.",(s,a,r)=>{let o=Ve("ol","paper"),l=Ve("div","lines");s.append(o,l);let u=[],c=()=>{o.textContent="",l.textContent="",u.forEach(d=>{let h=Ve("li"),f=Ve("button","",t[d]);f.onclick=()=>{u=u.filter(g=>g!==d),r.soft(),c()},h.append(f),o.append(h)});for(let d=u.length;d<5;d++)o.append(Ve("li","gap"));i.filter(d=>!u.includes(d)).forEach(d=>{let h=Ve("button","pick",t[d]);h.dataset.i=d,h.onclick=()=>{u.push(d),c(),u.length===5?u.every((f,g)=>f===g)?(o.querySelectorAll("button").forEach(f=>f.disabled=!0),a.win("That is it, word for word.")):a.msg("Yasin reads it and smiles. Not quite in that order."):a.msg("")},l.append(h)})};return c(),()=>{let d=0;for(;u[d]===d;)d++;u=[...Array(Math.min(5,d+1)).keys()],c(),u.length===5?a.win("That is it, word for word."):a.msg(`Next comes: ${t[Math.min(d,4)]}`)}})},hours(){let t=[["Sit with an old friend who is lonely",2,0],["Sleep until noon",3,-1],["Carry water for a widow",2,1],["Argue about who is strongest",3,-1],["Teach a child three letters",1,2],["Do an honest job",2,3],["Show off at the fountain",2,-1],["Share your meal",1,4]],i=["Life","Body","Knowledge","Earning","Giving"];return e("One day, eight hours","Choose what to do so that all five lamps have oil.",(s,a)=>{let r=Ve("div","lamps"),o=Ve("div","hours"),l=Ve("div","tasks"),u=new Set([1]);i.forEach(d=>{let h=Ve("div","lampi");h.append(Ve("i"),Ve("span","",d)),r.append(h)});for(let d=0;d<8;d++)o.append(Ve("i"));s.append(r,o,l);let c=()=>{let d=[...u].reduce((f,g)=>f+t[g][1],0);[...o.children].forEach((f,g)=>f.className=g<d?"on":""),[...r.children].forEach((f,g)=>f.classList.toggle("lit",[...u].some(y=>t[y][2]===g))),[...l.children].forEach((f,g)=>f.setAttribute("aria-pressed",u.has(g)));let h=i.filter((f,g)=>[...u].some(y=>t[y][2]===g)).length;h===5?([...l.children].forEach(f=>f.disabled=!0),a.win("Five lamps, eight hours, and nothing wasted.")):a.msg(`${8-d} ${8-d===1?"hour":"hours"} left. ${h} of 5 lamps have oil.`)};return t.forEach(([d,h],f)=>{let g=Ve("button","task");g.append(Ve("span","",d),Ve("b","",`${h} h`)),g.onclick=()=>{if(u.has(f))u.delete(f);else{if([...u].reduce((y,m)=>y+t[m][1],0)+h>8)return a.msg("There are not enough hours left. Let something go first.");u.add(f)}c()},l.append(g)}),c(),()=>{let d=[...u].find(h=>t[h][2]<0);d!=null?u.delete(d):u.add(t.findIndex((h,f)=>h[2]>=0&&!u.has(f))),c()}})},scales(t){let i=t===1?7:13,s=t===1?"A bag of dates":"A sack of flour";return e("Weigh it fairly",`${s} is on the left. Put weights on the right until the beam is level.`,(a,r)=>{let o=yr(a),l=new Set,u=Ve("div","weights");a.append(u),o.left([[s.split(" of ")[1],i]]);let c=()=>{let d=[...l].reduce((h,f)=>h+f,0);o.right([...l].map(h=>[h,h])),o.tilt(d-i),[...u.children].forEach(h=>h.setAttribute("aria-pressed",l.has(+h.dataset.w))),d===i?([...u.children].forEach(h=>h.disabled=!0),r.win("Level. Exactly fair.")):r.msg(d?d<i?"The goods are still heavier.":"Now the weights are too heavy.":"")};return[1,2,4,8].forEach(d=>{let h=Ve("button","weight",d);h.dataset.w=d,h.onclick=()=>{l.has(d)?l.delete(d):l.add(d),c()},u.append(h)}),c(),()=>{let d=[1,2,4,8].filter(f=>i&f),h=[...l].find(f=>!(i&f));h?l.delete(h):l.add(d.find(f=>!l.has(f))),c()}})},bags(){let t={A:5,B:5,C:4,D:5};return e("Which bag is short?","Tap a bag to move it: left pan, right pan, off. Compare them, then name the short one.",(i,s)=>{let a=yr(i),r={A:0,B:0,C:0,D:0},o=Ve("div","weights"),l=Ve("div","answer");i.append(o,l),l.append(Ve("span","","The short one is"));let u=()=>{let c=Object.keys(t).filter(f=>r[f]===1),d=Object.keys(t).filter(f=>r[f]===2),h=f=>f.reduce((g,y)=>g+t[y],0);a.left(c.map(f=>[f,3])),a.right(d.map(f=>[f,3])),a.tilt(h(d)-h(c)),[...o.children].forEach(f=>{let g=r[f.dataset.k];f.lastChild.textContent=["off","left","right"][g],f.setAttribute("aria-pressed",!!g)}),s.msg(c.length&&d.length?h(c)===h(d)?"Level.":h(c)>h(d)?"The right side is lighter.":"The left side is lighter.":"")};for(let c in t){let d=Ve("button","weight bag");d.dataset.k=c,d.append(Ve("b","",c),Ve("small","","off")),d.onclick=()=>{r[c]=(r[c]+1)%3,u()},o.append(d);let h=Ve("button","pick small",c);h.onclick=()=>{c==="C"?(l.querySelectorAll("button").forEach(f=>f.disabled=!0),s.win("Bag C. A whole handful is missing.")):s.msg(`Bag ${c} is a full bag. Weigh them against each other.`)},l.append(h)}return u(),()=>{Object.assign(r,{A:1,B:0,C:2,D:0}),u(),s.msg("Look at A against C. Then try A against B.")}})},channels(t){let{Z:i,spin:s,out:a,src:r,must:o,label:l,title:u,note:c,done:d,some:h}=t||{Z:[[0,6,10,10,10],[10,13,0,3,5],[3,3,14,10,10],[5,9,5,6,10]],spin:[[0,1,1,0,1],[1,2,0,1,0],[2,3,1,1,0],[1,0,1,2,1]],out:[[4,0,2],[4,2,2],[2,3,4]],src:1,must:[[0,1],[1,1],[1,0],[2,0],[3,0],[4,0],[1,2],[2,2],[3,2],[4,2],[2,3]],label:"Tent",title:"Turn the channels",note:"Tap a stone to turn it. Bring water from the spring to all three tents.",done:"The water is running to every tent.",some:"tents have water"},f=i.length,g=i[0].length,y=(m,p)=>{for(;p--;)m=(m<<1|m>>3)&15;return m};return e(u,c,(m,p)=>{let w=i.map((x,M)=>x.map((P,V)=>y(P,s[M][V]))),v=Ve("div","canal"),b=[];m.append(v),v.style.gridTemplateRows=`repeat(${f},1fr) auto`;{let x=Ve("div","src","Spring");x.style.gridArea=`${r+1}/1`,v.append(x),a.forEach(([M,P,V],O)=>{let X=Ve("div",`tent t${O}${t?" grove":""}`,l);X.style.gridArea=V===4?`${f+1}/2`:`${P+1}/3`,V===4&&(X.style.justifySelf="start",X.style.marginLeft=`calc(${(M+.5)/g*100}% - 1.4rem)`),v.append(X)})}let A=Ve("div","grid5");A.style.gridTemplateColumns=`repeat(${g},1fr)`,A.style.gridArea=`1/2/${f+1}/3`,v.append(A);let C=[[1,0,-1,4],[2,1,0,8],[4,0,1,1],[8,-1,0,2]],T=0,R=()=>{let x=new Set;if(w[r][0]&8){let P=[[0,r]];for(x.add("0,"+r);P.length;){let[V,O]=P.pop();for(let[X,j,$,se]of C)if(w[O][V]&X){let q=w[O+$]?.[V+j];q&&q&se&&!x.has([V+j,O+$]+"")&&(x.add([V+j,O+$]+""),P.push([V+j,O+$]))}}}let M=0;a.forEach(([P,V,O],X)=>{let j=x.has([P,V]+"")&&w[V][P]&O;v.querySelector(".t"+X).classList.toggle("wet",!!j),M+=j?1:0}),b.forEach(({q:P,x:V,y:O})=>{let X=w[O][V];P.classList.toggle("wet",x.has([V,O]+"")),P.querySelectorAll("line").forEach((j,$)=>j.style.display=X&1<<$?"":"none")}),M===a.length&&!T?(T=1,b.forEach(P=>P.q.disabled=!0),p.win(d)):T||p.msg(M?`${M} of ${a.length} ${h}.`:"")};return w.forEach((x,M)=>x.forEach((P,V)=>{if(!P)return A.append(Ve("span","stone"));let O=Ve("button","pipe");O.setAttribute("aria-label",`Channel, row ${M+1}, column ${V+1}`),O.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><line x1="20" y1="20" x2="20" y2="0"/><line x1="20" y1="20" x2="40" y2="20"/><line x1="20" y1="20" x2="20" y2="40"/><line x1="20" y1="20" x2="0" y2="20"/></svg>',O.onclick=()=>{w[M][V]=y(w[M][V],1),R()},b.push({q:O,x:V,y:M}),A.append(O)})),R(),()=>{let x=o.find(([M,P])=>w[P][M]!==i[P][M]);x&&(w[x[1]][x[0]]=i[x[1]][x[0]],R())}})},lanterns(){let t=[2,3,5,6,8,9,11,12],i=[[3,"Wide"],[2,"Middle"],[1,"Small"]];return e("Light the whole bridge","Choose a lantern, then tap a hook. Every plank needs light.",(s,a,r)=>{let o=[null,null,null],l=0,u=Ve("div","weights"),c=Ve("div","planks");s.append(u,c);let d=Array.from({length:13},(g,y)=>{let m=Ve("div","plank"),p=t.includes(y+1)?Ve("button","hook"):Ve("span","hook none");return m.append(p,Ve("i")),t.includes(y+1)&&(p.setAttribute("aria-label",`Hook ${y+1}`),p.onclick=()=>{let w=o.indexOf(y+1);if(w>=0)o[w]=null,l=w,r.soft();else{o[l]=y+1;let v=o.indexOf(null);v>=0&&(l=v)}h()}),c.append(m),m}),h=()=>{let g=new Set;o.forEach((y,m)=>{if(y)for(let p=y-i[m][0];p<=y+i[m][0];p++)p>0&&p<14&&g.add(p)}),d.forEach((y,m)=>{y.classList.toggle("lit",g.has(m+1));let p=o.indexOf(m+1),w=y.firstChild;w.className=`hook${w.tagName==="SPAN"?" none":""}${p>=0?` on s${i[p][0]}`:""}`}),[...u.children].forEach((y,m)=>{y.setAttribute("aria-pressed",l===m),y.lastChild.textContent=o[m]?"hung":`${i[m][0]*2+1} planks`}),g.size===13?(s.querySelectorAll("button").forEach(y=>y.disabled=!0),a.win("From one end to the other. No dark plank left.",o.map((y,m)=>[y,i[m][0]]))):a.msg(o.some(Boolean)?`${13-g.size} dark ${13-g.size===1?"plank":"planks"} left.`:"")};i.forEach(([g,y],m)=>{let p=Ve("button","weight bag");p.append(Ve("b","",y),Ve("small","","")),p.onclick=()=>{l=m,h()},u.append(p)}),h();let f=Ew(t,i.map(g=>g[0]));return()=>{let g=f.findIndex((y,m)=>o[m]!==y);if(g>=0){let y=o.indexOf(f[g]);y>=0&&(o[y]=null),o[g]=f[g],l=Math.max(0,o.indexOf(null)),h()}}})}}}function Ew(n,e){for(let t of n)for(let i of n)for(let s of n){if(t===i||i===s||t===s)continue;let a=new Set;if([t,i,s].forEach((r,o)=>{for(let l=r-e[o];l<=r+e[o];l++)l>0&&l<14&&a.add(l)}),a.size===13)return[t,i,s]}return[]}function yr(n){let e=Ve("div","scale");e.innerHTML='<svg viewBox="0 0 320 170" aria-hidden="true"><path d="M160 22V150M124 156h72" class="post"/><g class="beam"><path d="M50 30H270" class="bar"/><circle cx="160" cy="30" r="8" class="hub"/></g><g class="pl"><path d="M50 30L22 96M50 30L78 96" class="cord"/><path d="M14 96h72a36 15 0 0 1-72 0z" class="pan"/><g class="gl"></g></g><g class="pr"><path d="M270 30L242 96M270 30L298 96" class="cord"/><path d="M234 96h72a36 15 0 0 1-72 0z" class="pan"/><g class="gr"></g></g></svg>',n.append(e);let t=a=>e.querySelector(a),i="http://www.w3.org/2000/svg",s=(a,r,o)=>{a.textContent="";let l=o.length;o.forEach(([u,c,d],h)=>{if(d){let p=Math.min(46,24+c*4),w=document.createElementNS(i,"image"),v=r+(h-(l-1)/2)*Math.min(26,74/l);w.setAttribute("href",d),w.setAttribute("x",v-p/2),w.setAttribute("y",99-p),w.setAttribute("width",p),w.setAttribute("height",p),a.append(w);return}let f=Math.min(34,13+(typeof u=="number"?c*2.2:u.length>1?22:12)),g=r+(h-(l-1)/2)*Math.min(24,66/l),y=document.createElementNS(i,"rect"),m=document.createElementNS(i,"text");y.setAttribute("x",g-f/2),y.setAttribute("y",95-f),y.setAttribute("width",f),y.setAttribute("height",f),y.setAttribute("rx",5),y.setAttribute("class",typeof u=="number"?"brass":"sack"),m.setAttribute("x",g),m.setAttribute("y",95-f/2+4),m.textContent=u,a.append(y,m)})};return{left:a=>s(t(".gl"),50,a),right:a=>s(t(".gr"),270,a),tilt(a){let r=Math.max(-13,Math.min(13,a*2.4)),o=r*Math.PI/180,l=Math.sin(o)*110,u=110-Math.cos(o)*110;t(".beam").style.transform=`rotate(${r}deg)`,t(".pl").style.transform=`translate(${u}px,${-l}px)`,t(".pr").style.transform=`translate(${-u}px,${l}px)`}}}var ht="#e8d3a6",Tn="#d9bd88",Je="#c49a4a",$n="#2f8f86",df="#257a73",$e="#e9b93f",Zo="#c98f2a",gn="#f1e8d6",uf="#ddcfb4",kt="#8a5f38",bt="#6b4728",Ai="#5f9a50",ns="#4a8245",Bt="#a8a0a4",Rs="#8d8590",Lc="#bfe6ee",Dn="#58b8d8",ff="#3b5a45",br="#ffd98a",Dc="#d3dae2",_=(n,e,t,i,s,a,r,o)=>[n,e,t,i,s,a,r,o],ai=(n,e,t,i=1)=>[_(n,e+.03*i,t,.3*i,.06*i,.3*i,Je),_(n,e+.22*i,t,.2*i,.3*i,.2*i,br,"g"),_(n-.12*i,e+.22*i,t-.12*i,.04,.34*i,.04,Je),_(n+.12*i,e+.22*i,t-.12*i,.04,.34*i,.04,Je),_(n-.12*i,e+.22*i,t+.12*i,.04,.34*i,.04,Je),_(n+.12*i,e+.22*i,t+.12*i,.04,.34*i,.04,Je),_(n,e+.42*i,t,.3*i,.07*i,.3*i,Je),_(n,e+.5*i,t,.14*i,.1*i,.14*i,Je)],wr=(n,e,t,i,s=5,a="s")=>{let r=n/2,o=[_(r,.1,r,n,.2,n,i,a)];for(let l=0;l<s;l++){let u=(l+.25)/s,c=Math.sqrt(Math.max(.03,1-u*u))*n*.94,d=.2+(l+.5)/s*(e-.42),h=(e-.42)/s+.01;o.push(_(r,d,r,c,h,c*.74,(l%2,t),a),_(r,d,r,c*.74,h,c,t,a))}return o.push(_(r,e-.13,r,.22,.16,.22,$e),_(r,e-.04,r,.1,.12,.1,$e)),o},Nc=(n,e,t,i,s,a,r=.3)=>{let o=n/2,l=e*.46,u=[_(o,l/2,o,r,l,r,t),_(o,l+e*.17,o,n*.94,e*.3,n*.94,i),_(o,l+e*.38,o,n*.68,e*.24,n*.68,s)];return a&&[[-.42,.02,.36],[.36,.06,.42],[.44,-.04,-.3],[-.3,0,-.44],[.02,.1,.48],[.48,.12,.06],[-.48,.1,-.06]].forEach(([c,d,h])=>u.push(_(o+c*n,l+e*.1+d*e,o+h*n,.18,.18,.18,a))),u},Qo=(n,e=Bt)=>{let t=[];return n.includes("w")&&t.push(_(.07,.07,.5,.14,.16,1,e)),n.includes("e")&&t.push(_(.93,.07,.5,.14,.16,1,e)),n.includes("n")&&t.push(_(.5,.07,.07,1,.16,.14,e)),n.includes("s")&&t.push(_(.5,.07,.93,1,.16,.14,e)),t},vr=(n,e,t=Bt,i=Dn)=>[_(n/2,.05,e/2,n-.2,.08,e-.2,i,"w"),_(.1,.1,e/2,.2,.2,e,t,"s"),_(n-.1,.1,e/2,.2,.2,e,t,"s"),_(n/2,.1,.1,n,.2,.2,t,"s"),_(n/2,.1,e-.1,n,.2,.2,t,"s")],Jo=(n,e,t,i=ht,s=Je,a=.8)=>{let o=[_(.21,e/2,.5,.42,e,a,i,"s"),_(n-.21,e/2,.5,.42,e,a,i,"s"),_(n/2,e-.2,.5,n,.4,a,i,"s"),_(n/2,e-.03,.5,n+.1,.1,a+.12,s)],l=n-.42*2,u=e-.4,c=t==="point"?[[.13,.75],[.27,.48],[.4,.22]]:t==="horse"?[[.12,1.02],[.2,.62],[.33,.26]]:[[.1,.72],[.2,.4],[.34,.18]];for(let[d,h]of c)for(let f of[0,1])o.push(_(f?n-.42-l*(.44-d)/2:.42+l*(.44-d)/2,u-h/2,.5,l*(.44-d),h,a,i,"s"));return t==="horse"&&o.push(_(.52,u-1.12,.5,.2,.16,a,s),_(n-.42-.1,u-1.12,.5,.2,.16,a,s)),o},pf=(n,e=gn,t=Je,i=.5,s=.5,a=1)=>[_(i,.1,s,.62*a,.2,.62*a,t),_(i,n/2,s,.4*a,n-.3,.4*a,e,"s"),_(i,n/2,s,.4*a,n-.32,.4*a,e,{ry:.785,s:1}),_(i,n-.1,s,.62*a,.2,.62*a,t)],yf=["#e88aa0","#f6c65a","#b99be8","#f4f0e6","#ee7a4e"],Aw=(n,e,t,i=.3,s=1)=>{let a=[];for(let r=0;r<n;r++){let o=Math.sin((r+s)*12.9898)*43758.5,l=o-Math.floor(o),u=Math.sin((r+s)*78.233)*12543.1,c=u-Math.floor(u),d=.18+l*(e-.36),h=.18+c*(t-.36);a.push(_(d,i+.1,h,.05,.24,.05,ns),_(d,i+.26,h,.17,.13,.17,yf[r%5]))}return a},Cw=(n="#f0e6d6",e=.5,t=.5)=>[_(e,.2,t,.28,.28,.5,n),_(e,.42,t+.24,.28,.25,.24,n),_(e-.09,.59,t+.24,.08,.12,.08,"#d98f55"),_(e+.09,.59,t+.24,.08,.12,.08,"#d98f55"),_(e,.42,t-.28,.09,.44,.09,"#d98f55")],mf=(n,e,t="#fff4d6")=>[_(n,.24,e,.24,.2,.36,t),_(n,.42,e+.13,.17,.18,.17,t),_(n,.4,e+.25,.1,.06,.1,"#ee9a3c")],gf=(n,e,t,i)=>[_(n,e,t,.16,.16,.24,i),_(n,e+.13,t+.09,.13,.13,.13,i),_(n,e+.12,t+.18,.05,.05,.08,"#ee9a3c"),_(n,e+.02,t-.17,.1,.05,.14,i)],he=(n,e,t,i,s,a={})=>({id:n,n:e,fam:t,size:i,box:s,...a}),Uc=["Walls and floors","Lights and glass","Arches and windows","Domes and roofs","Water","Garden and rest","From the road"],jo=[he("block","Sandstone block",0,[1,1,1],()=>[_(.5,.5,.5,1,1,1,ht,"s")]),he("floor","Sandstone floor",0,[1,1,1],()=>[_(.5,.04,.5,1,.1,1,Tn,"s")],{flat:1}),he("lantern","Brass lantern",1,[1,1,1],()=>[_(.5,.06,.5,.5,.12,.5,Rs),...ai(.5,.12,.5,1.3)],{light:1}),he("pane","Glass pane",1,[1,1,1],()=>[_(.5,.5,.5,.9,.9,.1,Lc,"a"),_(.5,.03,.5,1,.08,.18,Je),_(.5,.97,.5,1,.08,.18,Je),_(.03,.5,.5,.08,1,.18,Je),_(.97,.5,.5,.08,1,.18,Je)]),he("doorway","Plain doorway",2,[1,2,1],()=>[_(.09,1,.5,.18,2,.7,ht,"s"),_(.91,1,.5,.18,2,.7,ht,"s"),_(.5,1.85,.5,1,.3,.7,ht,"s"),_(.5,1.68,.5,.64,.06,.74,Je)],{walk:1,door:1}),he("window","Small window",2,[1,1,1],()=>[_(.5,.12,.5,1,.24,1,ht,"s"),_(.5,.88,.5,1,.24,1,ht,"s"),_(.12,.5,.5,.24,.54,1,ht,"s"),_(.88,.5,.5,.24,.54,1,ht,"s"),_(.5,.5,.5,.52,.52,.1,Lc,"a"),_(.5,.22,.98,.66,.08,.16,Je)]),he("flatroof","Flat roof",3,[2,1,2],()=>[_(1,.28,1,2,.56,2,ht,"s"),_(1,.72,.09,2,.34,.18,Tn,"s"),_(1,.72,1.91,2,.34,.18,Tn,"s"),_(.09,.72,1,.18,.34,1.7,Tn,"s"),_(1.91,.72,1,.18,.34,1.7,Tn,"s")],{roof:1}),he("smalldome","Small dome",3,[2,2,2],()=>wr(2,1.7,gn,Je),{roof:1,top:1}),he("pool","Pool",4,[2,1,2],()=>vr(2,2),{flat:1,water:1}),he("stream","Straight stream",4,[1,1,1],()=>[_(.5,.04,.5,.78,.09,1,Dn,"w"),...Qo("we")],{flat:1,water:1,flow:1}),he("flowers","Flower bed",5,[1,1,1],()=>[_(.5,.13,.5,.96,.26,.96,kt),_(.5,.24,.5,.82,.12,.82,"#5a4030"),...Aw(7,1,1,.28)],{bloom:1}),he("fruittree","Fruit tree",5,[2,3,2],()=>Nc(2,3,kt,Ai,ns,"#ee8a3a"),{tree:1}),he("step","Stone step",0,[1,1,1],()=>[_(.5,.17,.5,1,.34,1,Bt,"s"),_(.5,.5,.34,1,.34,.68,Bt,"s"),_(.5,.83,.17,1,.34,.34,Bt,"s")],{step:1,seat:1}),he("lowwall","Low wall",0,[1,1,1],()=>[_(.5,.25,.5,1,.5,.5,ht,"s"),_(.5,.55,.5,1,.12,.62,Tn)],{seat:1}),he("hanging","Hanging lantern",1,[1,1,1],()=>[_(.5,.88,.5,.04,.26,.04,Je),...ai(.5,.2,.5,1.1)],{light:1}),he("colorglass","Colored glass",1,[1,1,1],()=>[["#e2606f",.28,.72],["#f3bd4e",.72,.72],["#4fa7d6",.28,.28],["#62b276",.72,.28]].map(([n,e,t])=>_(e,t,.5,.4,.4,.12,n,"a")).concat([_(.5,.5,.5,.06,1,.18,Je),_(.5,.5,.5,1,.06,.18,Je),_(.5,.03,.5,1,.07,.2,Je),_(.5,.97,.5,1,.07,.2,Je),_(.03,.5,.5,.07,1,.2,Je),_(.97,.5,.5,.07,1,.2,Je)]),{color:1}),he("roundarch","Round arch",2,[3,3,1],()=>Jo(3,3,"round"),{walk:1,door:1}),he("woodgate","Wooden gate",2,[2,2,1],()=>[_(.1,1,.5,.2,2,.3,bt),_(1.9,1,.5,.2,2,.3,bt),_(1,1.93,.5,2,.16,.34,bt),_(.26,.85,.92,.1,1.5,.76,kt,"s"),_(1.74,.85,.92,.1,1.5,.76,kt,"s"),_(.33,.9,1.2,.06,.12,.12,$e),_(1.67,.9,1.2,.06,.12,.12,$e)],{walk:1,door:1}),he("finial","Gold finial",3,[1,1,1],()=>[_(.5,.08,.5,.5,.16,.5,Zo),_(.5,.3,.5,.3,.3,.3,$e,{ry:.785}),_(.5,.3,.5,.3,.3,.3,$e),_(.5,.56,.5,.18,.24,.18,$e),_(.5,.8,.5,.08,.32,.08,$e)],{top:1}),he("roofedge","Roof edge",3,[1,1,1],()=>[_(.5,.14,.5,1,.28,1,Tn,"s"),_(.5,.36,.5,1.1,.16,1.1,Je),_(.25,.66,.5,.36,.44,.5,ht,"s"),_(.75,.66,.5,.36,.44,.5,ht,"s")],{top:1}),he("bend","Stream bend",4,[1,1,1],()=>[_(.46,.04,.54,.92,.09,.92,Dn,"w"),...Qo("ne")],{flat:1,water:1,flow:1}),he("spring","Flowing spring",4,[1,1,1],()=>[_(.5,.05,.6,.86,.1,.8,Dn,"w"),_(.3,.3,.25,.5,.6,.44,Bt),_(.72,.22,.24,.42,.44,.42,Rs),_(.5,.52,.32,.26,.5,.2,"#8fd6ea","w"),_(.5,.18,.52,.3,.2,.2,"#c9f0f8","w"),_(.14,.12,.8,.2,.2,.2,Bt)],{card:1,water:1,flow:1}),he("palm","Palm tree",5,[1,4,1],()=>{let n=[0,1,2,3,4].map(e=>_(.5+e*.03,.36+e*.66,.5,.3-e*.02,.7,.3-e*.02,e%2?"#8a6038":"#7a5230"));for(let e=0;e<7;e++){let t=e*.898;n.push(_(.64+Math.cos(t)*.52,3.42,.5+Math.sin(t)*.52,1.02,.09,.3,e%2?Ai:ns,{ry:-t,rz:-.35}))}return n.push(_(.76,3.16,.7,.2,.26,.2,"#a2562c"),_(.42,3.14,.64,.18,.24,.18,"#a2562c")),n},{card:1,tree:1}),he("cat","Courtyard cat",5,[1,1,1],()=>Cw(),{small:1}),he("tallwall","Tall wall",0,[1,3,1],()=>[_(.5,1.5,.5,1,3,.9,ht,"s"),_(.5,.14,.5,1.04,.28,1,Tn),_(.5,2.9,.5,1.04,.2,1,Tn)]),he("tower","Tower wall",0,[2,2,2],()=>[_(1,1,1,1.9,2,1.34,ht,"s"),_(1,1,1,1.34,2,1.9,ht,"s"),_(1,1,1,1.66,1.99,1.66,ht,"s"),_(1,1.94,1,1.98,.12,1.42,Je),_(1,1.94,1,1.42,.12,1.98,Je)]),he("windowlamp","Window lamp",1,[1,1,1],()=>[_(.5,.5,.07,.3,.7,.14,bt),_(.5,.78,.3,.08,.08,.4,Je),...ai(.5,.22,.44,.95)],{light:1}),he("lamppost","Lamp post",1,[1,3,1],()=>[_(.5,.12,.5,.5,.24,.5,Rs),_(.5,1.15,.5,.14,2.1,.14,bt),...ai(.5,2.2,.5,1.3)],{light:1}),he("pointarch","Pointed arch",2,[3,3,1],()=>Jo(3,3,"point",gn,$n),{walk:1,door:1}),he("shutter","Shuttered window",2,[2,1,1],()=>[_(1,.1,.5,2,.2,.9,ht,"s"),_(1,.92,.5,2,.16,.9,ht,"s"),_(.12,.5,.5,.24,.7,.9,ht,"s"),_(1.88,.5,.5,.24,.7,.9,ht,"s"),_(1,.52,.5,.8,.66,.1,Lc,"a"),_(.42,.52,.94,.4,.68,.1,$n),_(1.58,.52,.94,.4,.68,.1,$n)]),he("tealdome","Teal dome",3,[3,2,3],()=>wr(3,2,$n,Je),{roof:1,top:1}),he("slope","Sloped roof",3,[1,1,1],()=>[0,1,2,3].map(n=>_(.5,.125+n*.25,.5-n*.125,1.02,.25,1-n*.25,n%2?"#b8573f":"#c9654a","s")),{roof:1}),he("watersteps","Water steps",4,[1,1,1],()=>[_(.5,.16,.5,1,.32,1,Bt),_(.5,.48,.32,1,.32,.64,Bt),_(.5,.78,.15,1,.3,.3,Bt),_(.5,.35,.8,.6,.08,.42,Dn,"w"),_(.5,.67,.47,.6,.08,.36,Dn,"w"),_(.5,.96,.15,.6,.08,.32,Dn,"w"),_(.5,.5,.65,.6,.34,.07,"#a8e2f0","w"),_(.5,.8,.31,.6,.32,.07,"#a8e2f0","w")],{water:1,flow:1,step:1}),he("fountain","Small fountain",4,[2,2,2],()=>[...vr(2,2,gn),_(1,.5,1,.34,.8,.34,gn),_(1,.94,1,.9,.12,.9,Je),_(1,1.02,1,.74,.08,.74,Dn,"w"),_(1,1.26,1,.14,.44,.14,"#d5f3fa","w"),...[[-.36,0],[.36,0],[0,.36],[0,-.36]].map(([n,e])=>_(1+n,.6,1+e,.1,.7,.1,"#d5f3fa","w"))],{water:1}),he("birds","Songbirds",5,[1,1,1],()=>[_(.5,.28,.5,.1,.56,.1,bt),_(.5,.56,.5,.9,.07,.09,bt),...gf(.24,.7,.5,"#4f97c9"),...gf(.74,.7,.5,"#e8b04a")],{small:1}),he("goldtree","Gold-trunk tree",5,[2,3,2],()=>Nc(2,3,$e,"#7fb35a","#69a04c","#f6c84e",.36),{card:1,tree:1}),he("column","Round column",0,[1,3,1],()=>pf(3)),he("carpet","Spread carpet",0,[2,1,3],()=>[_(1,.03,1.5,1.9,.07,2.86,"#8f2f3f","s"),_(1,.06,1.5,1.5,.05,2.4,ff),_(1,.08,1.5,.6,.04,.6,$e,{ry:.785}),_(1,.08,.62,.3,.04,.3,$e,{ry:.785}),_(1,.08,2.38,.3,.04,.3,$e,{ry:.785}),_(1,.03,.04,1.8,.05,.1,"#f0dfb4"),_(1,.03,2.96,1.8,.05,.1,"#f0dfb4")],{card:1,flat:1,rug:1}),he("starstone","Star stone",1,[1,1,1],()=>[_(.5,.04,.5,1,.1,1,Bt),_(.5,.09,.5,.46,.06,.46,br,"g"),_(.5,.09,.5,.46,.06,.46,br,{ry:.785,g:1})],{flat:1,glowpath:1}),he("glowpath","Glowing path",1,[1,1,1],()=>[_(.5,.04,.5,1,.1,1,Tn),_(.5,.08,.5,.62,.05,.62,"#ffe7b0","g"),_(.5,.1,.5,.36,.05,.36,Tn,{ry:.785})],{flat:1,glowpath:1}),he("trellis","Trellis arch",2,[2,3,1],()=>{let n=[_(.12,1.4,.3,.1,2.8,.1,kt),_(.12,1.4,.7,.1,2.8,.1,kt),_(1.88,1.4,.3,.1,2.8,.1,kt),_(1.88,1.4,.7,.1,2.8,.1,kt),_(1,2.76,.5,2,.12,.7,kt)];for(let e=0;e<8;e++)n.push(_(e%2?1.88:.12,.5+e*.3,.5,.3,.3,.6,e%3?Ai:ns));for(let e=0;e<6;e++)n.push(_(.25+e*.3,2.84,.4+e%2*.25,.34,.2,.34,Ai),_(.25+e*.3,2.92,.4+e%2*.25,.14,.14,.14,yf[e%5]));return n},{walk:1,door:1}),he("balcony","Wooden balcony",2,[3,1,1],()=>[_(1.5,.1,.5,3,.2,1,kt,"s"),_(1.5,.82,.93,3,.1,.1,bt),_(.05,.82,.5,.1,.1,.9,bt),_(2.95,.82,.5,.1,.1,.9,bt),...[.06,.55,1.03,1.5,1.97,2.45,2.94].map(n=>_(n,.5,.93,.08,.64,.08,bt))]),he("golddome","Gold dome",3,[3,2,3],()=>wr(3,2,$e,uf,6),{roof:1,top:1}),he("vineroof","Vine roof",3,[2,1,2],()=>{let n=[_(.1,.12,1,.14,.18,2,kt),_(1.9,.12,1,.14,.18,2,kt),...[.15,.58,1,1.42,1.85].map(e=>_(1,.26,e,2.1,.12,.12,bt))];for(let e=0;e<9;e++)n.push(_(.3+e%3*.7,.42,.3+Math.floor(e/3)*.7,.6,.24,.6,e%2?Ai:ns));return n.push(_(.6,.08,.7,.16,.26,.16,"#7b4a94"),_(1.4,.06,1.3,.16,.26,.16,"#7b4a94")),n},{roof:1}),he("milk","Milk stream",4,[1,1,1],()=>[_(.5,.04,.5,.78,.09,1,"#fffaf0","w"),...Qo("we",uf)],{card:1,flat:1,water:1,flow:1}),he("honey","Honey stream",4,[1,1,1],()=>[_(.5,.04,.5,.78,.09,1,"#f0ab35","w"),...Qo("we",Zo)],{card:1,flat:1,water:1,flow:1}),he("lote","Lote tree",5,[3,3,3],()=>[_(1.5,.7,1.5,.44,1.4,.44,"#7d5c3a"),_(1.5,1.6,1.5,2.8,.5,2.2,"#7da35c"),_(1.5,1.6,1.5,2.2,.5,2.8,"#7da35c"),_(1.5,2.1,1.5,1.9,.5,1.9,"#6c9350"),_(1.5,2.55,1.5,1.1,.36,1.1,"#7da35c"),...[[.5,.9],[2.4,1.1],[1.2,2.6],[2,.5],[.7,2],[2.5,2.1]].map(([n,e])=>_(n,1.32,e,.17,.17,.17,"#d8b23c"))],{card:1,tree:1}),he("pomegranate","Pomegranate tree",5,[2,3,2],()=>Nc(2,2.8,"#8a6a4a","#5a9156","#497f48","#c93a45"),{card:1,tree:1}),he("bridge","Stone bridge",0,[1,1,3],()=>[_(.5,.2,.25,1,.4,.5,Bt,"s"),_(.5,.2,2.75,1,.4,.5,Bt,"s"),_(.5,.46,.8,1,.22,.8,Bt,"s"),_(.5,.46,2.2,1,.22,.8,Bt,"s"),_(.5,.56,1.5,1,.22,1,Bt,"s"),_(.06,.84,1.5,.12,.34,2.4,Rs),_(.94,.84,1.5,.12,.34,2.4,Rs)],{step:1,over:1,span:1}),he("upper","Upper room",0,[3,4,3],()=>{let n=[];for(let e of[.3,2.7])for(let t of[.3,2.7])n.push(...pf(1.7,gn,Je,e,t,.8));n.push(_(1.5,1.8,1.5,3,.22,3,ht,"s"));for(let e of[.2,2.8])for(let t of[.2,2.8])n.push(_(e,2.75,t,.4,1.7,.4,ht,"s"));n.push(_(1.5,3.6,1.5,3.1,.24,3.1,$n),_(1.5,3.8,1.5,2.2,.24,2.2,df));for(let e of[.16,2.84])n.push(_(1.5,2.12,e,2.3,.4,.16,Tn),_(e,2.12,1.5,.16,.4,2.3,Tn));return n.push(...ai(1.5,2.9,1.5,1.1)),n},{card:1,walk:1,light:1,roof:1}),he("floating","Floating lantern",1,[1,1,1],()=>[_(.5,.12,.5,.62,.08,.62,ns,{ry:.4}),...ai(.5,.16,.5,1.1)],{light:1}),he("clearwall","Clear wall",1,[1,3,1],()=>[_(.5,1.5,.5,.94,2.86,.14,"#d9f2f4","a"),_(.5,.05,.5,1,.12,.26,$e),_(.5,2.95,.5,1,.12,.26,$e),_(.04,1.5,.5,.08,3,.22,$e),_(.96,1.5,.5,.08,3,.22,$e)],{card:1}),he("horsearch","Horseshoe arch",2,[3,3,1],()=>Jo(3,3,"horse","#efdcc0","#b8573f"),{walk:1,door:1}),he("roundwindow","Round window",2,[2,2,1],()=>[_(1,.16,.5,2,.32,.9,ht,"s"),_(1,1.84,.5,2,.32,.9,ht,"s"),_(.16,1,.5,.32,1.4,.9,ht,"s"),_(1.84,1,.5,.32,1.4,.9,ht,"s"),...[[.42,.42],[1.58,.42],[.42,1.58],[1.58,1.58]].map(([n,e])=>_(n,e,.5,.3,.3,.9,ht,"s")),_(1,1,.5,1.4,1.4,.1,"#9fd8e4","a"),_(1,1,.52,.08,1.4,.14,Je),_(1,1,.52,1.4,.08,.14,Je)]),he("ribdome","Ribbed dome",3,[3,3,3],()=>{let n=wr(3,2.9,"#3f7fae",$e,7);for(let e=0;e<6;e++){let t=(e+.3)/6.4,i=Math.sqrt(Math.max(.05,1-t*t))*2.9,s=.2+(e+.5)*.36;n.push(_(1.5,s,1.5,i+.06,.37,.22,$e),_(1.5,s,1.5,.22,.37,i+.06,$e))}return n},{roof:1,top:1}),he("awning","Striped awning",3,[2,1,1],()=>[0,1,2,3,4,5].map(n=>_(.17+n*.333,.62,.5,.335,.08,1.16,n%2?"#fff3d8":"#c94f5d",{rx:.45})).concat([0,1,2,3,4,5].map(n=>_(.17+n*.333,.3,1,.33,.22,.06,n%2?"#fff3d8":"#c94f5d"))),{roof:1}),he("tallfountain","Tall fountain",4,[3,3,3],()=>[...vr(3,3,gn),_(1.5,.6,1.5,.5,1.1,.5,gn),_(1.5,1.14,1.5,1.7,.14,1.7,Je),_(1.5,1.24,1.5,1.5,.08,1.5,Dn,"w"),_(1.5,1.6,1.5,.3,.8,.3,gn),_(1.5,2,1.5,.9,.12,.9,Je),_(1.5,2.08,1.5,.74,.08,.74,Dn,"w"),_(1.5,2.4,1.5,.16,.6,.16,"#d5f3fa","w"),...[0,1,2,3,4,5,6,7].map(n=>_(1.5+Math.cos(n*.785)*.8,.65,1.5+Math.sin(n*.785)*.8,.12,1.1,.12,"#d5f3fa","w")),...[0,1,2,3].map(n=>_(1.5+Math.cos(n*1.57)*.4,1.62,1.5+Math.sin(n*1.57)*.4,.1,.74,.1,"#d5f3fa","w"))],{water:1}),he("lily","Lily pond",4,[2,1,2],()=>[...vr(2,2,Bt,"#4a9fb8"),...[[.6,.7,.42],[1.35,.55,.32],[1.3,1.35,.46],[.55,1.45,.3]].flatMap(([n,e,t])=>[_(n,.11,e,t,.04,t,Ai,{ry:n}),_(n,.11,e,t,.04,t,ns,{ry:n+.785})]),_(1.3,.2,1.35,.2,.14,.2,"#f3a6bd"),_(.6,.2,.7,.18,.12,.18,"#fff4e6")],{flat:1,water:1}),he("couch","Raised couch",5,[3,1,1],()=>[_(.2,.18,.2,.16,.36,.16,$e),_(2.8,.18,.2,.16,.36,.16,$e),_(.2,.18,.8,.16,.36,.16,$e),_(2.8,.18,.8,.16,.36,.16,$e),_(1.5,.42,.5,2.9,.18,.94,Zo),_(1.5,.58,.54,2.6,.18,.8,ff,"s"),_(1.5,.82,.1,2.8,.5,.16,gn),_(.12,.78,.5,.2,.4,.86,gn),_(2.88,.78,.5,.2,.4,.86,gn),_(.5,.76,.3,.44,.32,.2,"#d6a83e"),_(2.5,.76,.3,.44,.32,.2,"#d6a83e")],{card:1,seat:1}),he("cushions","Row of cushions",5,[3,1,1],()=>["#3f7a5a","#d6a83e","#8f2f3f","#3f7a5a"].flatMap((n,e)=>[_(.42+e*.72,.16,.5,.64,.3,.7,n,"s"),_(.42+e*.72,.32,.5,.2,.06,.2,"#f0dfb4",{ry:.785})]),{card:1,cushion:4,seat:1}),he("silver","Silver brick",0,[1,1,1],()=>[_(.5,.5,.5,1,1,1,Dc,"s"),_(.5,.5,.5,1.02,.06,1.02,"#f4f7fa"),_(.5,.97,.5,1.02,.06,1.02,"#f4f7fa")],{card:1}),he("gold","Gold brick",0,[1,1,1],()=>[_(.5,.5,.5,1,1,1,"#f2c14a","s"),_(.5,.5,.5,1.02,.06,1.02,"#ffe49a"),_(.5,.97,.5,1.02,.06,1.02,"#ffe49a")],{card:1}),he("cups","Silver cups",1,[1,1,1],()=>[_(.5,.2,.5,.4,.4,.4,bt),_(.5,.43,.5,.94,.08,.94,$e),...[[.28,.3],[.72,.32],[.5,.72]].flatMap(([n,e])=>[_(n,.52,e,.14,.1,.14,Dc),_(n,.67,e,.2,.22,.2,"#e8f3f8","a"),_(n,.62,e,.13,.12,.13,Dc)])],{card:1}),he("stars","Starry ceiling",1,[2,1,2],()=>{let n=[_(1,.12,1,2,.24,2,"#23356e","s")];for(let e=0;e<9;e++)n.push(_(.35+e%3*.65,.26,.35+Math.floor(e/3)*.65,.18,.05,.18,br,{ry:e*.5,g:1}),_(.35+e%3*.65,-.01,.35+Math.floor(e/3)*.65,.18,.05,.18,br,{ry:e*.5,g:1}));return n},{roof:1}),he("greatgate","Great gate",2,[4,4,1],()=>[...Jo(4,4,"round",gn,$e,.95),_(.62,1.35,1.02,.14,2.6,1,"#2f8f86","s"),_(3.38,1.35,1.02,.14,2.6,1,"#2f8f86","s"),...[.7,1.35,2].flatMap(n=>[_(.7,n,1.05,.06,.2,.2,$e),_(3.3,n,1.05,.06,.2,.2,$e)]),_(2,4.02,.5,.5,.26,.5,$e)],{card:1,walk:1,door:1}),he("lattice","Star-lattice window",2,[2,2,1],()=>{let n=[_(1,.1,.5,2,.2,.5,kt,"s"),_(1,1.9,.5,2,.2,.5,kt,"s"),_(.1,1,.5,.2,2,.5,kt,"s"),_(1.9,1,.5,.2,2,.5,kt,"s"),_(1,1,.42,1.6,1.6,.05,"#ffe0a0","a")];for(let e of[.6,1.4])for(let t of[.6,1.4])n.push(_(e,t,.5,.5,.5,.07,bt),_(e,t,.5,.5,.5,.08,bt,{rz:.785}),_(e,t,.55,.26,.26,.06,$e,{rz:.785}));return n}),he("pearldome","Pearl dome",3,[4,3,4],()=>wr(4,3,"#fbf6ec",$e,8),{card:1,roof:1,top:1}),he("towertop","Tower top",3,[2,2,2],()=>[_(1,.12,1,2.1,.24,1.5,Je),_(1,.12,1,1.5,.24,2.1,Je),_(1,.55,1,1.5,.7,1.5,ht,"s"),_(1,.55,1,1.5,.7,1.5,ht,{ry:.785,s:1}),_(1,1.06,1,1.9,.34,1.5,$n),_(1,1.06,1,1.5,.34,1.9,$n),_(1,1.36,1,1.3,.3,1.3,df),_(1,1.6,1,.7,.2,.7,$n),_(1,1.78,1,.24,.2,.24,$e)],{roof:1,top:1}),he("waterfall","Waterfall",4,[2,3,1],()=>[_(1,1.5,.25,2,3,.5,Rs),_(.2,.9,.6,.4,1.8,.4,Bt),_(1.8,1.1,.6,.4,2.2,.4,Bt),_(1,1.5,.56,1.16,2.9,.12,"#8fd6ea","w"),_(.8,1.6,.64,.18,2.4,.06,"#e2f7fc","w"),_(1.25,1.3,.64,.14,2,.06,"#e2f7fc","w"),_(1,.08,.76,1.6,.14,.48,Dn,"w"),_(1,2.98,.3,1.2,.08,.5,Dn,"w")],{water:1,flow:1}),he("grandpool","Grand pool",4,[4,1,4],()=>[...vr(4,4,gn),_(2,.06,2,1.1,.07,1.1,"#2f86a8",{ry:.785}),_(2,.06,2,1.1,.07,1.1,"#2f86a8"),...[[.1,.1],[3.9,.1],[.1,3.9],[3.9,3.9]].map(([n,e])=>_(n,.2,e,.32,.4,.32,$e))],{flat:1,water:1}),he("shadetree","Great shade tree",5,[4,4,4],()=>[_(2,1,2,.7,2,.7,"#7a5433"),_(2,1,2,.7,2,.7,"#6b4728",{ry:.785}),_(1.2,1.9,2,1.2,.26,.26,"#7a5433",{rz:-.4}),_(2.8,1.9,2,1.2,.26,.26,"#7a5433",{rz:.4}),_(2,2.5,2,4.2,.7,3,Ai),_(2,2.5,2,3,.7,4.2,Ai),_(2,3.05,2,3.3,.6,3.3,ns),_(2,3.55,2,2,.5,2,Ai)],{card:1,tree:1,walk:1}),he("ducks","Ducks",5,[1,1,1],()=>[...mf(.36,.42),...mf(.72,.62,"#e8c46a")],{small:1,duck:1}),he("kite","Zayd's kite",6,[1,3,1],()=>[_(.5,.06,.5,.3,.12,.3,Rs),_(.5,1,.5,.03,1.9,.03,"#fff3d8"),_(.5,2.3,.5,.74,.74,.06,"#c94f5d",{rz:.785}),_(.5,2.3,.53,.36,.36,.05,"#f6c65a",{rz:.785}),_(.5,1.7,.54,.16,.08,.05,$n),_(.56,1.45,.54,.16,.08,.05,"#f6c65a")],{road:"before-dawn"}),he("shadecloth","Shade cloth",6,[3,2,3],()=>[...[[.1,.1],[2.9,.1],[.1,2.9],[2.9,2.9]].map(([n,e])=>_(n,.95,e,.12,1.9,.12,kt)),_(1.5,1.9,1.5,3,.08,3,$n,"s"),_(1.5,1.95,1.5,2,.06,2,"#fff3d8")],{road:"white-plain",walk:1,roof:1}),he("ferry","Little ferry",6,[3,1,1],()=>[_(1.5,.18,.5,2.4,.24,.8,kt),_(.24,.32,.5,.4,.4,.6,bt),_(2.76,.32,.5,.4,.4,.6,bt),_(1.5,.38,.1,2.3,.2,.1,bt),_(1.5,.38,.9,2.3,.2,.1,bt),_(1.5,.4,.5,.3,.1,.8,"#a8784a"),...ai(.24,.52,.5,.7)],{road:"long-wait",light:1}),he("desk","Writing desk",6,[1,1,1],()=>[_(.5,.52,.5,.96,.1,.7,kt,"s"),...[[.1,.22],[.9,.22],[.1,.78],[.9,.78]].map(([n,e])=>_(n,.24,e,.1,.48,.1,bt)),_(.44,.59,.52,.42,.03,.34,"#fff8e4"),_(.8,.65,.36,.14,.16,.14,"#2a3a6a"),_(.8,.82,.36,.05,.26,.05,"#fff3d8",{rz:.4})],{road:"blotted-page"}),he("fivelamps","Five-lamp stand",6,[2,2,1],()=>[_(1,.08,.5,.8,.16,.6,Zo),_(1,.6,.5,.12,1,.12,$e),_(1,1.08,.5,1.9,.1,.12,$e),...[.14,.57,1,1.43,1.86].flatMap(n=>ai(n,1.12,.5,.8))],{road:"five-lamps",light:1}),he("stall","Market stall",6,[2,2,1],()=>[_(1,.4,.5,1.8,.8,.8,kt),_(1,.84,.5,1.96,.08,.96,"#a8784a"),_(.1,1.2,.1,.1,1.5,.1,bt),_(1.9,1.2,.1,.1,1.5,.1,bt),...[0,1,2,3,4,5].map(n=>_(.17+n*.333,1.82,.5,.335,.08,1.2,n%2?"#fff3d8":$n,{rx:.25})),...["#e0a43c","#c8553d","#7aa850","#e0a43c"].map((n,e)=>_(.34+e*.44,.98,.5,.3,.2,.36,n))],{road:"honest-merchant"}),he("tent","Caravan tent",6,[3,2,3],()=>[0,1,2,3,4,5].map(n=>_(1.5,.17+n*.32,1.5,2.9-n*.44,.34,2.9-n*.44,n%2?"#f0e2c4":"#b5653a","s")).concat([_(1.5,.55,2.86,.7,1.1,.2,"#4a2f34"),_(1.5,2,1.5,.2,.2,.2,$e)]),{road:"thirsty-caravan",roof:1}),he("ropebridge","Rope bridge",6,[1,1,4],()=>[...Array.from({length:8},(n,e)=>_(.5,.34-Math.sin((e+.5)/8*Math.PI)*.12,.25+e*.5,.94,.09,.42,kt)),...[.06,.94].flatMap(n=>[_(n,.5,.1,.14,1,.14,bt),_(n,.5,3.9,.14,1,.14,bt),_(n,.8,2,.05,.05,3.8,"#d8bd8a")]),...ai(.06,1,.1,.6),...ai(.94,1,3.9,.6)],{road:"bridge-of-lanterns",step:1,over:1,span:1,light:1}),he("jar","Mended jar",6,[1,1,1],()=>[_(.5,.06,.5,.36,.12,.36,"#4f9ab0"),_(.5,.36,.5,.6,.5,.6,"#4f9ab0"),_(.5,.36,.5,.52,.5,.52,"#4f9ab0",{ry:.785}),_(.5,.68,.5,.3,.18,.3,"#4f9ab0"),_(.5,.8,.5,.44,.08,.44,"#6fb6c8"),_(.42,.4,.81,.04,.4,.03,$e,{rz:.4}),_(.6,.34,.81,.04,.3,.03,$e,{rz:-.7})],{road:"the-archway"}),he("table","Long table",6,[4,1,1],()=>[_(2,.5,.5,3.9,.1,.9,kt,"s"),...[.2,3.8].flatMap(n=>[_(n,.24,.2,.14,.46,.14,bt),_(n,.24,.8,.14,.46,.14,bt)]),_(2,.56,.5,3.4,.04,.4,"#fff3d8"),...[.6,1.5,2.5,3.4].flatMap((n,e)=>[_(n,.62,.5,.42,.08,.42,e%2?"#4f9ab0":"#c8764a"),_(n,.7,.5,.28,.14,.28,["#e0a43c","#c93a45","#d9a05a","#7aa850"][e])])],{road:"home"})],ke=Object.fromEntries(jo.map(n=>[n.id,n])),wf=["block","floor","lantern","pane","doorway","window","flatroof","smalldome","pool","stream","flowers","fruittree"],Is=[["Sandstone stripe",(n,e)=>{e("#e8d3a6",0,0,64,64);for(let t=0;t<4;t++)e("#cda468",0,t*16+4,64,7)}],["Brass star",(n,e,t)=>{e("#6d4f2a",0,0,64,64),t(32,32,26,8,"#e9b93f")}],["Blue wave",(n,e)=>{e("#3f8fb8",0,0,64,64),n.strokeStyle="#d9f1f7",n.lineWidth=5;for(let t=10;t<64;t+=21){n.beginPath();for(let i=-8;i<72;i++)n.lineTo(i,t+Math.sin(i/64*Math.PI*4)*5);n.stroke()}}],["Teal tile",(n,e)=>{e("#e9dcc0",0,0,64,64);for(let t=0;t<2;t++)for(let i=0;i<2;i++)e("#2f8f86",i*32+2,t*32+2,28,28),e("#4fb0a4",i*32+9,t*32+9,14,14)}],["Reed green",(n,e)=>{e("#7fa35a",0,0,64,64);for(let t=0;t<8;t++)e(t%2?"#5d8146":"#9cbb74",t*8+1,0,5,64)}],["Blossom",(n,e,t,i)=>{e("#fbeee2",0,0,64,64);for(let[s,a]of[[16,16],[48,48],[48,16],[16,48]]){for(let r=0;r<5;r++)i(s+Math.cos(r*1.257)*7,a+Math.sin(r*1.257)*7,5,"#e88aa0");i(s,a,4,"#f6c65a")}}],["Rainbow glass",(n,e)=>["#d9566a","#ee9a4a","#f3cf5a","#6db873","#4fa0cf","#8f79c9"].forEach((t,i)=>e(t,0,i*10.7,64,11))],["Night sky",(n,e,t)=>{e("#1d2c62",0,0,64,64),[[14,16,7],[46,12,5],[32,38,8],[12,52,5],[54,50,6]].forEach(([i,s,a])=>t(i,s,a,4,"#ffe2a0"))}],["Mosaic",(n,e)=>{let t=["#2f8f86","#e0a43c","#c8553d","#f1e8d6","#3f7fae"];for(let i=0;i<8;i++)for(let s=0;s<8;s++)e(t[(s*3+i*5+s*i%3)%5],s*8+.6,i*8+.6,6.8,6.8)}],["Gold thread",(n,e)=>{e("#7c2f43",0,0,64,64),n.strokeStyle="#f0c25a",n.lineWidth=2.5;for(let t=-64;t<128;t+=16)n.beginPath(),n.moveTo(t,0),n.lineTo(t+64,64),n.moveTo(t+64,0),n.lineTo(t,64),n.stroke()}],["Woven rug",(n,e)=>{for(let t=0;t<8;t++)for(let i=0;i<8;i++)e((i+t)%2?"#a83f4a":"#e0b45c",i*8,t*8,8,8);e("#2f5d50",0,26,64,12),e("#f1e2c0",0,30,64,4)}],["Eight-point star",(n,e,t)=>{e("#e9dcc0",0,0,64,64),t(32,32,30,8,"#2f6f9a"),t(32,32,15,8,"#f1e8d6"),t(32,32,8,8,"#e0a43c")}]];var ct=(n,e,t,i,s,a,r,o,l,u,c,d)=>({id:n,place:e,name:t,learns:i,skill:s,gives:a,home:r,who:o,at:l,act:u,...c,run:d}),Kt=[{id:"well-lane",quest:"well-lane-lit",name:"Well Lane",about:"A narrow lane with blue doors",story:"khadijah"},{id:"bakers-square",quest:"bakers-square-lit",name:"Baker's Square",about:"Warm ovens and striped awnings",story:"fatimah"},{id:"orchard",quest:"orchard-lit",name:"The Orchard",about:"Goats, stone walls and a small stream",story:"maryam"},{id:"harbor",quest:"harbor-lit",name:"The Harbor",about:"Wooden boats, nets and a lighthouse",story:"asiyah"},{id:"hilltop-school",quest:"hilltop-school-lit",name:"Hilltop School",about:"A school with a view of everything"}],is=[ct("water-for-grandmother",0,"Water for Grandmother","Helping elders","Planning a path",["step","lowwall"],"Carry something heavy for a grown-up.","Grandmother","c","Help",{see:"A water jar, and nobody to carry it.",ask:"My knees say no to the steps today.",thanks:"JazakAllahu khayran. That means: may Allah reward you with good.",feel:"Her knees can rest now."},["route",{title:"Find a path with no steps",note:"Tap the squares, one by one, from the jar to her door.",item:"jar",goal:"house",wall:"steps",maps:[["S..",".#.","..G"],["S.#.",".#..","...#","#..G"],["S.#..","..#.#","#....","..##.",".#..G"]]}]),ct("the-lost-kite",0,"The Lost Kite","Caring about someone else's worry","Looking carefully",["hanging","colorglass"],"Help someone look for something they lost.","Zayd","d","Help",{see:"Zayd keeps looking up, and then down.",ask:"My kite flew off! It has a red tail.",thanks:"You found it! I thought it was gone forever.",feel:"He was worried, and you kept looking."},["search"]),ct("the-broken-bench",0,"The Broken Bench","Fixing things everyone uses","Fitting shapes",["roundarch","woodgate"],"Mend one small thing with a grown-up.","Ammu Bilal","e","Help",{see:"Nobody can sit here. The bench has holes.",ask:"I have the pieces. Which one goes where?",thanks:"Come and sit. It holds!",feel:"Now everyone who passes by can rest."},["fit",{title:"Mend the bench",note:"Tap a piece, then tap the hole it fits.",sets:[["square","circle","tri"],["square","circle","tri","hex"],["square","circle","tri","hex","star"]]}]),ct("dates-at-the-well",0,"Dates at the Well","Sharing fairly","Dividing equally",["finial","roofedge"],"Share a snack so that it comes out even.","Ammu Tariq","g","Help",{see:"Three friends, and one bowl of dates.",ask:"I want each of them to have the same.",thanks:"Nobody got more. Nobody is looking sideways.",feel:"Fair feels calm, doesn't it?"},["share",{title:"The same for everyone",note:"Tap a plate to put a date on it. Tap a date to take it back.",item:"date",people:["Sara","Umar","Lina"],n:[6,9,12]}]),ct("a-safe-path",0,"A Safe Path","Moving harm out of the way","Sorting",["bend","spring"],"Clear the toys off one walkway.","Khala Noura","h","Help",{see:"Look at the ground. Somebody could get hurt.",ask:"My cart cannot pass. What should we move?",thanks:"Now the little ones can run here.",feel:"The Prophet ﷺ said that moving harm from the road is charity."},["sort",{title:"Clear the path",note:"What could hurt somebody? Move it. Leave the rest.",bins:["Move it away","Leave it"],items:[["thorn",0],["flower",1],["rock",0],["glass",0],["cat",1],["nail",0],["grass",1],["rope",0]],n:[4,6,8]}]),ct("the-thirsty-cat",0,"The Thirsty Cat","Kindness to animals","Pouring and measuring",["palm","cat"],"Fill a water bowl for a pet or the birds.","Thirsty cat","i","Help",{see:"Listen. Somebody small is thirsty.",by:"Ammu Tariq",ask:"The well is deep, and she is little. Could you help her?",thanks:"Ah, look at her drink. JazakAllahu khayran.",feel:"She can't say thank you. You helped her anyway."},["pour",{title:"Fill her bowl",note:"Pour until the water reaches the line. Stop before it spills.",fill:"water",cups:[[["bowl",4]],[["bowl",5]],[["bowl",6]]]}]),ct("bread-before-sunset",1,"Bread Before Sunset","Feeding others","Planning a route",["tallwall","tower"],"Take a plate of food to a neighbor with a grown-up.","Khala Salma","c","Help",{see:"Warm bread, and doors that are waiting.",ask:"Every house needs a loaf before sunset. I baked too much, as always.",thanks:"Every table has bread tonight.",feel:"Somebody is smelling warm bread right now."},["route",{title:"Bread for every door",note:"Visit every house, then come back to the oven. No street twice.",item:"bread",goal:"oven",wall:"wall",must:"house",maps:[["S*.",".#.","G.*"],["S...",".#G#","*..*","..*."],["S.*.#","#.#..","..*.*",".#.#.","*...G"]]}]),ct("the-missing-coin",1,"The Missing Coin","Honesty","Following clues",["windowlamp","lamppost"],"Give back something that is not yours.","A coin on the ground","d","Pick up",{see:"A coin, shining by the awning. It is not ours.",by:"Khala Salma",ask:"Somebody dropped it. I saw a little. Shall we work it out?",thanks:"My coin! You could have kept it.",feel:"You gave it back. That is honesty."},["clues",{title:"Whose coin is it?",note:"Listen to each clue. Then tap the person it belongs to."}]),ct("the-oven-door",1,"The Oven Door","Helping someone with their work","Putting steps in order",["pointarch","shutter"],"Help cook one part of dinner.","Karim","e","Help",{see:"Karim has flour up to his elbows.",ask:"I forgot what comes next! Can you help me?",thanks:"It rose! It never rises for me.",feel:"Work is lighter with two."},["order",{title:"Bake the bread",note:"What comes first? Tap the steps in order.",steps:[["flour","Mix the flour and water"],["dough","Push and fold the dough"],["rise","Let it rest and rise"],["loaf","Shape the loaves"],["oven","Bake them in the oven"]],pick:[[0,1,4],[0,1,2,4],[0,1,2,3,4]]}]),ct("soup-for-everyone",1,"Soup for Everyone","Making sure nobody is left out","Measuring",["tealdome","slope"],"Serve everyone else first.","Khala Salma","g","Help",{see:"One pot, and a long table.",ask:"Everyone gets a bowl. Nobody should be left out.",thanks:"Look, the last bowl is as full as the first.",feel:"Nobody had to ask, what about me?"},["pour",{title:"The same in every bowl",note:"Fill every bowl up to the line.",fill:"soup",cups:[[["bowl",3],["bowl",3]],[["bowl",4],["bowl",4],["bowl",4]],[["bowl",4],["bowl",4],["bowl",4],["bowl",4]]]}]),ct("after-the-market",1,"After the Market","Not wasting","Sorting",["watersteps","fountain"],"Sort the recycling.","Uncle Hamza","h","Help",{see:"The market went home. The mess stayed.",ask:"Some of this is not rubbish at all.",thanks:"There is hardly anything left to throw!",feel:"You saw what each thing could still be."},["sort",{title:"What could this still be?",note:"Tap where each thing should go.",bins:["Someone can eat it","For the goats","Use it again"],items:[["loaf",0],["peel",1],["crate",2],["apple",0],["leaf",1],["pot",2],["date",0],["cloth",2]],n:[4,6,8]}]),ct("crumbs-for-the-birds",1,"Crumbs for the Birds","Small kindnesses count","Counting",["birds","goldtree"],"Put out seeds for the birds.","Samira","i","Help",{see:"Little birds, watching the bread.",ask:"One crumb for each bird. Can you count them?",thanks:"They ate from your hand!",feel:"It was only crumbs. To them it was dinner."},["count",{title:"One crumb for each bird",note:"Put out as many crumbs as there are birds.",rounds:[[2,3],[4,6,5],[6,9,8]]}]),ct("the-heavy-basket",2,"The Heavy Basket","Working together","Balancing weight",["column","carpet"],"Carry the shopping in with someone.","Ammu Rashid","c","Help",{see:"That basket is bigger than he is.",ask:"If we make it into two, we can each take one.",thanks:"The same on both sides. Now we can walk!",feel:"You carried half, and he carried half."},["balance",{title:"Two baskets, the same weight",note:"Tap a fruit to move it: left, right, or back. Make the beam level.",sets:[[["apple",1],["apple",1],["melon",2]],[["melon",3],["apple",1],["apple",1],["apple",1],["orange",2]],[["melon",5],["orange",2],["orange",2],["apple",1],["melon",4],["orange",2]]]}]),ct("the-little-lost-goat",2,"The Little Lost Goat","Looking after what you are trusted with (amanah)","Following tracks",["starstone","glowpath"],"Look after one thing all day without being asked.","Hana","d","Help",{see:"Hana is counting her goats again.",ask:"I looked away once, and Biscuit was gone.",thanks:"Biscuit! I promised to look after you.",feel:"Amanah means looking after what you are trusted with."},["tracks"]),ct("mend-the-fence",2,"Mend the Fence","Looking after shared things","Patterns",["trellis","balcony"],"Fix a toy that everyone uses.","Khala Zainab","e","Help",{see:"There are gaps in the fence.",ask:"It goes in a pattern. Help me finish it.",thanks:"Straight and strong. The goats will complain.",feel:"You fixed something that belongs to everyone."},["pattern",{title:"What comes next?",note:"Look at the fence. Tap the board that fits the gap.",rounds:[["ABABAb","ABaBAB"],["AABAAb","ABBAbB","ABCABc"],["AABBAaBB","ABCABcABC","ABBCAbBC"]]}]),ct("half-for-the-neighbors",2,"Half for the Neighbors","Generosity","Halves and quarters",["golddome","vineroof"],"Give away half of something you like.","Khala Dina","g","Help",{see:"So many oranges, for such a small house.",ask:"We picked so much! Half of it is for next door.",thanks:"Go and knock on the door. You tell them!",feel:"There is less in the basket, and more in the street."},["part",{title:"Half for next door",note:"Tap pieces to put them on the neighbor's plate.",rounds:[[["orange",4,2,"half"],["loaf",6,3,"half"]],[["orange",8,4,"half"],["loaf",4,1,"one quarter"],["apple",10,5,"half"]],[["orange",12,6,"half"],["loaf",8,2,"one quarter"],["apple",12,9,"three quarters"]]]}]),ct("let-the-stream-run",2,"Let the Stream Run","Caring for the earth","Cause and effect",["milk","honey"],"Pick up fallen leaves outside.","Grandfather Jamil","h","Help",{see:"The stream is full, and the trees are dry.",ask:"The channels are turned the wrong way.",thanks:"Listen! The water remembers the way.",feel:"Every tree down the hill is drinking."},["stream"]),ct("plant-a-tree",2,"Plant a Tree","Planting for people you may never meet","Putting steps in order",["lote","pomegranate"],"Plant a seed and water it.","Amal","i","Help",{see:"Amal has a tiny tree and a big shovel.",ask:"Will it be tall when I am ten?",thanks:"Somebody will sit here one day. Maybe a bird!",feel:"The Prophet ﷺ said: if a bird or a person eats from it, that is charity."},["order",{title:"Plant the little tree",note:"What comes first? Tap the steps in order.",steps:[["shovel","Dig a hole"],["sapling","Put the little tree in"],["soil","Fill in the soil"],["can","Give it water"],["fence","Put a fence around it"]],pick:[[0,1,3],[0,1,2,3],[0,1,2,3,4]]}]),ct("bags-for-a-traveler",3,"Bags for a Traveler","Welcoming travelers","Comparing weights",["bridge","upper"],"Carry a guest's bag or coat.","A traveler","c","Help",{see:"She has just climbed off the boat, and nobody has said salam.",ask:"Four boats today. My arms are finished!",thanks:"You helped me before you knew my name.",feel:"Now this harbor feels less strange to her."},["weigh",{title:"Heavy ones first",note:"Put two bags on the scale to compare them. Then load the cart, heaviest first.",sets:[[2,5],[4,2,6],[5,3,6,2]]}]),ct("which-way-home",3,"Which Way Home?","Guiding someone who is lost","Reading a map",["floating","clearwall"],"Show someone new where things are.","Sami","d","Help",{see:"He has walked past us three times.",ask:"I can see the lighthouse. I can't see my street!",thanks:"That's my door! That's my mother!",feel:"Being lost is lonely. You walked with him."},["route",{title:"Read the map",note:"Go past the well first, then the palm tree, then home.",item:"boy",goal:"house",wall:"water",marks:["well","palmtree"],maps:[["S.1","#..","G.2"],["S.#.","#1..","..#2","#..G"],["S.#..","..1.#","#.#..","...2.","#G..#"]]}]),ct("patch-the-boat",3,"Patch the Boat","Patience (sabr)","Matching shapes",["horsearch","roundwindow"],"Try a hard thing one more time.","Captain Faris","e","Help",{see:"Captain Faris is looking at his feet. They are wet.",ask:"She floats. Mostly.",thanks:"Dry feet. First time this year.",feel:"You kept turning it until it fit. That is sabr: patience."},["fit",{title:"Patch the boat",note:"Tap a patch. Turn it until it matches, then tap the hole.",turn:1,sets:[["ell","tri"],["ell","tri","half"],["ell","tri","half","zed"]]}]),ct("one-boat-two-families",3,"One Boat, Two Families","Taking turns","Logic",["ribdome","awning"],"Let someone else go first.","Two families","g","Help",{see:"One boat, two families, and a cold wind.",by:"Captain Faris",ask:"Nobody is wrong. Everybody is cold.",thanks:"That took sense, not shouting.",feel:"They waited for each other."},["cross"]),ct("clean-the-shore",3,"Clean the Shore","Cleaning up after others","Sorting",["tallfountain","lily"],"Fill one bag with litter, with a grown-up.","Nadia","h","Help",{see:"The tide has left a mess.",ask:"Some of this lives here. Some of it does not.",thanks:"The gulls have noticed. Look at them.",feel:"You cleaned up something you did not drop."},["sort",{title:"What lives on the beach?",note:"Leave what belongs here. Put the rest in the bag.",bins:["In the bag","It lives here"],items:[["bottle",0],["shell",1],["net",0],["crab",1],["can2",0],["seaweed",1],["rope",0],["pebble",1]],n:[4,6,8]}]),ct("the-stuck-turtle",3,"The Stuck Turtle","Being gentle","Undoing steps in order",["couch","cushions"],"Do one job slowly and gently.","Stuck turtle","i","Help",{see:"Don't run. He is frightened.",by:"Nadia",ask:"The ropes go round and round. Undo the top one first.",thanks:"Off he goes. Slowly, of course.",feel:"Gentle was faster than strong."},["undo",{title:"Undo the ropes",note:"Always lift the rope that is on top of the others.",n:[3,4,6]}]),ct("books-up-the-hill",4,"Books up the Hill","Helping your teacher","Planning trips",["silver","gold"],"Carry something up the stairs for someone.","Ustadha Rania","c","Help",{see:"So many books, and so many steps.",ask:"How would you bring these up without hurting your back?",thanks:"You planned before you lifted. I noticed.",feel:"She looks after the whole class. Today you looked after her."},["trips",{title:"Not too heavy",note:"Each trip can carry what the bag can hold. Fill the trips.",sets:[{cap:4,trips:2,w:[3,1,2,2]},{cap:6,trips:2,w:[4,3,2,3]},{cap:7,trips:3,w:[5,4,3,2,6,1]}]}]),ct("a-friend-on-the-wall",4,"A Friend on the Wall","Including someone who is alone","Noticing how others feel",["cups","stars"],"Invite someone to play.","Nabil","d","Sit with him",{see:"Four children are playing. One is not.",ask:"It's fine. I like walls.",thanks:"I thought nobody saw me.",feel:"You saw him. That was the whole gift."},["friend"]),ct("the-quarrel",4,"The Quarrel","Making peace","Choosing words",["greatgate","lattice"],"Say sorry first.","Aya and Omar","e","Help",{see:"Two friends, two backs turned.",ask:"He took it! No, she had it yesterday!",thanks:"Sorry. You can have the first turn.",feel:"Somebody has to be the first to say sorry."},["peace"]),ct("enough-pencils",4,"Enough Pencils","Sharing when there is not much","Dividing with some left over",["pearldome","towertop"],"Lend something you are using.","Tala","g","Help",{see:"The pencil box is nearly empty.",ask:"That is never going to be enough for all of us.",thanks:"There is one spare, for whoever breaks theirs.",feel:"There was not much, and there was enough."},["share",{title:"Is there enough?",note:"Give everyone the same. One will be left over.",item:"pencil",people:["Tala","Yusra","Adam","Noor"],left:1,n:[4,9,13],ppl:[3,4,4]}]),ct("after-the-rain",4,"After the Rain","Keeping places clean","Working in order",["waterfall","grandpool"],"Wipe up a spill before anyone asks.","Ammu Yasin","h","Help",{see:"Mud, leaves and puddles, all before the bell.",ask:"Where would you start?",thanks:"If we mop first, we mop twice. You knew!",feel:"The next class will never know. That's all right."},["order",{title:"From the top down",note:"Start high and finish low. Tap the jobs in order.",steps:[["awn","Shake the rain off the awning"],["bench","Wipe the benches"],["broom","Sweep up the leaves"],["mop","Mop the floor"],["bell","Ring the bell"]],pick:[[0,2,3],[0,1,2,3],[0,1,2,3,4]]}]),ct("the-school-garden",4,"The School Garden","Looking after living things","Measuring",["shadetree","ducks"],"Water a plant at home.","Rayan","i","Help",{see:"Three plants, all leaning over.",ask:"They don't all want the same amount.",thanks:"Exactly enough. Too much is not kind either.",feel:"They are alive, and they were waiting for you."},["pour",{title:"A drink for each plant",note:"Pour to the line on each one. The lines are different.",fill:"water",cups:[[["bean",2],["rose",4]],[["bean",2],["rose",4],["pumpkin",6]],[["bean",1],["rose",3],["mint",5],["pumpkin",7]]]}])],Rw=" Ours is a little one. The real one is more beautiful than anything we can build.",Nn={spring:["The Quran tells us about a flowing spring in a high garden.","Q88:10-12"],palm:["The Quran tells us about fruit, palm trees and pomegranates.","Q55:68"],goldtree:["The Prophet ﷺ said that every tree there has a trunk of gold.","T2525"],carpet:["The Quran tells us about beautiful carpets, spread out.","Q88:16"],milk:["The Quran tells us about rivers of milk that never goes sour.","Q47:15"],honey:["The Quran tells us about rivers of pure honey.","Q47:15"],lote:["The Quran tells us about lote trees with no thorns.","Q56:28"],pomegranate:["The Quran tells us about fruit, palm trees and pomegranates.","Q55:68"],upper:["The Quran tells us about rooms built above rooms, with rivers flowing beneath.","Q39:20"],clearwall:["The Prophet ﷺ told us about rooms you can see into from outside, and out of from inside. They are for people who speak kindly, feed others, fast often, and pray at night while others sleep.","T1984"],couch:["The Quran tells us about couches raised high.","Q88:13"],cushions:["The Quran tells us about cushions set in rows.","Q88:15"],silver:["The Prophet ﷺ told us about two gardens where the cups, and everything in them, are silver.","B4878"],gold:["The Prophet ﷺ told us about two gardens where the cups, and everything in them, are gold.","B4878"],cups:["The Quran tells us about cups of silver, as clear as glass.","Q76:15-16 Q88:14"],greatgate:["The Quran tells us the gates will be open, and the angels will say: peace be upon you. There are eight gates.","Q39:73 B3257"],pearldome:["The Prophet ﷺ told us about a tent like one hollow pearl, miles high.","B3243"],shadetree:["The Prophet ﷺ told us about a tree so wide that a rider could travel in its shade for a hundred years.","B3252"]};for(let n in Nn)Nn[n][0]+=Rw;var Na={khadijah:{title:"Khadijah",sub:"the one who comforted him",refs:"B3 B3818 B3820",also:"Her business, being the first to believe, and sharing her wealth come from the books of the Prophet's life.",tell:["Khadijah ran her own trading business in Makkah, and people trusted her. She married Muhammad ﷺ before he was a prophet.","One day he came home from the cave of Hira, shaking. The angel Jibril had come to him for the first time.","Cover me, he said. And she covered him, until the fear passed.","Then he told her everything. Khadijah did not panic. She said: Allah will never let you down.","And she told him why. You look after your family. You help the poor. You welcome guests. You stand by people in trouble.","She believed him before anyone else did. When others turned on him, she stood beside him and shared what she owned.","Later, Jibril brought her a greeting of peace from Allah, and news of a home in Paradise with no noise and no tiredness.","Years after she died, the Prophet ﷺ still sent food to her friends.","When someone you love is scared, stay close. Remind them of the good in them."]},fatimah:{title:"Fatimah",sub:"the one with tired hands",refs:"B240 B3623 B3705 AD5217",tell:["Fatimah was the daughter of the Prophet ﷺ. Nobody was more like him in how she walked, spoke and sat.","When she came in, he stood up, took her hand, and gave her his own seat.","She was brave when she was young. Once, while he prayed, cruel men put filth on his back and laughed. Fatimah came and cleared it away with her own hands.","When she was grown, she ground grain for bread with a heavy stone, until her hands hurt. She went to ask her father for a helper.","He came that night with something he said was better. Before you sleep, say SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times.","Before he died, he told her a secret that made her smile. She would be the chief of the women of Paradise.","Work that nobody claps for still matters. And remembering Allah gives you strength."]},maryam:{title:"Maryam",sub:"the one who trusted",refs:"Q3:35-37 Q3:42 Q19:16-26",tell:["Before Maryam was born, her mother promised her to the service of Allah. She grew up in a place of prayer, cared for by the prophet Zakariya.","Whenever he visited, he found food beside her. Where did this come from? he asked. From Allah, she said. Allah provides for whoever He wills.","Angels told her that Allah had chosen her above the women of all the worlds.","Then she was given something very hard. She would have a baby, Isa, by a miracle, and people would not understand.","She went far away, alone and in pain, and held on to the trunk of a palm tree.","A voice called to her: do not be sad. There is a stream at your feet. Shake the tree, and fresh dates will fall.","She was tired, and still she was asked to shake the tree. She did her small part, and Allah did the rest.","Do the small part that you can. Trust Allah with what is left."]},asiyah:{title:"Asiyah",sub:"the one who was brave in a palace",refs:"Q28:7-9 Q66:11 B3411",tell:["Asiyah lived in the richest palace in Egypt. Her husband was Pharaoh, who was cruel, and wanted everyone to worship him.","One day a basket came floating down the river, with a baby inside. It was Musa.","They wanted to harm him. Asiyah said: he will be a comfort to my eyes and yours. Do not kill him. So the baby lived.","She believed in Allah, in a house where that was dangerous.","She had gold and servants and a palace, and she did not ask to keep any of it. She asked: my Lord, build for me, near You, a house in Paradise.","Allah put her words in the Quran, and made her an example for everyone who believes, men and women.","You can do what is right, even when nobody around you does."]}},xr={ar:"رَبِّ ابْنِ لِي عِنْدَكَ بَيْتًا فِي الْجَنَّةِ",say:"My Lord, build for me, near You, a house in Paradise.",ref:"Q66:11"},vf=[["Carrying something for someone","B2989"],["Showing the way to someone who is lost","T1956"],["Helping someone with their work","B2518"],["Giving food and wanting no thanks","Q76:8-9"],["Moving harm off the road","B652 T1956"],["Water for a thirsty animal","B2363"],["Planting a tree","B2320"]],el={"before-dawn":"kite","white-plain":"shadecloth","long-wait":"ferry","blotted-page":"desk","five-lamps":"fivelamps","honest-merchant":"stall","thirsty-caravan":"tent","bridge-of-lanterns":"ropebridge","the-archway":"jar",home:"table"},Fc=["Stretch up as tall as a palm tree.","Shake your hands like leaves in the wind.","Walk to the window and find something green.","Stand on one foot, like a gull. Now the other.","Get a drink of water. The cat did!","Reach up, and pick an orange from the highest branch."],Ua=["Quiet Garden","Garden of Kindness","Lantern Garden","Morning Garden","Garden of Patience","Sharing Garden","River Garden","Garden of Shade","Friendly Garden"];var sl=new Pa(1,1,1,1,.06),zc=new _n(1,1,1),Bc=new Map,Hc=n=>typeof n=="string"?{[n]:1}:n||{},Iw=(n,e,t)=>{let i=n+(e.g?"g":e.a?"a":"")+(t?"h":"");return Bc.has(i)||Bc.set(i,e.g?new Pn({color:n}):new Mn({color:n,transparent:!!(e.a||t),opacity:t?.62:e.a?.5:1,depthWrite:!t})),Bc.get(i)};function Kn(n,e){let t=new Qe;for(let[i,s,a,r,o,l,u,c]of n){let d=Hc(c),h=new Gt(sl,Iw(u,d,e));h.position.set(i,s,a),h.scale.set(r,o,l),h.rotation.set(d.rx||0,d.ry||0,d.rz||0,"YXZ"),h.castShadow=!d.g&&!e,t.add(h)}return t}var _r,Fa,Ci,Oc=new Map;function Vc(n,e,t=.5,i=.62,s=0){if(Oc.has(n))return Oc.get(n);if(!_r){let g=document.createElement("canvas");_r=new xa({canvas:g,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),_r.setSize(176,176,!1),Fa=new Qi,Fa.add(new ji("#fff6e0","#8a7a68",2.1));let y=new es("#fff0cc",2.4);y.position.set(3,6,4),Fa.add(y),Ci=new ba(-1,1,1,-1,.1,60)}Fa.add(e);let a=new qn().setFromObject(e),r=a.getCenter(new D),o=a.getSize(new D),l=new D(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),u=Math.abs(o.x*Math.cos(i))+Math.abs(o.z*Math.sin(i)),c=o.y*Math.cos(t)+(Math.abs(o.x*Math.sin(i))+Math.abs(o.z*Math.cos(i)))*Math.sin(t),d=Math.max(u,c)*.53+.02;s&&(r.y=s);let h=s?s*1.08:d;Ci.left=Ci.bottom=-h,Ci.right=Ci.top=h,Ci.position.copy(r).addScaledVector(l,25),Ci.lookAt(r),Ci.updateProjectionMatrix(),_r.render(Fa,Ci);let f=_r.domElement.toDataURL("image/png");return Fa.remove(e),Oc.set(n,f),f}var Ps=n=>Vc("p:"+n,Kn(ke[n].box()),.42),Ls=(n,e,t=0)=>{let i=$t(e);return Vc("w:"+n,i,.18,.35,t)},L=(...n)=>n,en="#8a5f38",rn="#6b4728",Ii="#5f9a50",Mr="#4a8245",tl="#9a929c",kw="#d09a52",ks="#c94f5d",En="#e9b93f",Ri="#fff3d8",ss="#2f8f86",nl=(n,e,t)=>[L(0,.16,0,.6,.32,.6,"#b5653a"),L(0,.32,0,.5,.06,.5,"#4f3a2a"),L(0,.32+n/2,0,.09,n,.09,Mr),L(-.16,.34+n*.5,0,.3,.12,.2,Ii),L(.16,.34+n*.75,0,.3,.12,.2,Ii),L(0,.4+n,0,.3,.26,.3,e),...t||[]],il={jar:[L(0,.3,0,.5,.56,.5,"#c8764a"),L(0,.64,0,.26,.16,.26,"#c8764a"),L(0,.74,0,.38,.07,.38,"#e0a070"),L(.32,.46,0,.1,.3,.1,"#a85c36")],house:[L(0,.45,0,1,.9,.8,"#e8d3a6"),L(0,.95,0,1.12,.14,.92,ss),L(0,.32,.41,.32,.6,.04,"#2f6f9a"),L(.32,.55,.41,.18,.2,.04,"#ffd98a")],steps:[0,1,2].map(n=>L(0,.12+n*.24,-n*.2,.9,.24,.9-n*.3,tl)),wall:[L(0,.35,0,1,.7,.4,"#c9ad80"),L(0,.72,0,1.06,.08,.46,"#a88a5c")],water:[L(0,.05,0,1,.1,1,"#58b8d8"),L(-.2,.11,.1,.3,.03,.08,"#d5f3fa"),L(.2,.11,-.2,.3,.03,.08,"#d5f3fa")],well:[L(0,.22,0,.8,.44,.8,tl),L(0,.45,0,.56,.04,.56,"#3f8fb0"),L(-.34,.7,0,.08,.9,.08,rn),L(.34,.7,0,.08,.9,.08,rn),L(0,1.16,0,.96,.12,.7,ss)],palmtree:ke.palm.box().map(([n,e,t,...i])=>[n-.5,e,t-.5,...i]),bread:[L(0,.14,0,.8,.26,.46,kw),L(0,.27,0,.6,.12,.34,"#e3b36a"),L(-.16,.34,0,.06,.03,.26,Ri),L(.1,.34,0,.06,.03,.26,Ri)],oven:[L(0,.35,0,1,.7,.8,"#b5653a"),L(0,.78,0,.7,.2,.6,"#a0552e"),L(0,.32,.41,.44,.4,.04,"#2c1a18"),L(0,.24,.43,.3,.2,.04,"#ff9a3c","g")],date:[L(0,.14,0,.26,.26,.42,"#7a3d20"),L(0,.2,.2,.08,.08,.1,"#c49a5a"),L(0,.27,0,.1,.03,.26,"#a05a34")],pencil:[L(0,.09,0,.94,.15,.15,En,{ry:.5}),L(.46,.09,-.25,.14,.1,.1,Ri,{ry:.5}),L(-.44,.09,.24,.1,.16,.16,ks,{ry:.5})],thorn:[L(0,.1,0,1,.1,.1,rn,{ry:.4}),L(-.2,.2,.1,.06,.24,.06,en,{rz:.4}),L(.12,.2,-.05,.06,.24,.06,en,{rz:-.4}),L(.34,.18,-.14,.06,.2,.06,en),L(0,.12,.22,.5,.07,.07,rn,{ry:-.7})],flower:[L(0,.24,0,.07,.48,.07,Mr),L(0,.52,0,.4,.14,.4,"#e88aa0"),L(0,.6,0,.16,.1,.16,En),L(.16,.2,0,.26,.06,.14,Ii)],rock:[L(0,.24,0,.7,.48,.6,tl),L(.2,.42,.05,.36,.3,.36,"#b0a8b0")],pebble:[L(-.2,.09,0,.32,.18,.26,tl),L(.18,.08,.14,.26,.16,.22,"#c4b8b0"),L(.1,.07,-.2,.2,.14,.2,"#7d7888")],glass:[L(-.2,.1,0,.3,.06,.2,"#9fd8e4",{ry:.4,a:1}),L(.18,.12,.12,.26,.06,.3,"#8fcfdd",{ry:-.5,a:1}),L(0,.24,-.16,.16,.4,.05,"#9fd8e4",{rz:.4,a:1})],cat:ke.cat.box().map(([n,e,t,...i])=>[n-.5,e,t-.5,...i]),nail:[L(0,.08,0,.7,.09,.09,"#8f98a4",{ry:.6}),L(-.3,.08,.2,.09,.26,.26,"#aab4c0",{ry:.6}),L(.2,.08,.26,.5,.08,.08,"#8f98a4",{ry:-.5})],grass:[-.24,-.08,.08,.24].map((n,e)=>L(n,.2+e%2*.06,e%2*.12,.1,.42+e%2*.12,.1,e%2?Ii:Mr)),rope:[L(0,.08,0,.8,.14,.2,"#d8bd8a"),L(0,.08,.3,.8,.14,.2,"#c8a86c"),L(.36,.1,.15,.16,.16,.46,"#d8bd8a"),L(-.3,.2,.1,.5,.12,.16,"#c8a86c",{ry:.6})],peel:[L(0,.06,0,.5,.08,.24,"#ee8a3a",{ry:.4}),L(.14,.12,.16,.36,.08,.2,"#f2a04e",{ry:-.6})],crate:[L(0,.3,0,.8,.56,.6,"#a8784a"),L(0,.18,.31,.86,.12,.04,en),L(0,.44,.31,.86,.12,.04,en),L(0,.58,0,.66,.03,.46,"#4f3522")],apple:[L(0,.24,0,.44,.42,.44,ks),L(0,.5,0,.06,.16,.06,rn),L(.1,.52,0,.18,.05,.1,Ii)],orange:[L(0,.23,0,.44,.44,.44,"#ee8a3a"),L(0,.47,0,.12,.05,.12,Mr)],melon:[L(0,.34,0,.84,.66,.68,"#5f9a50"),L(-.2,.34,0,.1,.68,.7,"#3f7238"),L(.2,.34,0,.1,.68,.7,"#3f7238"),L(0,.7,0,.08,.14,.08,rn)],leaf:[L(0,.08,0,.46,.07,.3,"#d08a3a",{ry:.5}),L(.18,.12,.2,.36,.07,.26,Ii,{ry:-.4}),L(-.22,.1,-.16,.3,.07,.22,"#c0632e")],pot:[L(0,.24,0,.56,.46,.56,"#7d8792"),L(0,.48,0,.64,.06,.64,"#a4aeb8"),L(.4,.4,0,.2,.08,.12,"#5a636c"),L(-.4,.4,0,.2,.08,.12,"#5a636c")],cloth:[L(0,.1,0,.8,.12,.56,"#3f7fae"),L(0,.2,0,.76,.1,.5,"#5a9ac6"),L(0,.26,0,.12,.04,.5,Ri)],loaf:null,flour:[L(0,.3,0,.56,.6,.44,"#efe2c4"),L(0,.62,0,.3,.12,.3,"#d8c08a"),L(0,.32,.23,.26,.26,.03,En),L(.4,.06,.2,.3,.1,.3,"#fffaf0")],dough:[L(0,.08,0,.9,.14,.7,en),L(0,.24,0,.5,.2,.42,"#f3dfb4"),L(.1,.4,0,.9,.13,.13,"#c49a5a",{ry:.6})],rise:[L(0,.16,0,.8,.3,.8,"#4f9ab0"),L(0,.38,0,.66,.3,.66,"#f3dfb4"),L(0,.52,0,.46,.14,.46,"#f7e8c6")],shovel:[L(0,.62,0,.1,.9,.1,en),L(0,1.08,0,.32,.08,.1,en),L(0,.16,0,.36,.4,.08,"#9aa4b0")],sapling:[L(0,.14,0,.5,.28,.5,"#6b4a30"),L(0,.44,0,.09,.5,.09,en),L(0,.8,0,.46,.36,.46,Ii),L(0,1,0,.26,.2,.26,Mr)],soil:[L(0,.12,0,.9,.24,.8,"#6b4a30"),L(.05,.3,0,.5,.2,.46,"#7d5638")],can:[L(0,.26,0,.5,.5,.4,ss),L(.38,.4,0,.44,.09,.09,ss,{rz:.6}),L(.58,.54,0,.12,.16,.2,"#257a73"),L(-.32,.36,0,.09,.4,.09,"#257a73")],fence:[-.34,0,.34].map(n=>L(n,.36,0,.16,.72,.1,"#b98a56")).concat([L(0,.5,.06,1,.1,.06,en),L(0,.24,.06,1,.1,.06,en)]),bottle:[L(0,.3,0,.3,.56,.3,"#7fc6b0","a"),L(0,.64,0,.14,.2,.14,"#7fc6b0","a"),L(0,.76,0,.18,.08,.18,ks),L(0,.32,.16,.24,.2,.03,Ri)],shell:[L(0,.12,0,.6,.18,.46,"#f0c0a8"),L(0,.24,-.06,.42,.12,.32,"#f8dac8"),L(0,.32,-.12,.2,.08,.18,"#e8a88c")],net:[-.3,-.1,.1,.3].flatMap(n=>[L(n,.07,0,.05,.05,.8,"#c8b48a"),L(0,.09,n,.8,.05,.05,"#c8b48a")]).concat([L(.36,.14,.36,.2,.2,.2,"#ee7a3a")]),crab:[L(0,.2,0,.5,.24,.36,"#e0603a"),L(-.38,.3,.16,.2,.2,.14,"#e8744c"),L(.38,.3,.16,.2,.2,.14,"#e8744c"),L(-.32,.08,-.08,.16,.08,.08,"#c84e2c"),L(.32,.08,-.08,.16,.08,.08,"#c84e2c"),L(-.32,.08,.1,.16,.08,.08,"#c84e2c"),L(.32,.08,.1,.16,.08,.08,"#c84e2c")],can2:[L(0,.24,0,.36,.46,.36,"#c94f5d"),L(0,.48,0,.3,.05,.3,"#c8d0d8"),L(0,.02,0,.3,.05,.3,"#c8d0d8"),L(0,.26,.19,.24,.14,.02,Ri)],seaweed:[-.2,0,.2].map((n,e)=>L(n,.3,e*.08,.12,.6,.08,e%2?"#4d7a3f":"#3b6a46",{rz:(e-1)*.3})),bowl:[L(0,.14,0,.5,.24,.5,"#4f9ab0"),L(0,.28,0,.7,.1,.7,"#6fb6c8"),L(0,.32,0,.54,.04,.54,"#2c4a5a")],bean:nl(.5,Ii),rose:nl(.6,ks),mint:nl(.36,"#7fc08a"),pumpkin:nl(.3,"#e8863a",[L(.4,.2,.3,.36,.3,.36,"#e8863a"),L(.4,.38,.3,.07,.1,.07,rn)]),awn:[0,1,2,3].map(n=>L(-.36+n*.24,.7,0,.24,.08,.7,n%2?Ri:ks,{rx:.4})).concat([L(-.44,.36,-.26,.08,.72,.08,rn),L(.44,.36,-.26,.08,.72,.08,rn),L(-.2,.2,.4,.05,.14,.05,"#58b8d8"),L(.16,.34,.4,.05,.14,.05,"#58b8d8")]),bench:[L(0,.36,0,1,.1,.42,en),L(-.38,.16,0,.12,.32,.36,rn),L(.38,.16,0,.12,.32,.36,rn)],broom:[L(0,.66,0,.08,.9,.08,en),L(0,.16,0,.44,.34,.16,En),L(0,.32,0,.36,.07,.18,ks)],mop:[L(0,.66,0,.08,.9,.08,en),L(0,.14,0,.5,.26,.3,"#e4e8ee"),L(.4,.2,.3,.4,.4,.36,"#4f97c9")],bell:[L(0,.5,0,.44,.4,.44,En),L(0,.28,0,.62,.1,.62,"#c98f2a"),L(0,.18,0,.14,.14,.14,rn),L(0,.76,0,.14,.14,.14,En)],book:[L(0,.12,0,.66,.2,.86,Ri),L(0,.23,0,.72,.05,.9,ss),L(0,.02,0,.72,.05,.9,ss),L(-.35,.12,0,.05,.24,.9,ss),L(0,.26,0,.3,.03,.3,En)],crumb:[L(0,.12,0,.36,.24,.34,"#e3b36a"),L(.14,.2,.1,.2,.16,.18,"#f0cf90")],bird:[L(0,.26,0,.36,.34,.5,"#4f97c9"),L(0,.52,.2,.28,.28,.28,"#4f97c9"),L(0,.5,.38,.1,.09,.14,"#ee9a3c"),L(0,.32,-.32,.2,.09,.24,"#3a7aa8"),L(0,.24,.24,.26,.22,.06,Ri),L(-.08,.05,0,.05,.12,.05,"#ee9a3c"),L(.08,.05,0,.05,.12,.05,"#ee9a3c")],goat:[L(0,.46,0,.36,.36,.66,"#efe6d6"),L(0,.76,.36,.26,.28,.32,"#efe6d6"),L(-.09,.98,.3,.06,.18,.06,rn),L(.09,.98,.3,.06,.18,.06,rn),L(0,.6,.5,.09,.16,.06,"#d8c8b0"),...[[-.12,.24],[.12,.24],[-.12,-.24],[.12,-.24]].map(([n,e])=>L(n,.15,e,.1,.3,.1,"#d8c8b0"))],greens:[L(0,.18,0,.66,.34,.5,"#b98a56"),L(-.16,.42,0,.3,.26,.3,Ii),L(.16,.44,.04,.3,.3,.3,"#7fb35a")],cage:[L(0,.05,0,.6,.1,.6,en),L(0,.7,0,.6,.08,.6,en),...[-.26,0,.26].flatMap(n=>[L(n,.38,.27,.04,.6,.04,En),L(n,.38,-.27,.04,.6,.04,En)]),L(0,.24,0,.2,.2,.3,"#f3cf5a")],bag:[L(0,.32,0,.62,.6,.4,"#a0602e"),L(0,.68,0,.3,.07,.08,rn),L(0,.4,.21,.4,.14,.03,En)],turtle:[L(0,.26,0,.7,.3,.8,"#4f7a4a"),L(0,.44,0,.5,.16,.56,"#6a9a5a"),L(0,.2,.52,.24,.2,.26,"#8aa86a"),...[[-.4,.28],[.4,.28],[-.4,-.28],[.4,-.28]].map(([n,e])=>L(n,.1,e,.26,.12,.2,"#8aa86a"))],A:[L(0,.55,0,.42,1.1,.16,"#b98a56"),L(0,1.12,0,.3,.3,.15,"#b98a56",{rz:.785})],B:[L(0,.32,0,.42,.64,.16,ss),L(0,.66,0,.5,.08,.2,"#257a73")],C:[L(0,.42,0,.42,.84,.16,ks),L(0,.98,0,.3,.3,.3,En)],coin:[L(0,.06,0,.5,.1,.36,En),L(0,.06,0,.36,.1,.5,En),L(0,.12,0,.2,.04,.2,"#fff0b0")]};il.loaf=il.bread;var Et=n=>Vc("i:"+n,Kn(il[n]),/^[ABC]$/.test(n)?.2:.5,.45,/^[ABC]$/.test(n)?.68:0),on=(n,e=1)=>{let t=Kn(il[n]);return t.scale.setScalar(e),t};var yn=(n,e="pic")=>{let t=ue("img",e);return t.src=n,t.alt="",t.draggable=!1,t},as=(n,e,t)=>{let i=ue("button",n);return e&&i.append(yn(e)),t&&i.append(ue("span","",t)),i},bf=(n,e=7)=>n.map((t,i)=>[(i+1)*e*7919%101,t]).sort((t,i)=>t[0]-i[0]).map(t=>t[1]),Ds=n=>{n.classList.remove("bounce"),n.offsetWidth,n.classList.add("bounce")},Xt={mother:{robe:"#a8648a",hat:"hijab",hatC:"#dfe8f4",skin:"#a56c42"},father:{robe:"#4a6aa0",hat:"turban",hatC:"#e8d8b8",skin:"#7d4d2d",beard:"#2c2018"},girl:{robe:"#e6a24a",hat:"hijab",hatC:"#fbe3c0",skin:"#a56c42",size:.62},boy:{robe:"#2f8f86",hat:"kufi",hatC:"#fff3d8",skin:"#7d4d2d",size:.62},gran:{robe:"#7a5a8e",hat:"hijab",hatC:"#e9dcc6",skin:"#a87048",staff:!0,size:.9}},Pw=[{g:1,s:1,k:0,look:{robe:"#4f8a4a",hat:"turban",hatC:"#f6f0e0",skin:"#7d4d2d",beard:"#e6e2da",staff:!0}},{g:0,s:0,k:0,look:{robe:"#a83f4a",hat:"hijab",hatC:"#fbe3c0",skin:"#c98f5f"}},{g:0,s:1,k:0,look:{robe:"#3f6fae",hat:"turban",hatC:"#e8d8b8",skin:"#a56c42",beard:"#5a4028",staff:!0}},{g:1,s:0,k:0,look:{robe:"#4f8a4a",hat:"hijab",hatC:"#f0d9a8",skin:"#a87048"}},{g:1,s:1,k:1,look:{robe:"#4f8a4a",hat:"kufi",hatC:"#fff3d8",skin:"#8a5a38",staff:!0,size:.66}},{g:0,s:0,k:1,look:{robe:"#e0a43c",hat:"hijab",hatC:"#c94f5d",skin:"#9c6640",size:.66}}];function xf(n,e,t,i){let s=n.length,a=n[0].length,r=(f,g)=>n[g]?.[f],o=t?n.join("").split("*").length-1:0,l=new Set(e.map(String)),u=0,c=f=>f.filter(([g,y])=>r(g,y)==="*").length,d=f=>f.map(([g,y])=>r(g,y)).filter(g=>g==="1"||g==="2").join(""),h=f=>{if(++u>4e4)return null;let[g,y]=f[f.length-1],m=d(f);if(m&&!"12".startsWith(m))return null;if(r(g,y)==="G")return c(f)===o&&(!i||m==="12".slice(0,i.length)||m==="12")?f:null;let p=null;for(let[w,v]of[[1,0],[0,1],[-1,0],[0,-1]]){let b=g+w,A=y+v,C=r(b,A),T=[b,A]+"";if(!C||C==="#"||l.has(T))continue;l.add(T);let R=h([...f,[b,A]]);if(l.delete(T),R&&(!p||R.length<p.length)&&(p=R,o||i))return R}return p};return h(e)}function Lw(n,e,t,i=null){let s=n.map(u=>u.id),a=u=>[...u.left].sort().join()+u.side,r=i||{left:new Set(s),side:0},o=[[r,[]]],l=new Set([a(r)]);for(;o.length;){let[u,c]=o.shift();if(!u.left.size)return c;let d=s.filter(f=>u.left.has(f)===(u.side===0)),h=[[]];for(let f of d)for(let g of[...h])g.length<e&&h.push([...g,f]);for(let f of h){if(!u.side&&!f.length)continue;let g=new Set(u.left);f.forEach(p=>u.side?g.add(p):g.delete(p));let y={left:g,side:1-u.side},m=s.filter(p=>g.has(p)===(u.side===0));t(m)!==!0||l.has(a(y))||(l.add(a(y)),o.push([y,[...c,f]]))}}return null}var Dw=[{who:["mother","girl","father","boy"],cap:2},{who:["mother","girl","father","goat","greens"],cap:2},{who:["mother","girl","father","goat","greens","cat","cage"],cap:3}],Nw=n=>n.includes("mother")||n.includes("father"),_f=n=>Nw(n)?!0:n.includes("girl")||n.includes("boy")?"A child would be left alone on the shore.":n.includes("goat")&&n.includes("greens")?"The goat is looking at the greens. Somebody should stay with them.":n.includes("cat")&&n.includes("cage")?"The cat is looking at the bird. Somebody should stay with them.":!0,Uw={square:"M22 22H78V78H22z",circle:"M50 18a32 32 0 1 0 .01 0z",tri:"M50 18L84 80H16z",hex:"M32 20H68L88 50L68 80H32L12 50z",star:"M50 10L60 38L90 38L66 56L75 86L50 68L25 86L34 56L10 38L40 38z",ell:"M20 16H48V56H82V84H20z",half:"M14 66a36 40 0 0 1 72 0z",zed:"M12 26H58V44H88V74H42V56H12z"},Mf={square:"square",circle:"circle",tri:"triangle",hex:"six-sided piece",star:"star",ell:"corner piece",half:"half circle",zed:"stair piece"},Sf=(n,e=0,t="")=>{let i=ue("span","shape "+t);return i.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${Uw[n]}"/></svg>`,i.firstChild.style.transform=`rotate(${e*90}deg)`,i},Fw=[{Z:[[10,12,0],[0,3,10]],spin:[[1,1,0],[0,2,1]],out:[[2,1,2]],src:0,must:[[0,0],[1,0],[1,1],[2,1]]},{Z:[[10,14,10,10],[6,5,9,5],[12,3,10,10]],spin:[[1,2,0,1],[1,1,0,0],[0,2,1,1]],out:[[3,0,2],[3,2,2]],src:0,must:[[0,0],[1,0],[2,0],[3,0],[1,1],[1,2],[2,2],[3,2]]},{Z:[[6,10,14,10,10],[5,6,5,3,9],[15,9,3,14,10],[3,12,6,5,3]],spin:[[2,1,3,0,1],[1,0,1,2,0],[0,1,2,1,1],[0,1,0,1,2]],out:[[4,0,2],[4,2,2],[3,3,4]],src:2,must:[[0,2],[0,1],[0,0],[1,0],[2,0],[3,0],[4,0],[2,1],[2,2],[3,2],[4,2],[3,3]]}];function Tf(n){let e=Pc(n),t=()=>n(),i=()=>n().soft(),s=()=>n().tap?.();return{route(r,o){let l=r.maps[o],u=l.length,c=l[0].length,d=(f,g)=>l[g][f],h;return l.forEach((f,g)=>{let y=f.indexOf("S");y>=0&&(h=[y,g])}),e(r.title,r.note,(f,g)=>{let y=ue("div","route");y.style.gridTemplateColumns=`repeat(${c},1fr)`,y.style.setProperty("--w",c),f.append(y);let m=[h],p=0,w=0,v={},b=r.item==="boy"?Ls("sami",Xt.boy):Et(r.item),A=(T,R)=>{if(w)return;let x=m.findIndex(V=>V[0]===T&&V[1]===R);if(x>=0){x<m.length-1&&(m=m.slice(0,x+1),C());return}let[M,P]=m[m.length-1];Math.abs(M-T)+Math.abs(P-R)!==1||d(T,R)==="#"||d(M,P)!=="G"&&(s(),m.push([T,R]),C())},C=()=>{l.forEach((O,X)=>[...O].forEach((j,$)=>{let se=v[[$,X]],q=m.findIndex(de=>de[0]===$&&de[1]===X);se.className=`cell${j==="#"?" no":""}${q>=0?" on":""}${q===m.length-1?" head":""}`}));let[T,R]=m[m.length-1],x=O=>m.some(([X,j])=>d(X,j)===O);if(d(T,R)!=="G")return g.msg("");let M=l.join("").split("*").length-1-m.filter(([O,X])=>d(O,X)==="*").length,P=m.map(([O,X])=>d(O,X)).filter(O=>O>"0"&&O<"3").join(""),V=(l.join("").match(/[12]/g)||[]).sort().join("");if(M>0)return g.msg(M===1?"One house is still waiting. Tap a square to go back.":`${M} houses are still waiting. Tap a square to go back.`);if(P!==V)return g.msg(P.length<V.length?"You missed one of the places. Tap a square to go back.":"The well comes first, then the palm tree.");w=1,Object.values(v).forEach(O=>O.disabled=!0),g.win("You found the way.")};return l.forEach((T,R)=>[...T].forEach((x,M)=>{let P=ue("button");v[[M,R]]=P;let V=x==="S"?null:x==="G"?r.goal:x==="#"?r.wall:x==="*"?r.must:x==="1"?r.marks[0]:x==="2"?r.marks[1]:null;x==="S"&&P.append(yn(b)),V&&P.append(yn(Et(V))),P.setAttribute("aria-label",`${x==="#"?"Blocked":x==="G"?"The end":V||"Path"}, row ${R+1}, column ${M+1}`),P.onpointerdown=O=>{p=1;try{P.releasePointerCapture(O.pointerId)}catch{}A(M,R)},P.onpointerenter=()=>p&&A(M,R),P.onclick=O=>O.detail===0&&A(M,R),y.append(P)})),y.onpointerup=y.onpointerleave=()=>p=0,C(),()=>{let T=xf(l,m,r.must,r.marks);for(;!T&&m.length>1;)m.pop(),T=xf(l,m,r.must,r.marks);T&&T.length>m.length&&(m=T.slice(0,m.length+1)),C()}})},sort(r,o){let l=r.items.slice(0,r.n[o]);return e(r.title,r.note,(u,c)=>{let d=0,h=ue("div","bigpic"),f=ue("div","bins"),g=ue("div","dots");u.append(h,f,g),l.forEach(()=>g.append(ue("i")));let y=r.bins.map((w,v)=>{let b=ue("button","bin");return b.append(ue("b","",w),ue("div","kept")),b.onclick=()=>m(v),f.append(b),b.lastChild}),m=w=>{if(!(d>=l.length)){if(l[d][1]!==w)return i(),Ds(h.firstChild),c.msg("Look at it again. Where would it be happiest?");s(),y[w].append(yn(Et(l[d][0]),"mini")),g.children[d].className="on",d++,c.msg(""),p()}},p=()=>{if(h.textContent="",d>=l.length)return f.querySelectorAll("button").forEach(w=>w.disabled=!0),h.hidden=!0,c.win("Everything has a place.");h.append(yn(Et(l[d][0]),"huge"))};return p(),()=>m(l[d][1])})},order(r,o){let l=r.pick[o].map(u=>r.steps[u]);return e(r.title,r.note,(u,c)=>{let d=ue("ol","slots"),h=ue("div","stepsp");u.append(d,h);let f=0;l.forEach((m,p)=>{let w=ue("li","","");w.append(ue("i","",p+1)),d.append(w)});let g=(m,p)=>{if(m!==f)return i(),Ds(p),c.msg("Not yet. Something else comes first.");s(),p.remove(),d.children[f].append(yn(Et(l[m][0])),ue("span","",l[m][1])),d.children[f].className="full",f++,c.msg(""),f===l.length&&(h.hidden=!0,c.win("That is the right order."))},y={};return bf(l.map((m,p)=>p),5).forEach(m=>{let p=as("stepc",Et(l[m][0]),l[m][1]);p.onclick=()=>g(m,p),y[m]=p,h.append(p)}),()=>g(f,y[f])})},share(r,o){let l=r.n[o],u=r.people.slice(0,r.ppl?r.ppl[o]:3),c=r.left||0,d=(l-c)/u.length;return e(r.title,r.note,(h,f)=>{let g=ue("div","poolr"),y=ue("div","plates"),m=u.map(()=>0);h.append(g,y);let p=0,w=()=>{let v=m.reduce((b,A)=>b+A,0);g.textContent="";for(let b=0;b<l-v;b++)g.append(yn(Et(r.item),"it"));[...y.children].forEach((b,A)=>{let C=b.querySelector(".food");C.textContent="";for(let T=0;T<m[A];T++){let R=yn(Et(r.item),"it");R.onclick=x=>{x.stopPropagation(),!p&&(i(),m[A]--,w())},C.append(R)}}),l-v===c?m.every(b=>b===d)?(p=1,y.querySelectorAll("button").forEach(b=>b.disabled=!0),f.win(c?`${d} each, and one to spare.`:`${d} each. The same for everyone.`)):f.msg("Look at the plates. Somebody has less."):f.msg(c&&l===v?"Everyone should have the same. Take one back.":"")};return u.forEach((v,b)=>{let A=ue("button","plate");A.append(ue("b","",v),ue("span","food")),A.onclick=()=>{p||m.reduce((C,T)=>C+T,0)>=l||(s(),m[b]++,w())},y.append(A)}),w(),()=>{let v=m.findIndex(b=>b>d);if(v>=0)m[v]--;else{let b=m.findIndex(A=>A<d);b>=0&&m[b]++}w()}})},pour(r,o){let l=r.cups[o];return e(r.title,r.note,(u,c)=>{let d=ue("div","cups");u.append(d);let h=l.map(()=>0),f=[],g=0,y=-1,m=0,p=0,w=T=>Math.abs(h[T]-l[T][1])<=.5,v=()=>l.forEach((T,R)=>{f[R].fill.style.height=`${h[R]/8*100}%`,f[R].cup.classList.toggle("ok",w(R))}),b=()=>{if(!p)if(l.every((T,R)=>w(R)))p=1,d.querySelectorAll("button").forEach(T=>T.disabled=!0),c.win("Just right.");else{let T=l.findIndex((R,x)=>h[x]>R[1]+.5);c.msg(T>=0?"A little too much. Tip some back.":"")}},A=()=>{clearInterval(g),g=0,y>=0&&(y=-1,b())},C=(T,R)=>{h[T]=Math.max(0,Math.min(8,h[T]+R)),v(),h[T]>=8&&R>0&&(A(),c.msg("It is nearly spilling. Tip some back."))};return l.forEach(([T,R],x)=>{let M=ue("div","cupw"),P=ue("div",`cup ${r.fill}`),V=ue("i"),O=ue("u");O.style.bottom=`${R/8*100}%`,P.append(V,O);let X=ue("button","main","Pour"),j=ue("button","quiet","Tip back");for(let[$,se]of[[X,.11],[j,-.11]])$.onpointerdown=q=>{p||(q.preventDefault(),A(),y=x,C(x,se),g=setInterval(()=>C(x,se),45))},$.onpointerup=$.onpointerleave=$.onpointercancel=A,$.onclick=q=>{q.detail===0&&!p&&(C(x,se>0?1:-1),b())},$.oncontextmenu=q=>q.preventDefault();(T!=="bowl"||l.length===1)&&M.append(yn(Et(T))),M.append(P,X,j),f.push({cup:P,fill:V}),d.append(M)}),v(),()=>{let T=l.findIndex((R,x)=>!w(x));T>=0&&(h[T]=l[T][1],v(),b())}})},fit(r,o){let l=r.sets[o];return e(r.title,r.note,(u,c)=>{let d=ue("div",`board${r.turn?" hull":""}`),h=ue("div","weights"),f=bf(l,3).map((T,R)=>({k:T,r:r.turn?(R+1)%4:0})),g=l.map((T,R)=>({k:T,r:r.turn?(R+2)%4:0}));u.append(d,h);let y=0,m=l.length,p=f.map(T=>{let R=ue("button","holeb");return R.append(Sf(T.k,T.r,"hole")),R.setAttribute("aria-label",`Hole for a ${Mf[T.k]}`),R.onclick=()=>C(T,R),d.append(R),R}),w=g.map((T,R)=>{let x=ue("button","patch");return x.append(Sf(T.k,T.r)),x.setAttribute("aria-label",Mf[T.k]),x.onclick=()=>{y=R,s(),A()},h.append(x),x}),v;r.turn&&(v=ue("button","quiet","Turn it"),v.onclick=()=>{g[y].r++,s(),A()},u.append(v));let b=(T,R)=>T.k===R.k&&(T.r-R.r)%(R.k==="zed"?2:4)===0,A=()=>w.forEach((T,R)=>{T.setAttribute("aria-pressed",y===R),T.querySelector("svg").style.transform=`rotate(${g[R].r*90}deg)`}),C=(T,R)=>{let x=g[y];if(!(T.done||x.done)){if(!b(x,T))return i(),Ds(w[y]),c.msg(x.k===T.k?"The right piece. Try turning it.":"Not this one. Look at the corners.");s(),T.done=x.done=1,R.classList.add("filled"),R.disabled=!0,w[y].hidden=!0,m--,c.msg(""),y=g.findIndex(M=>!M.done),m?A():(v&&(v.hidden=!0),h.hidden=!0,c.win("Every hole is closed."))}};return A(),()=>{let T=g[y],R=f.findIndex(x=>!x.done&&x.k===T.k);b(T,f[R])?C(f[R],p[R]):(T.r=f[R].r,A(),c.msg("Now it fits. Find its hole."))}})},pattern(r,o){let l=r.rounds[o];return e(r.title,r.note,(u,c)=>{let d=0,h=ue("div","fencer"),f=ue("div","weights");u.append(h,f);let g=(m,p)=>{let w=l[d],v=w.match(/[a-c]/)[0].toUpperCase();if(m!==v)return i(),p&&Ds(p),c.msg("Say it out loud from the start. What comes next?");s(),h.querySelector(".gapb").replaceWith(yn(Et(m),"plank")),c.msg(""),d++,d===l.length?(f.hidden=!0,c.win("No more gaps.")):(f.querySelectorAll("button").forEach(b=>b.disabled=!0),setTimeout(y,650))},y=()=>{h.textContent="",f.textContent="";let m=l[d];for(let p of m)h.append(/[a-c]/.test(p)?ue("span","gapb","?"):yn(Et(p),"plank"));[...new Set(m.toUpperCase())].sort().forEach(p=>{let w=as("patch",Et(p));w.setAttribute("aria-label",`Board ${p}`),w.onclick=()=>g(p,w),f.append(w)})};return y(),()=>d<l.length&&!f.querySelector(":disabled")&&g(l[d].match(/[a-c]/)[0].toUpperCase())})},part(r,o){let l=r.rounds[o];return e(r.title,r.note,(u,c)=>{let d=0,h,f=ue("p","ask2"),g=ue("div","two"),y=ue("div","platter"),m=ue("div","platter");y.append(ue("b","","Here"),ue("span","food")),m.append(ue("b","","Next door"),ue("span","food")),g.append(y,m),u.append(f,g);let p=()=>{let[b,A,C,T]=l[d];h=Array(A).fill(!1),f.textContent=`Give ${T}.`,t().speak?.(`Give ${T}.`),w()},w=()=>{let[b,A,C]=l[d];for(let T of[y,m])T.lastChild.textContent="";h.forEach((T,R)=>{let x=as("bit",Et(b));x.setAttribute("aria-label",T?"Take back":"Give"),x.onclick=()=>{s(),h[R]=!T,w(),v()},(T?m:y).lastChild.append(x)})},v=()=>{let[,b,A]=l[d],C=h.filter(Boolean).length;if(C!==A)return c.msg(C>A?"That is more than we said. Keep some here too.":"");g.querySelectorAll("button").forEach(T=>T.disabled=!0),d++,d===l.length?c.win("That is a proper share."):(c.msg("Just right. One more."),setTimeout(()=>{c.msg(""),p()},1100))};return p(),()=>{if(g.querySelector(":disabled"))return;let b=l[d][2],A=h.filter(Boolean).length,C=A>b?h.indexOf(!0):h.indexOf(!1);h[C]=!h[C],w(),v()}})},count(r,o){let l=r.rounds[o];return e(r.title,r.note,(u,c)=>{let d=0,h=0,f=ue("div","poolr birds"),g=ue("div","poolr floor"),y=ue("div","row mid"),m=ue("button","main","One more crumb"),p=ue("button","quiet","Take one back"),w=ue("button","quiet","That is enough");y.append(m,p,w),u.append(f,g,y);let v=()=>{f.textContent="",g.textContent="";for(let A=0;A<l[d];A++)f.append(yn(Et("bird"),"it"));for(let A=0;A<h;A++)g.append(yn(Et("crumb"),"it"));p.disabled=!h},b=()=>{if(h!==l[d])return i(),c.msg(h<l[d]?"One bird is still looking at you.":"There are crumbs left over. Take one back.");if(d++,s(),d===l.length)return y.hidden=!0,c.win("One each. Listen to them!");c.msg("Just right. More birds are coming!"),h=0,setTimeout(()=>{c.msg(""),v()},900)};return m.onclick=()=>{h<12&&(s(),h++,v(),c.msg(""))},p.onclick=()=>{i(),h=Math.max(0,h-1),v(),c.msg("")},w.onclick=b,v(),()=>{if(!(d>=l.length)){if(h<l[d])h++;else if(h>l[d])h--;else return b();v()}}})},balance(r,o){let l=r.sets[o];return e(r.title,r.note,(u,c)=>{let d=yr(u),h=l.map(()=>0),f=ue("div","weights");u.append(f);let g=w=>l.reduce((v,b,A)=>v+(h[A]===w?b[1]:0),0),y=()=>{for(let[w,v]of[[1,d.left],[2,d.right]])v(l.filter((b,A)=>h[A]===w).map(([b,A])=>["",A,Et(b)]));d.tilt(g(2)-g(1)),[...f.children].forEach((w,v)=>{w.lastChild.textContent=["here","left","right"][h[v]],w.setAttribute("aria-pressed",!!h[v])}),g(0)?c.msg(""):g(1)===g(2)?(f.querySelectorAll("button").forEach(w=>w.disabled=!0),c.win("Level. One basket each.")):c.msg(g(1)>g(2)?"The left basket is heavier.":"The right basket is heavier.")};l.forEach(([w],v)=>{let b=as("weight bag",Et(w),"here");b.setAttribute("aria-label",w),b.onclick=()=>{s(),h[v]=(h[v]+1)%3,y()},f.append(b)});let m=l.reduce((w,v)=>w+v[1],0)/2,p;for(let w=0;w<1<<l.length;w++)if(l.reduce((v,b,A)=>v+(w&1<<A?b[1]:0),0)===m){p=w;break}return y(),()=>{let w=l.findIndex((v,b)=>h[b]!==(p&1<<b?1:2));w>=0&&(h[w]=p&1<<w?1:2,y())}})},weigh(r,o){let l=r.sets[o],u="ABCDEF";return e(r.title,r.note,(c,d)=>{let h=yr(c),f=l.map(()=>0),g=ue("div","weights"),y=ue("div","answer"),m=[];c.append(g,y),y.append(ue("span","","Load next:"));let p=Et("bag"),w=()=>{for(let[A,C]of[[1,h.left],[2,h.right]])C(l.map((T,R)=>[u[R],3,f[R]===A?p:0]).filter(T=>T[2]));let b=A=>l.reduce((C,T,R)=>C+(f[R]===A?T:0),0);h.tilt(b(2)-b(1)),[...g.children].forEach((A,C)=>{A.lastChild.textContent=`${u[C]}: ${["off","left","right"][f[C]]}`,A.setAttribute("aria-pressed",!!f[C])}),b(1)&&b(2)&&d.msg(b(1)===b(2)?"The same.":b(1)>b(2)?"The left side is heavier.":"The right side is heavier.")},v=(b,A)=>{let C=l.map((T,R)=>[T,R]).filter(([,T])=>!m.includes(T));if(l[b]!==Math.max(...C.map(T=>T[0])))return i(),Ds(A),d.msg("Something here is heavier. Try the scale.");s(),m.push(b),f[b]=0,A.disabled=!0,g.children[b].disabled=!0,w(),d.msg(""),m.length===l.length&&d.win("Loaded, and nothing squashed.")};return l.forEach((b,A)=>{let C=as("weight bag",p,"");C.onclick=()=>{s();let R=(f[A]+1)%3;f.forEach((x,M)=>{x===R&&R&&(f[M]=0)}),f[A]=R,w()},g.append(C);let T=ue("button","pick small",u[A]);T.onclick=()=>v(A,T),y.append(T)}),w(),()=>{let b=l.map((A,C)=>[A,C]).filter(([,A])=>!m.includes(A)).sort((A,C)=>C[0]-A[0]);b.length&&v(b[0][1],y.querySelectorAll("button")[b[0][1]])}})},trips(r,o){let{cap:l,trips:u,w:c}=r.sets[o];return e(r.title,`${r.note} The bag holds ${l}.`,(d,h)=>{let f=c.map(()=>-1),g=0,y=ue("div","plates"),m=ue("div","weights");d.append(y,m);let p=A=>c.reduce((C,T,R)=>C+(f[R]===A?T:0),0),w=()=>{[...y.children].forEach((A,C)=>{A.setAttribute("aria-pressed",g===C);let T=A.querySelector(".food");T.textContent="",c.forEach((R,x)=>{if(f[x]===C){let M=ue("i","bk",R);M.onclick=P=>{P.stopPropagation(),f[x]=-1,i(),w()},T.append(M)}}),A.firstChild.textContent=`Trip ${C+1}: ${p(C)} of ${l}`}),[...m.children].forEach((A,C)=>A.hidden=f[C]>=0),f.every(A=>A>=0)&&(y.querySelectorAll("button").forEach(A=>A.disabled=!0),h.win("Nobody's back hurts."))};for(let A=0;A<u;A++){let C=ue("button","plate");C.append(ue("b"),ue("span","food")),C.onclick=()=>{g=A,s(),w()},y.append(C)}c.forEach((A,C)=>{let T=as("weight bag",Et("book"),String(A));T.setAttribute("aria-label",`Books weighing ${A}`),T.onclick=()=>{if(p(g)+A>l)return i(),Ds(T),h.msg("That makes the bag too heavy. Try another trip.");s(),f[C]=g,h.msg(""),w()},m.append(T)});let v=(A,C,T)=>{if(A===c.length)return T;for(let R=0;R<u;R++)if(C[R]+c[A]<=l){C[R]+=c[A];let x=v(A+1,C,[...T,R]);if(x)return x;C[R]-=c[A]}return null},b=v(0,Array(u).fill(0),[]);return w(),()=>{let A=f.findIndex((C,T)=>C>=0&&C!==b[T]);if(A>=0)f[A]=-1;else{let C=f.indexOf(-1);C>=0&&(f[C]=b[C],g=b[C])}w()}})},clues(r,o){let l=[3,4,6][o],u=Pw.slice(0,l),c=[["They wear green.",h=>h.g,"not in green"],["They walk with a stick.",h=>h.s,"not walking with a stick"],["They are not very tall.",h=>h.k,"too tall"]].slice(0,o+1),d=u.findIndex(h=>c.every(f=>f[1](h)));return e(r.title,r.note,(h,f)=>{let g=ue("ol","cluel"),y=ue("div","castr");h.append(g,y),c.forEach(p=>g.append(ue("li","",p[0]))),t().speak?.(c.map(p=>p[0]).join(" "));let m=u.map((p,w)=>{let v=as("patch tall",Ls("cast"+w,p.look,.76));return v.setAttribute("aria-label",`Person ${w+1}`),v.onclick=()=>{if(w!==d)return i(),Ds(v),f.msg(`This one is ${c.find(b=>!b[1](p))[2]}.`);m.forEach(b=>b.disabled=!0),v.classList.add("got"),f.win("That is who dropped it.")},y.append(v),v});return()=>{let p=u.findIndex((w,v)=>v!==d&&!m[v].disabled);p>=0?(m[p].disabled=!0,f.msg(`Not this one: ${c.find(w=>!w[1](u[p]))[2]}.`)):m[d].click()}})},undo(r,o){let l=r.n[o],u=["#e0a43c","#c94f5d","#3f7fae","#7a5a8e","#d8bd8a","#2f8f86"],c=[20,100,62,145,2,122];return e(r.title,r.note,(d,h)=>{let f=ue("div","knot");d.append(f),f.append(yn(Et("turtle"),"huge"));let g=l-1,y=Array.from({length:l},(p,w)=>{let v=ue("button","ropeb");return v.style.transform=`translate(-50%,-50%) rotate(${c[w]}deg)`,v.style.background=`repeating-linear-gradient(100deg, ${u[w]} 0 10px, color-mix(in srgb, ${u[w]} 72%, #000) 10px 14px)`,v.setAttribute("aria-label",`Rope ${w+1}`),v.onclick=()=>m(w),f.append(v),v}),m=p=>{if(p!==g)return i(),h.msg("That one is still under another. Find the top one.");s(),y[p].remove(),g--,h.msg(""),g<0&&h.win("He is free.")};return()=>g>=0&&m(g)})},cross(r,o){let{who:l,cap:u}=Dw[o],c=l.map(d=>({id:d}));return e("Everybody over",`The boat takes ${u} at a time, and Captain Faris rows. Tap who goes, then tap Row.${o?" Some of them should not be left together.":" A child always stays with a grown-up."}`,(d,h)=>{let f=new Set(l),g=0,y=[],m=T=>Xt[T]?Ls(T,Xt[T]):Et(T),p=[ue("div","shore"),ue("div","boatr"),ue("div","shore")],w=ue("button","main","Row across"),v=ue("div","sea");v.append(...p),d.append(v,w);let b={mother:"Mother",father:"Father",girl:"Little girl",boy:"Little boy",goat:"Goat",greens:"Basket of greens",cat:"Cat",cage:"Bird"},A=()=>{p.forEach(T=>T.textContent=""),v.dataset.side=g,l.forEach(T=>{let R=y.includes(T),x=f.has(T),M=as("rider",m(T));M.setAttribute("aria-label",b[T]),M.disabled=!R&&x!==(g===0),M.onclick=()=>{if(R)y=y.filter(P=>P!==T);else if(y.length<u)y.push(T);else return h.msg("The boat is full.");s(),h.msg(""),A()},p[R?1:x?0:2].append(M)}),w.textContent=g?y.length?"Row back":"Row back empty":"Row across",w.disabled=!g&&!y.length,f.size||(w.hidden=!0,v.querySelectorAll("button").forEach(T=>T.disabled=!0),h.win("Everybody is over, and nobody was left alone."))},C=()=>{let T=l.filter(x=>!y.includes(x)&&f.has(x)===(g===0)),R=_f(T);if(R!==!0)return i(),h.msg(R);s(),y.forEach(x=>g?f.add(x):f.delete(x)),y=[],g=1-g,h.msg(""),A()};return w.onclick=C,A(),()=>{let T=Lw(c,u,_f,{left:new Set(f),side:g});if(!T||!T.length)return;let R=T[0];if(y.length===R.length&&R.every(x=>y.includes(x)))return C();y=[...R],A(),h.msg(R.length?"Try these ones, then row.":"Row back empty.")}})},stream(r,o){return Ko(n).channels({...Fw[o],label:"Trees",title:"Turn the channels",note:"Tap a stone to turn it. Bring the stream to the trees.",done:"The water is running to the trees.",some:"groves have water"})},async search(r,o,l,u){let c=t(),d=["t","u","v","w","x"].slice(0,3+o),h=[1,3,2][o],f=["Only leaves.","A bird's nest. We leave that alone.","Somebody's lost button. Not today's problem.","A very surprised beetle."];await c.say("Zayd",["It went toward the big houses.","It went that way, I think. Or that way.","I heard it land in something."][o]);let g=0,y=0;for(d.forEach((m,p)=>{let[w,v]=l[m];c.add({id:"s"+p,x:w,z:v,name:"Something moved",act:"Look",y:1.2,mesh:on("grass",1.5),solid:!1,use:async(b,A)=>{if(A.on=!1,p!==h)return c.say("Noor",f[y++%f.length]);A.mesh.visible=!1,g=1,c.carry(on("cloth",.01)),c.kite(),c.chime(),c.burst(w,v,.8),await c.say("Noor","A red tail! There it is.")}})});!g;){let m=d.findIndex((w,v)=>c.get("s"+v).on);c.goal("Look for the red kite","s"+m);let p=y;if(await c.until(()=>g||y>p),c.dead())return!1}return d.forEach((m,p)=>c.remove("s"+p)),c.goal("Take the kite back to Zayd",u),c.back=0,await c.until(()=>c.back),c.carry(null),!0},async tracks(r,o,l,u){let c=t(),d=["t","u","v","w"].slice(0,2+o);await c.say("Hana","Her feet are small. Two toes, side by side.");let h=0;for(let m=0;m<d.length;m++){let[p,w]=l[d[m]];if(c.add({id:"tr"+m,x:p,z:w,name:"Footprints",act:"Look closely",y:.8,mesh:c.prints(),solid:!1,use:async(v,b)=>{if(m&&o)for(;await c.choose("Noor","Two trails. Which one is Biscuit's?",m%2?["Three thin lines, like a bird","Two toes, side by side"]:["Two toes, side by side","One long line, like a snake"])!==(m%2?1:0);)await c.say("Noor","Hana said two toes, side by side.");else await c.say("Noor","Two toes, side by side. She went this way.");b.on=!1,h=m+1}}),c.goal("Follow the little footprints","tr"+m),await c.until(()=>h>m),c.dead())return!1}let[f,g]=l.x,y=0;return c.add({id:"goat",x:f,z:g,name:"Biscuit",act:"Pick her up",y:1.2,mesh:on("goat"),use:async(m,p)=>{c.chime(),c.remove("goat"),c.carry(on("goat",.8)),y=1,await c.say("Noor","She was only looking at the flowers.")}}),c.goal("There she is!","goat"),await c.until(()=>y),c.dead()?!1:(d.forEach((m,p)=>c.remove("tr"+p)),c.goal("Carry Biscuit back to Hana",u),c.back=0,await c.until(()=>c.back),c.carry(null),!0)},async friend(){let r=t(),o=await r.choose("You","He is drawing in the dust with his shoe.",["Can I sit here too?","Why aren't you playing?"]);for(await r.say("Nabil",o?"They run too fast. My foot hurts.":"If you like. My foot hurts, and they are running.");await r.choose("Noor","Which game could everyone play?",["A race to the gate","Pebbles in a ring","Climbing the tree"])!==1;)await r.say("Nabil","You go. I'll watch."),await r.say("Noor","His foot hurts. Is there a game for sitting down?");return await r.choose("You","Everyone could sit in a circle and throw pebbles.",["We need one more player","Will you show us how?"]),await r.say("Nabil","I am actually very good at pebbles."),!0},async peace(){let r=t(),o=[["Aya","He grabbed my ball! He always does this!",["Omar is the bad one","You were not finished with it"],1,"I wasn't! I was still playing.","That makes her louder. Try saying how she feels."],["Omar","She never lets anyone have a turn!",["You wanted a turn too","You should not have grabbed it"],0,"I asked. Twice. Nobody heard me.","True, but he stops listening. Try saying how he feels."],["Noor","They are both looking at you now.",["Give the ball to me","Could you each say one kind thing?"],1,"","Then nobody plays. Is there another way?"]];for(let[l,u,c,d,h,f]of o){for(;await r.choose(l,u,c)!==d;)await r.say("Noor",f);h&&await r.say(l,h)}return await r.say("Omar","I should have waited. Sorry."),!0}}}var Bw=n=>{let e={};return{map:n.map((i,s)=>[...i].map((a,r)=>a==="@"||/[a-z]/.test(a)&&!"bfs".includes(a)?(e[a]=[r,s],i[r-1]===","||i[r+1]===","?",":"."):a).join("")),marks:e,start:e["@"]}},rs=(...n)=>{let e=new Qe;return n.forEach(t=>e.add(t)),e},Ef=(n,e,t)=>{let i=new Qe,s=Kn(ke[n].box());return s.position.set(-e,0,-t),i.add(s),i},Cf={ground:["#6f8f5c","#688856"],path:"#cbb07e",under:"#6a5240",rock:"#8a8290",leaf:"#4f8a50",trunk:"#6b4a30",wall:"#ead6ae",roof:"#2f8f86",water:"#4f9ec0",deep:"#2a5a7a",flower:["#f2c9d6","#ffe08a","#cfe0ff"],sky:["#101a44","#40508e"],fog:"#2c3866",amb:["#a8b8ea","#40364c",.95],moon:["#c0ccff",1],mist:"#2c3866",lampK:.45,stars:.8},Ba=(n,e,t)=>({...Bw(n),theme:{...Cf,...e},dress:t}),Af=(n,e,t)=>{let i=rs(z(0,.4,0,1.7,.8,.8,"#8a5f38"),z(0,.84,0,1.85,.08,.95,"#a8784a"));for(let s of[-.85,.85])i.add(z(s,.95,-.35,.09,1.9,.09,"#6b4a2c"));for(let s=0;s<6;s++){let a=z(-.83+s*.333,1.95,.02,.34,.07,1.25,s%2?n:e);a.rotation.x=.22,i.add(a)}return t.forEach((s,a)=>i.add(z(-.6+a*.4,.98,a%2*.2-.05,.28,.2,.28,s))),i},Ow=()=>rs(z(0,.5,0,1.5,1,1.1,"#b5653a"),z(0,1.1,0,1.1,.3,.8,"#a0552e"),z(0,1.6,-.2,.36,.9,.36,"#8a4526"),z(0,.45,.56,.64,.56,.04,"#2c1a18"),z(0,.32,.59,.44,.28,.03,"#ff9a3c",1)),Rf=(n="#7a4f2c")=>rs(z(0,.05,0,1.9,.3,.95,n),z(-1.02,.2,0,.3,.4,.66,"#8a5c34"),z(1.02,.2,0,.3,.4,.66,"#8a5c34"),z(0,.27,.46,1.9,.2,.1,"#a8784a"),z(0,.27,-.46,1.9,.2,.1,"#a8784a"),z(0,.24,0,.3,.08,.9,"#a8784a")),zw=()=>{let n=Rf("#2f6f9a");n.add(z(0,1.2,0,.1,2.2,.1,"#6b4728"));for(let e=0;e<5;e++)n.add(z(.35-e*.02,.75+e*.32,.02,1.1-e*.2,.31,.05,"#fff3d8"));return n},Hw=()=>{let n=new Qe;for(let e=0;e<6;e++)n.add(z(0,.3+e*.6,0,1.2-e*.1,.6,1.2-e*.1,e%2?"#c94f5d":"#fff3d8"));return n.add(z(0,3.95,0,.9,.14,.9,"#6b4728"),z(0,4.25,0,.5,.5,.5,"#ffe3a0",1),z(0,4.6,0,.8,.2,.8,"#2f8f86"),z(0,4.78,0,.4,.2,.4,"#2f8f86")),n},Vw=()=>rs(z(0,.14,0,.26,.26,.26,"#c94f5d")),al=[Ba(["  HHHH..HHHHH..HHHH..HHHH   ","  HHHH..HHHHH..HHHH..HHHH T "," ..cj.t..dk.....el...x.gm.. "," ,,,,,,,,,,,,,,,,,,,,,,,,,, "," ..v.,.f..,..y...,...f..,.. ","@,,,,,,,,,,,,,,,,,,,,,,,,,,q"," ..f.,...,..w...,....,..f.. "," ..hn....b.....ip....u...b. ","  .b...f.....f....b....f..  "],{wall:"#ecdcb8",roof:"#2f7fa0"},(n,e)=>{n.put(Ef("spring",.5,.5),25,4),n.solid(25,4);let t=on("well",1.3);n.put(t,e.y[0],e.y[1]),n.solid(e.y[0],e.y[1]),n.put(on("cat"),7,2,0,.6),n.solid(7,2)}),Ba(["  HHHHH..KKKK..HHHHH..HHH   ","  HHHHH..KKKK..HHHHH..HHH   "," ...y.......z......r....... "," ..cj......,dk..,....el.... "," ,,,,,,,,,,,,,,,,,,,,,,,,,, ","@,,,,,,,,,,,,,,,,,,,,,,,,,,q"," ....,......,...,....,.f... "," ...gm...t...hn......ip..T. ","  ...f.........f.....f....  "],{ground:["#b49a76","#ac926e"],path:"#d8bd8c",wall:"#e8cfa0",roof:"#b5573f"},(n,e)=>{n.put(Ow(),e.y[0],e.y[1]-.1),n.put(Af("#c94f5d","#fff3d8",["#e3b36a","#d09a52","#e3b36a","#d09a52"]),e.z[0],e.z[1]),n.put(Af("#2f8f86","#fff3d8",["#e0a43c","#c8553d","#7aa850","#e0a43c"]),e.r[0],e.r[1]);for(let t of["y","z","r"])for(let i=-1;i<=1;i++)n.solid(e[t][0]+i,e[t][1])}),Ba([" T.T..T.T.T..T..T.T..T.T.T. "," ..T.....T......T....T..... "," ..cj...T..dk..~~.T.el...x. "," ....,......,..~~....,..... "," T..f.....t....~~..f....F.. ","@,,,,,,,,,,,,,==,,,,,,,,,,,q"," ....,..v...,..~~....,...F. "," .gm......u....~~hn....ip.. ","  .b..f..b..w..~~...f..b..  "],{ground:["#7f9c58","#789552"],leaf:"#6a9a48",path:"#c8ab74",roof:"#8a6a3a"},n=>{for(let[e,t]of[[6,3],[9,7],[21,4]])n.put(on("goat"),e,t,0,e),n.solid(e,t);n.put(Ef("goldtree",1,1),26,7.6)}),Ba([" HHH.HHHH.HHH..~~~~~~~~~~~~~"," HHH.HHHH.HHH..~~~~~~~~~~~~~"," ..cj....dk....==~~~~~~~~~~~"," ,,,,,,,,,,,,,,==~~~~~~~~~~~"," ...,....,...,..el..~~~~~~~ ","@,,,,,,,,,,,,,,,,,,,,,,,,,,q"," ...,......,....,.....,.... "," .gm..f....hn..s....s.ip..s ","  ..s....s..~~~~~~..~~~..   "],{ground:["#d8c290","#d0ba88"],path:"#e4cf9e",wall:"#f0e4cc",roof:"#2f6f9a",rock:"#a89a90"},n=>{n.put(zw(),19.4,2.2,-.25,.3),n.put(Rf(),17.3,.6,-.25,1.2),n.put(Hw(),24,1.4,-.3),n.put(on("bird"),13,3,0,1),n.anim.push(e=>{})}),Ba(["    KKKKKKKKK   HHHH   T.T  ","  T.KKKKKKKKK..FHHHHF.T...  "," ....cj......y...dk...el... "," ,,,,,,,,,,,,,,,,,,,,,,,,,, "," .f..,......f...,....,..f.. ","@,,,,,,,,,,,,,,,,,,,,,,,,,,q"," ....,.....,.....,......,.. "," ...gm....hn..b....f..ip.T. ","   ..f....f......f.......   "],{ground:["#8fa86a","#88a164"],path:"#dcc594",wall:"#f2e6cc",roof:"#3f9a90"},(n,e)=>{let t=on("bell",1.1),i=rs(z(-.6,1,0,.14,2,.14,"#6b4728"),z(.6,1,0,.14,2,.14,"#6b4728"),z(0,2,0,1.5,.14,.2,"#6b4728"));t.position.y=.95,i.add(t),n.put(i,e.y[0],e.y[1]),n.solid(e.y[0],e.y[1]),[[14,6,"girl"],[15,6,"boy"],[14,7,"boy"],[16,7,"girl"]].forEach(([a,r,o],l)=>{n.put($t({...Xt[o],robe:["#e6a24a","#3f7fae","#c94f5d","#5b8a6a"][l]}),a,r,0,l*1.6),n.solid(a,r)}),n.put(Vw(),15,6.6)})],If={zayd:{robe:"#c8773a",hat:"kufi",hatC:"#f2e6cc",skin:"#8a5a38",size:.7}},Ns={"water-for-grandmother":{...Xt.gran},"the-lost-kite":If.zayd,"the-broken-bench":{robe:"#6d7a4a",hat:"kufi",hatC:"#e8d8b8",skin:"#7d4d2d",beard:"#3a2a20",belt:"#8a5f38"},"dates-at-the-well":{robe:"#2d5f8a",hat:"turban",hatC:"#f2e6cc",skin:"#8a5a38",beard:"#d8d4cc",staff:!0},"a-safe-path":{robe:"#a8648a",hat:"hijab",hatC:"#fbe3c0",skin:"#a56c42"},"the-thirsty-cat":()=>{let n=on("cat",1.15),e=on("bowl",.7);return e.position.set(.1,0,.62),n.add(e),n},"bread-before-sunset":{robe:"#c94f5d",hat:"hijab",hatC:"#fff3d8",skin:"#9c6640",belt:"#fff3d8",size:1.05},"the-missing-coin":()=>on("coin",.9),"the-oven-door":{robe:"#f0e6d0",hat:"kufi",hatC:"#c94f5d",skin:"#a56c42",size:.86},"soup-for-everyone":{robe:"#c94f5d",hat:"hijab",hatC:"#fff3d8",skin:"#9c6640",belt:"#fff3d8",size:1.05},"after-the-market":{robe:"#6a5a3a",hat:"turban",hatC:"#d8c08a",skin:"#7d4d2d",beard:"#e6e2da"},"crumbs-for-the-birds":{robe:"#5b8a6a",hat:"hijab",hatC:"#f0d9a8",skin:"#c08a5e",size:.78},"the-heavy-basket":{robe:"#4a6aa0",hat:"turban",hatC:"#e8d8b8",skin:"#a87048",beard:"#5a4028"},"the-little-lost-goat":{robe:"#d0688a",hat:"hijab",hatC:"#f6ead0",skin:"#9c6640",size:.76},"mend-the-fence":{robe:"#7a5a8e",hat:"hijab",hatC:"#dfe8f4",skin:"#7d4d2d"},"half-for-the-neighbors":{robe:"#d08a3a",hat:"hijab",hatC:"#fff3d8",skin:"#c98f5f"},"let-the-stream-run":{robe:"#7d6a52",hat:"turban",hatC:"#efe6d2",skin:"#8a5a38",beard:"#eceae4",staff:!0,size:.94},"plant-a-tree":{robe:"#3f9a90",hat:"hijab",hatC:"#ffe08a",skin:"#a56c42",size:.62},"bags-for-a-traveler":{robe:"#5a6a8a",hat:"hijab",hatC:"#e6c27a",skin:"#6b4128",cloak:"#3a4a68"},"which-way-home":{...Xt.boy,sad:!0},"patch-the-boat":{robe:"#2a3e5e",hat:"kufi",hatC:"#1e2c44",skin:"#8a5a38",beard:"#8a8580",belt:"#e0b45c"},"one-boat-two-families":()=>{let n=$t(Xt.mother),e=$t(Xt.girl),t=$t(Xt.father);return n.position.x=-.35,e.position.set(.05,0,.35),t.position.x=.45,rs(n,e,t)},"clean-the-shore":{robe:"#2f8f86",hat:"hijab",hatC:"#fbe3c0",skin:"#a87048"},"the-stuck-turtle":()=>{let n=on("turtle",1.1);for(let[e,t]of[[.4,"#e0a43c"],[2,"#c94f5d"],[1.2,"#d8bd8a"]]){let i=z(0,.5,0,1,.1,.12,t);i.rotation.y=e,n.add(i)}return n},"books-up-the-hill":{robe:"#2f5f7a",hat:"hijab",hatC:"#f1e8d6",skin:"#9c6640",belt:"#e0b45c"},"a-friend-on-the-wall":{...Xt.boy,robe:"#6a7a9a",sad:!0},"the-quarrel":()=>{let n=$t({...Xt.girl,robe:"#c94f5d"}),e=$t({...Xt.boy,robe:"#3f7fae"});return n.position.x=-.3,e.position.x=.32,n.rotation.y=-.9,e.rotation.y=.9,rs(n,e)},"enough-pencils":{...Xt.girl,robe:"#8a7a3a",hatC:"#dfe8f4"},"after-the-rain":{robe:"#6d6a7a",hat:"kufi",hatC:"#e8d8b8",skin:"#6b4128",beard:"#4a4240"},"the-school-garden":{...Xt.boy,robe:"#5f9a50"}},kf=()=>rs(...[[-.12,.2],[.12,.05],[-.12,-.15],[.12,-.3]].flatMap(([n,e])=>[z(n-.04,.05,e,.05,.03,.12,"#4a3a28"),z(n+.04,.05,e,.05,.03,.12,"#4a3a28")])),Pf=()=>{let n=new Qe,e=Kn(ke.kite.box().slice(2));return e.scale.setScalar(.8),e.position.set(-.4,-1.5,-.4),n.add(e),n},Wc=Ba(["      KKKKKKKKKKK        ","   T..KKKKKKKKKKK..T     ","  ........................"," ....j...k....l...m......","  ..c..d..e..g..h..i....."," ......................  ","  ..n.....@.......p...   ","    ..f..........f..     "],{...Cf,ground:["#7f9a66","#789360"],wall:"#f2e6cc",roof:"#3f9a90",sky:["#0a1238","#3a3f86"],amb:["#b8b8ea","#4a3a50",.9],stars:1,lampK:.3},()=>{}),Gc=[["c",Xt.gran,"Grandmother","You carried my water, and you didn't even spill it."],["d",If.zayd,"Zayd","You found my kite!"],["e",{robe:"#c94f5d",hat:"hijab",hatC:"#fff3d8",skin:"#9c6640",belt:"#fff3d8",size:1.05},"Khala Salma","You brought bread to every door. I still baked too much."],["g",{robe:"#d0688a",hat:"hijab",hatC:"#f6ead0",skin:"#9c6640",size:.76},"Hana","You brought Biscuit home. She ate your sleeve. Sorry."],["h",{robe:"#2a3e5e",hat:"kufi",hatC:"#1e2c44",skin:"#8a5a38",beard:"#8a8580",belt:"#e0b45c"},"Captain Faris","Dry feet. All year."],["i",{robe:"#2f5f7a",hat:"hijab",hatC:"#f1e8d6",skin:"#9c6640",belt:"#e0b45c"},"Ustadha Rania","Which one was the hardest? You don't have to answer."]];var Df=2500,qc=16,rl=12,Zt=(n,e,t)=>n+40+(t+40)*81+(e+12)*6561,Nf=(()=>{let n=[];return e=>{if(!n[e]){let[,t]=Is[e-1],i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");t(s,(u,c,d,h,f)=>{s.fillStyle=u,s.fillRect(c,d,h,f)},(u,c,d,h,f)=>{s.fillStyle=f,s.beginPath();for(let g=0;g<h*2;g++){let y=g*Math.PI/h-Math.PI/2,m=g%2?d*.46:d;s.lineTo(u+Math.cos(y)*m,c+Math.sin(y)*m)}s.fill()},(u,c,d,h)=>{s.fillStyle=h,s.beginPath(),s.arc(u,c,d,0,7),s.fill()});let l=new Ta(i);l.colorSpace=un,l.anisotropy=4,n[e]={t:l,url:i.toDataURL()}}return n[e]}})(),Xc=n=>Nf(n).url,Ot=(n,e)=>{let[t,i,s]=ke[n].size;return e%2?[s,i,t]:[t,i,s]},Ww=(n,e)=>Math.max(0,Math.ceil((Math.max(Math.abs(n+.5),Math.abs(e+.5))+.5-8)/2)),ol=class{constructor(e){this.r=e,this.scene=new Qi,this.cam=new Wt(36,1,.3,160),this.scene.fog=new _a("#f3dcae",34,105),this.hemi=new ji("#fff3d6","#8f9a6a",1.75),this.sun=new es("#ffdf9e",2.1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-.0015,this.sun.shadow.normalBias=.03;let t=this.sun.shadow.camera;t.left=t.bottom=-24,t.right=t.top=24,t.far=90,this.scene.add(this.hemi,this.sun,this.sun.target),this.pool=Array.from({length:3},()=>{let i=new As("#ffbe66",0,7,1.5);return this.scene.add(i),i}),this.mats={solid:new Mn({color:"#fff"}),glow:new Pn({color:"#fff",fog:!1}),glass:new Mn({color:"#fff",transparent:!0,opacity:.42,depthWrite:!1}),water:new Mn({color:"#fff",transparent:!0,opacity:.9,emissive:"#2a5a6a",emissiveIntensity:.2})},this.world=new Qe,this.ground=new Qe,this.scene.add(this.world,this.ground),this.chunks=new Map,this.dirty=new Set,this.pieces=new Map,this.uid=1,this.undo=[],this.focus=new D(0,0,1),this.want=this.focus.clone(),this.yaw=this.yawTo=.55,this.pitch=.72,this.dist=this.distTo=21,this.t=0,this.mode="build",this.half=8,this.flowers=0,this.raise=0}resize(e,t){this.w=e,this.h=t,this.cam.aspect=e/t,this.cam.fov=e/t<.8?48:36,this.cam.updateProjectionMatrix()}base(e,t){return-Ww(e,t)}inside(e,t){let i=this.half;return e>=-i&&e<i&&t>=-i&&t<i}load(e,t,i=0){for(let s of this.chunks.values())this.drop(s);this.chunks.clear(),this.pieces.clear(),this.solid=new Map,this.flat=new Map,this.undo=[],this.half=t,this.flowers=i,this.land();for(let[s,a,r,o,l,u]of e)ke[s]&&this.put({id:s,x:a,y:r,z:o,t:l||0,p:u||0});this.flush()}save(){return[...this.pieces.values()].map(e=>e.p?[e.id,e.x,e.y,e.z,e.t,e.p]:e.t?[e.id,e.x,e.y,e.z,e.t]:[e.id,e.x,e.y,e.z])}land(){this.ground.traverse(h=>h.isInstancedMesh&&h.dispose()),this.ground.clear();let e=[],t=this.half,i=(h,f)=>{let g=Math.sin(h*127.1+f*311.7)*43758.5;return g-Math.floor(g)},s=(h,f,g,y,m,p,w,v=.05)=>e.push([h,f,g,y,m,p,new Le(w).multiplyScalar(1+(i(h,g)-.5)*2*v)]);for(let h=-t;h<t;h++)for(let f=-t;f<t;f++){let g=this.base(h,f),y=i(h+3,f+7);s(h+.5,g-.7,f+.5,1,1.4,1,(h+f)%2?"#9dbb62":"#94b45c"),(h===-t||h===t-1||f===-t||f===t-1)&&(s(h+.5,g-1.42,f+.5,.99,1.1,.99,"#b08a5a",.1),y>.3&&s(h+.5,g-2.4,f+.5,.9,1.1,.9,"#97734a",.12),y>.62&&s(h+.5,g-3.3,f+.5,.7,1,.7,"#82613e",.12))}let a=this.base(0,t-1),r=t;for(let h=-3;h<3;h++)for(let f=0;f<3;f++)s(h+.5,a-.5,r+f+.5,1,1,1,Math.abs(h+.5)<1?"#e2cc9c":"#9dbb62"),s(h+.5,a-1.5,r+f+.5,.94,1,.94,"#a8814f",.1);this.inst(e,this.mats.solid,this.ground,!0);let o=this.gateM=Kn(ke.greatgate.box());o.position.set(-2,a,r+.9),this.ground.add(o),this.gate={x:0,y:a,z:r+1.4};for(let h=0;h<Math.min(18,this.flowers);h++){let f=Kn(ke.flowers.box().slice(2+h%5*2,4+h%5*2)),g=h%2?1:-1;f.position.set(g*(2.1+h%3*.24)-.5,a-.24,r+.3+Math.floor(h/6)*.8-.2),this.ground.add(f)}let l=[],u=(...h)=>l.push([...h.slice(0,6),new Le(h[6])]);for(let h=0;h<9;h++){let f=h*.7+.3,g=t+20+i(h,2)*18,y=Math.cos(f)*g,m=Math.sin(f)*g,p=-6+i(h,5)*7,w=4+i(h,9)*4;u(y,p,m,w,1.4,w*.8,"#a9bd74"),u(y,p-1.6,m,w*.7,2.2,w*.56,"#a5834f"),u(y,p+1.6,m,.5,2,.5,"#d9a93a"),u(y,p+3,m,2.6,1.4,2.6,"#86a95a"),u(y,p+4,m,1.6,.9,1.6,"#93b664"),h%3===0&&(u(y+w*.3,p+1.5,m+1,1.4,1.8,1.4,"#efe6d2"),u(y+w*.3,p+2.7,m+1,1.7,.7,1.2,"#f7efdf"),u(y+w*.3,p+2.7,m+1,1.2,.7,1.7,"#f7efdf"))}this.inst(l,this.mats.solid,this.ground,!1);let c=60,d=new Float32Array(c*3);for(let h=0;h<c;h++)d[h*3]=(i(h,1)-.5)*t*2.6,d[h*3+1]=.4+i(h,2)*6,d[h*3+2]=(i(h,3)-.5)*t*2.6;this.motes=new Sa(new sn().setAttribute("position",new qt(d,3)),new Ss({color:"#fff2c4",size:.09,transparent:!0,opacity:.8,depthWrite:!1})),this.ground.add(this.motes)}inst(e,t,i,s,a=sl){if(!e.length)return null;let r=new Ma(a,t,e.length),o=new It;return o.rotation.order="YXZ",e.forEach((l,u)=>{o.position.set(l[0],l[1],l[2]),o.rotation.set(l[7]||0,l[8]||0,l[9]||0),o.scale.set(l[3],l[4],l[5]),o.updateMatrix(),r.setMatrixAt(u,o.matrix),r.setColorAt(u,l[6])}),r.castShadow=s,r.receiveShadow=!0,r.frustumCulled=!1,i.add(r),r}cells(e){let[t,i,s]=Ot(e.id,e.t),a=[];for(let r=0;r<i;r++)for(let o=0;o<s;o++)for(let l=0;l<t;l++)a.push([e.x+l,e.y+r,e.z+o]);return a}put(e){e.u=this.uid++,this.pieces.set(e.u,e);let t=ke[e.id].flat?this.flat:this.solid;for(let i of this.cells(e))t.set(Zt(...i),e);return this.mark(e),e}take(e){this.pieces.delete(e.u);let t=ke[e.id].flat?this.flat:this.solid;for(let i of this.cells(e))t.get(Zt(...i))===e&&t.delete(Zt(...i));this.mark(e)}mark(e){this.dirty.add(`${Math.floor(e.x/rl)},${Math.floor(e.z/rl)}`)}drop(e){for(let t of e)this.world.remove(t),t.dispose()}flush(){if(!this.dirty.size)return;let e={};for(let t of this.pieces.values()){let i=`${Math.floor(t.x/rl)},${Math.floor(t.z/rl)}`;this.dirty.has(i)&&(e[i]||=[]).push(t)}for(let t of this.dirty){this.chunks.has(t)&&this.drop(this.chunks.get(t));let i=[];e[t]&&this.build(e[t],i),i.length?this.chunks.set(t,i):this.chunks.delete(t)}this.dirty.clear(),this.lamps=[...this.pieces.values()].filter(t=>ke[t.id].light).map(t=>{let[i,s,a]=Ot(t.id,t.t);return new D(t.x+i/2,t.y+s*.75,t.z+a/2)})}build(e,t){let i={solid:[],glow:[],glass:[],water:[]};for(let a of e)this.boxes(a,i);let s=this.pieces.size>500?zc:sl;for(let a in i){let r=this.mats[a];r||(r=this.mats[a]=new Mn({color:"#fff",map:Nf(+a.slice(1)).t}));let o=this.inst(i[a],r,this.world,a!=="glow"&&a!=="water"&&a!=="glass",a[0]==="p"?zc:s);o&&t.push(o)}}boxes(e,t){let i=ke[e.id],[s,,a]=i.size,[r,,o]=Ot(e.id,e.t),l=-e.t*Math.PI/2,u=Math.cos(l),c=Math.sin(l);for(let[d,h,f,g,y,m,p,w]of i.box()){let v=Hc(w),b=d-s/2,A=f-a/2,C=e.p&&v.s,T=v.g?"glow":v.a?"glass":v.w?"water":C?"p"+e.p:"solid";(t[T]||=[]).push([e.x+r/2+b*u+A*c,e.y+h,e.z+o/2-b*c+A*u,g,y,m,C?new Le("#fff"):this.col(p),v.rx||0,(v.ry||0)+l,v.rz||0])}}col(e){return(this.cc||={})[e]||(this.cc[e]=new Le(e))}spot(e,t,i,s){let a=ke[e],[r,o,l]=Ot(e,t),u=i.x-Math.floor((r-1)/2),c=i.z-Math.floor((l-1)/2),d=this.half;u=Math.max(-d,Math.min(d-r,u)),c=Math.max(-d,Math.min(d-l,c));let h=i.y;for(let g=0;g<r;g++)for(let y=0;y<l;y++)h=Math.max(h,this.base(u+g,c+y));(a.duck||e==="floating")&&(h=Math.max(h,i.y));let f=g=>{for(let y=0;y<o;y++)for(let m=0;m<r;m++)for(let p=0;p<l;p++){let w=(a.flat?this.flat:this.solid).get(Zt(u+m,g+y,c+p));if(w&&w!==s&&!(a.flat&&Ot(w.id,w.t)[0]*Ot(w.id,w.t)[2]<=r*l))return!1;if(a.flat){let v=this.solid.get(Zt(u+m,g,c+p));if(v&&v!==s&&!ke[v.id].walk&&!ke[v.id].over&&!ke[v.id].small&&!ke[v.id].seat&&!ke[v.id].light)return!1}}return!0};for(;!f(h)&&h<qc;)h++;return h+o>qc?null:{x:u,y:h,z:c}}act(e,t,i=!0){t.forEach(s=>this.take(s)),e.forEach(s=>this.put(s)),i&&(this.undo.push({add:e,del:t}),this.undo.length>50&&this.undo.shift()),this.flush()}place(e,t,i,s,a){let r=this.spot(e,t,s);if(!r)return null;let o=[{id:e,...r,t,p:i}],l=new Set,u=c=>{if(ke[c.id].flat)for(let d of this.cells(c)){let h=this.flat.get(Zt(...d));h&&l.add(h)}};if(u(o[0]),a){let[c]=Ot(e,t),d={x:-r.x-c,y:r.y,z:r.z};if(d.x!==r.x){let h=(4-t)%4,f={id:e,...d,t:Ot(e,h)[0]===c?h:t,p:i};this.cells(f).some(g=>(ke[e].flat?this.flat:this.solid).get(Zt(...g))&&!ke[e].flat)||(u(f),o.push(f))}}return this.act(o,[...l]),o}back(){let e=this.undo.pop();return e?(e.add.forEach(t=>this.take(t)),e.del.forEach(t=>this.put(t)),this.flush(),!0):!1}ray(e,t){let i=this.rc||=new Aa;return i.setFromCamera(new He(e/this.w*2-1,1-t/this.h*2),this.cam),i.ray}hit(e,t,i){let{origin:s,direction:a}=this.ray(e,t),r=this.half+.001,o=[-r,-8,-r],l=[r,qc+1,r],u=[s.x,s.y,s.z],c=[a.x,a.y,a.z].map(v=>Math.abs(v)<1e-9?1e-9:v),d=0,h=1e9,f=1;for(let v=0;v<3;v++){let b=(o[v]-u[v])/c[v],A=(l[v]-u[v])/c[v];b>A&&([b,A]=[A,b]),b>d&&(d=b,f=v),h=Math.min(h,A)}if(d>h)return null;let g=u.map((v,b)=>v+c[b]*(d+1e-4)),y=g.map(Math.floor),m=c.map(Math.sign),p=y.map((v,b)=>(v+(m[b]>0?1:0)-u[b])/c[b]),w=c.map(v=>Math.abs(1/v));for(let v=0;v<220;v++){let[b,A,C]=y;if(!this.inside(b,C)||A<-8){if(A<-8)return null}else{let R=this.solid.get(Zt(b,A,C));if(R&&R!==i){let M=[0,0,0];return M[f]=-m[f],{piece:R,cell:[b,A,C],x:b+M[0],y:Math.max(A+M[1],this.base(Math.max(-this.half,Math.min(this.half-1,b+M[0])),Math.max(-this.half,Math.min(this.half-1,C+M[2])))),z:C+M[2],top:M[1]>0}}if(A<this.base(b,C))return{piece:this.flat.get(Zt(b,A+1,C))||null,x:b,y:this.base(b,C),z:C,ground:1,top:!0};let x=this.flat.get(Zt(b,A,C));if(x&&x!==i&&this.base(b,C)<A){let M=u[1]+c[1]*p[1],P=p[1];if(m[1]<0&&P<=Math.min(p[0],p[2]))return{piece:x,x:b,y:A,z:C,top:!0,flat:1}}}let T=p[0]<p[1]?p[0]<p[2]?0:2:p[1]<p[2]?1:2;if(y[T]+=m[T],f=T,p[T]>h+1)return null;p[T]+=w[T]}return null}hold(e,t=0){if(this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),!e)return;let[i,,s]=ke[e].size,a=new Qe,r=Kn(ke[e].box(),!0);r.position.set(-i/2,0,-s/2),a.add(r),a.visible=!1,a.rotation.y=-t*Math.PI/2,this.ghost=a,this.gid=e,this.gt=t,this.scene.add(a)}aim(e,t){if(!this.ghost)return null;let i=e&&this.spot(this.gid,this.gt,e,t);if(this.ghost.visible=!!i,i){let[s,,a]=Ot(this.gid,this.gt);this.ghost.position.set(i.x+s/2,i.y+.02,i.z+a/2)}return i}pick(e){if(this.box&&(this.scene.remove(this.box),this.box=null),this.sel=e||null,!e)return;let[t,i,s]=Ot(e.id,e.t),a=ke[e.id].flat?.2:i;this.box=new zo(new Ho(new _n(t+.08,a+.08,s+.08)),new ur({color:"#b5402f"})),this.box.position.set(e.x+t/2,e.y+a/2,e.z+s/2),this.scene.add(this.box)}can(e,t,i){if(e===void 0)return null;let s=i>=this.half&&i<this.half+3&&e>=-1&&e<1;if(!s&&!this.inside(e,i))return null;let a=s?this.gate.y:this.base(e,i);if(t<a)return null;let r=this.solid.get(Zt(e,t,i)),o=this.solid.get(Zt(e,t+1,i)),l=d=>!d||ke[d.id].walk||ke[d.id].small||ke[d.id].id==="floating";if(r&&ke[r.id].over)return l(o)?.66:null;if(!l(r)||!l(o))return null;let u=this.solid.get(Zt(e,t-1,i));if(t!==a&&!(u&&!ke[u.id].walk)&&!(u&&u.id==="upper"&&t-u.y===2))return null;let c=this.flat.get(Zt(e,t,i));return c&&ke[c.id].water&&!ke[c.id].flow&&!(r&&ke[r.id].over)?null:0}route(e,t){let i=d=>Zt(d[0],d[1],d[2]),s=[Math.floor(e.x),Math.round(e.y),Math.floor(e.z)],a=[s],r=new Map([[i(s),null]]),o=s,l=1e9,u=0;for(;a.length&&u++<9e3;){let d=a.shift(),h=Math.hypot(d[0]-t.x,d[2]-t.z)+Math.abs(d[1]-t.y)*1.5;if(h<l&&(l=h,o=d),h<.1)break;for(let[f,g]of[[1,0],[-1,0],[0,1],[0,-1]])for(let y of[0,1,-1,-2]){let m=[d[0]+f,d[1]+y,d[2]+g];if(!r.has(i(m))&&this.can(...m)!==null){r.set(i(m),d),a.push(m);break}}}let c=[];for(let d=o;d;d=r.get(i(d)))c.unshift(d);return c.shift(),c}enter(){this.mode="walk",this.hero||(this.hero=$t({robe:"#1f9e94",trim:"#e0b45c",hat:"hood",hatC:"#167a72",skin:"#a56c42",belt:"#7a5230",cloak:"#145f59"}),this.scene.add(this.hero)),this.hero.visible=!0,this.hero.userData.in||(this.hero.userData.in=1,this.home()),this.path=[],this.keep={d:this.distTo,p:this.pitch},this.distTo=10,this.pitch=.5}home(){this.hero.position.set(this.gate.x+0,this.gate.y,this.gate.z+.6),this.hero.position.x=.5,this.hero.position.z=this.half+1.5,this.hero.rotation.y=Math.PI,this.path=[]}leave(){this.mode="build",this.hero&&(this.hero.visible=!1),this.keep&&(this.distTo=this.keep.d,this.pitch=this.keep.p,this.keep=null),this.branch&&(this.branch.visible=!1)}go(e,t){let i=this.hit(e,t);i&&(this.path=this.route(this.hero.position,{x:Math.max(-this.half,Math.min(this.half-1,i.x)),y:i.y,z:i.z}))}walk(e,t){let i=this.hero,s=i.position,a=null,r=3.4*e;if(t.x||t.z){this.path=[];let d=this.yaw,h=t.x*Math.cos(d)+t.z*Math.sin(d),f=-t.x*Math.sin(d)+t.z*Math.cos(d),g=Math.hypot(h,f),y=s.x+h/g*r,m=s.z+f/g*r,p=Math.round(s.y);for(let[w,v]of[[y,m],[y,s.z],[s.x,m]]){let b=!1;for(let A of[0,1,-1,-2])if(this.can(Math.floor(w),p+A,Math.floor(v))!==null){s.x=w,s.z=v,this.stand=p+A,b=!0;break}if(b)break}a=[h,f]}else if(this.path.length){let d=this.path[0],h=d[0]+.5,f=d[2]+.5,g=Math.hypot(h-s.x,f-s.z);this.stand=d[1],g<=r?(s.x=h,s.z=f,this.path.shift()):(s.x+=(h-s.x)/g*r,s.z+=(f-s.z)/g*r),a=g>.01?[h-s.x,f-s.z]:null}let o=(this.stand??s.y)+(this.can(Math.floor(s.x),this.stand??Math.round(s.y),Math.floor(s.z))||0);if(s.y+=(o-s.y)*Math.min(1,e*10),a){let d=Math.atan2(a[0],a[1])-i.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d)),i.rotation.y+=d*Math.min(1,e*11)}gr(i,e,a?1:0),this.want.set(s.x,s.y+.6,s.z);let l=null,u=2.4;for(let d of this.trees()){let[h,,f]=Ot(d.id,d.t),g=Math.hypot(d.x+h/2-s.x,d.z+f/2-s.z);g<u&&(u=g,l=d)}this.branch||(this.branch=Kn([[.5,0,0,1,.07,.07,"#8a6038"],[.75,-.02,.1,.3,.14,.24,"#6fa058"],[.95,-.02,-.08,.28,.14,.24,"#5f9a50"],[.8,-.18,.06,.16,.18,.16,"#ee8a3a"],[1,-.18,-.04,.16,.18,.16,"#ee8a3a"]]),this.branch.userData.k=0,this.scene.add(this.branch));let c=this.branch;if(c.userData.k+=((l?1:0)-c.userData.k)*Math.min(1,e*2.6),c.visible=c.userData.k>.03,l){let[d,h,f]=Ot(l.id,l.t);c.position.set(l.x+d/2,l.y+h*.5,l.z+f/2),c.userData.a=Math.atan2(-(s.z-c.position.z),s.x-c.position.x)}c.rotation.set(0,c.userData.a||0,-.15-c.userData.k*.35,"YXZ"),c.scale.setScalar(.6+c.userData.k*.6)}trees(){return this.tn!==this.pieces.size&&(this.tn=this.pieces.size,this.tl=[...this.pieces.values()].filter(e=>ke[e.id].tree)),this.tl}pan(e,t){let i=this.dist*Math.tan(this.cam.fov*Math.PI/360)*2/this.h,s=Math.cos(this.yaw),a=Math.sin(this.yaw),r=t/Math.sin(this.pitch);this.want.x-=(e*s+r*a)*i,this.want.z-=(-e*a+r*s)*i;let o=this.half;this.want.x=Math.max(-o,Math.min(o,this.want.x)),this.want.z=Math.max(-o,Math.min(o+2,this.want.z))}zoom(e){this.distTo=Math.max(7,Math.min(16+this.half*2.4,this.distTo*e))}spin(e){this.yawTo+=e*Math.PI/2}tick(e,t={}){this.t+=e,this.mode==="walk"&&this.walk(e,t),this.show&&(this.yawTo+=e*.09,this.yaw=this.yawTo);let i=Math.min(1,e*5);this.yaw+=(this.yawTo-this.yaw)*i,this.dist+=(this.distTo-this.dist)*i,this.focus.lerp(this.want,i),this.flush();let s=this.focus,a=this.dist*(this.w/this.h<.8?1.12:1),r=this.pitch;this.cam.position.set(s.x+Math.sin(this.yaw)*Math.cos(r)*a,s.y+Math.sin(r)*a,s.z+Math.cos(this.yaw)*Math.cos(r)*a),this.cam.lookAt(s.x,s.y+.6-this.raise,s.z),this.sun.position.set(s.x-9,s.y+29,s.z+10),this.sun.target.position.copy(s);let o=(this.lamps||[]).slice().sort((l,u)=>l.distanceToSquared(s)-u.distanceToSquared(s));this.pool.forEach((l,u)=>{l.intensity=o[u]?5:0,o[u]&&l.position.copy(o[u])}),this.mats.water.emissiveIntensity=.18+Math.sin(this.t*2.2)*.1,this.motes.position.y=Math.sin(this.t*.4)*.5,this.motes.rotation.y=this.t*.01,this.r.render(this.scene,this.cam)}},ri=(n,e,t)=>{let[i,,s]=Ot(n.id,n.t),[a,,r]=Ot(e.id,e.t);return Math.max(0,Math.max(n.x-(e.x+a),e.x-(n.x+i))+1,Math.max(n.z-(e.z+r),e.z-(n.z+s))+1)<=t},Lf=(n,e=1)=>{let t=0,i=new Set(n);for(;i.size;){let s=[i.values().next().value];i.delete(s[0]);let a=0;for(;s.length;){let r=s.pop();a++;for(let o of i)ri(r,o,e)&&Math.abs(r.y-o.y)<=1&&(i.delete(o),s.push(o))}t=Math.max(t,a)}return t},An=(n,e)=>[...n.pieces.values()].filter(t=>ke[t.id][e]),Sr=(n,...e)=>[...n.pieces.values()].filter(t=>e.includes(t.id)),Gw=["block","tallwall","tower","silver","gold","clearwall","window","shutter","roundwindow","lattice","pane","colorglass","lowwall","column","doorway"],Oa=[["A place to sit in the shade","A tree, with 2 steps, walls or seats close by",n=>An(n,"tree").some(e=>An(n,"seat").filter(t=>ri(e,t,2)).length>=2||Sr(n,"couch","cushions").some(t=>ri(e,t,2)))],["A door with two lanterns","A doorway or an arch, with a light on each side",n=>An(n,"door").some(e=>An(n,"light").filter(t=>ri(e,t,2)).length>=2)],["Water that goes somewhere","5 pieces of stream, joined together",n=>Lf(An(n,"flow"))>=5],["A room with a roof","4 walls, a doorway, and a roof on top",n=>An(n,"door").some(e=>Sr(n,...Gw).filter(t=>t!==e&&ri(e,t,4)).length>=4&&An(n,"roof").some(t=>t.y>e.y&&ri(e,t,4)))],["A bridge for the ducks","A bridge, water, and ducks close together",n=>An(n,"span").some(e=>An(n,"water").some(t=>ri(e,t,1))&&Sr(n,"ducks").some(t=>ri(e,t,5)))],["A garden of ten flowers","10 flower beds",n=>Sr(n,"flowers").length>=10],["A window full of color","6 pieces of colored glass, joined together",n=>{let e=Sr(n,"colorglass");return e.length>=6&&e.some(t=>e.filter(i=>ri(t,i,3)&&Math.abs(t.y-i.y)<=3).length>=6)}],["A tower to see the stars","Something 10 blocks high, with a top on it",n=>An(n,"top").some(e=>e.y-n.base(e.x,e.z)>=9&&n.solid.get(Zt(e.x,e.y-1,e.z)))],["A courtyard in the middle","An open space with walls on 4 sides",n=>{let e=n.half,t=(i,s,a)=>{let r=n.solid.get(Zt(i,s,a));return r&&!ke[r.id].tree&&!ke[r.id].small};for(let i=-e;i<e;i++)for(let s=-e;s<e;s++){let a=n.base(i,s);if(!(t(i,a,s)||t(i,a+2,s))&&[[1,0],[-1,0],[0,1],[0,-1]].every(([r,o])=>{for(let l=1;l<12;l++)if(t(i+r*l,a,s+o*l))return l>1;return!1}))return!0}return!1}],["A path of light","12 glowing stones, joined together",n=>Lf(An(n,"glowpath"))>=12],["A place for guests","A carpet with 2 rows of cushions around it",n=>An(n,"rug").some(e=>An(n,"cushion").filter(t=>ri(e,t,2)).length>=2)],["Two sides the same","At least 8 pieces that match across the middle line",n=>[...n.pieces.values()].filter(t=>{let[i]=Ot(t.id,t.t);return t.x+i<=0}).filter(t=>{let[i]=Ot(t.id,t.t);return[...n.pieces.values()].some(s=>s.id===t.id&&s.y===t.y&&s.z===t.z&&s.x===-t.x-i)}).length>=4]];function Yc(){let n=[],e=(t,i,s,a=0,r=0,o=0)=>n.push([t,i,o,s,a,r]);for(let t=-3;t<3;t++)for(let i=-7;i<-3;i++)e("floor",t,i,0,t+i&1?4:0);for(let t of[-2,1])for(let i of[-7,-4])e("column",t,i);e("pearldome",-2,-7,0,0,3);for(let t of[-1,0])e("clearwall",t,-7);e("couch",-2,-6,0),e("carpet",-2,-5,1),e("cups",1,-5),e("flowers",2,-7),e("flowers",-3,-7),e("spring",5,-7);for(let t=-6;t<1;t++)e("stream",5,t);e("bend",5,1,2);for(let t=3;t>-5;t--)e("stream",t+1,1,1);e("grandpool",-8,0,0),e("bridge",0,0,0),e("ducks",-6,2),e("lily",-8,5),e("fountain",5,4),e("goldtree",-7,-7),e("goldtree",6,-5),e("shadetree",-8,-4),e("pomegranate",3,3),e("palm",7,2),e("palm",-5,6),e("lamppost",-2,5),e("lamppost",2,5);for(let t=2;t<8;t++)e("glowpath",0,t);for(let t=-3;t<0;t++)e("glowpath",0,t);for(let[t,i]of[[-4,3],[-3,3],[2,6],[3,6],[4,-4],[4,-3],[-4,-3],[6,0],[7,5]])e("flowers",t,i);return e("cat",1,4),e("birds",4,-7),e("cushions",2,-2,0),e("lote",-4,-5),n}var Uf=`# English => Arabic, for the Village, My Garden and the grown-ups' part.
# A native reader and a scholar have not checked these yet. Change the right side only.
# ---- front page, map, menus ----
Lighting the lantern => نُشعل الفانوس
The game, seen from above => اللعبة من الأعلى
Your bag => حقيبتك
Ask Noor => اسأل نور
Leave => خروج
Grown-ups => للكبار
Go on => التالي
Show me a step => أرني خطوة
Done => تمّ
Do good deeds, earn new pieces, and build a garden inspired by the gardens of Paradise. => اعمل عملًا طيبًا، واكسب قطعًا جديدة، وابنِ حديقة نستلهمها مما قيل لنا عن الجنة.
The Village => القرية
My Garden => حديقتي
Path of Light => درب النور
My card book => دفتر بطاقاتي
Finish for today => يكفي اليوم
Who is playing? => من يلعب؟
This can be changed later, in Grown-ups. => يمكن تغيير هذا لاحقًا من قسم الكبار.
5 to 6 => من 5 إلى 6
7 to 9 => من 7 إلى 9
10 and up => 10 فأكثر
The Night of Lanterns => ليلة الفوانيس
Front page => الصفحة الأولى
Build with it => ابنِ بها
Stay here => ابقَ هنا
Ideas => أفكار
Village => القرية
More => المزيد
Home => البداية
Spin => أدِر
Closer => أقرب
Farther => أبعد
Undo => تراجع
Turn => لُفّ
Mirror => مرآة
Put away => أعِدها
Move => انقل
Another => مثلها
Take away => أزِلها
Patterns => النقوش
Kinds of pieces => أنواع القطع
Show the buttons => أظهر الأزرار
Builder's Cards => بطاقات البنّاء
Close => إغلاق
Twelve ideas, if you want one. Each gives you a new pattern. => اثنتا عشرة فكرة لمن يريد. كل فكرة تعطيك نقشًا جديدًا.
My gardens => حدائقي
Another name => اسم آخر
Hide the buttons => أخفِ الأزرار
Take a picture => التقط صورة
Empty this garden => أفرِغ هذه الحديقة
Skip the telling => تخطَّ الحكاية
Back => السابق
Next => التالي
Finish => النهاية
Read aloud => اقرأ بصوت
Stop reading aloud => أوقف القراءة
Hear it => اسمعها
Help somebody, and light a lantern => ساعد أحدًا، وأضئ فانوسًا
Build anything you like => ابنِ ما تحب
Ages 10 and up, with a grown-up => من 10 سنوات، مع شخص كبير
# ---- grown-ups ----
For grown-ups => للكبار
Path of Light, for grown-ups => درب النور، للكبار
In the Village, a child helps thirty people. Each good deed gives two building pieces for My Garden, and nothing is ever bought, lost or timed. The garden is inspired by what the Quran and the Prophet ﷺ told us about Jannah. The game never says that it is Jannah, or that deeds buy a place there. => في القرية يساعد الطفل ثلاثين شخصًا. كل عمل طيب يعطي قطعتين للبناء في «حديقتي»، ولا شيء يُشترى أو يضيع أو يُقاس بالوقت. الحديقة مستوحاة مما أخبرنا به القرآن والنبي ﷺ عن الجنة. لا تقول اللعبة أبدًا إنها الجنة، ولا إن الأعمال تشتري مكانًا فيها.
Age => العمر
Path of Light is open => درب النور مفتوح
A night journey for ages 10 and up. After each of its ten chapters, Noor tells about one stage of the Day of Judgment. => رحلة ليلية من عمر 10 سنوات. بعد كل فصل من فصولها العشرة، تحكي نور عن مرحلة من مراحل يوم القيامة.
The ten chapters are set in this world. After each one, Noor sits by a campfire and tells what the Quran and the hadith say about one stage of the Day of Judgment. The game never judges the child. Nobody can lose, and the light never gets smaller. => الفصول العشرة تدور في هذه الدنيا. بعد كل فصل تجلس نور قرب نار صغيرة، وتحكي ما جاء في القرآن والحديث عن مرحلة من مراحل يوم القيامة. لا تحكم اللعبة على الطفل أبدًا. لا أحد يخسر، والنور لا يصغر أبدًا.
On Path of Light, how much should Noor tell? => في درب النور، كم تحكي نور؟
Everything => كل شيء
Includes what is said about the Fire. Every telling ends with hope. => ومنه ما قيل عن النار. كل حكاية تنتهي بالأمل.
Gentle => برفق
Leaves out the hardest lines, about the Fire and punishment. => من غير أصعب السطور عن النار والعذاب.
Only the chapters => الفصول فقط
No tellings at the campfire. => من غير حكايات عند النار.
Language => اللغة
The device's own voice reads the words. => صوت الجهاز نفسه يقرأ الكلمات.
Sound => الصوت
Wind, water, birds, steps and bells. No music. => ريح وماء وطيور وخطوات وأجراس. من غير موسيقى.
Open every place and chapter => افتح كل الأماكن والفصول
For visiting out of order. => للزيارة بأي ترتيب.
Left-handed => لليد اليسرى
Puts the buttons on the other side. => ينقل الأزرار إلى الجهة الأخرى.
Less motion => حركة أقل
The view stays still, and nothing bobs or slides. => المنظر ثابت، ولا شيء يهتز أو ينزلق.
Meanings are in our own plain words, with the source beside each one. A scholar has not reviewed them yet. No account, no ads and nothing to buy. Everything stays on this device, so clearing the browser's data erases it. => المعاني بكلماتنا البسيطة، وبجانب كل منها مصدره. لم يراجعها عالم بعد، ولم يراجع العربية قارئ متمكن بعد. لا حساب ولا إعلانات ولا شيء للشراء. كل شيء يبقى على هذا الجهاز، ومسح بيانات المتصفح يمحوه.
Sources for the Village and Garden => مصادر القرية والحديقة
Take it home cards => بطاقات «خذها معك»
Print the cards and sources => اطبع البطاقات والمصادر
Sources for Path of Light => مصادر درب النور
Clear everything and start again => امسح كل شيء وابدأ من جديد
Tap again to erase every garden and all progress => اضغط مرة أخرى لمحو كل الحدائق وكل التقدم
Open the road => افتح الدرب
Not now => ليس الآن
Ask a grown-up => اسأل شخصًا كبيرًا
A grown-up opens this part. Please ask them to answer. => هذا الجزء يفتحه الكبار. اطلب منهم أن يجيبوا.
Open => افتح
Not quite. Please ask a grown-up. => ليس تمامًا. اسأل شخصًا كبيرًا من فضلك.
Resting. Noor is keeping the light. => وقت الراحة. نور تحرس الضوء.
Where the words come from => من أين جاءت الكلمات
In plain words. A scholar has not reviewed these yet. The Village and My Garden never mention the Fire or punishment. => بكلمات بسيطة. لم يراجعها عالم بعد. القرية والحديقة لا تذكران النار ولا العذاب.
Behind the good deeds => وراء الأعمال الطيبة
The Jannah cards => بطاقات الجنة
Jannah cards => بطاقات الجنة
The four stories => القصص الأربع
Stories => قصص
Take it home => خذها معك
One small thing for real life after each good deed. The game never counts these, and never asks for proof. => شيء صغير للحياة الحقيقية بعد كل عمل طيب. اللعبة لا تعدّها، ولا تطلب دليلًا أبدًا.
Things we were told about Jannah, and stories Noor has told you. => أشياء أُخبرنا بها عن الجنة، وقصص حكتها لك نور.
Your cards will collect here when you earn a piece the Quran or the Prophet ﷺ told us about. => تتجمع بطاقاتك هنا حين تكسب قطعة أخبرنا عنها القرآن أو النبي ﷺ.
Carrying something for someone => حمل شيء عن أحد
Showing the way to someone who is lost => إرشاد من ضلّ طريقه
Helping someone with their work => مساعدة أحد في عمله
Giving food and wanting no thanks => إطعام الطعام من غير انتظار شكر
Moving harm off the road => إماطة الأذى عن الطريق
Water for a thirsty animal => سقيا حيوان عطشان
Planting a tree => غرس شجرة
Her business, being the first to believe, and sharing her wealth come from the books of the Prophet's life. => تجارتها، وأنها أول من آمن، وإنفاقها من مالها: كل ذلك من كتب السيرة.
# ---- picture and printing ----
Your picture => صورتك
Save the picture => احفظ الصورة
Or press and hold the picture to save it. It never leaves this device. => أو اضغط على الصورة مطولًا لحفظها. لا تغادر هذا الجهاز أبدًا.
The picture is saved => حُفظت الصورة
It could not be saved here. Press and hold the picture instead. => لم يمكن حفظها هنا. اضغط على الصورة مطولًا بدلًا من ذلك.
Print => اطبع
Save as a page => احفظها كصفحة
The page is saved => حُفظت الصفحة
It could not be saved here. => لم يمكن حفظها هنا.
JannahCraft: take it home cards and sources => JannahCraft: بطاقات «خذها معك» والمصادر
One small thing for real life after each good deed, with the source behind it. Cut the cards out, or keep the page on the fridge. A scholar has not reviewed these yet. => شيء صغير للحياة الحقيقية بعد كل عمل طيب، ومعه مصدره. قصّوا البطاقات أو علّقوا الصفحة على الثلاجة. لم يراجعها عالم بعد.
# ---- the garden ----
Tap a piece, then tap the grass => اضغط على قطعة، ثم على العشب
Build => ابنِ
Walk => امشِ
From the road => من الدرب
Plain => سادة
This garden is full, and it is lovely. Shall we start another one? => هذه الحديقة امتلأت، وهي جميلة. هل نبدأ حديقة أخرى؟
It is as high as it can go => هذا أعلى ما يمكن
Your garden is nearly full. You can start another one from the three dots. => حديقتك تكاد تمتلئ. يمكنك أن تبدأ حديقة أخرى من النقاط الثلاث.
I can see it now. That counts. => الآن أراها. هذا يكفي.
Tap where it should go => اضغط حيث تريدها
Everything you place is matched on the other side => كل ما تضعه يظهر مثله في الجهة الأخرى
Tap where you want to walk => اضغط حيث تريد أن تمشي
I made it => صنعتها
Show me! Put a few pieces down first. => أرني! ضع بعض القطع أولًا.
Show me. What did you make? => أرني. ماذا صنعت؟
It's right there => ها هي هناك
It's a different kind => هي من نوع آخر
Empty => فارغة
The garden is empty. Undo brings it back. => الحديقة فارغة. زر التراجع يعيدها.
Salam. This is your garden. You can build anything here. => السلام عليكم. هذه حديقتك. يمكنك أن تبني هنا أي شيء.
Tap a piece below. Then tap the grass. Nothing you make can break. => اضغط على قطعة في الأسفل، ثم على العشب. لا شيء تصنعه ينكسر.
Salam. Your garden is just as you left it. => السلام عليكم. حديقتك كما تركتها تمامًا.
What you built is beautiful. => ما بنيته جميل.
What you did was better. => وما فعلته أجمل.
Quiet Garden => حديقة السكينة
Garden of Kindness => حديقة اللطف
Lantern Garden => حديقة الفوانيس
Morning Garden => حديقة الصباح
Garden of Patience => حديقة الصبر
Sharing Garden => حديقة المشاركة
River Garden => حديقة النهر
Garden of Shade => حديقة الظل
Friendly Garden => حديقة الأصدقاء
Walls and floors => جدران وأرضيات
Lights and glass => أضواء وزجاج
Arches and windows => أقواس ونوافذ
Domes and roofs => قباب وأسقف
Water => ماء
Garden and rest => حديقة وراحة
A place to sit in the shade => مكان للجلوس في الظل
A tree, with 2 steps, walls or seats close by => شجرة، وقربها درجتان أو جداران أو مقعدان
A door with two lanterns => باب بفانوسين
A doorway or an arch, with a light on each side => مدخل أو قوس، وعلى كل جانب ضوء
Water that goes somewhere => ماء يجري إلى مكان
5 pieces of stream, joined together => 5 قطع من الجدول متصلة
A room with a roof => غرفة بسقف
4 walls, a doorway, and a roof on top => 4 جدران ومدخل، وفوقها سقف
A bridge for the ducks => جسر للبط
A bridge, water, and ducks close together => جسر وماء وبط، بعضها قرب بعض
A garden of ten flowers => حديقة من عشر أزهار
10 flower beds => 10 أحواض زهور
A window full of color => نافذة مليئة بالألوان
6 pieces of colored glass, joined together => 6 قطع من الزجاج الملوّن متصلة
A tower to see the stars => برج لرؤية النجوم
Something 10 blocks high, with a top on it => شيء ارتفاعه 10 قطع، وفوقه قمة
A courtyard in the middle => فناء في الوسط
An open space with walls on 4 sides => مساحة مفتوحة لها جدران من 4 جهات
A path of light => ممر من الضوء
12 glowing stones, joined together => 12 حجرًا مضيئًا متصلة
A place for guests => مكان للضيوف
A carpet with 2 rows of cushions around it => بساط حوله صفّان من الوسائد
Two sides the same => جانبان متماثلان
At least 8 pieces that match across the middle line => 8 قطع على الأقل تتماثل على جانبي الوسط
Sandstone stripe => خطوط الحجر الرملي
Brass star => نجمة نحاسية
Blue wave => موجة زرقاء
Teal tile => بلاط فيروزي
Reed green => أخضر القصب
Blossom => أزهار
Rainbow glass => زجاج قوس المطر
Night sky => سماء الليل
Mosaic => فسيفساء
Gold thread => خيط ذهبي
Woven rug => سجادة منسوجة
Eight-point star => نجمة ثمانية
# ---- pieces ----
Sandstone block => حجر رملي
Sandstone floor => أرضية رملية
Brass lantern => فانوس نحاسي
Glass pane => لوح زجاج
Plain doorway => مدخل بسيط
Small window => نافذة صغيرة
Flat roof => سقف مستوٍ
Small dome => قبة صغيرة
Pool => بركة
Straight stream => جدول مستقيم
Flower bed => حوض زهور
Fruit tree => شجرة فاكهة
Stone step => درجة حجرية
Low wall => جدار منخفض
Hanging lantern => فانوس معلّق
Colored glass => زجاج ملوّن
Round arch => قوس مستدير
Wooden gate => بوابة خشبية
Gold finial => رأس ذهبي
Roof edge => حافة سقف
Stream bend => منعطف جدول
Flowing spring => عين جارية
Palm tree => نخلة
Courtyard cat => قطة الفناء
Tall wall => جدار عالٍ
Tower wall => جدار برج
Window lamp => مصباح نافذة
Lamp post => عمود إنارة
Pointed arch => قوس مدبّب
Shuttered window => نافذة بمصراعين
Teal dome => قبة فيروزية
Sloped roof => سقف مائل
Water steps => درجات ماء
Small fountain => نافورة صغيرة
Songbirds => طيور مغرّدة
Gold-trunk tree => شجرة ساقها من ذهب
Round column => عمود مستدير
Spread carpet => بساط مفروش
Star stone => حجر النجمة
Glowing path => ممر مضيء
Trellis arch => قوس معترِش
Wooden balcony => شرفة خشبية
Gold dome => قبة ذهبية
Vine roof => سقف من الكرمة
Milk stream => جدول لبن
Honey stream => جدول عسل
Lote tree => شجرة سدر
Pomegranate tree => شجرة رمان
Stone bridge => جسر حجري
Upper room => غرفة علوية
Floating lantern => فانوس طافٍ
Clear wall => جدار شفاف
Horseshoe arch => قوس حدوة الفرس
Round window => نافذة مستديرة
Ribbed dome => قبة مضلّعة
Striped awning => مظلة مخططة
Tall fountain => نافورة عالية
Lily pond => بركة زنابق
Raised couch => أريكة مرفوعة
Row of cushions => صف وسائد
Silver brick => لبنة فضية
Gold brick => لبنة ذهبية
Silver cups => أكواب فضية
Starry ceiling => سقف النجوم
Great gate => بوابة كبيرة
Star-lattice window => نافذة شبك بنجوم
Pearl dome => قبة لؤلؤية
Tower top => قمة برج
Waterfall => شلال
Grand pool => بركة كبيرة
Great shade tree => شجرة الظل الكبيرة
Ducks => بط
Zayd's kite => طائرة زيد الورقية
Shade cloth => قماش الظل
Little ferry => عبّارة صغيرة
Writing desk => مكتب للكتابة
Five-lamp stand => حامل المصابيح الخمسة
Market stall => كشك السوق
Caravan tent => خيمة القافلة
Rope bridge => جسر الحبال
Mended jar => جرة مُصلَحة
Long table => مائدة طويلة
Before Dawn => قبل الفجر
The White Plain => السهل الأبيض
The Long Wait => الانتظار الطويل
The Blotted Page => الصفحة الملطّخة
Five Lamps => خمسة مصابيح
The Honest Merchant => التاجر الأمين
The Thirsty Caravan => القافلة العطشى
The Bridge of Lanterns => جسر الفوانيس
The Archway => القوس
# ---- the village ----
Well Lane => زقاق البئر
A narrow lane with blue doors => زقاق ضيق أبوابه زرقاء
Baker's Square => ساحة الخبّاز
Warm ovens and striped awnings => أفران دافئة ومظلات مخططة
The Orchard => البستان
Goats, stone walls and a small stream => ماعز وجدران حجرية وجدول صغير
The Harbor => الميناء
Wooden boats, nets and a lighthouse => قوارب خشبية وشباك ومنارة
Hilltop School => مدرسة التلّ
A school with a view of everything => مدرسة ترى منها كل شيء
Help => ساعد
Talk => تكلّم
Pick up => التقط
Sit with him => اجلس معه
Say salam => سلّم
Go in => ادخل
Look => انظر
Look closely => انظر عن قرب
Pick her up => احملها
Somebody needs a hand. Look for a golden light. => أحدهم بحاجة إلى مساعدة. ابحث عن ضوء ذهبي.
Every lantern is lit => كل الفوانيس مضاءة
One thing at a time. Let's finish this one first. => شيئًا فشيئًا. لننهِ هذا أولًا.
Assalamu alaikum! Would you like to help again? => السلام عليكم! هل تحب أن تساعد مرة أخرى؟
Yes => نعم
Just saying salam => جئت أسلّم فقط
Two new pieces => قطعتان جديدتان
Neighbor => جار
A keepsake from the road => تذكار من الدرب
It is waiting in My Garden. => ينتظرك في حديقتي.
The way is not open yet => الطريق لم يُفتح بعد
Assalamu alaikum. That means: peace be upon you. I'm Noor. => السلام عليكم. أنا نور.
Our lanterns went dim. People got busy, and stopped noticing each other. => خفتت فوانيسنا. انشغل الناس، ولم يعد أحد ينتبه إلى أحد.
A lantern lights when somebody is helped. Who can you see? => يضيء الفانوس حين نساعد أحدًا. من ترى؟
Can you smell the bread? This is Baker's Square. => هل تشم رائحة الخبز؟ هذه ساحة الخبّاز.
The Orchard. Mind the goats. => هذا البستان. انتبه للماعز.
The Harbor. Listen to the gulls. => هذا الميناء. استمع إلى النوارس.
Hilltop School. You can see every lantern you lit from here. => مدرسة التلّ. من هنا ترى كل فانوس أضأته.
Everyone here is smiling. The gate to your garden is at the end of the lane. => الجميع هنا سعداء. باب حديقتك في آخر الطريق.
I think something is on the ground. Look for the golden light. => أظن أن شيئًا على الأرض. ابحث عن الضوء الذهبي.
And your garden has grown wider. There is more room to build. => وحديقتك صارت أوسع. هناك مكان أكبر للبناء.
Yes, please => نعم، من فضلك
Later => لاحقًا
The whole village has walked up the hill tonight. => صعدت القرية كلها إلى التلّ هذه الليلة.
Do you remember Asiyah? She lived in a palace, and this is what she asked for. => هل تذكر آسية؟ كانت تعيش في قصر، وهذا ما طلبته.
Asiyah's dua => دعاء آسية
Yes, I did => نعم، فعلت
Not yet => ليس بعد
Alhamdulillah. That means: all praise is for Allah. => الحمد لله.
A small flower has opened beside your garden gate. => تفتّحت زهرة صغيرة عند باب حديقتك.
That's all right. There is always somebody to help. => لا بأس. هناك دائمًا من نساعده.
Everything you built is safe. Assalamu alaikum. => كل ما بنيته محفوظ. السلام عليكم.
Noor can help. Tap "Ask Noor". => نور تستطيع أن تساعد. اضغط «اسأل نور».
Stuck? Noor can show you a step. => هل توقفت؟ نور تريك خطوة.
Stretch up as tall as a palm tree. => تمدّد عاليًا مثل النخلة.
Shake your hands like leaves in the wind. => هزّ يديك مثل أوراق الشجر في الريح.
Walk to the window and find something green. => امشِ إلى النافذة وابحث عن شيء أخضر.
Stand on one foot, like a gull. Now the other. => قف على قدم واحدة مثل النورس. والآن الأخرى.
Get a drink of water. The cat did! => اشرب بعض الماء. القطة شربت!
Reach up, and pick an orange from the highest branch. => مدّ يدك واقطف برتقالة من أعلى غصن.
Noor => نور
You => أنت
Grandmother => الجدة
Zayd => زيد
Ammu Bilal => عمّو بلال
Ammu Tariq => عمّو طارق
Khala Noura => خالة نورة
Thirsty cat => قطة عطشى
the thirsty cat => القطة العطشى
the stuck turtle => السلحفاة العالقة
a coin on the ground => قطعة النقود على الأرض
Khala Salma => خالة سلمى
A coin on the ground => قطعة نقود على الأرض
Karim => كريم
Uncle Hamza => عمّو حمزة
Samira => سميرة
Ammu Rashid => عمّو راشد
Hana => هناء
Khala Zainab => خالة زينب
Khala Dina => خالة دينا
Grandfather Jamil => الجد جميل
Amal => أمل
A traveler => مسافرة
a traveler => المسافرة
Sami => سامي
Captain Faris => القبطان فارس
Two families => عائلتان
two families => العائلتين
Nadia => نادية
Stuck turtle => سلحفاة عالقة
Ustadha Rania => الأستاذة رانية
Nabil => نبيل
Aya and Omar => آية وعمر
Aya => آية
Omar => عمر
Tala => تالا
Ammu Yasin => عمّو ياسين
Rayan => ريّان
Sara => سارة
Umar => عمر
Lina => لينا
Yusra => يسرى
Adam => آدم
Biscuit => بسكوت
You carried my water, and you didn't even spill it. => حملت لي الماء، ولم تسكب منه شيئًا.
You found my kite! => وجدت طائرتي الورقية!
You brought bread to every door. I still baked too much. => أوصلت الخبز إلى كل باب. وما زلت أخبز أكثر من اللازم.
You brought Biscuit home. She ate your sleeve. Sorry. => أعدت بسكوت إلى البيت. وأكلت كُمّك. آسفة.
Dry feet. All year. => قدمان جافّتان. طوال السنة.
Which one was the hardest? You don't have to answer. => أيّها كان الأصعب؟ لست مضطرًا للإجابة.
# ---- well lane ----
Water for Grandmother => ماء للجدة
Helping elders => مساعدة الكبار
Planning a path => تخطيط طريق
Carry something heavy for a grown-up. => احمل شيئًا ثقيلًا عن شخص كبير.
A water jar, and nobody to carry it. => جرة ماء، ولا أحد يحملها.
My knees say no to the steps today. => ركبتاي لا تريدان الدرج اليوم.
JazakAllahu khayran. That means: may Allah reward you with good. => جزاك الله خيرًا.
Her knees can rest now. => الآن ترتاح ركبتاها.
Find a path with no steps => اعثر على طريق بلا درج
Tap the squares, one by one, from the jar to her door. => اضغط على المربعات واحدًا بعد واحد، من الجرة إلى بابها.
The Lost Kite => الطائرة الورقية الضائعة
Caring about someone else's worry => الاهتمام بهمّ غيرك
Looking carefully => النظر بانتباه
Help someone look for something they lost. => ساعد أحدًا في البحث عن شيء ضاع منه.
Zayd keeps looking up, and then down. => زيد ينظر إلى أعلى، ثم إلى أسفل.
My kite flew off! It has a red tail. => طارت طائرتي! لها ذيل أحمر.
You found it! I thought it was gone forever. => وجدتها! ظننت أنها ضاعت إلى الأبد.
He was worried, and you kept looking. => كان قلقًا، وأنت واصلت البحث.
The Broken Bench => المقعد المكسور
Fixing things everyone uses => إصلاح ما يستعمله الجميع
Fitting shapes => مطابقة الأشكال
Mend one small thing with a grown-up. => أصلح شيئًا صغيرًا مع شخص كبير.
Nobody can sit here. The bench has holes. => لا أحد يستطيع الجلوس هنا. في المقعد ثقوب.
I have the pieces. Which one goes where? => معي القطع. أين توضع كل واحدة؟
Come and sit. It holds! => تعال واجلس. إنه متين!
Now everyone who passes by can rest. => الآن يرتاح كل من يمر.
Mend the bench => أصلح المقعد
Tap a piece, then tap the hole it fits. => اضغط على قطعة، ثم على الثقب الذي يناسبها.
Dates at the Well => تمر عند البئر
Sharing fairly => القسمة بالعدل
Dividing equally => التقسيم بالتساوي
Share a snack so that it comes out even. => شارك طعامك بحيث يكون بالتساوي.
Three friends, and one bowl of dates. => ثلاثة أصدقاء، وطبق تمر واحد.
I want each of them to have the same. => أريد أن يأخذ كل واحد منهم مثل الآخر.
Nobody got more. Nobody is looking sideways. => لم يأخذ أحد أكثر. ولا أحد ينظر إلى طبق غيره.
Fair feels calm, doesn't it? => العدل يريح القلب، أليس كذلك؟
The same for everyone => بالتساوي للجميع
Tap a plate to put a date on it. Tap a date to take it back. => اضغط على طبق لتضع فيه تمرة. اضغط على التمرة لتستعيدها.
A Safe Path => طريق آمن
Moving harm out of the way => إزالة ما يؤذي من الطريق
Sorting => الفرز
Clear the toys off one walkway. => أزل الألعاب من ممر واحد.
Look at the ground. Somebody could get hurt. => انظر إلى الأرض. قد يتأذى أحد.
My cart cannot pass. What should we move? => عربتي لا تمر. ماذا نبعد؟
Now the little ones can run here. => الآن يستطيع الصغار أن يركضوا هنا.
The Prophet ﷺ said that moving harm from the road is charity. => قال النبي ﷺ إن إماطة الأذى عن الطريق صدقة.
Clear the path => أخلِ الطريق
What could hurt somebody? Move it. Leave the rest. => ما الذي قد يؤذي أحدًا؟ أبعده، واترك الباقي.
Move it away => أبعده
Leave it => اتركه
The Thirsty Cat => القطة العطشى
Kindness to animals => الرفق بالحيوان
Pouring and measuring => الصبّ والقياس
Fill a water bowl for a pet or the birds. => املأ وعاء ماء لحيوان أليف أو للطيور.
Listen. Somebody small is thirsty. => اسمع. هناك صغير عطشان.
The well is deep, and she is little. Could you help her? => البئر عميقة، وهي صغيرة. هل تساعدها؟
Ah, look at her drink. JazakAllahu khayran. => انظر إليها كيف تشرب. جزاك الله خيرًا.
She can't say thank you. You helped her anyway. => هي لا تستطيع أن تشكرك. ومع ذلك ساعدتها.
Fill her bowl => املأ وعاءها
Pour until the water reaches the line. Stop before it spills. => صُبّ حتى يصل الماء إلى الخط. توقف قبل أن ينسكب.
# ---- baker's square ----
Bread Before Sunset => خبز قبل الغروب
Feeding others => إطعام الناس
Planning a route => تخطيط جولة
Take a plate of food to a neighbor with a grown-up. => خذ طبق طعام إلى جار مع شخص كبير.
Warm bread, and doors that are waiting. => خبز ساخن، وأبواب تنتظر.
Every house needs a loaf before sunset. I baked too much, as always. => كل بيت يحتاج رغيفًا قبل الغروب. خبزت أكثر من اللازم، كعادتي.
Every table has bread tonight. => على كل مائدة خبز هذه الليلة.
Somebody is smelling warm bread right now. => هناك من يشم الخبز الساخن الآن.
Bread for every door => خبز لكل باب
Visit every house, then come back to the oven. No street twice. => زر كل بيت، ثم عد إلى الفرن. لا تمر بشارع مرتين.
The Missing Coin => قطعة النقود الضائعة
Honesty => الأمانة
Following clues => تتبّع الأدلة
Give back something that is not yours. => أعد شيئًا ليس لك.
A coin, shining by the awning. It is not ours. => قطعة نقود تلمع عند المظلة. ليست لنا.
Somebody dropped it. I saw a little. Shall we work it out? => وقعت من أحدهم. رأيت القليل. هل نعرف من هو؟
My coin! You could have kept it. => نقودي! كان يمكنك أن تحتفظ بها.
You gave it back. That is honesty. => لقد أعدتها. هذه هي الأمانة.
Whose coin is it? => لمن هذه النقود؟
Listen to each clue. Then tap the person it belongs to. => استمع إلى كل دليل. ثم اضغط على صاحبها.
The Oven Door => باب الفرن
Putting steps in order => ترتيب الخطوات
Help cook one part of dinner. => ساعد في طبخ جزء من العشاء.
Karim has flour up to his elbows. => الطحين يغطي كريمًا حتى مرفقيه.
I forgot what comes next! Can you help me? => نسيت ما الخطوة التالية! هل تساعدني؟
It rose! It never rises for me. => لقد انتفخ! لا ينتفخ معي أبدًا.
Work is lighter with two. => العمل أخف حين نكون اثنين.
Bake the bread => اخبز الخبز
What comes first? Tap the steps in order. => ماذا يأتي أولًا؟ اضغط على الخطوات بالترتيب.
Mix the flour and water => اخلط الطحين والماء
Push and fold the dough => اعجن العجين
Let it rest and rise => اتركه يرتاح وينتفخ
Shape the loaves => شكّل الأرغفة
Bake them in the oven => اخبزها في الفرن
Soup for Everyone => حساء للجميع
Making sure nobody is left out => ألّا يُنسى أحد
Measuring => القياس
Serve everyone else first. => قدّم الطعام لغيرك أولًا.
One pot, and a long table. => قِدر واحدة، ومائدة طويلة.
Everyone gets a bowl. Nobody should be left out. => لكل واحد وعاء. لا نريد أن ننسى أحدًا.
Look, the last bowl is as full as the first. => انظر، آخر وعاء ممتلئ مثل أول وعاء.
Nobody had to ask, what about me? => لم يضطر أحد أن يسأل: وأنا؟
The same in every bowl => المقدار نفسه في كل وعاء
Fill every bowl up to the line. => املأ كل وعاء حتى الخط.
After the Market => بعد السوق
Not wasting => عدم الإسراف
Sort the recycling. => افرز ما يُعاد تدويره.
The market went home. The mess stayed. => ذهب السوق، وبقيت الفوضى.
Some of this is not rubbish at all. => بعض هذا ليس قمامة أبدًا.
There is hardly anything left to throw! => لم يبقَ شيء تقريبًا لنرميه!
You saw what each thing could still be. => عرفت ما الذي ما زال ينفع من كل شيء.
What could this still be? => بماذا ينفع هذا؟
Tap where each thing should go. => اضغط على المكان المناسب لكل شيء.
Someone can eat it => يأكله أحد
For the goats => للماعز
Use it again => نستعمله من جديد
Crumbs for the Birds => فتات للطيور
Small kindnesses count => اللطف الصغير له قيمة
Counting => العدّ
Put out seeds for the birds. => ضع حبوبًا للطيور.
Little birds, watching the bread. => طيور صغيرة تراقب الخبز.
One crumb for each bird. Can you count them? => فتاتة لكل طائر. هل تستطيع أن تعدّها؟
They ate from your hand! => أكلت من يدك!
It was only crumbs. To them it was dinner. => كانت مجرد فتات. وكانت لها عشاء.
One crumb for each bird => فتاتة لكل طائر
Put out as many crumbs as there are birds. => ضع من الفتات بعدد الطيور.
# ---- the orchard ----
The Heavy Basket => السلة الثقيلة
Working together => العمل معًا
Balancing weight => موازنة الوزن
Carry the shopping in with someone. => احمل المشتريات مع أحد.
That basket is bigger than he is. => تلك السلة أكبر منه.
If we make it into two, we can each take one. => إذا قسمناها اثنتين، حمل كل منا واحدة.
The same on both sides. Now we can walk! => متساويتان. الآن نستطيع أن نمشي!
You carried half, and he carried half. => حملت النصف، وحمل هو النصف.
Two baskets, the same weight => سلتان بوزن واحد
Tap a fruit to move it: left, right, or back. Make the beam level. => اضغط على الفاكهة لتنقلها: يسارًا أو يمينًا أو لتعيدها. اجعل الميزان مستويًا.
The Little Lost Goat => المعزاة الصغيرة الضائعة
Looking after what you are trusted with (amanah) => حفظ الأمانة
Following tracks => تتبّع الأثر
Look after one thing all day without being asked. => اعتنِ بشيء واحد طوال اليوم من غير أن يُطلب منك.
Hana is counting her goats again. => هناء تعدّ ماعزها مرة أخرى.
I looked away once, and Biscuit was gone. => التفتّ مرة واحدة، فاختفت بسكوت.
Biscuit! I promised to look after you. => بسكوت! لقد وعدت أن أعتني بك.
Amanah means looking after what you are trusted with. => الأمانة أن تحفظ ما ائتمنك الناس عليه.
Mend the Fence => أصلح السياج
Looking after shared things => العناية بما نتشاركه
Fix a toy that everyone uses. => أصلح لعبة يلعب بها الجميع.
There are gaps in the fence. => في السياج فراغات.
It goes in a pattern. Help me finish it. => له ترتيب يتكرر. ساعدني كي أكمله.
Straight and strong. The goats will complain. => مستقيم ومتين. سيشتكي الماعز.
You fixed something that belongs to everyone. => أصلحت شيئًا هو للجميع.
What comes next? => ماذا يأتي بعد ذلك؟
Look at the fence. Tap the board that fits the gap. => انظر إلى السياج. اضغط على اللوح المناسب للفراغ.
Half for the Neighbors => النصف للجيران
Generosity => الكرم
Halves and quarters => الأنصاف والأرباع
Give away half of something you like. => أعطِ نصف شيء تحبه.
So many oranges, for such a small house. => برتقال كثير لبيت صغير.
We picked so much! Half of it is for next door. => قطفنا الكثير! نصفه لجيراننا.
Go and knock on the door. You tell them! => اذهب واطرق الباب. أخبرهم أنت!
There is less in the basket, and more in the street. => صار في السلة أقل، وفي الشارع أكثر.
Half for next door => النصف للجيران
Tap pieces to put them on the neighbor's plate. => اضغط على القطع لتضعها في طبق الجيران.
Let the Stream Run => دع الجدول يجري
Caring for the earth => العناية بالأرض
Cause and effect => السبب والنتيجة
Pick up fallen leaves outside. => اجمع الأوراق المتساقطة في الخارج.
The stream is full, and the trees are dry. => الجدول ممتلئ، والأشجار جافة.
The channels are turned the wrong way. => القنوات موجّهة إلى الاتجاه الخطأ.
Listen! The water remembers the way. => اسمع! الماء يتذكر الطريق.
Every tree down the hill is drinking. => كل شجرة أسفل التلّ تشرب الآن.
Turn the channels => أدِر القنوات
Tap a stone to turn it. Bring the stream to the trees. => اضغط على الحجر لتديره. أوصل الجدول إلى الأشجار.
Trees => أشجار
Spring => العين
The water is running to the trees. => الماء يجري إلى الأشجار.
Plant a Tree => اغرس شجرة
Planting for people you may never meet => الغرس لأناس قد لا تلقاهم
Plant a seed and water it. => ازرع بذرة واسقها.
Amal has a tiny tree and a big shovel. => مع أمل شجيرة صغيرة ومجرفة كبيرة.
Will it be tall when I am ten? => هل ستكون طويلة حين أبلغ العاشرة؟
Somebody will sit here one day. Maybe a bird! => سيجلس هنا أحد يومًا ما. ربما طائر!
The Prophet ﷺ said: if a bird or a person eats from it, that is charity. => أخبرنا النبي ﷺ أن ما يأكل منه طير أو إنسان فهو صدقة.
Plant the little tree => اغرس الشجيرة
Dig a hole => احفر حفرة
Put the little tree in => ضع الشجيرة فيها
Fill in the soil => أعد التراب
Give it water => اسقها ماء
Put a fence around it => ضع حولها سياجًا
# ---- the harbor ----
Bags for a Traveler => حقائب المسافرة
Welcoming travelers => الترحيب بالمسافرين
Comparing weights => مقارنة الأوزان
Carry a guest's bag or coat. => احمل حقيبة ضيف أو معطفه.
She has just climbed off the boat, and nobody has said salam. => نزلت من القارب الآن، ولم يسلّم عليها أحد.
Four boats today. My arms are finished! => أربعة قوارب اليوم. تعبت ذراعاي!
You helped me before you knew my name. => ساعدتني قبل أن تعرف اسمي.
Now this harbor feels less strange to her. => الآن لم يعد هذا الميناء غريبًا عليها.
Heavy ones first => الأثقل أولًا
Put two bags on the scale to compare them. Then load the cart, heaviest first. => ضع حقيبتين على الميزان لتقارنهما. ثم حمّل العربة، الأثقل أولًا.
Which Way Home? => أين طريق البيت؟
Guiding someone who is lost => إرشاد الضائع
Reading a map => قراءة خريطة
Show someone new where things are. => أرِ شخصًا جديدًا أماكن الأشياء.
He has walked past us three times. => مرّ بنا ثلاث مرات.
I can see the lighthouse. I can't see my street! => أرى المنارة. ولا أرى شارعنا!
That's my door! That's my mother! => هذا بابنا! هذه أمي!
Being lost is lonely. You walked with him. => الضائع يشعر بالوحدة. وأنت مشيت معه.
Read the map => اقرأ الخريطة
Go past the well first, then the palm tree, then home. => مرّ بالبئر أولًا، ثم النخلة، ثم البيت.
Patch the Boat => رقّع القارب
Patch the boat => رقّع القارب
Patience (sabr) => الصبر
Matching shapes => مطابقة الأشكال
Try a hard thing one more time. => جرّب شيئًا صعبًا مرة أخرى.
Captain Faris is looking at his feet. They are wet. => القبطان فارس ينظر إلى قدميه. إنهما مبتلتان.
She floats. Mostly. => إنه يطفو. تقريبًا.
Dry feet. First time this year. => قدمان جافّتان. أول مرة هذه السنة.
You kept turning it until it fit. That is sabr: patience. => واصلت تدويرها حتى ناسبت. هذا هو الصبر.
Tap a patch. Turn it until it matches, then tap the hole. => اضغط على رقعة. أدِرها حتى تتطابق، ثم اضغط على الثقب.
One Boat, Two Families => قارب واحد وعائلتان
Taking turns => انتظار الدور
Logic => التفكير المنطقي
Let someone else go first. => دع غيرك يبدأ أولًا.
One boat, two families, and a cold wind. => قارب واحد، وعائلتان، وريح باردة.
Nobody is wrong. Everybody is cold. => لا أحد مخطئ. الجميع يشعر بالبرد.
That took sense, not shouting. => احتاج الأمر إلى عقل، لا إلى صراخ.
They waited for each other. => انتظر بعضهم بعضًا.
Clean the Shore => نظّف الشاطئ
Cleaning up after others => تنظيف ما تركه غيرنا
Fill one bag with litter, with a grown-up. => املأ كيسًا من القمامة مع شخص كبير.
The tide has left a mess. => ترك المدّ فوضى.
Some of this lives here. Some of it does not. => بعض هذا يعيش هنا. وبعضه لا.
The gulls have noticed. Look at them. => النوارس لاحظت ذلك. انظر إليها.
You cleaned up something you did not drop. => نظّفت شيئًا لم ترمه أنت.
What lives on the beach? => ماذا يعيش على الشاطئ؟
Leave what belongs here. Put the rest in the bag. => اترك ما مكانه هنا. وضع الباقي في الكيس.
In the bag => في الكيس
It lives here => يعيش هنا
The Stuck Turtle => السلحفاة العالقة
Being gentle => الرفق
Undoing steps in order => فكّ الخطوات بالترتيب
Do one job slowly and gently. => اعمل عملًا واحدًا ببطء ورفق.
Don't run. He is frightened. => لا تركض. إنها خائفة.
The ropes go round and round. Undo the top one first. => الحبال ملتفة حولها. فكّ الأعلى أولًا.
Off he goes. Slowly, of course. => ها هي تمضي. ببطء طبعًا.
Gentle was faster than strong. => كان الرفق أسرع من القوة.
Undo the ropes => فكّ الحبال
Always lift the rope that is on top of the others. => ارفع دائمًا الحبل الذي فوق غيره.
# ---- hilltop school ----
Books up the Hill => كتب إلى أعلى التلّ
Helping your teacher => مساعدة المعلّمة
Planning trips => تخطيط الرحلات
Carry something up the stairs for someone. => احمل شيئًا إلى أعلى الدرج عن أحد.
So many books, and so many steps. => كتب كثيرة، ودرجات كثيرة.
How would you bring these up without hurting your back? => كيف ترفع هذه من غير أن يؤلمك ظهرك؟
You planned before you lifted. I noticed. => خططت قبل أن تحمل. لاحظت ذلك.
She looks after the whole class. Today you looked after her. => هي تعتني بالصف كله. واليوم اعتنيت أنت بها.
Not too heavy => ليس ثقيلًا جدًا
Each trip can carry what the bag can hold. Fill the trips. => كل رحلة تحمل ما تتسع له الحقيبة. وزّع الكتب على الرحلات.
A Friend on the Wall => صديق على السور
Including someone who is alone => ضمّ من يجلس وحده
Noticing how others feel => ملاحظة مشاعر الآخرين
Invite someone to play. => ادعُ أحدًا إلى اللعب.
Four children are playing. One is not. => أربعة أطفال يلعبون. وواحد لا يلعب.
It's fine. I like walls. => لا بأس. أنا أحب الأسوار.
I thought nobody saw me. => ظننت أن لا أحد رآني.
You saw him. That was the whole gift. => لقد رأيته. كانت هذه هي الهدية كلها.
The Quarrel => الخصام
Making peace => الإصلاح بين الناس
Choosing words => اختيار الكلمات
Say sorry first. => ابدأ أنت بالاعتذار.
Two friends, two backs turned. => صديقان، وكل منهما أدار ظهره.
He took it! No, she had it yesterday! => هو أخذها! لا، كانت معها أمس!
Sorry. You can have the first turn. => آسفة. الدور الأول لك.
Somebody has to be the first to say sorry. => لا بد أن يبدأ أحد بالاعتذار.
Enough Pencils => أقلام تكفي
Sharing when there is not much => المشاركة حين يكون القليل
Dividing with some left over => القسمة مع باقٍ
Lend something you are using. => أعِر شيئًا تستعمله.
The pencil box is nearly empty. => علبة الأقلام تكاد تفرغ.
That is never going to be enough for all of us. => هذا لن يكفينا كلنا أبدًا.
There is one spare, for whoever breaks theirs. => بقي قلم زائد، لمن ينكسر قلمه.
There was not much, and there was enough. => كان قليلًا، وكان كافيًا.
Is there enough? => هل يكفي؟
Give everyone the same. One will be left over. => أعطِ الجميع بالتساوي. سيبقى واحد.
After the Rain => بعد المطر
Keeping places clean => المحافظة على نظافة المكان
Working in order => العمل بالترتيب
Wipe up a spill before anyone asks. => امسح شيئًا انسكب قبل أن يطلب منك أحد.
Mud, leaves and puddles, all before the bell. => طين وأوراق وبرك ماء، وكلها قبل الجرس.
Where would you start? => من أين تبدأ؟
If we mop first, we mop twice. You knew! => إذا مسحنا أولًا مسحنا مرتين. كنت تعرف!
The next class will never know. That's all right. => الصف التالي لن يعرف أبدًا. ولا بأس.
From the top down => من الأعلى إلى الأسفل
Start high and finish low. Tap the jobs in order. => ابدأ من الأعلى وانتهِ بالأسفل. اضغط على الأعمال بالترتيب.
Shake the rain off the awning => انفض المطر عن المظلة
Wipe the benches => امسح المقاعد
Sweep up the leaves => اكنس الأوراق
Mop the floor => امسح الأرض
Ring the bell => اقرع الجرس
The School Garden => حديقة المدرسة
Looking after living things => العناية بالكائنات الحية
Water a plant at home. => اسقِ نبتة في البيت.
Three plants, all leaning over. => ثلاث نبتات، كلها مائلة.
They don't all want the same amount. => لا تحتاج كلها الكمية نفسها.
Exactly enough. Too much is not kind either. => المقدار المناسب تمامًا. والزيادة ليست لطفًا أيضًا.
They are alive, and they were waiting for you. => إنها حية، وكانت تنتظرك.
A drink for each plant => شربة لكل نبتة
Pour to the line on each one. The lines are different. => صُبّ إلى الخط في كل واحدة. الخطوط مختلفة.
# ---- inside the activities ----
One house is still waiting. Tap a square to go back. => ما زال بيت واحد ينتظر. اضغط على مربع لتعود.
You missed one of the places. Tap a square to go back. => فاتك أحد الأماكن. اضغط على مربع لتعود.
The well comes first, then the palm tree. => البئر أولًا، ثم النخلة.
You found the way. => وجدت الطريق.
Look at it again. Where would it be happiest? => انظر إليه مرة أخرى. أين مكانه الأنسب؟
Everything has a place. => لكل شيء مكان.
Not yet. Something else comes first. => ليس بعد. هناك شيء يأتي قبله.
That is the right order. => هذا هو الترتيب الصحيح.
Look at the plates. Somebody has less. => انظر إلى الأطباق. أحدهم عنده أقل.
Everyone should have the same. Take one back. => يجب أن يتساوى الجميع. استعد واحدة.
Just right. => بالضبط.
A little too much. Tip some back. => زادت قليلًا. أعد بعضها.
It is nearly spilling. Tip some back. => تكاد تنسكب. أعد بعضها.
Pour => صُبّ
Tip back => أعِد
The right piece. Try turning it. => القطعة الصحيحة. جرّب أن تديرها.
Not this one. Look at the corners. => ليست هذه. انظر إلى الزوايا.
Every hole is closed. => كل الثقوب مغلقة.
Now it fits. Find its hole. => الآن تناسب. ابحث عن ثقبها.
Turn it => أدِرها
square => مربع
circle => دائرة
triangle => مثلث
six-sided piece => شكل سداسي
star => نجمة
corner piece => قطعة زاوية
half circle => نصف دائرة
stair piece => قطعة درج
Say it out loud from the start. What comes next? => قلها بصوت عالٍ من البداية. ماذا يأتي بعد ذلك؟
No more gaps. => لا فراغات بعد الآن.
Here => هنا
Next door => الجيران
half => النصف
one quarter => الربع
three quarters => ثلاثة أرباع
Take back => استعد
Give => أعطِ
That is more than we said. Keep some here too. => هذا أكثر مما قلنا. أبقِ بعضها هنا أيضًا.
That is a proper share. => هذه قسمة طيبة.
Just right. One more. => بالضبط. مرة أخرى.
One more crumb => فتاتة أخرى
Take one back => استعد واحدة
That is enough => هذا يكفي
One bird is still looking at you. => ما زال طائر ينظر إليك.
There are crumbs left over. Take one back. => بقي فتات زائد. استعد واحدة.
One each. Listen to them! => واحدة لكل طائر. استمع إليها!
Just right. More birds are coming! => بالضبط. طيور أخرى قادمة!
here => هنا
left => يسار
right => يمين
off => خارج
Level. One basket each. => متوازن. سلة لكل واحد.
The left basket is heavier. => السلة اليسرى أثقل.
The right basket is heavier. => السلة اليمنى أثقل.
The left side is heavier. => الجهة اليسرى أثقل.
The right side is heavier. => الجهة اليمنى أثقل.
The same. => متساويتان.
Load next: => حمّل بعدها:
Something here is heavier. Try the scale. => هنا ما هو أثقل. جرّب الميزان.
Loaded, and nothing squashed. => حُمّلت، ولم ينسحق شيء.
That makes the bag too heavy. Try another trip. => هكذا تصبح الحقيبة ثقيلة جدًا. جرّب رحلة أخرى.
Nobody's back hurts. => لا أحد يؤلمه ظهره.
They wear green. => يلبس الأخضر.
They walk with a stick. => يمشي بعصا.
They are not very tall. => ليس طويلًا جدًا.
not in green => لا يلبس الأخضر
not walking with a stick => لا يمشي بعصا
too tall => طويل جدًا
That is who dropped it. => هذا من وقعت منه.
That one is still under another. Find the top one. => هذا ما زال تحت غيره. ابحث عن الأعلى.
He is free. => إنها حرة.
Everybody over => الجميع إلى الضفة الأخرى
Some of them should not be left together. => بعضهم لا يصح أن يُتركوا معًا.
A child always stays with a grown-up. => الطفل يبقى دائمًا مع شخص كبير.
Row across => جدّف إلى هناك
Row back => جدّف عائدًا
Row back empty => عد فارغًا
Row back empty. => عد فارغًا.
Try these ones, then row. => جرّب هؤلاء، ثم جدّف.
The boat is full. => القارب ممتلئ.
Everybody is over, and nobody was left alone. => عبر الجميع، ولم يُترك أحد وحده.
A child would be left alone on the shore. => سيبقى طفل وحده على الشاطئ.
The goat is looking at the greens. Somebody should stay with them. => المعزاة تنظر إلى الخضار. يجب أن يبقى أحد معهما.
The cat is looking at the bird. Somebody should stay with them. => القطة تنظر إلى الطائر. يجب أن يبقى أحد معهما.
Mother => الأم
Father => الأب
Little girl => الطفلة
Little boy => الطفل
Goat => المعزاة
Basket of greens => سلة الخضار
Cat => القطة
Bird => الطائر
Blocked => مغلق
The end => النهاية
Path => طريق
house => بيت
oven => فرن
steps => درج
wall => جدار
water => ماء
well => بئر
palmtree => نخلة
apple => تفاحة
orange => برتقالة
melon => بطيخة
# ---- in the village itself ----
Only leaves. => أوراق شجر فقط.
A bird's nest. We leave that alone. => عشّ طائر. نتركه في مكانه.
Somebody's lost button. Not today's problem. => زرّ ضائع لأحدهم. ليس هذا ما نبحث عنه.
A very surprised beetle. => خنفساء متفاجئة جدًا.
It went toward the big houses. => ذهبت نحو البيوت الكبيرة.
It went that way, I think. Or that way. => أظن أنها ذهبت من هنا. أو من هناك.
I heard it land in something. => سمعتها تقع في شيء.
Something moved => شيء تحرّك
A red tail! There it is. => ذيل أحمر! ها هي.
Look for the red kite => ابحث عن الطائرة الحمراء
Take the kite back to Zayd => أعد الطائرة إلى زيد
Her feet are small. Two toes, side by side. => قدماها صغيرتان. إصبعان متجاوران.
Footprints => آثار أقدام
Two trails. Which one is Biscuit's? => أثران. أيّهما أثر بسكوت؟
Three thin lines, like a bird => ثلاثة خطوط رفيعة، مثل الطائر
Two toes, side by side => إصبعان متجاوران
One long line, like a snake => خط طويل واحد، مثل الأفعى
Hana said two toes, side by side. => قالت هناء: إصبعان متجاوران.
Two toes, side by side. She went this way. => إصبعان متجاوران. ذهبت من هنا.
Follow the little footprints => اتبع الآثار الصغيرة
She was only looking at the flowers. => كانت تنظر إلى الأزهار فقط.
There she is! => ها هي!
Carry Biscuit back to Hana => احمل بسكوت إلى هناء
He is drawing in the dust with his shoe. => إنه يرسم في التراب بحذائه.
Can I sit here too? => هل أجلس هنا أيضًا؟
Why aren't you playing? => لماذا لا تلعب؟
They run too fast. My foot hurts. => يركضون بسرعة. وقدمي تؤلمني.
If you like. My foot hurts, and they are running. => إن أحببت. قدمي تؤلمني، وهم يركضون.
Which game could everyone play? => أي لعبة يستطيع الجميع لعبها؟
A race to the gate => سباق إلى البوابة
Pebbles in a ring => الحصى في الدائرة
Climbing the tree => تسلّق الشجرة
You go. I'll watch. => اذهبوا أنتم. سأشاهد.
His foot hurts. Is there a game for sitting down? => قدمه تؤلمه. هل هناك لعبة ونحن جالسون؟
Everyone could sit in a circle and throw pebbles. => يمكن أن يجلس الجميع في دائرة ويرموا الحصى.
We need one more player => ينقصنا لاعب واحد
Will you show us how? => هل ترينا كيف؟
I am actually very good at pebbles. => في الحقيقة أنا بارع جدًا في الحصى.
He grabbed my ball! He always does this! => خطف كرتي! يفعل هذا دائمًا!
Omar is the bad one => عمر هو السيئ
You were not finished with it => لم تكوني قد انتهيت منها
I wasn't! I was still playing. => نعم! كنت ما زلت ألعب.
That makes her louder. Try saying how she feels. => هذا يجعل صوتها أعلى. جرّب أن تقول ما تشعر به.
She never lets anyone have a turn! => لا تعطي أحدًا دوره أبدًا!
You wanted a turn too => كنت تريد دورًا أيضًا
You should not have grabbed it => ما كان عليك أن تخطفها
I asked. Twice. Nobody heard me. => طلبت. مرتين. لم يسمعني أحد.
True, but he stops listening. Try saying how he feels. => صحيح، لكنه لم يعد يستمع. جرّب أن تقول ما يشعر به.
They are both looking at you now. => كلاهما ينظر إليك الآن.
Give the ball to me => أعطياني الكرة
Could you each say one kind thing? => هل يقول كل منكما كلمة لطيفة؟
Then nobody plays. Is there another way? => عندها لن يلعب أحد. هل هناك طريقة أخرى؟
I should have waited. Sorry. => كان يجب أن أنتظر. آسف.
# ---- Jannah cards ----
The Quran tells us about a flowing spring in a high garden. => يخبرنا القرآن عن عين جارية في جنة عالية.
The Quran tells us about fruit, palm trees and pomegranates. => يخبرنا القرآن عن فاكهة ونخل ورمان.
The Prophet ﷺ said that every tree there has a trunk of gold. => أخبرنا النبي ﷺ أن كل شجرة في الجنة ساقها من ذهب.
The Quran tells us about beautiful carpets, spread out. => يخبرنا القرآن عن زرابيّ مبثوثة، أي بُسُط جميلة مفروشة.
The Quran tells us about rivers of milk that never goes sour. => يخبرنا القرآن عن أنهار من لبن لم يتغير طعمه.
The Quran tells us about rivers of pure honey. => يخبرنا القرآن عن أنهار من عسل مصفّى.
The Quran tells us about lote trees with no thorns. => يخبرنا القرآن عن سدر مخضود، أي بلا شوك.
The Quran tells us about rooms built above rooms, with rivers flowing beneath. => يخبرنا القرآن عن غرف من فوقها غرف مبنية، تجري من تحتها الأنهار.
The Prophet ﷺ told us about rooms you can see into from outside, and out of from inside. They are for people who speak kindly, feed others, fast often, and pray at night while others sleep. => أخبرنا النبي ﷺ عن غرف يُرى باطنها من ظاهرها، وظاهرها من باطنها. وهي لمن طيّب الكلام، وأطعم الطعام، وأكثر من الصيام، وصلّى بالليل والناس نيام.
The Quran tells us about couches raised high. => يخبرنا القرآن عن سرر مرفوعة، أي أرائك عالية.
The Quran tells us about cushions set in rows. => يخبرنا القرآن عن نمارق مصفوفة، أي وسائد في صفوف.
The Prophet ﷺ told us about two gardens where the cups, and everything in them, are silver. => أخبرنا النبي ﷺ عن جنتين من فضة، آنيتهما وما فيهما.
The Prophet ﷺ told us about two gardens where the cups, and everything in them, are gold. => أخبرنا النبي ﷺ عن جنتين من ذهب، آنيتهما وما فيهما.
The Quran tells us about cups of silver, as clear as glass. => يخبرنا القرآن عن أكواب من فضة، صافية كالزجاج.
The Quran tells us the gates will be open, and the angels will say: peace be upon you. There are eight gates. => يخبرنا القرآن أن الأبواب تُفتح، وأن الملائكة تقول: سلام عليكم. وللجنة ثمانية أبواب.
The Prophet ﷺ told us about a tent like one hollow pearl, miles high. => أخبرنا النبي ﷺ عن خيمة من لؤلؤة واحدة مجوّفة، ارتفاعها أميال.
The Prophet ﷺ told us about a tree so wide that a rider could travel in its shade for a hundred years. => أخبرنا النبي ﷺ عن شجرة يسير الراكب في ظلها مئة عام.
The dua at the Night of Lanterns => الدعاء في ليلة الفوانيس
My Lord, build for me, near You, a house in Paradise. => ربّ ابنِ لي عندك بيتًا في الجنة.
# ---- stories ----
Khadijah => خديجة
the one who comforted him => التي طمأنت قلبه
Fatimah => فاطمة
the one with tired hands => صاحبة اليدين المتعبتين
Maryam => مريم
the one who trusted => التي توكّلت
Asiyah => آسية
the one who was brave in a palace => الشجاعة في القصر
Khadijah ran her own trading business in Makkah, and people trusted her. She married Muhammad ﷺ before he was a prophet. => كانت لخديجة تجارة في مكة، وكان الناس يثقون بها. تزوجت محمدًا ﷺ قبل أن يكون نبيًا.
One day he came home from the cave of Hira, shaking. The angel Jibril had come to him for the first time. => ذات يوم عاد إلى البيت من غار حراء وهو يرتجف. كان الملَك جبريل قد جاءه لأول مرة.
Cover me, he said. And she covered him, until the fear passed. => قال: زمّلوني. فغطّته حتى ذهب عنه الخوف.
Then he told her everything. Khadijah did not panic. She said: Allah will never let you down. => ثم أخبرها بكل شيء. لم تفزع خديجة. وأقسمت له أن الله لا يخزيه أبدًا.
And she told him why. You look after your family. You help the poor. You welcome guests. You stand by people in trouble. => وقالت له لماذا: لأنه يصل رحمه، ويساعد الفقير، ويكرم الضيف، ويعين الناس في الشدائد.
She believed him before anyone else did. When others turned on him, she stood beside him and shared what she owned. => آمنت به قبل الناس جميعًا. وحين وقف الآخرون ضده، وقفت بجانبه وأنفقت مما تملك.
Later, Jibril brought her a greeting of peace from Allah, and news of a home in Paradise with no noise and no tiredness. => وبعد ذلك جاءها جبريل بالسلام من ربها، وببشرى بيت في الجنة لا صخب فيه ولا تعب.
Years after she died, the Prophet ﷺ still sent food to her friends. => وبعد وفاتها بسنين، ظل النبي ﷺ يرسل الطعام إلى صديقاتها.
When someone you love is scared, stay close. Remind them of the good in them. => حين يخاف شخص تحبه، ابقَ قريبًا منه. وذكّره بالخير الذي فيه.
Fatimah was the daughter of the Prophet ﷺ. Nobody was more like him in how she walked, spoke and sat. => فاطمة ابنة النبي ﷺ. لم يكن أحد أشبه به منها في مشيها وكلامها وجلوسها.
When she came in, he stood up, took her hand, and gave her his own seat. => كانت إذا دخلت قام إليها، وأخذ بيدها، وأجلسها في مجلسه.
She was brave when she was young. Once, while he prayed, cruel men put filth on his back and laughed. Fatimah came and cleared it away with her own hands. => كانت شجاعة وهي صغيرة. ذات مرة، وهو يصلي، وضع رجال قساة القذر على ظهره وضحكوا. فجاءت فاطمة وأزالته بيديها.
When she was grown, she ground grain for bread with a heavy stone, until her hands hurt. She went to ask her father for a helper. => ولما كبرت كانت تطحن الحبّ للخبز بحجر ثقيل حتى آلمتها يداها. فذهبت تسأل أباها خادمًا يساعدها.
He came that night with something he said was better. Before you sleep, say SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times. => فجاء تلك الليلة بشيء قال إنه خير من ذلك. قبل النوم: سبحان الله 33 مرة، والحمد لله 33 مرة، والله أكبر 34 مرة.
Before he died, he told her a secret that made her smile. She would be the chief of the women of Paradise. => وقبل وفاته أسرّ إليها بشيء جعلها تضحك: أنها سيدة نساء أهل الجنة.
Work that nobody claps for still matters. And remembering Allah gives you strength. => العمل الذي لا يصفّق له أحد له قيمة. وذكر الله يعطيك قوة.
Before Maryam was born, her mother promised her to the service of Allah. She grew up in a place of prayer, cared for by the prophet Zakariya. => قبل أن تولد مريم، نذرتها أمها لخدمة الله. وكبرت في مكان للعبادة، وكفلها النبي زكريا.
Whenever he visited, he found food beside her. Where did this come from? he asked. From Allah, she said. Allah provides for whoever He wills. => كلما دخل عليها وجد عندها طعامًا. فسألها: من أين لك هذا؟ قالت: هو من عند الله، إن الله يرزق من يشاء.
Angels told her that Allah had chosen her above the women of all the worlds. => وأخبرتها الملائكة أن الله اصطفاها على نساء العالمين.
Then she was given something very hard. She would have a baby, Isa, by a miracle, and people would not understand. => ثم جاءها أمر صعب جدًا. ستلد طفلًا، هو عيسى، بمعجزة، ولن يفهم الناس.
She went far away, alone and in pain, and held on to the trunk of a palm tree. => ذهبت بعيدًا، وحدها ومتألمة، وتمسّكت بجذع نخلة.
A voice called to her: do not be sad. There is a stream at your feet. Shake the tree, and fresh dates will fall. => ناداها صوت ألّا تحزن. فتحتها جدول ماء، وإذا هزّت جذع النخلة تساقط عليها رطب طري.
She was tired, and still she was asked to shake the tree. She did her small part, and Allah did the rest. => كانت متعبة، ومع ذلك طُلب منها أن تهز النخلة. فعلت الجزء الصغير الذي تقدر عليه، والله كفاها الباقي.
Do the small part that you can. Trust Allah with what is left. => افعل الجزء الصغير الذي تقدر عليه. وتوكّل على الله فيما بقي.
Asiyah lived in the richest palace in Egypt. Her husband was Pharaoh, who was cruel, and wanted everyone to worship him. => عاشت آسية في أغنى قصر في مصر. كان زوجها فرعون، وكان قاسيًا يريد من الناس أن يعبدوه.
One day a basket came floating down the river, with a baby inside. It was Musa. => ذات يوم جاء النهر بصندوق طافٍ، وفيه طفل. كان الطفل موسى.
They wanted to harm him. Asiyah said: he will be a comfort to my eyes and yours. Do not kill him. So the baby lived. => أرادوا أن يؤذوه. فقالت آسية لفرعون: قرة عين لي ولك، لا تقتلوه. فعاش الطفل.
She believed in Allah, in a house where that was dangerous. => آمنت بالله، في بيت كان الإيمان فيه خطرًا.
She had gold and servants and a palace, and she did not ask to keep any of it. She asked: my Lord, build for me, near You, a house in Paradise. => كان عندها ذهب وخدم وقصر، ولم تطلب أن يبقى لها شيء منه. بل قالت: رب ابنِ لي عندك بيتًا في الجنة.
Allah put her words in the Quran, and made her an example for everyone who believes, men and women. => وجعل الله كلماتها في القرآن، وضرب بها مثلًا لكل من آمن، رجالًا ونساء.
You can do what is right, even when nobody around you does. => تستطيع أن تفعل الصواب، حتى حين لا يفعله أحد حولك.
`;var Kc=new Map;for(let n of Uf.split(`
`)){if(!n||n[0]==="#")continue;let e=n.indexOf(" => ");e>0&&Kc.set(n.slice(0,e),n.slice(e+4))}var ln={on:!1,miss:new Set};var Xw=n=>n==1?"قطعة واحدة":n==2?"قطعتان":n>=3&&n<=10?`${n} قطع`:`${n} قطعة`,Yw={Quran:"القرآن",Bukhari:"البخاري",Muslim:"مسلم",Tirmidhi:"الترمذي","Abu Dawud":"أبو داود","Ibn Majah":"ابن ماجه"},$w={A:"أ",B:"ب",C:"ج",D:"د",E:"هـ",F:"و"},$c="(Khadijah|Fatimah|Maryam|Asiyah)",Kw=[[/^(\d+) pieces?$/,n=>Xw(n),1],[/^(\d+ pieces?) in (.+)$/,(n,e)=>`${n} في ${e}`],[/^(\d+) of 30 good deeds$/,n=>`${n} من 30 عملًا طيبًا`],[/^(\d+) of 10 chapters$/,n=>`${n} من 10 فصول`],[/^(\d+) of 6 lanterns lit$/,n=>`${n} من 6 فوانيس مضاءة`],[/^(Quran|Bukhari|Muslim|Tirmidhi|Abu Dawud|Ibn Majah) ([\d:–-]+)$/,(n,e)=>`${Yw[n]} ${e}`,1],[/^([A-F])$/,n=>$w[n],1],[/^Opens when (.+) is lit$/,n=>`يُفتح بعد إضاءة ${n}`],[/^Moving: (.+)$/,n=>`ننقل: ${n}`],[/^Pattern: (.+)$/,n=>`النقش: ${n}`],[/^(.+)! You made it\.$/,n=>`${n}! لقد صنعته.`],[/^Here is a new pattern for you: (.+)\.$/,n=>`هذا نقش جديد لك: ${n}.`],[/^(.+): from the road, in (.+)$/,(n,e)=>`${n}: من الدرب، في فصل «${e}»`],[/^(.+): from (.+), in (.+)$/,(n,e,t)=>`${n}: من «${e}»، في ${t}`],[/^I think (.+) could use some help\. Look for the golden light\.$/,n=>`أظن أن أحدًا بحاجة إلى مساعدة: ${n}. ابحث عن الضوء الذهبي.`],[/^Look for the golden light above (.+)\.$/,n=>`ابحث عن الضوء الذهبي فوق: ${n}.`],[/^Look! Every lantern in (.+) is shining\.$/,n=>`انظر! كل الفوانيس تضيء الآن في ${n}.`],[/^Time to move! (.+)$/,n=>`وقت الحركة! ${n}`],[/^Welcome back\. Did you get to try it\? (.+)$/,n=>`أهلًا بعودتك. هل جرّبتها؟ ${n}`],[/^Here is something to take home\. (.+)$/,n=>`هذا شيء تأخذه معك إلى البيت. ${n}`],[new RegExp(`^Would you like to hear about ${$c}, (.+)\\?$`),(n,e)=>`هل تحب أن تسمع عن ${n}، ${e}؟`],[new RegExp(`^${$c}, ([^.]+)\\.\\s*(.*)$`),(n,e,t)=>`${n}، ${e}.${t?" "+t:""}`],[new RegExp(`^${$c}, ([^.?]+)$`),(n,e)=>`${n}، ${e}`],[/^(.+) \(Al-Albani graded this good, Zubair Ali Zai weak\.\)$/,n=>`${n} (حسّنه الألباني، وضعّفه زبير علي زئي.)`],[/^(.+) Ours is a little one\. The real one is more beautiful than anything we can build\.$/,n=>`${n} قطعتنا صغيرة، وما في الجنة أجمل من كل ما نستطيع أن نبنيه.`],[/^(\d+) houses are still waiting\. Tap a square to go back\.$/,n=>n==2?"ما زال بيتان ينتظران. اضغط على مربع لتعود.":`ما زالت ${n} بيوت تنتظر. اضغط على مربع لتعود.`,1],[/^(\d+) each, and one to spare\.$/,n=>`${n} لكل واحد، وواحد زائد.`],[/^(\d+) each\. The same for everyone\.$/,n=>`${n} لكل واحد. بالتساوي للجميع.`],[/^Hole for a (.+)$/,n=>`ثقب: ${n}`],[/^Board ([A-F])$/,n=>`لوح ${n}`],[/^Give (half|one quarter|three quarters)\.$/,n=>`أعطِ ${n}.`],[/^(.+) The bag holds (\d+)\.$/,(n,e)=>`${n} الحقيبة تتسع لـ ${e}.`],[/^Trip (\d+): (\d+) of (\d+)$/,(n,e,t)=>`الرحلة ${n}: ${e} من ${t}`],[/^Books weighing (\d+)$/,n=>`كتب وزنها ${n}`],[/^This one is (.+)\.$/,n=>`هذا ${n}.`],[/^Not this one: (.+)\.$/,n=>`ليس هذا: ${n}.`],[/^Person (\d+)$/,n=>`شخص ${n}`],[/^Rope (\d+)$/,n=>`حبل ${n}`],[/^The boat takes (\d) at a time, and Captain Faris rows\. Tap who goes, then tap Row\. (.+)$/,(n,e)=>`القارب يتسع لـ ${n} في كل مرة، والقبطان فارس يجدّف. اضغط على من يذهب، ثم على زر التجديف. ${e}`],[/^(\d+) of (\d+) groves have water\.$/,(n,e)=>`وصل الماء إلى ${n} من ${e}.`],[/^Channel, row (\d+), column (\d+)$/,(n,e)=>`قناة، صف ${n}، عمود ${e}`],[/^(.+), row (\d+), column (\d+)$/,(n,e,t)=>`${n}، صف ${e}، عمود ${t}`]];function zt(n){if(!ln.on||!n||!/[A-Za-z]/.test(n))return n;let e=n.trim(),t=Tr(e);return t==null?(/^(JannahCraft|English)$/.test(e)||ln.miss.add(e),n):n.replace(e,()=>t)}function Tr(n){if(Kc.has(n))return Kc.get(n);if(!/[A-Za-z]/.test(n))return n;for(let[i,s,a]of Kw){let r=n.match(i);if(!r)continue;let o=r.slice(1).map(l=>a||!l?l:Tr(l));if(o.every(l=>l!=null))return s(...o)}let e=n.indexOf(": ");if(e>0){let i=Tr(n.slice(0,e)),s=Tr(n.slice(e+2));if(i!=null&&s!=null)return`${i}: ${s}`}let t=n.match(/[^.?!]+[.?!]+/g);if(t?.length>1&&t.join("").length===n.length){let i=t.map(s=>Tr(s.trim()));if(i.every(s=>s!=null))return i.join(" ")}return null}var Er=new WeakMap,Bf=["aria-label","title","placeholder"],Of=n=>!n||n.closest?.("[data-en],script,style"),Zc=n=>{if(Of(n.parentElement))return;let e=n.data;if(!/[A-Za-z]/.test(e))return;let t=zt(e);t!==e&&(Er.set(n,[e,t]),n.data=t)},Qc=n=>{if(!Of(n))for(let e of Bf){let t=n.getAttribute(e);if(!t||!/[A-Za-z]/.test(t))continue;let i=zt(t);if(i!==t){let s=Er.get(n)||{};s[e]=[t,i],Er.set(n,s),n.setAttribute(e,i)}}},Jc=(n,e,t)=>{if(n.nodeType===3)return e(n);if(n.nodeType!==1)return;t(n);let i=document.createTreeWalker(n,5);for(;i.nextNode();)i.currentNode.nodeType===3?e(i.currentNode):t(i.currentNode)},Us,Ff;function zf(n){Us=n,Ff=new MutationObserver(e=>{if(ln.on)for(let t of e)t.type==="characterData"?Zc(t.target):t.type==="attributes"?Qc(t.target):t.addedNodes.forEach(i=>Jc(i,Zc,Qc))}),Ff.observe(Us,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:Bf})}function Hf(n){ln.on===n&&Us.dir||(ln.on&&!n&&Jc(Us,e=>{let t=Er.get(e);t&&e.data===t[1]&&(e.data=t[0])},e=>{let t=Er.get(e);if(t)for(let i in t)e.getAttribute(i)===t[i][1]&&e.setAttribute(i,t[i][0])}),ln.on=n,Us.dir=n?"rtl":"ltr",Us.lang=n?"ar":"en",n&&Jc(Us,Zc,Qc))}var jc={title:{wind:.1,water:.05,birds:7},well:{wind:.13,water:.1,birds:8,cat:26},baker:{wind:.09,oven:1,birds:11},orchard:{wind:.12,water:.16,birds:6,goats:9},harbor:{wind:.15,waves:.3,gulls:8,creak:13},school:{wind:.17,birds:5,bell:38},garden:{wind:.08,birds:6},night:{wind:.09,crickets:1},road:{wind:.16}},ll=class{constructor(e,t){let i=this.c=e,s=this.out=i.createGain();s.gain.value=1,s.connect(i.destination),this.bed={},this.at={},this.t=0,this.mix=jc.title,this.rich=0;let a=(l,u,c,d,h,f)=>{let g=i.createBufferSource(),y=i.createBiquadFilter(),m=i.createGain();if(g.buffer=t[l==="water"?1:0],g.loop=!0,y.type=u,y.frequency.value=c,y.Q.value=d,m.gain.value=0,g.connect(y).connect(m).connect(s),g.start(0,Math.random()*2),h){let p=i.createOscillator(),w=i.createGain();p.frequency.value=h,w.gain.value=f,p.connect(w).connect(y.frequency),p.start()}this.bed[l]=m};a("wind","lowpass",420,.7,.09,170),a("water","bandpass",1500,.6,.31,420),a("waves","lowpass",520,.4,.11,330);let r=i.createOscillator(),o=i.createGain();r.frequency.value=.13,o.gain.value=.11,this.swell=o,r.connect(o),r.start(),this.white=t[1]}place(e){this.mix=jc[e]||jc.title,this.at={},this.rich=this.mix.water||0;for(let t in this.bed)this.level(t,this.mix[t]||0);try{this.swell.disconnect(),this.mix.waves&&this.swell.connect(this.bed.waves.gain)}catch{}}level(e,t,i=1.2){this.bed[e].gain.setTargetAtTime(t,this.c.currentTime,i)}water(e){let t=Math.min(.24,e?.045+e*.007:0);t!==this.rich&&(this.rich=t,this.level("water",t))}duck(e){this.out.gain.setTargetAtTime(e?.3:1,this.c.currentTime,.15)}note(e,t,i,s,a=0,r="sine",o=0,l=0){let u=this.c,c=u.createOscillator(),d=u.createGain(),h=u.createStereoPanner?.(),f=u.currentTime+a;if(c.type=r,c.frequency.setValueAtTime(e,f),c.frequency.exponentialRampToValueAtTime(t,f+i),l){let g=u.createOscillator(),y=u.createGain();g.frequency.value=l,y.gain.value=s*.6,g.connect(y).connect(d.gain),g.start(f),g.stop(f+i)}d.gain.setValueAtTime(1e-4,f),d.gain.linearRampToValueAtTime(s,f+Math.min(.03,i/3)),d.gain.exponentialRampToValueAtTime(1e-4,f+i),c.connect(d),h?(h.pan.value=o,d.connect(h).connect(this.out)):d.connect(this.out),c.start(f),c.stop(f+i+.02)}puff(e,t,i,s=0,a=0){let r=this.c,o=r.createBufferSource(),l=r.createBiquadFilter(),u=r.createGain(),c=r.currentTime+s;o.buffer=this.white,l.type="bandpass",l.frequency.value=e,l.Q.value=1.4,u.gain.setValueAtTime(i,c),u.gain.exponentialRampToValueAtTime(1e-4,c+t),o.connect(l).connect(u).connect(this.out),o.start(c,Math.random()*2,t+.05)}tick(e){this.t+=e;let t=this.mix,i=Math.random,s=i()*1.6-.8,a=(r,o)=>o?this.at[r]===void 0?(this.at[r]=this.t+1+i()*o*.6,!1):this.t<this.at[r]?!1:(this.at[r]=this.t+o*(.55+i()*.9),!0):!1;if(a("birds",t.birds)){let r=2300+i()*1500,o=2+(i()*4|0),l=i()>.5;for(let u=0;u<o;u++)this.note(r*(1+i()*.12),r*(l?1.28:.8),.07+i()*.06,.016,u*(.11+i()*.05),"sine",s)}if(a("gulls",t.gulls))for(let r=0;r<2+(i()*2|0);r++)this.note(1080+i()*120,700,.34,.016,r*.42,"triangle",s,17),this.note(2160,1420,.3,.004,r*.42,"sine",s);if(a("goats",t.goats)){let r=820+i()*260;for(let o=0;o<2+(i()*3|0);o++)this.note(r,r*.995,.35,.013,o*.23,"sine",s),this.note(r*2.71,r*2.7,.16,.005,o*.23,"sine",s);i()>.55&&this.note(430,360,.5,.012,1.2,"triangle",s,13)}if(a("cat",t.cat)&&(this.note(560,760,.2,.012,0,"triangle",s),this.note(760,480,.34,.012,.19,"triangle",s)),a("creak",t.creak)&&(this.note(150,190,.5,.012,0,"triangle",s,21),this.note(185,140,.6,.01,.6,"triangle",s,19)),a("bell",t.bell))for(let[r,o,l]of[[1,.014,2.6],[2.76,.005,1.2],[5.4,.002,.6]])this.note(660*r,659*r,l,o,0,"sine",.5);if(t.oven&&i()<e*5&&this.puff(900+i()*2400,.03+i()*.05,.02+i()*.035),t.crickets&&a("cr",1.1))for(let r=0;r<3;r++)this.note(4300,4280,.045,.005,r*.07,"sine",s);this.rich>.05&&i()<e*(1+this.rich*14)&&this.note(420+i()*500,900+i()*700,.06+i()*.05,.006+this.rich*.03,0,"sine",s)}};function Vf(n){return[0,1].map(e=>{let t=n.sampleRate*3,i=n.createBuffer(1,t,n.sampleRate),s=i.getChannelData(0),a=0,r=0;for(let l=0;l<t;l++){let u=Math.random()*2-1;e?(r=.82*r+.18*u,s[l]=r*1.6):(a=(a+u*.02)/1.02,s[l]=a*3)}let o=4e3;for(let l=0;l<o;l++)s[l]=s[l]*(l/o)+s[t-o+l]*(1-l/o);return i})}var k=n=>document.querySelector(n),re=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i},za="jannahcraft-1",Zw=matchMedia("(prefers-reduced-motion: reduce)").matches,Jf=()=>Zw||K.still;zf(k("#game"));var Rr=()=>({v:2,band:null,deeds:[],pats:[],seen:[],stories:[],take:null,last:null,flowers:0,rounds:0,night:!1,g:0,gardens:[0,1,2].map(n=>({n:Ua[n],p:[]})),done:[],light:3.6,flags:{},bag:[],mode:"",road:!1,voice:!1,sound:!0,open:!1,lang:/^ar/i.test(navigator.language||"")?"ar":"en",left:!1,still:!1}),K=Rr(),Wf=n=>n?.v===2&&Array.isArray(n.deeds)&&Array.isArray(n.gardens)&&n.gardens.length===3,Qw=n=>{if(Wf(n))return K={...Rr(),...n};for(let e of["","b","c"])try{let t=JSON.parse(localStorage.getItem(za+e));if(Wf(t))return K={...Rr(),...t}}catch{}try{let e=JSON.parse(localStorage.getItem("path-of-light-1"));e?.v===1&&(K={...Rr(),done:e.done||[],light:e.light||3.6,flags:e.flags||{},bag:e.bag||[],mode:e.mode||"",road:!!e.mode,voice:!!e.voice,sound:e.sound!==!1})}catch{}},Gf=0,At=()=>{try{let n=Date.now();if(n-Gf>24e4){let e=localStorage.getItem(za),t=localStorage.getItem(za+"b");t&&localStorage.setItem(za+"c",t),e&&localStorage.setItem(za+"b",e),Gf=n}localStorage.setItem(za,JSON.stringify(K))}catch{}},sd=n=>`${n} piece${n===1?"":"s"}`,ad=n=>{try{window.NoorBridge?.completeQuest(n)}catch{}},ve={ctx:null,around:null,spot:"title",start(){if(!(this.ctx||!K.sound))try{let n=this.ctx=new(window.AudioContext||webkitAudioContext);this.around=new ll(n,Vf(n)),this.around.place(this.spot)}catch{}},place(n){this.spot=n;try{this.around?.place(n)}catch{}},mute(){this.ctx&&(K.sound&&!ls&&!document.hidden?this.ctx.resume():this.ctx.suspend())},tone(n,e=1.2,t=.08,i=0,s="sine"){if(!this.ctx||!K.sound)return;let a=this.ctx,r=a.createOscillator(),o=a.createGain(),l=a.currentTime+i;r.type=s,r.frequency.value=n,o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(t,l+.012),o.gain.exponentialRampToValueAtTime(1e-4,l+e),r.connect(o).connect(a.destination),r.start(l),r.stop(l+e)},chime(){[523,659,784,1047].forEach((n,e)=>{this.tone(n,1.8,.06,e*.11),this.tone(n*2.76,.6,.012,e*.11)})},tap(){this.tone(330,.14,.05,0,"triangle")},step(){this.tone(90+Math.random()*30,.07,.05,0,"triangle")},soft(){this.tone(220,.35,.05),this.tone(196,.5,.04,.1)}},ul=n=>{let e=window.speechSynthesis;if(!e)return;e.cancel();let t=[].concat(n).map(zt).join(" "),i=/[\u0621-\u064a]/.test(t),s=new SpeechSynthesisUtterance(t.replace(/ﷺ/g,i?"صلى الله عليه وسلم":"peace be upon him")),a=e.getVoices().find(r=>(i?/^ar/i:/^en[-_](US|GB)/i).test(r.lang));s.lang=i?"ar-SA":"en-US",a&&(s.voice=a),s.rate=.92,s.onstart=()=>ve.around?.duck(!0),s.onend=s.onerror=()=>ve.around?.duck(!1),e.speak(s)},li=n=>{K.voice&&ul(n)},Pi=()=>{window.speechSynthesis?.cancel(),ve.around?.duck(!1)},Li=(n,e)=>{let t=zt(e);return n.dataset.put="",n.__t=e,n.textContent="",t.split("ﷺ").forEach((i,s)=>{if(s){let a=re("span","saw","ﷺ");a.setAttribute("aria-label",ln.on?"صلى الله عليه وسلم":"peace be upon him"),n.append(a)}n.append(i)}),n},hi=(n=!1)=>{hi.road=n;let e=K.lang==="ar"&&!n;ln.on===e&&k("#game").dir||(Hf(e),document.querySelectorAll("[data-put]").forEach(t=>{t.__t&&!t.closest("[data-en]")&&Li(t,t.__t)}))},td=()=>{let n=k("#game").classList;n.toggle("lefty",!!K.left),n.toggle("still",Jf())},Se=new $o(k("#view")),Y=null,cn="world",ne=null,oi=0,ls=!1,Un=null,hn=[],Os={},ed=0,ft=0,dl=[],jf=0,rd=(n,e)=>{let t=oi;setTimeout(()=>{n(e),setTimeout(()=>{t===oi&&(ft=Math.max(0,ft-1))},0)},30)},Lt=(n,e)=>new Promise(t=>{ft++;let i=k("#talk");i.hidden=!1,k("#who").textContent=n,k("#who").hidden=!n,Li(k("#line"),e),k("#picks").textContent="",k("#more").hidden=!1,li(e),i.onclick=()=>{ve.tap(),Pi(),i.onclick=null,i.hidden=!0,rd(t)},k("#more").focus({preventScroll:!0})}),od=(n,e,t)=>new Promise(i=>{ft++;let s=k("#talk");s.hidden=!1,s.onclick=null,k("#who").textContent=n,k("#who").hidden=!n,Li(k("#line"),e),k("#more").hidden=!0,li(e);let a=k("#picks");a.textContent="",t.forEach((r,o)=>{let l=re("button","pick",r);l.onclick=u=>{u.stopPropagation(),ve.tap(),Pi(),s.hidden=!0,rd(i,o)},a.append(l)})}),Fn=n=>{let e=k("#toast");e.textContent=n,e.hidden=!1,clearTimeout(Fn.t),Fn.t=setTimeout(()=>e.hidden=!0,2600)},Jw=["#bag","#talk","#panel","#title","#tell","#menu","#gate","#road","#map","#garden","#reward","#ages","#cards","#gmenu","#snap","#hud"],Lr=n=>{Pi(),ft=0,dl=[],hn=[],Un=null,Os={};for(let e of Jw)k(e).hidden=!0;document.body.className=n,Y&&(Y.show=!1,Y.hold(null),Y.pick(null),Y.raise=0)},Xa=(n,e,t)=>{let i=document.documentElement.style;i.setProperty("--sky1",n),i.setProperty("--sky2",e),k("#stars").style.opacity=t};function ld(n,e,t,i){let s=++oi,a=an[e],r=new Map,o=()=>s!==oi;cn="world",Lr("play"),k("#hud").hidden=!1,ve.place(t==="The Night of Lanterns"?"night":al.includes(n)?["well","baker","orchard","harbor","school"][al.indexOf(n)]:"road"),Se.radius=i,Se.build(n.map,n.theme),Se.zoom=1,Se.shift=0,Xa(...n.theme.sky,n.theme.stars??1);let l=$t({robe:"#1f9e94",trim:"#e0b45c",hat:"hood",hatC:"#167a72",skin:"#a56c42",belt:"#7a5230",cloak:"#145f59"}),u=Cs(.8);u.position.set(0,-.86,.05),l.userData.R.add(u),l.userData.hold=!0,Se.put(l,n.start[0],n.start[1]),Se.hero=l,Se.follow=l.position,Se.snap();let c=of();return Se.put(c,n.start[0]-1,n.start[1]),k("#chap").textContent=t,k("#goal").textContent="",ne={S:K,W:Se,ents:r,i:e,st:a,flags:K.flags,hero:l,noor:c,done:!1,say:Lt,choose:od,toast:Fn,panel:Ko(()=>ne),speak:li,tap:()=>ve.tap(),prints:kf,kite:()=>{ne.carry(Pf())},chime:()=>ve.chime(),soft:()=>ve.soft(),burst:(d,h,f=1)=>Se.burst(d,f,h),hints:n.hints||{},noorSays:d=>Lt("Noor",d),goal(d,h){k("#goal").textContent=d,ne.want=h,jf=performance.now()},add(d){let h={r:1.05,on:!0,y:1.75,...d};return h.mesh&&Se.put(h.mesh,h.x,h.z,h.my||0,h.ry||0),h.solid!==!1&&h.mesh&&Se.solid(Math.round(h.x),Math.round(h.z)),r.set(h.id,h),h},folk(d,h,f,g,y,m,p="Talk"){let w=$t(y);return w.rotation.y=y.ry??0,ne.add({id:d,x:f,z:g,mesh:w,name:h,act:p,use:m,folk:!0})},get:d=>r.get(d),off(d){let h=r.get(d);h&&(h.on=!1)},on(d){let h=r.get(d);h&&(h.on=!0)},remove(d){let h=r.get(d);h&&(h.on=!1,h.gone=!0,Se.root.remove(h.mesh),Se.solid(Math.round(h.x),Math.round(h.z),!0))},move:(d,h,f,g=2.6)=>new Promise(y=>{let m=r.get(d);m.solidCell!==!1&&Se.solid(Math.round(m.x),Math.round(m.z),!0);let p=Se.path(m,{x:h,z:f});m.route=p.cells.length?p.cells:[{x:h,z:f}],m.speed=g,m.arrived=()=>{m.x=Math.round(m.mesh.position.x),m.z=Math.round(m.mesh.position.z),m.ghost||Se.solid(m.x,m.z),y()}}),face(d,h,f){let g=r.get(d).mesh;g.rotation.y=Math.atan2(h-g.position.x,f-g.position.z)},carry(d){ne.held&&l.remove(ne.held),ne.held=d||null,l.userData.lift=!!d,d&&(d.position.set(0,1.45,.1),d.rotation.y=0,l.add(d))},brighter(d=.55){Se.radius=Math.min(13,Se.radius+d*.44),ve.chime(),Se.burst(l.position.x,1.2,l.position.z,20)},until:d=>new Promise(h=>dl.push({f:d,ok:h})),wait:d=>new Promise(h=>setTimeout(h,d)),dead:o,near:d=>{let h=r.get(d);return!!h&&Math.hypot(h.x-l.position.x,h.z-l.position.z)<2.2},busyNow:()=>ft>0,acting:0,async scene(d){hn=[],Un=null;let h=oi;ft++,await d(),setTimeout(()=>{h===oi&&(ft=Math.max(0,ft-1))},0)},hold:()=>{ft++},free:(d,h)=>rd(d,h),light(d){Se.clearMist(d)},place(d,h){l.position.set(d,0,h),hn=[],Un=null}},o}function nd(n){hi(!0);let e=an[n],t=ts[e.id],i=ld(t,n,e.title,Math.max(3.6,K.light||0));(async()=>{try{if(await t.play(ne),i())return;let[a,r]=t.fire,o=ne.fire||Se.campfire(a,r),l=!1;if(ne.add({id:"fire",x:a,z:r,name:"Campfire",act:"Sit by the fire",mesh:null,use:async()=>{l=!0},y:1.3}),ne.goal("Rest at the campfire","fire"),o.userData.set(!1),await ne.until(()=>l),i())return;ne.off("fire"),o.userData.set(!0),ve.chime(),await jw(n,i)}catch(a){if(!i())throw console.error(a),a}})()}var Wa=n=>Math.hypot(n.x-ne.hero.position.x,n.z-ne.hero.position.z);async function Dr(n){if(ft||ne.acting||!n?.on||!n.use)return;hn=[],Un=null,n.busy=!0;let e=ne;e.acting++,ne.hero.rotation.y=Math.atan2(n.x-ne.hero.position.x,n.z-ne.hero.position.z),n.folk&&n.mesh&&!n.stay&&(n.mesh.rotation.y=Math.atan2(ne.hero.position.x-n.x,ne.hero.position.z-n.z)),ve.tap();try{await n.use(e,n)}finally{n.busy=!1,e.acting--,jf=performance.now()}}var hd=()=>{let n=null,e=1.65;for(let t of ne.ents.values())if(t.on&&!t.gone&&t.use){let i=Wa(t)-(t.r-1.05);i<e&&(e=i,n=t)}return n};function ep(n){let e=Se.path(ne.hero.position,n,n.r);Un=n,hn=e.cells,!hn.length&&Wa(n)<=n.r+.65?Dr(n):e.dist>n.r+.75&&(Un=null,Fn("The way is not open yet"))}async function jw(n,e){let t=an[n],i=!1;if(ft++,k("#hud").hidden=!0,Se.zoom=.62,Se.shift=1.4,Se.follow={x:ts[t.id].fire[0],z:ts[t.id].fire[1]+.2},ne.noor.userData.at={x:ts[t.id].fire[0]+1.15,z:ts[t.id].fire[1]+.15,y:.85},Se.th={...Se.th,lampK:Math.min(.3,Se.th.lampK??1)},ne.carry(null),hn=[],Un=null,ne.hero.position.set(ts[t.id].fire[0]-1.05,-.14,ts[t.id].fire[1]+.2),ne.hero.rotation.y=1.35,K.done.includes(t.id)||(K.done.push(t.id),K.light=Math.max(K.light,+Se.radius.toFixed(2)),At(),ad(t.id),i=!0),K.mode!=="play"&&await cd(t,e),!e()){if(i){let s=await sp([el[t.id]],"A keepsake from the road","It is waiting in My Garden.");if(e())return;if(s)return ci(el[t.id])}ft=0,n===an.length-1?iv():Ur(n+1,!0)}}function cd(n,e){return new Promise(t=>{let i=k("#tell"),s=n.tell.filter(g=>K.mode==="full"||!g[1]),a=n.verse?-1:0,r=!k("#hud").hidden;k("#hud").hidden=!0,i.hidden=!1,k("#tellStage").textContent=n.stage;let o=k("#ayah"),l=k("#mean"),u=k("#tellLine"),c=k("#dots");c.textContent="";for(let g=0;g<=s.length;g++)c.append(re("i"));n.verse||c.lastChild.remove(),k("#tellAll").hidden=k("#tellWorry").hidden=!n.verse,n.dua&&(k("#ayah").textContent=n.dua.ar);let d=()=>{[...c.children].forEach((y,m)=>y.className=m<=(n.verse?a+1:a)?"on":"");let g=a<0;if(o.hidden=l.hidden=!g,u.hidden=g,n.dua&&(o.hidden=!1),k("#tellBack").disabled=a<=(n.verse?-1:0),g){o.textContent=af[n.id].join(" ۝ "),Li(l,n.verse.say);let y=ka("Q"+n.verse.ref)[0],m=re("a","ref",y.t);m.href=y.u,m.target="_blank",m.rel="noopener",l.append(" ",m),li(n.verse.say)}else Li(u,s[a][0]),li(s[a][0]);k("#tellNext").textContent=a===s.length-1?"Finish":"Next"};k("#tellNext").onclick=()=>{ve.tap(),a<s.length-1?(a++,d()):f()},k("#tellBack").onclick=()=>{ve.tap(),a>(n.verse?-1:0)&&(a--,d())},k("#tellSkip").onclick=()=>f(),k("#tellAll").onclick=()=>dd(n),k("#tellWorry").onclick=async()=>{Pi(),await Lt("Noor","Allah's mercy is bigger than any mistake. He said: do not lose hope in the mercy of Allah. He forgives all sins."),await Lt("Noor","Is there a grown-up you would like to talk to? You can stop here. The road will wait for you."),k("#tellNext").focus({preventScroll:!0})},k("#tellVoice").onclick=()=>{K.voice=!K.voice,At(),h(),K.voice?d():Pi()};let h=()=>{k("#tellVoice").textContent=K.voice?"Stop reading aloud":"Read aloud"};h(),d(),k("#tellNext").focus({preventScroll:!0});let f=()=>{Pi(),i.hidden=!0,r&&!e()&&(k("#hud").hidden=!1),e()||t()}})}function dd(n){let e=k("#book"),t=k("#bookList");op(!0),e.hidden=!1,t.textContent="",k("#bookTitle").textContent=n?n.stage:"Every account",k("#bookNote").textContent=K.mode==="full"?"In plain words, with where each one comes from. A scholar has not reviewed these yet.":"The hardest accounts, about the Fire and punishment, are left out. A grown-up can turn them on. A scholar has not reviewed these yet.";for(let i of n?[n]:an){n||t.append(re("h3","",`${i.n}. ${i.stage}`));let s=re("ul");for(let a of i.all){if(a[2]&&K.mode!=="full")continue;let r=re("li");r.append(Li(re("p"),a[0]));let o=re("p","refs");ka(a[1]).forEach(l=>{let u=re("a","ref",l.t);u.href=l.u,u.target="_blank",u.rel="noopener",o.append(u," ")}),r.append(o),s.append(r)}t.append(s)}k("#bookBox").scrollTop=0,k("#bookClose").focus({preventScroll:!0})}k("#bookClose").onclick=()=>k("#book").hidden=!0;var ki=n=>K.deeds.includes(n),Ga=n=>is.filter(e=>e.place===n),qa=n=>Ga(n).filter(e=>ki(e.id)).length,hs=n=>qa(n)===6,ev=n=>K.open||n===0||hs(n-1)||qa(n)>0,tp=()=>8+2*Kt.filter((n,e)=>hs(e)).length,np=()=>new Set([...wf,...is.filter(n=>ki(n.id)).flatMap(n=>n.gives),...K.done.map(n=>el[n])]),hl=(n,e,t)=>{let i=r=>[1,3,5].map(o=>parseInt(r.slice(o,o+2),16)),s=i(n),a=i(e);return`rgb(${s.map((r,o)=>Math.round(r+(a[o]-r)*t)).join()})`};function qf(n,e){let t=qa(n)/6;Se.hemi.intensity=.8+t*.75,Se.moon.intensity=.85+t*.6,Se.moon.color.set(hl("#b8c6ff","#ffd9a0",t)),Se.hemi.color.set(hl("#9fb0ea","#ffe4c0",t)),Xa(hl("#0f1840","#3a4688",t),hl("#38478a","#f0a873",t),.9-t*.6)}function kr(n){hi();let e=al[n],t=Kt[n],i=ld(e,0,t.name,7.5);ne.village=n;let s=e.marks,a=Tf(()=>ne);e.dress(Se,s),qf(n);let r={};Ga(n).forEach((c,d)=>{let[h,f]=s["jklmnp"[d]];r[c.id]=Se.lampPost(h,f,ki(c.id));let g=Ns[c.id],[y,m]=s[c.at],p=typeof g=="function"?g():$t(g);(g.sad||typeof g!="function"&&!ki(c.id)&&d%2)&&(p.userData.sad=!ki(c.id));let w=ne.add({id:c.id,x:y,z:m,mesh:p,name:c.who,act:c.act,folk:typeof g!="function",r:typeof g=="function"?1.25:1.05,y:typeof g=="function"?1.15:1.75,use:()=>l(c)});typeof g=="function"&&(w.stay=!0),ki(c.id)&&(w.quiet=!0,w.act="Say salam")}),ne.add({id:"gate",x:s.q[0],z:s.q[1],name:"My Garden",act:"Go in",y:2.2,mesh:tv(),solid:!1,r:1.3,use:async()=>ci()});let o=()=>{let c=Ga(n).find(d=>!ki(d.id));ne.goal(c?"Somebody needs a hand. Look for a golden light.":"Every lantern is lit",null)},l=async c=>{let d=ne.get(c.id);if(ne.quest){if(ne.quest===c.id&&ne.back===0){ne.back=1;return}return ne.say("Noor","One thing at a time. Let's finish this one first.")}if(ki(c.id)){if(await ne.choose(c.by||(c.who==="A coin on the ground"?"Noor":c.who),"Assalamu alaikum! Would you like to help again?",["Yes","Just saying salam"]))return}else await ne.noorSays(c.see),await ne.say(c.by||c.who,c.ask);let[h,f]=c.run,g=K.band??1;if(["search","tracks","friend","peace"].includes(h)){ne.quest=c.id,setTimeout(async()=>{let y=await a[h](f,g,s,c.id);i()||!y||(ne.quest=null,ne.back=void 0,await u(c))},0);return}await a[h](f,g),i()||setTimeout(()=>u(c),0)},u=async c=>{let d=!ki(c.id),h=ne.get(c.id);if(ne.goal("",null),h.mesh.userData.sad=!1,h.folk&&(h.mesh.userData.lift=!0),r[c.id].userData.set(!0),ve.chime(),ne.burst(h.x,h.z,1.4),h.quiet=!0,h.act="Say salam",d&&(K.deeds.push(c.id),K.last=c.id,K.rounds++,At(),ad(c.id),qf(n)),await ne.scene(async()=>{await ne.say(c.by||(c.id==="the-missing-coin"?"Neighbor":c.who),c.thanks),h.folk&&(h.mesh.userData.lift=!1),await ne.noorSays(c.feel)}),i())return;if(!d)return o();let f=await sp(c.gives,"Two new pieces",c.name);if(!i()){if(hs(n)){await nv(n,i);return}if(f)return ci(c.gives[0]);K.rounds%2===0&&await ne.noorSays(`Time to move! ${Fc[K.rounds/2%Fc.length|0]}`),i()||o()}};o(),(async()=>K.seen.includes("v"+n)||(K.seen.push("v"+n),At(),n===0?(await ne.noorSays("Assalamu alaikum. That means: peace be upon you. I'm Noor."),await ne.noorSays("Our lanterns went dim. People got busy, and stopped noticing each other."),await ne.noorSays("A lantern lights when somebody is helped. Who can you see?")):await ne.noorSays(["","Can you smell the bread? This is Baker's Square.","The Orchard. Mind the goats.","The Harbor. Listen to the gulls.","Hilltop School. You can see every lantern you lit from here."][n])))()}var tv=()=>{let n=new Qe;for(let e of[-.8,.8])n.add(z(0,.9,e,.4,1.8,.4,"#f1e8d6"),z(0,1.86,e,.5,.14,.5,"#e0b45c"));return n.add(z(0,2.02,0,.36,.24,2.2,"#f1e8d6"),z(0,2.18,0,.46,.1,2.4,"#2f8f86"),z(0,.95,0,.05,1.8,1.2,"#ffe9b8",1)),n};async function nv(n,e){let t=Kt[n];if(ad(t.quest),ve.chime(),await ne.noorSays(`Look! Every lantern in ${t.name} is shining.`),await ne.noorSays("And your garden has grown wider. There is more room to build."),!e()){if(t.story&&!K.stories.includes(t.story)){let i=Na[t.story],s=await ne.choose("Noor",`Would you like to hear about ${i.title}, ${i.sub}?`,["Yes, please","Later"]);if(e()||!s&&(await ip(t.story,e),e()))return}if(n===4&&!K.night)return ud();Nr(n+1)}}var ip=(n,e=()=>!1)=>{let t=Na[n];return K.stories.includes(n)||(K.stories.push(n),At()),cd({id:n,stage:`${t.title}, ${t.sub}`,tell:t.tell.map(i=>[i])},e)};async function ud(){hi();let n=ld(Wc,0,"The Night of Lanterns",8),e=Wc.marks;for(let t of"jklmnp")Se.lampPost(...e[t],!0);Gc.forEach(([t,i,s])=>ne.folk(t,s,...e[t],i,null).quiet=!0),ne.goal("",null),Se.zoom=.9,Se.follow={x:12,z:4},await ne.scene(async()=>{await ne.noorSays("The whole village has walked up the hill tonight.");for(let[t,,i,s]of Gc){let a=ne.get(t);if(a.mesh.userData.lift=!0,ne.burst(a.x,a.z,1.4),await ne.say(i,s),a.mesh.userData.lift=!1,n())return}await ne.noorSays("Do you remember Asiyah? She lived in a palace, and this is what she asked for.")}),!n()&&(await cd({id:"dua",stage:"Asiyah's dua",dua:xr,tell:[[xr.say]]},n),!n()&&(K.night=!0,At(),ci(null,!0)))}function sp(n,e,t){return new Promise(i=>{let s=k("#rewardBody");s.textContent="",k("#rewardHead").textContent=e,k("#rewardSub").textContent=t;let a=re("div","gifts");n.forEach(l=>{let u=re("figure"),c=re("img");c.src=Ps(l),c.alt="",u.append(c,re("figcaption","",ke[l].n)),a.append(u)}),s.append(a);let r=n.filter(l=>Nn[l]);r.forEach(l=>{let u=re("div","jcard");u.append(re("b","",ke[l].n),Li(re("p"),Nn[l][0]));let c=re("p","refs");ka(Nn[l][1]).forEach(d=>c.append(re("span","ref",d.t)," ")),u.append(c),s.append(u)}),li(r.length?r.map(l=>Nn[l][0]):n.map(l=>ke[l].n+".")),ft++,k("#reward").hidden=!1,k("#rewardBox").scrollTop=0;let o=l=>{Pi(),ve.tap(),k("#reward").hidden=!0,ft=Math.max(0,ft-1),i(l)};k("#rewardBuild").onclick=()=>o(!0),k("#rewardStay").onclick=()=>o(!1),k("#rewardBuild").focus({preventScroll:!0})})}function Nr(n=0){hi(),Lr("menu"),ve.place("title"),oi++,cn="world",ne=null,Xa("#101a44","#5a5a9a",1),k("#map").hidden=!1;let e=k("#places");e.textContent="",Kt.forEach((t,i)=>{let s=ev(i),a=re("button",`stop big${hs(i)?" done":""}${i===n?" next":""}`);a.disabled=!s;let r=re("img");r.src=Ls("p"+i,[Ns["dates-at-the-well"],Ns["bread-before-sunset"],Ns["the-little-lost-goat"],Ns["patch-the-boat"],Ns["books-up-the-hill"]][i]),r.alt="";let o=re("span","lamps6");for(let l=0;l<6;l++)o.append(re("i",l<qa(i)?"on":""));o.setAttribute("aria-label",`${qa(i)} of 6 lanterns lit`),a.append(r,re("span","name",t.name),re("span","sub",s?t.about:`Opens when ${Kt[i-1].name} is lit`),o),a.onclick=()=>{ve.start(),ve.tap(),kr(i)},e.append(a)}),k("#mapNight").hidden=!K.night,k("#mapNight").onclick=()=>ud(),k("#mapHome").onclick=()=>Di(),k("#mapGarden").onclick=()=>ci(),k("#mapBox").scrollTop=0}function Ur(n,e){hi(!0),Lr("menu"),ve.place("road"),k("#roadAr").hidden=K.lang!=="ar",oi++,cn="world",ne=null,Xa("#0a1030","#1d2a5c",1),k("#road").hidden=!1;let t=k("#stops");t.textContent="",k("#roadHead").textContent=e?"Your light is wider now":"Path of Light",k("#ask").hidden=!e,e&&(k("#ask").textContent=`To talk about together: ${an[n-1].ask}`),k("#break").hidden=!(e&&n%2===0),an.forEach((a,r)=>{let o=K.done.includes(a.id),l=K.open||o||r===0||K.done.includes(an[r-1].id),u=re("button",`stop${o?" done":""}${r===n?" next":""}`);u.disabled=!l,u.append(re("span","num",a.n),re("span","name",a.title),re("span","sub",o?a.stage:l?"Ready":"Dark")),u.onclick=()=>{ve.start(),ve.tap(),nd(r)},t.append(u)});let i=an[n],s=k("#roadGo");s.hidden=!i,i&&(s.textContent=`Walk on: ${i.title}`,s.onclick=()=>{ve.start(),ve.tap(),nd(n)}),k("#roadGarden").hidden=!!i,k("#roadGarden").onclick=()=>ci("table"),k("#roadBox").scrollTop=0}function iv(){Ur(-1,!1),k("#roadHead").textContent="You are home",k("#ask").hidden=!1,k("#ask").textContent=`The road ends at a garden gate. It is the garden you have been building. To talk about together: ${an[9].ask}`}var sv=()=>{if(ve.start(),ve.tap(),!K.road)return Pr(()=>rv());let n=an.findIndex(e=>!K.done.includes(e.id));Ur(n)};function Di(n){hi(),td(),Lr("menu"),ve.place("title"),oi++,ne=null,cn="garden",Xa("#8fc3dc","#f7dca6",0),k("#title").hidden=!1;let e=K.gardens[K.g].p;Y.resize(Se.w,Se.h),Y.load(e.length>40?e:Yc(),e.length>40?tp():8,K.flowers),Y.leave(),Y.gateM.visible=!1,Y.show=!Jf(),Y.yaw=Y.yawTo=-.25,Y.pitch=.5,Y.want.set(0,1,0),Y.focus.copy(Y.want);{let i=8,s=0,a=0;if(e.length>40){let r=e.map(f=>f[1]),o=e.map(f=>f[3]),l=f=>[Math.min(...f),Math.max(...f)+1],[u,c]=l(r),[d,h]=l(o);i=Math.max(6,(c-u)/2,(h-d)/2),s=(u+c)/2,a=(d+h)/2}Y.want.set(s,1,a),Y.focus.copy(Y.want),Y.dist=Y.distTo=i*2.9}Y.raise=Se.w/Se.h<.8?3.4:0;let t=[["#goVillage",Et("well"),()=>K.band===null?id(()=>kr(0)):Kt.some((i,s)=>qa(s))?Nr(Math.max(0,Kt.findIndex((i,s)=>!hs(s)))):kr(0)],["#goGarden",Ps("pearldome"),()=>K.band===null?id(()=>ci()):ci()],["#goRoad",Ps("lantern"),sv]];for(let[i,s,a]of t){let r=k(i);r.querySelector("img").src=s,r.onclick=()=>{ve.start(),ve.tap(),a()}}k("#goRoad small").textContent=K.road?`${K.done.length} of 10 chapters`:"Ages 10 and up, with a grown-up",k("#goVillage small").textContent=K.deeds.length?`${K.deeds.length} of 30 good deeds`:"Help somebody, and light a lantern",k("#goGarden small").textContent=e.length?`${sd(e.length)} in ${K.gardens[K.g].n}`:"Build anything you like",k("#goBook").onclick=()=>hv(),k("#goToday").hidden=!K.last,k("#goToday").onclick=av,k("#grown").onclick=()=>Pr(()=>rp());{let i=k("#goLang");i.textContent=K.lang==="ar"?"English":"العربية",i.lang=K.lang==="ar"?"en":"ar",i.onclick=()=>{ve.tap(),Pi(),K.lang=K.lang==="ar"?"en":"ar",At(),Di()}}if(n===!0&&K.take){let i=is.find(s=>s.id===K.take);K.take=null,At(),i&&setTimeout(async()=>{await od("Noor",`Welcome back. Did you get to try it? ${i.home}`,["Yes, I did","Not yet"])?await Lt("Noor","That's all right. There is always somebody to help."):(K.flowers++,At(),await Lt("Noor","Alhamdulillah. That means: all praise is for Allah."),await Lt("Noor","A small flower has opened beside your garden gate."))},400)}}async function av(){let n=is.find(e=>e.id===K.last);K.take=n.id,K.last=null,At(),k("#goToday").hidden=!0,await Lt("Noor",`Here is something to take home. ${n.home}`),await Lt("Noor","Everything you built is safe. Assalamu alaikum.")}function id(n){k("#ages").hidden=!1,document.querySelectorAll("#ages [data-band]").forEach(e=>{let t=+e.dataset.band;e.querySelector("img").src=Ls("age"+t,{...Xt[t===1?"girl":"boy"],size:.6+t*.14,staff:!1}),e.onclick=()=>{ve.start(),ve.tap(),K.band=t,t||(K.voice=!0),At(),k("#ages").hidden=!0,n()}})}function Pr(n){let e=12+Math.floor(Math.random()*7),t=6+Math.floor(Math.random()*3),i=k("#gate");i.hidden=!1,k("#gateQ").textContent=`${e} × ${t} = ?`;let s=k("#gateIn");s.value="",k("#gateMsg").textContent="",s.focus({preventScroll:!0});let a=()=>{+s.value===e*t?(i.hidden=!0,n()):(k("#gateMsg").textContent="Not quite. Please ask a grown-up.",s.select())};k("#gateGo").onclick=a,s.onkeydown=r=>{r.key==="Enter"&&(r.preventDefault(),a())},k("#gateBack").onclick=()=>i.hidden=!0}var ap=()=>{document.querySelectorAll("[name=mode]").forEach(n=>{n.checked=n.value===(K.mode||"full"),n.onchange=()=>{K.mode=n.value,At()}}),document.querySelectorAll("[name=band]").forEach(n=>{n.checked=+n.value===K.band,n.onchange=()=>{K.band=+n.value,At()}}),document.querySelectorAll("[name=lang]").forEach(n=>{n.checked=n.value===K.lang,n.onchange=()=>{K.lang=n.value,At(),hi(hi.road)}});for(let[n,e,t]of[["#setVoice","voice"],["#setSound","sound",()=>(K.sound&&ve.start(),ve.mute())],["#setOpen","open"],["#setRoad","road"],["#setLeft","left",td],["#setStill","still",td]]){let i=k(n);i.checked=K[e],i.onchange=()=>{K[e]=i.checked,e==="road"&&!K.mode&&(K.mode="full"),At(),t?.()}}};function rv(){let n=k("#menu");n.hidden=!1,k("#menuBox").classList.add("roadOnly"),k("#menuHead").textContent="Path of Light, for grown-ups",K.mode||(K.mode="full"),ap(),k("#menuBox").scrollTop=0,k("#seeAll").onclick=()=>dd(null),k("#reset").hidden=!0;let e=k("#menuClose");e.textContent="Open the road",e.onclick=()=>{K.road=!0,At(),n.hidden=!0,Ur(Math.max(0,an.findIndex(t=>!K.done.includes(t.id))))},k("#menuBack").hidden=!1,k("#menuBack").onclick=()=>n.hidden=!0}function rp(){let n=k("#menu");n.hidden=!1,k("#menuBox").classList.remove("roadOnly"),k("#menuHead").textContent="For grown-ups",k("#menuBox").scrollTop=0,ap(),k("#menuBack").hidden=!0,k("#seeAll").onclick=()=>dd(null),k("#seeSrc").onclick=ov,k("#seeHome").onclick=lv,k("#seePrint").onclick=mv;let e=k("#reset");e.hidden=!1,e.textContent="Clear everything and start again";let t=0;e.onclick=()=>{if(!t++)return e.textContent="Tap again to erase every garden and all progress";let s=K;K={...Rr(),voice:s.voice,sound:s.sound},At(),n.hidden=!0,Di()};let i=k("#menuClose");i.textContent="Done",i.onclick=()=>{At(),n.hidden=!0,k("#title").hidden||Di()}}var op=n=>{let e=k("#bookBox");e.toggleAttribute("data-en",n),n?(e.dir="ltr",e.lang="en"):(e.removeAttribute("dir"),e.removeAttribute("lang"))},fl=(n,e,t)=>{op(!1);let i=k("#bookList");k("#book").hidden=!1,i.textContent="",k("#bookTitle").textContent=n,k("#bookNote").textContent=e,t(i),k("#bookBox").scrollTop=0,k("#bookClose").focus({preventScroll:!0})},Fs=(n,e,t,i,s)=>{let a=re("li");if(i){let r=re("img","lipic");r.src=i,r.alt="",a.append(r)}if(a.append(Li(re("p"),e)),t){let r=re("p","refs");ka(t).forEach(o=>{let l=re(s?"span":"a","ref",o.t);s||(l.href=o.u,l.target="_blank",l.rel="noopener"),r.append(l," ")}),a.append(r)}return n.append(a),a};function ov(){fl("Where the words come from","In plain words. A scholar has not reviewed these yet. The Village and My Garden never mention the Fire or punishment.",n=>{let e=re("ul");n.append(re("h3","","Behind the good deeds"),e),vf.forEach(([t,i])=>Fs(e,t,i)),e=re("ul"),n.append(re("h3","","The Jannah cards"),e),Object.entries(Nn).forEach(([t,i])=>Fs(e,`${ke[t].n}: ${i[0]}${t==="clearwall"?" (Al-Albani graded this good, Zubair Ali Zai weak.)":""}`,i[1])),e=re("ul"),n.append(re("h3","","The four stories"),e),Object.values(Na).forEach(t=>Fs(e,`${t.title}, ${t.sub}.${t.also?` ${t.also}`:""}`,t.refs)),Fs(e,`The dua at the Night of Lanterns: ${xr.say}`,xr.ref)})}function lv(){fl("Take it home","One small thing for real life after each good deed. The game never counts these, and never asks for proof.",n=>Kt.forEach((e,t)=>{let i=re("ul");n.append(re("h3","",e.name),i),Ga(t).forEach(s=>Fs(i,`${s.name}: ${s.home}`))}))}function hv(){let n=np(),e=Object.keys(Nn).filter(t=>n.has(t));fl("My card book",e.length||Kt.some((t,i)=>t.story&&hs(i))?"Things we were told about Jannah, and stories Noor has told you.":"Your cards will collect here when you earn a piece the Quran or the Prophet ﷺ told us about.",t=>{Li(k("#bookNote"),k("#bookNote").textContent);let i=Kt.filter((s,a)=>s.story&&(hs(a)||K.stories.includes(s.story))).map(s=>s.story);if(i.length){t.append(re("h3","","Stories"));let s=re("div","row");i.forEach(a=>{let r=re("button","quiet",Na[a].title);r.onclick=()=>{k("#book").hidden=!0;let o=k("#title").hidden;k("#title").hidden=!0,ip(a).then(()=>{o||(k("#title").hidden=!1)})},s.append(r)}),t.append(s)}if(e.length){let s=re("ul");t.append(re("h3","","Jannah cards"),s),e.forEach(a=>Fs(s,Nn[a][0],Nn[a][1],Ps(a),!0))}})}k("#home").onclick=()=>ne?.village!==void 0?Nr(ne.village):Di();k("#roadHome").onclick=()=>Di();k("#hudGrown").onclick=()=>Pr(()=>rp());k("#hint").onclick=()=>{if(!ne||ft)return;let n=ne.want&&ne.ents.get(ne.want);if(ne.village!==void 0&&!ne.want){let e=[...ne.ents.values()].filter(t=>t.on&&!t.quiet&&t.id!=="gate").sort((t,i)=>Wa(t)-Wa(i))[0];return e?(ne.want=e.id,Lt("Noor",`I think ${e.name==="A coin on the ground"?"something is on the ground":/^(A |Two |Stuck|Thirsty)/.test(e.name)?e.name.toLowerCase().replace(/^(stuck|thirsty)/,"the $1")+" could use some help":e.name+" could use some help"}. Look for the golden light.`)):Lt("Noor","Everyone here is smiling. The gate to your garden is at the end of the lane.")}Lt("Noor",ne.hints[ne.want]||(n?.name?`Look for the golden light above ${/^(the|your|a) /i.test(n.name)?n.name.toLowerCase():n.name}.`:k("#goal").textContent+"."))};var xt=null,os=0,Bs=0,Ar=0,Va=!1;var Yt=null,Xf=0,Ni=()=>{clearTimeout(Ni.t),Ni.t=setTimeout(()=>{K.gardens[K.g].p=Y.save(),At()},350)};function ci(n,e){let t=K.gardens[K.g];if(hi(),Lr("garden"),ve.place("garden"),oi++,ne=null,cn="garden",Xa("#9fd0e2","#f8dfa8",0),k("#garden").hidden=!1,Y.resize(Se.w,Se.h),Y.load(t.p,tp(),K.flowers),Y.leave(),Y.hero&&(Y.hero.userData.in=0),Y.yaw=Y.yawTo=.35,Y.pitch=.74,Y.want.set(0,0,1),Y.focus.copy(Y.want),Y.dist=30,Y.distTo=19,xt=null,Yt=null,os=0,Va=!1,n&&(Ar=ke[n].fam),Ht(),n&&di(n),e){k("#garden").classList.add("quietui"),Y.show=!0,Y.distTo=Y.half*2.2,setTimeout(async()=>{await Lt("Noor","What you built is beautiful."),await Lt("Noor","What you did was better."),k("#garden").classList.remove("quietui"),Y.show=!1},2600);return}K.seen.includes("g")?Fn("Salam. Your garden is just as you left it."):(K.seen.push("g"),At(),setTimeout(async()=>{await Lt("Noor","Salam. This is your garden. You can build anything here."),await Lt("Noor","Tap a piece below. Then tap the grass. Nothing you make can break.")},500))}var lp=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${{undo:'<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12"/>',spin:'<path d="M4 12a8 8 0 1 1 3 6.2M4 20v-5h5"/>',near:'<path d="M12 5v14M5 12h14"/>',far:'<path d="M5 12h14"/>',walk:'<circle cx="12" cy="5" r="2.4"/><path d="M12 8v7l-3.5 6M12 15l3.5 6M7.5 12l4.5-3 4 3.5"/>',build:'<path d="M4 20h16v-6H4zM7 14V8h10v6M10 8V4h4v4"/>',cards:'<path d="M5 4h11v16H5zM16 7l4 1.5-3 11"/>',more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',home:'<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',people:'<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.4"/><path d="M3 20c0-5 2-7 5-7s5 2 5 7M14 14c3-1 6 1 6 6"/>',turn:'<path d="M20 12a8 8 0 1 0-3 6.2M20 20v-5h-5"/>',off:'<path d="M6 6l12 12M18 6L6 18"/>',move:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',again:'<path d="M8 8h12v12H8zM4 16V4h12"/>',paint:'<path d="M4 4h16v6H4zM12 10v4M10 14h4v6h-4z"/>',mirror:'<path d="M12 3v18M9 7L3 17h6zM15 7l6 10h-6z"/>'}[n]}</svg>`;document.querySelectorAll("[data-icon]").forEach(n=>{let e=n.textContent;n.innerHTML=lp(n.dataset.icon),n.append(re("span","",e))});var di=(n,e=0,t=0)=>{xt=n,os=e,t!==void 0&&(Bs=t),Y.pick(null),Y.hold(n,e),Ht(),n&&li(ke[n].n)};function Ht(){let n=np(),e=k("#fams"),t=k("#tray"),i=Y.mode==="walk";if(k("#gname").textContent=K.gardens[K.g].n,k("#gcount").textContent=Y.pieces.size?sd(Y.pieces.size):"Tap a piece, then tap the grass",k("#gWalk").innerHTML=lp(i?"build":"walk"),k("#gWalk").append(re("span","",i?"Build":"Walk")),k("#dock").hidden=i,k("#gUndo").disabled=!Y.undo.length,k("#gUndo").hidden=i,e.children.length!==Uc.length){e.textContent="";let c=["block","lantern","roundarch","smalldome","fountain","fruittree","tent"];Uc.forEach((d,h)=>{let f=re("button","fam"),g=re("img");g.src=Ps(c[h]),g.alt="",f.append(g),f.setAttribute("aria-label",d),f.title=d,f.onclick=()=>{ve.tap(),Ar=h,t.scrollLeft=0,Ht()},e.append(f)})}[...e.children].forEach((c,d)=>{c.setAttribute("aria-pressed",d===Ar),c.hidden=d===6&&!K.road});let s=jo.filter(c=>c.fam===Ar),a=Ar+":"+s.filter(c=>n.has(c.id)).length;t.dataset.k!==a&&(t.dataset.k=a,t.textContent="",s.sort((c,d)=>n.has(d.id)-n.has(c.id)).forEach(c=>{let d=n.has(c.id),h=re("button",d?"tile":"tile shut"),f=re("img");f.src=Ps(c.id),f.alt="",f.draggable=!1,h.append(f,re("span","",d?c.n:c.road?"From the road":Kt[is.find(g=>g.gives.includes(c.id)).place].name)),h.dataset.id=c.id,d?(h.onclick=()=>{if(h.dragged)return h.dragged=0;ve.tap(),xt===c.id?di(null):di(c.id,0,Bs)},h.onpointerdown=g=>dv(g,c.id,h)):h.onclick=()=>{let g=is.find(y=>y.gives.includes(c.id));Fn(c.road?`${c.n}: from the road, in ${an.find(y=>y.id===c.road).title}`:`${c.n}: from ${g.name}, in ${Kt[g.place].name}`)},t.append(h)})),[...t.children].forEach(c=>c.setAttribute("aria-pressed",xt===c.dataset.id));let r=Y.sel;k("#held").hidden=!xt||i,k("#picked").hidden=!r||i||!!xt,k("#heldName").textContent=xt?Yt?`Moving: ${ke[xt].n}`:ke[xt].n:"",k("#pickedName").textContent=r?ke[r.id].n:"",k("#gMirror").hidden=K.band!==2||!xt,k("#gMirror").setAttribute("aria-pressed",Va);let o=c=>c&&K.pats.length&&ke[c].box().some(d=>d[7]==="s"||d[7]?.s),l=k("#pats"),u=xt?Bs:r?.p||0;if(l.hidden=i||!o(xt||r?.id),!l.hidden){l.textContent="";for(let c of[0,...K.pats]){let d=re("button","swatch");c&&(d.style.backgroundImage=`url(${Xc(c)})`),d.setAttribute("aria-label",c?Is[c-1][0]:"Plain"),d.title=c?Is[c-1][0]:"Plain",d.setAttribute("aria-pressed",u===c),d.onclick=()=>{if(ve.tap(),xt)Bs=c,Ht();else{let h=Y.sel,f={id:h.id,x:h.x,y:h.y,z:h.z,t:h.t,p:c};Y.act([f],[h]),Y.pick(f),Ni(),Ht()}},l.append(d)}}}var Yf=n=>{let e=ke[n].fam;ke[n].water?(ve.tone(520,.2,.05),ve.tone(390,.3,.04,.07)):e===5?ve.tone(300,.16,.05,0,"triangle"):e===1?ve.tone(880,.4,.04):ve.tone(170+Math.random()*30,.1,.09,0,"triangle")};function hp(n,e){let t=Y.hit(n,e,Yt);if(!t)return!1;if(Yt){let a=Y.spot(xt,os,t,Yt);if(!a)return!1;let r={id:xt,...a,t:os,p:Yt.p};return Y.act([r],[Yt]),Yt=null,Yf(xt),di(null),Y.pick(r),Ni(),Ht(),!0}let i=Y.pieces.size;return i>=Df?(Lt("Noor","This garden is full, and it is lovely. Shall we start another one?"),!1):Y.place(xt,os,Bs,t,Va)?(Yf(xt),Ni(),Ht(),i<2300&&Y.pieces.size>=2300&&Lt("Noor","Your garden is nearly full. You can start another one from the three dots."),clearTimeout(Xf),Xf=setTimeout(cv,700),!0):(Fn("It is as high as it can go"),!1)}function cv(){if(cn!=="garden"||k("#garden").hidden||ft)return;let n=Oa.findIndex(([,,e],t)=>!K.pats.includes(t+1)&&e(Y));n>=0&&cp(n)}async function cp(n,e){K.pats.push(n+1),At(),ve.chime(),await Lt("Noor",e?"I can see it now. That counts.":`${Oa[n][0]}! You made it.`),await Lt("Noor",`Here is a new pattern for you: ${Is[n][0]}.`),Ht()}function dv(n,e,t){let i=n.clientX,s=n.clientY,a=0,r=l=>{let u=k("#view").getBoundingClientRect();!a&&s-l.clientY>26&&Math.abs(l.clientY-s)>Math.abs(l.clientX-i)*.8&&(a=1,t.dragged=1,k("#tray").classList.add("drag"),xt!==e&&di(e,0,Bs)),a&&(l.preventDefault(),Y.aim(Y.hit(l.clientX-u.left,l.clientY-u.top-(l.pointerType==="touch"?34:0))))},o=l=>{if(removeEventListener("pointermove",r),removeEventListener("pointerup",o),removeEventListener("pointercancel",o),k("#tray").classList.remove("drag"),a){let u=k("#view").getBoundingClientRect();l.type==="pointerup"&&l.clientY<k("#dock").getBoundingClientRect().top&&hp(l.clientX-u.left,l.clientY-u.top-(l.pointerType==="touch"?34:0)),setTimeout(()=>t.dragged=0,60)}};addEventListener("pointermove",r,{passive:!1}),addEventListener("pointerup",o),addEventListener("pointercancel",o)}{let n=k("#view"),e=new Map,t=null,i=null,s=r=>{let o=n.getBoundingClientRect();return[r.clientX-o.left,r.clientY-o.top]};n.addEventListener("pointerdown",r=>{cn!=="garden"||k("#garden").hidden||ft||ls||(ve.start(),n.setPointerCapture?.(r.pointerId),e.set(r.pointerId,s(r)),t=e.size===1?{p:s(r),last:s(r),far:0}:null,i=null)}),n.addEventListener("pointermove",r=>{if(cn!=="garden"||k("#garden").hidden)return;let o=s(r);if(!e.has(r.pointerId)){xt&&r.pointerType==="mouse"&&Y.aim(Y.hit(...o,Yt),Yt);return}if(e.set(r.pointerId,o),e.size===2){let[c,d]=[...e.values()],h=Math.hypot(c[0]-d[0],c[1]-d[1]),f=Math.atan2(d[1]-c[1],d[0]-c[0]);if(i){Y.zoom(i.d/h);let g=f-i.r;g=Math.atan2(Math.sin(g),Math.cos(g)),Y.yawTo+=g,Y.yaw+=g}i={d:h,r:f};return}if(!t)return;let l=o[0]-t.last[0],u=o[1]-t.last[1];t.last=o,t.far=Math.max(t.far,Math.hypot(o[0]-t.p[0],o[1]-t.p[1])),t.far>9?Y.mode==="walk"?(Y.yawTo-=l*.006,Y.yaw=Y.yawTo):r.shiftKey||r.buttons===2?(Y.yawTo-=l*.008,Y.yaw=Y.yawTo,Y.pitch=Math.max(.25,Math.min(1.35,Y.pitch+u*.005))):Y.pan(l,u):xt&&r.pointerType==="mouse"&&Y.aim(Y.hit(...o,Yt),Yt)});let a=r=>{if(!e.delete(r.pointerId)||!t||t.far>9||r.type!=="pointerup")return;let o=t.p;if(t=null,Y.mode==="walk")return Y.go(...o);if(xt){hp(...o);return}let l=Y.hit(...o);Y.pick(l?.piece||null),l?.piece&&(ve.tap(),li(ke[l.piece.id].n)),Ht()};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("contextmenu",r=>cn==="garden"&&r.preventDefault()),n.addEventListener("wheel",r=>{cn==="garden"&&!k("#garden").hidden&&(r.preventDefault(),Y.zoom(r.deltaY>0?1.1:.91))},{passive:!1})}var dp=()=>{if(ve.tap(),xt){os=(os+1)%4;let n=Y.ghost,e=n?.visible,t=n?.position.clone();Y.hold(xt,os),e&&(Y.ghost.visible=!0,Y.ghost.position.copy(t))}else if(Y.sel){let n=Y.sel,e=(n.t+1)%4,t=Y.spot(n.id,e,{x:n.x+Math.floor((Ot(n.id,e)[0]-1)/2),y:n.y,z:n.z+Math.floor((Ot(n.id,e)[2]-1)/2)},n);if(t){let i={id:n.id,...t,t:e,p:n.p};Y.act([i],[n]),Y.pick(i),Ni(),Ht()}}},up=()=>{Y.sel&&(ve.soft(),Y.act([],[Y.sel]),Y.pick(null),Ni(),Ht())},fp=()=>{Y.pick(null),Yt&&(Yt=null,di(null)),Y.back()&&(ve.soft(),Ni()),Ht()},pp=()=>{ve.tap(),Yt=null,di(null)};k("#hTurn").onclick=k("#pTurn").onclick=dp;k("#pOff").onclick=up;k("#gUndo").onclick=fp;k("#hAway").onclick=pp;k("#pMove").onclick=()=>{let n=Y.sel;n&&(Yt=n,di(n.id,n.t,Bs),Fn("Tap where it should go"))};k("#pAgain").onclick=()=>{let n=Y.sel;n&&di(n.id,n.t,n.p)};k("#gMirror").onclick=()=>{Va=!Va,ve.tap(),Ht(),Va&&Fn("Everything you place is matched on the other side")};k("#gSpin").onclick=()=>{ve.tap(),Y.spin(1)};k("#gNear").onclick=()=>Y.zoom(.8);k("#gFar").onclick=()=>Y.zoom(1.25);k("#gVillage").onclick=()=>{ve.tap(),K.band===null?id(()=>kr(0)):Nr(Math.max(0,Kt.findIndex((n,e)=>!hs(e))))};k("#gHome").onclick=()=>{ve.tap(),Di()};k("#gWalk").onclick=()=>{ve.start(),ve.tap(),Y.mode==="walk"?Y.leave():(Yt=null,di(null),Y.enter(),Fn("Tap where you want to walk")),Ht()};function uv(n,e){if(k("#garden").hidden||ft)return!1;let t=Y.mode==="walk";if(e==="z"&&(n.ctrlKey||n.metaKey))return fp(),!0;if(n.ctrlKey||n.metaKey)return!1;if(e==="q"||e==="e")return Y.spin(e==="q"?1:-1),!0;if(e==="+"||e==="=")return Y.zoom(.85),!0;if(e==="-")return Y.zoom(1.18),!0;if(t)return!1;if(e==="r")return dp(),!0;if(e==="Delete"||e==="Backspace")return up(),!0;if(e==="Escape")return pp(),Y.pick(null),Ht(),!0;let i={ArrowUp:[0,40],ArrowDown:[0,-40],ArrowLeft:[40,0],ArrowRight:[-40,0]}[e];return i&&!n.target.closest("button")?(Y.pan(...i),!0):!1}k("#gCards").onclick=()=>{ve.tap();let n=k("#cardList");n.textContent="",Oa.forEach(([e,t],i)=>{let s=K.pats.includes(i+1),a=re("div",`bcard${s?" done":""}`),r=re("i","swatch");s&&(r.style.backgroundImage=`url(${Xc(i+1)})`);let o=re("div");if(o.append(re("b","",e),re("p","",s?`Pattern: ${Is[i][0]}`:t)),a.append(r,o),!s){let l=re("button","quiet","I made it");l.onclick=async()=>{let u=Oa[i][2](Y);if(k("#cards").hidden=!0,!u){if(Y.pieces.size<3)return Lt("Noor","Show me! Put a few pieces down first.");await od("Noor","Show me. What did you make?",["It's right there","It's a different kind"])}cp(i,!u)},a.append(l)}n.append(a)}),k("#cards").hidden=!1};k("#cardsClose").onclick=()=>k("#cards").hidden=!0;k("#gMore").onclick=()=>{ve.tap();let n=k("#gslots"),e=()=>{n.textContent="",K.gardens.forEach((t,i)=>{let s=re("button",`stop${i===K.g?" next":""}`);s.append(re("span","num",i+1),re("span","name",t.n),re("span","sub",t.p.length?sd(t.p.length):"Empty")),s.onclick=()=>{K.gardens[K.g].p=Y.save(),K.g=i,At(),ci()},n.append(s)})};K.gardens[K.g].p=Y.save(),e(),k("#gmenu").hidden=!1,k("#gRename").onclick=()=>{let t=K.gardens.map(a=>a.n),i=Ua.filter(a=>!t.includes(a)),s=Ua.indexOf(K.gardens[K.g].n);K.gardens[K.g].n=Ua.slice(s).concat(Ua).find(a=>i.includes(a)),At(),e(),Ht()},k("#gClear").onclick=()=>Pr(()=>{k("#gmenu").hidden=!0,Y.act([],[...Y.pieces.values()]),Y.pick(null),Ni(),Ht(),Fn("The garden is empty. Undo brings it back.")}),k("#gSnap").onclick=()=>Pr(()=>{k("#gmenu").hidden=!0,fv()}),k("#gPhoto").onclick=()=>{k("#gmenu").hidden=!0,k("#garden").classList.add("quietui"),Y.hold(null),Y.pick(null),xt=null,k("#unhide").hidden=!1}};k("#gmenuClose").onclick=()=>k("#gmenu").hidden=!0;k("#unhide").onclick=()=>{k("#unhide").hidden=!0,k("#garden").classList.remove("quietui"),Ht()};var $f=window.claude?.use&&Promise.resolve(window.claude.use("downloads")).catch(()=>null);async function mp(n,e){if($f){let i=await $f;if(!i)return!1;try{return await i.save({filename:n,data:e}),!0}catch(s){return s?.code==="declined"?null:!1}}let t=re("a");return t.href=URL.createObjectURL(e),t.download=n,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),!0}function fv(){Y.hold(null),Y.pick(null),xt=null,Yt=null,Ht();let n=Se.r,e=Se.w,t=Se.h,i=n.getPixelRatio();n.setPixelRatio(Math.min(3,Math.max(i,1800/Math.max(e,t)))),n.setSize(e,t,!1),Y.tick(0);let s=k("#view"),a=document.createElement("canvas"),r=a.getContext("2d"),o=s.width/e;a.width=s.width,a.height=s.height;let l=r.createLinearGradient(0,0,0,a.height);l.addColorStop(0,"#9fd0e2"),l.addColorStop(1,"#f8dfa8"),r.fillStyle=l,r.fillRect(0,0,a.width,a.height),r.drawImage(s,0,0),n.setPixelRatio(i),n.setSize(e,t,!1),Y.tick(0);let u=zt(K.gardens[K.g].n),c=26*o;r.font=`700 ${c}px "Baloo Bhaijaan 2",sans-serif`,r.direction=ln.on?"rtl":"ltr";let d=r.measureText(u).width;r.fillStyle="#fbf2dce6",r.beginPath();let h=(a.width-d)/2-c,f=a.height-c*2.6;r.roundRect?r.roundRect(h,f,d+c*2,c*1.8,c*.7):r.rect(h,f,d+c*2,c*1.8),r.fill(),r.fillStyle="#2a2147",r.textAlign="center",r.textBaseline="middle",r.fillText(u,a.width/2,f+c*.98),ve.tone(1200,.05,.04,0,"triangle");let g=k("#snapPic");g.src=a.toDataURL("image/jpeg",.92),g.alt=zt(K.gardens[K.g].n),k("#snapMsg").textContent="",k("#snap").hidden=!1,k("#snapSave").hidden=!1,k("#snapSave").focus({preventScroll:!0}),k("#snapSave").onclick=()=>a.toBlob(async y=>{let m=await mp("my-garden.jpg",y);m===!1&&(k("#snapSave").hidden=!0),m!==null&&(k("#snapMsg").textContent=m?"The picture is saved":"It could not be saved here. Press and hold the picture instead.")},"image/jpeg",.92),k("#snapClose").onclick=()=>{k("#snap").hidden=!0,g.removeAttribute("src")}}var gp=(n,e)=>`${n}{font:15px/1.4 "Alegreya Sans","Baloo Bhaijaan 2","Amiri Quran","Segoe UI",Tahoma,sans-serif;color:#251c3d;background:#fff}${e}h1{font-size:26px;margin:0 0 4px}${e}h2{font-size:19px;margin:18px 0 8px;color:#0f6e69;break-after:avoid}${e}p{margin:0}${e}.lead{max-width:44em;font-weight:400;font-size:15px;text-shadow:none}${e}.cardsp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}${e}.cardp{border:1.5px dashed #a08a5c;border-radius:10px;padding:9px 11px;break-inside:avoid}${e}.cardp b{display:block;font-size:16px}${e}.cardp p{font-size:16px;margin:3px 0 5px}${e}.cardp small{color:#5d5470;font-size:12.5px;display:block}`;function pv(){let n=re("div"),e=s=>ka(s).map(a=>zt(a.t)).join(ln.on?"، ":", "),t=["B2989","T1956","B2518","Q76:8-9","B652 T1956","B2363"];n.append(re("h1","",zt("JannahCraft: take it home cards and sources")),re("p","lead",zt("One small thing for real life after each good deed, with the source behind it. Cut the cards out, or keep the page on the fridge. A scholar has not reviewed these yet.")));let i=(s,a)=>{let r=re("div","cardsp");n.append(re("h2","",zt(s)),r),a.forEach(([o,l,u])=>{let c=re("div","cardp");c.append(re("b","",o),re("p","",l)),u.forEach(d=>c.append(re("small","",d))),r.append(c)})};return Kt.forEach((s,a)=>i(s.name,Ga(a).map((r,o)=>[zt(r.name),zt(r.home),[`${zt(r.learns)}. ${zt(r.skill)}.`,e(r.id==="plant-a-tree"?"B2320":t[o])]]))),i("The Jannah cards",Object.entries(Nn).map(([s,a])=>[zt(ke[s].n),zt(a[0]),[e(a[1])]])),i("The four stories",Object.values(Na).map(s=>[zt(s.title),zt(s.sub),[e(s.refs)]])),n}function mv(){let n=pv(),e=k("#printed");e&&e.remove(),e=re("div"),e.id="printed",e.dir=ln.on?"rtl":"ltr",e.append(n),document.body.append(e),fl("Take it home","One small thing for real life after each good deed. The game never counts these, and never asks for proof.",t=>{let i=re("div","row"),s=re("button","main","Print"),a=re("button","quiet","Save as a page"),r=re("p","note");r.setAttribute("role","status"),s.onclick=()=>{try{window.print()}catch{}},a.onclick=async()=>{let o=`<!doctype html><html lang="${ln.on?"ar":"en"}" dir="${ln.on?"rtl":"ltr"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>JannahCraft</title><style>${gp("body","")}body{margin:24px}@media(max-width:640px){.cardsp{grid-template-columns:1fr}}@page{margin:13mm}</style><body>${n.innerHTML}</body></html>`,l=await mp("jannahcraft-cards.html",new Blob([o],{type:"text/html"}));l!==null&&(r.textContent=l?"The page is saved":"It could not be saved here.")},i.append(s,a),t.append(i,r),Kt.forEach((o,l)=>{let u=re("ul");t.append(re("h3","",o.name),u),Ga(l).forEach(c=>Fs(u,`${c.name}: ${c.home}`))})})}document.head.append(re("style","",`#printed{display:none}@media print{html,body{height:auto!important;overflow:visible!important;background:#fff!important}#game{display:none!important}${gp("#printed","#printed ")}#printed{display:block}}@page{margin:13mm}`));var Ir=0,Kf=-1,Cr=()=>{let n=Y.uid+":"+Y.pieces.size;return Cr.k!==n&&(Cr.k=n,Cr.n=[...Y.pieces.values()].filter(e=>ke[e.id].water).length),Cr.n};for(let n of["pointerdown","keydown"])addEventListener(n,()=>{Ir=performance.now(),document.querySelectorAll(".offer").forEach(e=>e.classList.remove("offer"))},!0);function gv(){let n=[1e4,2e4][K.band??2];if(!n||Kf===Ir||ls||cn!=="world"||ne?.village===void 0||performance.now()-Ir<n)return;let e=k("#panelHelp");if(!k("#panel").hidden&&!e.hidden){e.classList.add("offer");let t="Stuck? Noor can show you a step.";k("#panelMsg").textContent||(k("#panelMsg").textContent=t),li(t)}else if(!ft&&!ne.acting&&!hn.length&&!k("#hud").hidden&&k("#gate").hidden&&k("#menu").hidden)k("#hint").classList.add("offer"),Fn('Noor can help. Tap "Ask Noor".'),li('Noor can help. Tap "Ask Noor".');else return;Kf=Ir}k("#game").addEventListener("click",n=>{if(n.target.closest("button,a,input,label,#talk,#view,#pins,#printed"))return;let e=n.target.closest("p,h1,h2,h3,li,b,figcaption,legend,small,span"),t=e?.textContent.trim();t&&e.id!=="gateQ"&&ul(t)});k("#hear").onclick=n=>{n.stopPropagation(),ul([k("#line").__t,...[...document.querySelectorAll("#picks button")].map(e=>e.textContent+".")])};k("#panelHear").onclick=()=>ul([k("#panelTitle").textContent+".",k("#panelNote").textContent,k("#panelMsg").textContent].filter(Boolean));document.addEventListener("visibilitychange",()=>ve.mute());k("#view").addEventListener("pointerdown",n=>{if(cn!=="world"||!ne||ft||ne.acting||ls)return;ve.start();let e=k("#view").getBoundingClientRect(),t=n.clientX-e.left,i=n.clientY-e.top,s=null,a=46;for(let o of ne.ents.values())if(o.on&&!o.gone)for(let l of[.5,o.y*.6]){let u=Se.project(o.x,l,o.z),c=Math.hypot(u.x-t,u.y-i);c<a&&(a=c,s=o)}if(s)return ep(s);let r=Se.pick(t,i);r&&(Un=null,hn=Se.path(ne.hero.position,{x:Math.round(r.x),z:Math.round(r.z)}).cells,Se.mark={x:Math.round(r.x),z:Math.round(r.z),t:1})});var Ha={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};addEventListener("keydown",n=>{if(/INPUT|TEXTAREA/.test(n.target.tagName))return;let e=n.key.length===1?n.key.toLowerCase():n.key;if(cn==="garden"){if(uv(n,e))return n.preventDefault();Ha[e]&&Y.mode==="walk"&&(Os[e]=1,n.preventDefault());return}if(Ha[e]&&ne&&!ft&&(Os[e]=1,n.preventDefault()),(e==="e"||e==="Enter"||e===" ")&&ne&&!ft&&!k("#hud").hidden&&!n.target.closest("button,a")){n.preventDefault();let t=hd();t&&Dr(t)}e==="Escape"&&(k("#book").hidden=!0,k("#gate").hidden=!0)});addEventListener("keyup",n=>{delete Os[n.key.length===1?n.key.toLowerCase():n.key]});addEventListener("blur",()=>Os={});k("#act").onclick=()=>{let n=hd();n&&Dr(n)};var cl=new Map;function yp(n){if(ve.around?.tick(n),gv(),cn==="garden"){ve.around&&!k("#garden").hidden&&ve.around.water(Cr());let e=0,t=0;for(let i in Os)e+=Ha[i]?.[0]||0,t+=Ha[i]?.[1]||0;Y.tick(n,{x:e,z:t});return}if(ne){let e=ne.hero,t=e.position,i=null;if(!ft&&!ls){let f=0,g=0;for(let m in Os)f+=Ha[m]?.[0]||0,g+=Ha[m]?.[1]||0;let y=3.7*n;if(f||g){hn=[],Un=null;let m=Math.hypot(f,g),p=t.x+f/m*y,w=t.z+g/m*y,v=(b,A)=>[-.22,.22].every(C=>[-.22,.22].every(T=>Se.free(Math.round(b+C),Math.round(A+T))));v(p,t.z)&&(t.x=p),v(t.x,w)&&(t.z=w),i=[f,g]}else if(hn.length){let m=hn[0],p=Math.hypot(m.x-t.x,m.z-t.z);if(p<=y?(t.x=m.x,t.z=m.z,hn.shift()):(t.x+=(m.x-t.x)/p*y,t.z+=(m.z-t.z)/p*y),i=p>.001?[m.x-t.x,m.z-t.z]:null,!hn.length&&Un){let w=Un;Un=null,Wa(w)<=w.r+.75&&Dr(w)}}}if(i&&(i[0]||i[1])){let f=Math.atan2(i[0],i[1])-e.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),e.rotation.y+=f*Math.min(1,n*12),ed+=n,ed>.3&&(ed=0,ve.step())}gr(e,n,i?1:0);let s=ne.noor,a=s.userData.at||{x:t.x-.75,z:t.z-.35,y:1.35},r=Se.t,o=Math.min(1,n*3);s.position.x+=(a.x-s.position.x)*o,s.position.z+=(a.z-s.position.z)*o,s.position.y=a.y+Math.sin(r*2.1)*.1,s.userData.wings.forEach((f,g)=>f.rotation.z=(g?-1:1)*(Math.sin(r*13)*.35-.1));for(let f of ne.ents.values())if(f.folk&&!f.gone){let g=0;if(f.route){let y=f.route[0],m=f.mesh.position,p=Math.hypot(y.x-m.x,y.z-m.z),w=f.speed*n;g=1,p<=w?(m.x=y.x,m.z=y.z,f.route.shift(),f.route.length||(f.route=null,f.arrived?.())):(m.x+=(y.x-m.x)/p*w,m.z+=(y.z-m.z)/p*w,f.mesh.rotation.y=Math.atan2(y.x-m.x,y.z-m.z))}gr(f.mesh,n,g)}dl=dl.filter(f=>!ft&&!ne.acting&&f.f()?(f.ok(),!1):!0);let l=!ft&&!ne.acting&&!ls&&hd(),u=k("#act");if(u.hidden=!l,l){let f=`${l.act}${l.name?`: ${l.name}`:""}`;u._s!==f&&(u._s=f,u.textContent=f)}let c=k("#pins"),d=!k("#hud").hidden&&!ft,h=new Set;if(d)for(let f of ne.ents.values()){if(!f.on||f.gone||f.quiet)continue;let g=Wa(f),y=f.id===ne.want;if(g>Se.radiusNow+1.2&&!y)continue;let m=Se.project(f.x,f.y,f.z);if(!m.on)continue;let p=cl.get(f.id);p||(p=re("div","pin"),p._s=f.name||"",p.append(re("i"),re("b","",p._s)),c.append(p),cl.set(f.id,p)),p.className=`pin${y?" want":""}${g<3||y?" near":""}`,p.style.transform=`translate(${m.x}px,${m.y}px)`,p._s!==(f.name||"")&&(p._s=f.name||"",p.lastChild.textContent=p._s),h.add(f.id)}for(let[f,g]of cl)h.has(f)||(g.remove(),cl.delete(f))}Se.tick(n)}var Zf=0,wp=n=>{let e=Math.min(.05,(n-Zf)/1e3||.016);Zf=n,requestAnimationFrame(wp),ls||yp(e)},fd=()=>{let n=k("#game").getBoundingClientRect();Se.resize(Math.max(1,n.width),Math.max(1,n.height)),Y?.resize(Math.max(1,n.width),Math.max(1,n.height))};new ResizeObserver(fd).observe(k("#game"));fd();{let n=k("#stars"),e=n.getContext("2d");n.width=1400,n.height=700;for(let t=0;t<260;t++){e.globalAlpha=.25+Math.random()*.75,e.fillStyle=Math.random()>.8?"#ffe2a8":"#fff";let i=Math.random()**3*1.7+.5;e.beginPath(),e.arc(Math.random()*1400,Math.random()**1.5*700,i,0,7),e.fill()}}try{window.NoorBridge?.onMessage((n,e)=>{n==="pause"&&(ls=!!e,k("#rest").hidden=!e,e&&(Pi(),At()),ve.mute())})}catch{}Y=new ol(Se.r);fd();var Qf=n=>{Qw(n?.S),Ir=performance.now(),Di(!0),requestAnimationFrame(wp),k("#boot").remove()};try{window.claude?.hot?.snapshot(()=>({S:K}))}catch{}window.claude?.hot?.ready?window.claude.hot.ready(Qf):Qf(window.claude?.hot?.data);window.__pol={get G(){return ne},get S(){return K},set S(n){K=n},W:Se,get garden(){return Y},BUILDS:Oa,sample:Yc,view:()=>cn,village:kr,openGarden:ci,title:Di,road:Ur,DEEDS:is,PLACES:Kt,PIECES:jo,act:n=>Dr(ne.ents.get(n)),go:n=>ep(ne.ents.get(n)),get busyWalk(){return hn.length>0},level:nd,I:ln,A:ve,night:ud,map:Nr,step:yp,get busy(){return ft}};})();
