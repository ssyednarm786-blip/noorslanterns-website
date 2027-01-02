(()=>{var Sp=0,Td=1,Ap=2;var Fu=1,vc=2,vi=3,Xi=0,pn=1,bi=2,Gi=0,ra=1,da=2,Sd=3,Ad=4,Ep=5,bs=100,kp=101,Cp=102,Ip=103,Rp=104,Pp=200,Lp=201,Dp=202,Np=203,Jl=204,jl=205,Up=206,Fp=207,Bp=208,Op=209,Hp=210,zp=211,Vp=212,Wp=213,Gp=214,eh=0,th=1,nh=2,ua=3,ih=4,sh=5,ah=6,oh=7,bc=0,qp=1,Yp=2,qi=0,Xp=1,$p=2,Zp=3,Kp=4,Qp=5,Jp=6,jp=7;var Bu=300,fa=301,pa=302,rh=303,lh=304,Yr=306,hh=1e3,_s=1001,ch=1002,xn=1003,em=1004;var Vo=1005;var jn=1006,wl=1007;var Ms=1008;var Ti=1009,Ou=1010,Hu=1011,ho=1012,xc=1013,Ts=1014,ei=1015,mo=1016,_c=1017,Mc=1018,ma=1020,zu=35902,Vu=1021,Wu=1022,Gn=1023,Gu=1024,qu=1025,la=1026,ga=1027,Tc=1028,Sc=1029,Yu=1030,Ac=1031;var Ec=1033,xr=33776,_r=33777,Mr=33778,Tr=33779,dh=35840,uh=35841,fh=35842,ph=35843,mh=36196,gh=37492,yh=37496,wh=37808,vh=37809,bh=37810,xh=37811,_h=37812,Mh=37813,Th=37814,Sh=37815,Ah=37816,Eh=37817,kh=37818,Ch=37819,Ih=37820,Rh=37821,Sr=36492,Ph=36494,Lh=36495,Xu=36283,Dh=36284,Nh=36285,Uh=36286;var Er=2300,Fh=2301,vl=2302,Ed=2400,kd=2401,Cd=2402;var tm=3200,nm=3201;var $u=0,im=1,Wi="",un="srgb",ka="srgb-linear",Xr="linear",pt="srgb";var zs=7680;var Id=519,sm=512,am=513,om=514,Zu=515,rm=516,lm=517,hm=518,cm=519,Bh=35044;var Rd="300 es",_i=2e3,kr=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ar=Math.PI/180,Oh=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function fn(n,e,t){return Math.max(e,Math.min(t,n))}function dm(n,e){return(n%e+e)%e}function bl(n,e,t){return(1-t)*n+t*e}function Jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ze=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*i-o*s+e.x,this.y=a*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class n{constructor(e,t,i,s,a,o,r,l,u){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,o,r,l,u)}set(e,t,i,s,a,o,r,l,u){let d=this.elements;return d[0]=e,d[1]=s,d[2]=r,d[3]=t,d[4]=a,d[5]=l,d[6]=i,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,o=i[0],r=i[3],l=i[6],u=i[1],d=i[4],c=i[7],h=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],w=s[1],b=s[4],v=s[7],E=s[2],k=s[5],S=s[8];return a[0]=o*y+r*w+l*E,a[3]=o*m+r*b+l*k,a[6]=o*p+r*v+l*S,a[1]=u*y+d*w+c*E,a[4]=u*m+d*b+c*k,a[7]=u*p+d*v+c*S,a[2]=h*y+f*w+g*E,a[5]=h*m+f*b+g*k,a[8]=h*p+f*v+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],u=e[7],d=e[8];return t*o*d-t*r*u-i*a*d+i*r*l+s*a*u-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],u=e[7],d=e[8],c=d*o-r*u,h=r*l-d*a,f=u*a-o*l,g=t*c+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=c*y,e[1]=(s*u-d*i)*y,e[2]=(r*i-s*o)*y,e[3]=h*y,e[4]=(d*t-s*l)*y,e[5]=(s*a-r*t)*y,e[6]=f*y,e[7]=(i*l-u*t)*y,e[8]=(o*t-i*a)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,o,r){let l=Math.cos(a),u=Math.sin(a);return this.set(i*l,i*u,-i*(l*o+u*r)+o+e,-s*u,s*l,-s*(-u*o+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(xl.makeScale(e,t)),this}rotate(e){return this.premultiply(xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xl=new qe;function Ku(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function um(){let n=Cr("canvas");return n.style.display="block",n}var Pd={};function oo(n){n in Pd||(Pd[n]=!0,console.warn(n))}function fm(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function pm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function mm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(n.r=ha(n.r),n.g=ha(n.g),n.b=ha(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wi?Xr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ha(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ld=[.64,.33,.3,.6,.15,.06],Dd=[.2126,.7152,.0722],Nd=[.3127,.329],Ud=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[ka]:{primaries:Ld,whitePoint:Nd,transfer:Xr,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:Dd,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:Ld,whitePoint:Nd,transfer:pt,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:Dd,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});var Vs,Hh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vs===void 0&&(Vs=Cr("canvas")),Vs.width=e.width,Vs.height=e.height;let i=Vs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Mi(a[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gm=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(_l(s[o].image)):a.push(_l(s[o]))}else a=_l(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function _l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ym=0,mn=class n extends $i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_s,s=_s,a=jn,o=Ms,r=Gn,l=Ti,u=n.DEFAULT_ANISOTROPY,d=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Yi(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hh:e.x=e.x-Math.floor(e.x);break;case _s:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hh:e.y=e.y-Math.floor(e.y);break;case _s:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Bu;mn.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,u=l[0],d=l[4],c=l[8],h=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(c-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(c+y)<.1&&Math.abs(g+m)<.1&&Math.abs(u+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(u+1)/2,v=(f+1)/2,E=(p+1)/2,k=(d+h)/4,S=(c+y)/4,C=(g+m)/4;return b>v&&b>E?b<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(b),s=k/i,a=S/i):v>E?v<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(v),i=k/s,a=C/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=S/a,s=C/a),this.set(i,s,a,t),this}let w=Math.sqrt((m-g)*(m-g)+(c-y)*(c-y)+(h-d)*(h-d));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(c-y)/w,this.z=(h-d)/w,this.w=Math.acos((u+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zh=class extends $i{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let a=new mn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ir(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends zh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rr=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vh=class extends mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,o,r){let l=i[s+0],u=i[s+1],d=i[s+2],c=i[s+3],h=a[o+0],f=a[o+1],g=a[o+2],y=a[o+3];if(r===0){e[t+0]=l,e[t+1]=u,e[t+2]=d,e[t+3]=c;return}if(r===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(c!==y||l!==h||u!==f||d!==g){let m=1-r,p=l*h+u*f+d*g+c*y,w=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),k=Math.atan2(E,p*w);m=Math.sin(m*k)/E,r=Math.sin(r*k)/E}let v=r*w;if(l=l*m+h*v,u=u*m+f*v,d=d*m+g*v,c=c*m+y*v,m===1-r){let E=1/Math.sqrt(l*l+u*u+d*d+c*c);l*=E,u*=E,d*=E,c*=E}}e[t]=l,e[t+1]=u,e[t+2]=d,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,s,a,o){let r=i[s],l=i[s+1],u=i[s+2],d=i[s+3],c=a[o],h=a[o+1],f=a[o+2],g=a[o+3];return e[t]=r*g+d*c+l*f-u*h,e[t+1]=l*g+d*h+u*c-r*f,e[t+2]=u*g+d*f+r*h-l*c,e[t+3]=d*g-r*c-l*h-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,o=e._order,r=Math.cos,l=Math.sin,u=r(i/2),d=r(s/2),c=r(a/2),h=l(i/2),f=l(s/2),g=l(a/2);switch(o){case"XYZ":this._x=h*d*c+u*f*g,this._y=u*f*c-h*d*g,this._z=u*d*g+h*f*c,this._w=u*d*c-h*f*g;break;case"YXZ":this._x=h*d*c+u*f*g,this._y=u*f*c-h*d*g,this._z=u*d*g-h*f*c,this._w=u*d*c+h*f*g;break;case"ZXY":this._x=h*d*c-u*f*g,this._y=u*f*c+h*d*g,this._z=u*d*g+h*f*c,this._w=u*d*c-h*f*g;break;case"ZYX":this._x=h*d*c-u*f*g,this._y=u*f*c+h*d*g,this._z=u*d*g-h*f*c,this._w=u*d*c+h*f*g;break;case"YZX":this._x=h*d*c+u*f*g,this._y=u*f*c+h*d*g,this._z=u*d*g-h*f*c,this._w=u*d*c-h*f*g;break;case"XZY":this._x=h*d*c-u*f*g,this._y=u*f*c-h*d*g,this._z=u*d*g+h*f*c,this._w=u*d*c+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],o=t[1],r=t[5],l=t[9],u=t[2],d=t[6],c=t[10],h=i+r+c;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(a-u)*f,this._z=(o-s)*f}else if(i>r&&i>c){let f=2*Math.sqrt(1+i-r-c);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(a+u)/f}else if(r>c){let f=2*Math.sqrt(1+r-i-c);this._w=(a-u)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+c-i-r);this._w=(o-s)/f,this._x=(a+u)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,o=e._w,r=t._x,l=t._y,u=t._z,d=t._w;return this._x=i*d+o*r+s*u-a*l,this._y=s*d+o*l+a*r-i*u,this._z=a*d+o*u+i*l-s*r,this._w=o*d-i*r-s*l-a*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,a=this._z,o=this._w,r=o*e._w+i*e._x+s*e._y+a*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=o,this._x=i,this._y=s,this._z=a,this;let l=1-r*r;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let u=Math.sqrt(l),d=Math.atan2(u,r),c=Math.sin((1-t)*d)/u,h=Math.sin(t*d)/u;return this._w=o*c+this._w*h,this._x=i*c+this._x*h,this._y=s*c+this._y*h,this._z=a*c+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,o=e.y,r=e.z,l=e.w,u=2*(o*s-r*i),d=2*(r*t-a*s),c=2*(a*i-o*t);return this.x=t+l*u+o*c-r*d,this.y=i+l*d+r*u-a*c,this.z=s+l*c+a*d-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,o=t.x,r=t.y,l=t.z;return this.x=s*l-a*r,this.y=a*o-i*l,this.z=i*r-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ml.copy(this).projectOnVector(e),this.sub(Ml)}reflect(e){return this.sub(Ml.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(fn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ml=new D,Bd=new Zi,qn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(a,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wo.copy(i.boundingBox)),Wo.applyMatrix4(e.matrixWorld),this.union(Wo)}let s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Za),Go.subVectors(this.max,Za),Ws.subVectors(e.a,Za),Gs.subVectors(e.b,Za),qs.subVectors(e.c,Za),Fi.subVectors(Gs,Ws),Bi.subVectors(qs,Gs),fs.subVectors(Ws,qs);let t=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-fs.z,fs.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,fs.z,0,-fs.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-fs.y,fs.x,0];return!Tl(t,Ws,Gs,qs,Go)||(t=[1,0,0,0,1,0,0,0,1],!Tl(t,Ws,Gs,qs,Go))?!1:(qo.crossVectors(Fi,Bi),t=[qo.x,qo.y,qo.z],Tl(t,Ws,Gs,qs,Go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new D,new D,new D,new D,new D,new D,new D,new D],Hn=new D,Wo=new qn,Ws=new D,Gs=new D,qs=new D,Fi=new D,Bi=new D,fs=new D,Za=new D,Go=new D,qo=new D,ps=new D;function Tl(n,e,t,i,s){for(let a=0,o=n.length-3;a<=o;a+=3){ps.fromArray(n,a);let r=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),u=t.dot(ps),d=i.dot(ps);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>r)return!1}return!0}var wm=new qn,Ka=new D,Sl=new D,Ai=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wm.setFromPoints(e).getCenter(i);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ka.subVectors(e,this.center);let t=Ka.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ka,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ka.copy(e.center).add(Sl)),this.expandByPoint(Ka.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new D,Al=new D,Yo=new D,Oi=new D,El=new D,Xo=new D,kl=new D,ya=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Al.copy(e).add(t).multiplyScalar(.5),Yo.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Al);let a=e.distanceTo(t)*.5,o=-this.direction.dot(Yo),r=Oi.dot(this.direction),l=-Oi.dot(Yo),u=Oi.lengthSq(),d=Math.abs(1-o*o),c,h,f,g;if(d>0)if(c=o*l-r,h=o*r-l,g=a*d,c>=0)if(h>=-g)if(h<=g){let y=1/d;c*=y,h*=y,f=c*(c+o*h+2*r)+h*(o*c+h+2*l)+u}else h=a,c=Math.max(0,-(o*h+r)),f=-c*c+h*(h+2*l)+u;else h=-a,c=Math.max(0,-(o*h+r)),f=-c*c+h*(h+2*l)+u;else h<=-g?(c=Math.max(0,-(-o*a+r)),h=c>0?-a:Math.min(Math.max(-a,-l),a),f=-c*c+h*(h+2*l)+u):h<=g?(c=0,h=Math.min(Math.max(-a,-l),a),f=h*(h+2*l)+u):(c=Math.max(0,-(o*a+r)),h=c>0?a:Math.min(Math.max(-a,-l),a),f=-c*c+h*(h+2*l)+u);else h=o>0?-a:a,c=Math.max(0,-(o*h+r)),f=-c*c+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Al).addScaledVector(Yo,h),f}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let i=mi.dot(this.direction),s=mi.dot(mi)-i*i,a=e.radius*e.radius;if(s>a)return null;let o=Math.sqrt(a-s),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,o,r,l,u=1/this.direction.x,d=1/this.direction.y,c=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),d>=0?(a=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),i>o||a>s||((a>i||isNaN(i))&&(i=a),(o<s||isNaN(s))&&(s=o),c>=0?(r=(e.min.z-h.z)*c,l=(e.max.z-h.z)*c):(r=(e.max.z-h.z)*c,l=(e.min.z-h.z)*c),i>l||r>s)||((r>i||i!==i)&&(i=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,i,s,a){El.subVectors(t,e),Xo.subVectors(i,e),kl.crossVectors(El,Xo);let o=this.direction.dot(kl),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let l=r*this.direction.dot(Xo.crossVectors(Oi,Xo));if(l<0)return null;let u=r*this.direction.dot(El.cross(Oi));if(u<0||l+u>o)return null;let d=-r*Oi.dot(kl);return d<0?null:this.at(d/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class n{constructor(e,t,i,s,a,o,r,l,u,d,c,h,f,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,o,r,l,u,d,c,h,f,g,y,m)}set(e,t,i,s,a,o,r,l,u,d,c,h,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=a,p[5]=o,p[9]=r,p[13]=l,p[2]=u,p[6]=d,p[10]=c,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),a=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(s),u=Math.sin(s),d=Math.cos(a),c=Math.sin(a);if(e.order==="XYZ"){let h=o*d,f=o*c,g=r*d,y=r*c;t[0]=l*d,t[4]=-l*c,t[8]=u,t[1]=f+g*u,t[5]=h-y*u,t[9]=-r*l,t[2]=y-h*u,t[6]=g+f*u,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,f=l*c,g=u*d,y=u*c;t[0]=h+y*r,t[4]=g*r-f,t[8]=o*u,t[1]=o*c,t[5]=o*d,t[9]=-r,t[2]=f*r-g,t[6]=y+h*r,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,f=l*c,g=u*d,y=u*c;t[0]=h-y*r,t[4]=-o*c,t[8]=g+f*r,t[1]=f+g*r,t[5]=o*d,t[9]=y-h*r,t[2]=-o*u,t[6]=r,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,f=o*c,g=r*d,y=r*c;t[0]=l*d,t[4]=g*u-f,t[8]=h*u+y,t[1]=l*c,t[5]=y*u+h,t[9]=f*u-g,t[2]=-u,t[6]=r*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*u,g=r*l,y=r*u;t[0]=l*d,t[4]=y-h*c,t[8]=g*c+f,t[1]=c,t[5]=o*d,t[9]=-r*d,t[2]=-u*d,t[6]=f*c+g,t[10]=h-y*c}else if(e.order==="XZY"){let h=o*l,f=o*u,g=r*l,y=r*u;t[0]=l*d,t[4]=-c,t[8]=u*d,t[1]=h*c+y,t[5]=o*d,t[9]=f*c-g,t[2]=g*c-f,t[6]=r*d,t[10]=y*c+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,bm)}lookAt(e,t,i){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Hi.crossVectors(i,vn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Hi.crossVectors(i,vn)),Hi.normalize(),$o.crossVectors(vn,Hi),s[0]=Hi.x,s[4]=$o.x,s[8]=vn.x,s[1]=Hi.y,s[5]=$o.y,s[9]=vn.y,s[2]=Hi.z,s[6]=$o.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,o=i[0],r=i[4],l=i[8],u=i[12],d=i[1],c=i[5],h=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],w=i[3],b=i[7],v=i[11],E=i[15],k=s[0],S=s[4],C=s[8],x=s[12],M=s[1],P=s[5],V=s[9],O=s[13],Y=s[2],j=s[6],$=s[10],se=s[14],q=s[3],ue=s[7],be=s[11],Pe=s[15];return a[0]=o*k+r*M+l*Y+u*q,a[4]=o*S+r*P+l*j+u*ue,a[8]=o*C+r*V+l*$+u*be,a[12]=o*x+r*O+l*se+u*Pe,a[1]=d*k+c*M+h*Y+f*q,a[5]=d*S+c*P+h*j+f*ue,a[9]=d*C+c*V+h*$+f*be,a[13]=d*x+c*O+h*se+f*Pe,a[2]=g*k+y*M+m*Y+p*q,a[6]=g*S+y*P+m*j+p*ue,a[10]=g*C+y*V+m*$+p*be,a[14]=g*x+y*O+m*se+p*Pe,a[3]=w*k+b*M+v*Y+E*q,a[7]=w*S+b*P+v*j+E*ue,a[11]=w*C+b*V+v*$+E*be,a[15]=w*x+b*O+v*se+E*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],o=e[1],r=e[5],l=e[9],u=e[13],d=e[2],c=e[6],h=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+a*l*c-s*u*c-a*r*h+i*u*h+s*r*f-i*l*f)+y*(+t*l*f-t*u*h+a*o*h-s*o*f+s*u*d-a*l*d)+m*(+t*u*c-t*r*f-a*o*c+i*o*f+a*r*d-i*u*d)+p*(-s*r*d-t*l*c+t*r*h+s*o*c-i*o*h+i*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],o=e[4],r=e[5],l=e[6],u=e[7],d=e[8],c=e[9],h=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],w=c*m*u-y*h*u+y*l*f-r*m*f-c*l*p+r*h*p,b=g*h*u-d*m*u-g*l*f+o*m*f+d*l*p-o*h*p,v=d*y*u-g*c*u+g*r*f-o*y*f-d*r*p+o*c*p,E=g*c*l-d*y*l-g*r*h+o*y*h+d*r*m-o*c*m,k=t*w+i*b+s*v+a*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/k;return e[0]=w*S,e[1]=(y*h*a-c*m*a-y*s*f+i*m*f+c*s*p-i*h*p)*S,e[2]=(r*m*a-y*l*a+y*s*u-i*m*u-r*s*p+i*l*p)*S,e[3]=(c*l*a-r*h*a-c*s*u+i*h*u+r*s*f-i*l*f)*S,e[4]=b*S,e[5]=(d*m*a-g*h*a+g*s*f-t*m*f-d*s*p+t*h*p)*S,e[6]=(g*l*a-o*m*a-g*s*u+t*m*u+o*s*p-t*l*p)*S,e[7]=(o*h*a-d*l*a+d*s*u-t*h*u-o*s*f+t*l*f)*S,e[8]=v*S,e[9]=(g*c*a-d*y*a-g*i*f+t*y*f+d*i*p-t*c*p)*S,e[10]=(o*y*a-g*r*a+g*i*u-t*y*u-o*i*p+t*r*p)*S,e[11]=(d*r*a-o*c*a-d*i*u+t*c*u+o*i*f-t*r*f)*S,e[12]=E*S,e[13]=(d*y*s-g*c*s+g*i*h-t*y*h-d*i*m+t*c*m)*S,e[14]=(g*r*s-o*y*s-g*i*l+t*y*l+o*i*m-t*r*m)*S,e[15]=(o*c*s-d*r*s+d*i*l-t*c*l-o*i*h+t*r*h)*S,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,o=e.x,r=e.y,l=e.z,u=a*o,d=a*r;return this.set(u*o+i,u*r-s*l,u*l+s*r,0,u*r+s*l,d*r+i,d*l-s*o,0,u*l-s*r,d*l+s*o,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,o){return this.set(1,i,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,o=t._y,r=t._z,l=t._w,u=a+a,d=o+o,c=r+r,h=a*u,f=a*d,g=a*c,y=o*d,m=o*c,p=r*c,w=l*u,b=l*d,v=l*c,E=i.x,k=i.y,S=i.z;return s[0]=(1-(y+p))*E,s[1]=(f+v)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(f-v)*k,s[5]=(1-(h+p))*k,s[6]=(m+w)*k,s[7]=0,s[8]=(g+b)*S,s[9]=(m-w)*S,s[10]=(1-(h+y))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),r=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);let u=1/a,d=1/o,c=1/r;return zn.elements[0]*=u,zn.elements[1]*=u,zn.elements[2]*=u,zn.elements[4]*=d,zn.elements[5]*=d,zn.elements[6]*=d,zn.elements[8]*=c,zn.elements[9]*=c,zn.elements[10]*=c,t.setFromRotationMatrix(zn),i.x=a,i.y=o,i.z=r,this}makePerspective(e,t,i,s,a,o,r=_i){let l=this.elements,u=2*a/(t-e),d=2*a/(i-s),c=(t+e)/(t-e),h=(i+s)/(i-s),f,g;if(r===_i)f=-(o+a)/(o-a),g=-2*o*a/(o-a);else if(r===kr)f=-o/(o-a),g=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=u,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,o,r=_i){let l=this.elements,u=1/(t-e),d=1/(i-s),c=1/(o-a),h=(t+e)*u,f=(i+s)*d,g,y;if(r===_i)g=(o+a)*c,y=-2*c;else if(r===kr)g=a*c,y=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new D,zn=new ut,vm=new D(0,0,0),bm=new D(1,1,1),Hi=new D,$o=new D,vn=new D,Od=new ut,Hd=new Zi,ti=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],o=s[4],r=s[8],l=s[1],u=s[5],d=s[9],c=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(fn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-c,a),this._z=0);break;case"ZXY":this._x=Math.asin(fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-fn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-c,a)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Od.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Od,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xm=0,zd=new D,Xs=new Zi,gi=new ut,Zo=new D,Qa=new D,_m=new D,Mm=new Zi,Vd=new D(1,0,0),Wd=new D(0,1,0),Gd=new D(0,0,1),qd={type:"added"},Tm={type:"removed"},$s={type:"childadded",child:null},Cl={type:"childremoved",child:null},It=class n extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ti,i=new Zi,s=new D(1,1,1);function a(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Wd,e)}rotateZ(e){return this.rotateOnAxis(Gd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Wd,e)}translateZ(e){return this.translateOnAxis(Gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zo.copy(e):Zo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Qa,Zo,this.up):gi.lookAt(Zo,Qa,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(gi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qd),$s.child=e,this.dispatchEvent($s),$s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tm),Cl.child=e,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qd),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let l=r.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){let c=l[u];a(e.shapes,c)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let l=0,u=this.material.length;l<u;l++)r.push(a(e.materials,this.material[l]));s.material=r}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let l=this.animations[r];s.animations.push(a(e.animations,l))}}if(t){let r=o(e.geometries),l=o(e.materials),u=o(e.textures),d=o(e.images),c=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),c.length>0&&(i.shapes=c),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(r){let l=[];for(let u in r){let d=r[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};It.DEFAULT_UP=new D(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new D,yi=new D,Il=new D,wi=new D,Zs=new D,Ks=new D,Yd=new D,Rl=new D,Pl=new D,Ll=new D,Dl=new gt,Nl=new gt,Ul=new gt,xi=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Vn.subVectors(e,t),s.cross(Vn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Vn.subVectors(s,t),yi.subVectors(i,t),Il.subVectors(e,t);let o=Vn.dot(Vn),r=Vn.dot(yi),l=Vn.dot(Il),u=yi.dot(yi),d=yi.dot(Il),c=o*u-r*r;if(c===0)return a.set(0,0,0),null;let h=1/c,f=(u*l-r*d)*h,g=(o*d-r*l)*h;return a.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,s,a,o,r,l){return this.getBarycoord(e,t,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(r,wi.z),l)}static getInterpolatedAttribute(e,t,i,s,a,o){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(e,t),Nl.fromBufferAttribute(e,i),Ul.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dl,a.x),o.addScaledVector(Nl,a.y),o.addScaledVector(Ul,a.z),o}static isFrontFacing(e,t,i,s){return Vn.subVectors(i,t),yi.subVectors(e,t),Vn.cross(yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Vn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,o,r;Zs.subVectors(s,i),Ks.subVectors(a,i),Rl.subVectors(e,i);let l=Zs.dot(Rl),u=Ks.dot(Rl);if(l<=0&&u<=0)return t.copy(i);Pl.subVectors(e,s);let d=Zs.dot(Pl),c=Ks.dot(Pl);if(d>=0&&c<=d)return t.copy(s);let h=l*c-d*u;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(i).addScaledVector(Zs,o);Ll.subVectors(e,a);let f=Zs.dot(Ll),g=Ks.dot(Ll);if(g>=0&&f<=g)return t.copy(a);let y=f*u-l*g;if(y<=0&&u>=0&&g<=0)return r=u/(u-g),t.copy(i).addScaledVector(Ks,r);let m=d*g-f*c;if(m<=0&&c-d>=0&&f-g>=0)return Yd.subVectors(a,s),r=(c-d)/(c-d+(f-g)),t.copy(s).addScaledVector(Yd,r);let p=1/(m+y+h);return o=y*p,r=h*p,t.copy(i).addScaledVector(Zs,o).addScaledVector(Ks,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=dm(e,1),t=fn(t,0,1),i=fn(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,o=2*i-a;this.r=Fl(o,a,e+1/3),this.g=Fl(o,a,e),this.b=Fl(o,a,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=un){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=Qu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return st.fromWorkingColorSpace(Jt.copy(this),e),Math.round(fn(Jt.r*255,0,255))*65536+Math.round(fn(Jt.g*255,0,255))*256+Math.round(fn(Jt.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Jt.copy(this),t);let i=Jt.r,s=Jt.g,a=Jt.b,o=Math.max(i,s,a),r=Math.min(i,s,a),l,u,d=(r+o)/2;if(r===o)l=0,u=0;else{let c=o-r;switch(u=d<=.5?c/(o+r):c/(2-o-r),o){case i:l=(s-a)/c+(s<a?6:0);break;case s:l=(a-i)/c+2;break;case a:l=(i-s)/c+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=un){st.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,s=Jt.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Ko);let i=bl(zi.h,Ko.h,t),s=bl(zi.s,Ko.s,t),a=bl(zi.l,Ko.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Le;Le.NAMES=Qu;var Sm=0,ni=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Yi(),this.name="",this.blending=ra,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=jl,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zs,this.stencilZFail=zs,this.stencilZPass=zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ra&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jl&&(i.blendSrc=this.blendSrc),this.blendDst!==jl&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ua&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Id&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let o=[];for(let r in a){let l=a[r];delete l.metadata,o.push(l)}return o}if(t){let a=s(e.textures),o=s(e.images);a.length>0&&(i.textures=a),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Pn=class extends ni{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new D,Qo=new ze,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Bh,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix3(e),this.setXY(t,Qo.x,Qo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),a=mt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bh&&(e.usage=this.usage),e}};var Pr=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Rn=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Am=0,In=new ut,Bl=new It,Qs=new D,bn=new qn,Ja=new qn,Vt=new D,an=class n extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ku(e)?Lr:Pr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,i){return In.makeTranslation(e,t,i),this.applyMatrix4(In),this}scale(e,t,i){return In.makeScale(e,t,i),this.applyMatrix4(In),this}lookAt(e){return Bl.lookAt(e),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rn(i,3))}else{for(let i=0,s=t.count;i<s;i++){let a=e[i];t.setXYZ(i,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];bn.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){let r=t[a];Ja.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(bn.min,Ja.min),bn.expandByPoint(Vt),Vt.addVectors(bn.max,Ja.max),bn.expandByPoint(Vt)):(bn.expandByPoint(Ja.min),bn.expandByPoint(Ja.max))}bn.getCenter(i);let s=0;for(let a=0,o=e.count;a<o;a++)Vt.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let a=0,o=t.length;a<o;a++){let r=t[a],l=this.morphTargetsRelative;for(let u=0,d=r.count;u<d;u++)Vt.fromBufferAttribute(r,u),l&&(Qs.fromBufferAttribute(e,u),Vt.add(Qs)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),r=[],l=[];for(let C=0;C<i.count;C++)r[C]=new D,l[C]=new D;let u=new D,d=new D,c=new D,h=new ze,f=new ze,g=new ze,y=new D,m=new D;function p(C,x,M){u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,x),c.fromBufferAttribute(i,M),h.fromBufferAttribute(a,C),f.fromBufferAttribute(a,x),g.fromBufferAttribute(a,M),d.sub(u),c.sub(u),f.sub(h),g.sub(h);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(y.copy(d).multiplyScalar(g.y).addScaledVector(c,-f.y).multiplyScalar(P),m.copy(c).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(P),r[C].add(y),r[x].add(y),r[M].add(y),l[C].add(m),l[x].add(m),l[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,x=w.length;C<x;++C){let M=w[C],P=M.start,V=M.count;for(let O=P,Y=P+V;O<Y;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let b=new D,v=new D,E=new D,k=new D;function S(C){E.fromBufferAttribute(s,C),k.copy(E);let x=r[C];b.copy(x),b.sub(E.multiplyScalar(E.dot(x))).normalize(),v.crossVectors(k,x);let P=v.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,P)}for(let C=0,x=w.length;C<x;++C){let M=w[C],P=M.start,V=M.count;for(let O=P,Y=P+V;O<Y;O+=3)S(e.getX(O+0)),S(e.getX(O+1)),S(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new D,a=new D,o=new D,r=new D,l=new D,u=new D,d=new D,c=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),d.subVectors(o,a),c.subVectors(s,a),d.cross(c),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,m),r.add(d),l.add(d),u.add(d),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,u.x,u.y,u.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,a),c.subVectors(s,a),d.cross(c),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(r,l){let u=r.array,d=r.itemSize,c=r.normalized,h=new u.constructor(l.length*d),f=0,g=0;for(let y=0,m=l.length;y<m;y++){r.isInterleavedBufferAttribute?f=l[y]*r.data.stride+r.offset:f=l[y]*d;for(let p=0;p<d;p++)h[g++]=u[f++]}return new qt(h,d,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let r in s){let l=s[r],u=e(l,i);t.setAttribute(r,u)}let a=this.morphAttributes;for(let r in a){let l=[],u=a[r];for(let d=0,c=u.length;d<c;d++){let h=u[d],f=e(h,i);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let r=0,l=o.length;r<l;r++){let u=o[r];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],d=[];for(let c=0,h=u.length;c<h;c++){let f=u[c];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(t))}let a=e.morphAttributes;for(let u in a){let d=[],c=a[u];for(let h=0,f=c.length;h<f;h++)d.push(c[h].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let u=0,d=o.length;u<d;u++){let c=o[u];this.addGroup(c.start,c.count,c.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xd=new ut,ms=new ya,Jo=new Ai,$d=new D,jo=new D,er=new D,tr=new D,Ol=new D,nr=new D,Zd=new D,ir=new D,Gt=class extends It{constructor(e=new an,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let r=this.morphTargetInfluences;if(a&&r){nr.set(0,0,0);for(let l=0,u=a.length;l<u;l++){let d=r[l],c=a[l];d!==0&&(Ol.fromBufferAttribute(c,e),o?nr.addScaledVector(Ol,d):nr.addScaledVector(Ol.sub(t),d))}t.add(nr)}return t}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jo.copy(i.boundingSphere),Jo.applyMatrix4(a),ms.copy(e.ray).recast(e.near),!(Jo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Jo,$d)===null||ms.origin.distanceToSquared($d)>(e.far-e.near)**2))&&(Xd.copy(a).invert(),ms.copy(e.ray).applyMatrix4(Xd),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,c=a.attributes.normal,h=a.groups,f=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,E=b;v<E;v+=3){let k=r.getX(v),S=r.getX(v+1),C=r.getX(v+2);s=sr(this,p,e,i,u,d,c,k,S,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(r.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let w=r.getX(m),b=r.getX(m+1),v=r.getX(m+2);s=sr(this,o,e,i,u,d,c,w,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=o[m.materialIndex],w=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=w,E=b;v<E;v+=3){let k=v,S=v+1,C=v+2;s=sr(this,p,e,i,u,d,c,k,S,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let w=m,b=m+1,v=m+2;s=sr(this,o,e,i,u,d,c,w,b,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Em(n,e,t,i,s,a,o,r){let l;if(e.side===pn?l=i.intersectTriangle(o,a,s,!0,r):l=i.intersectTriangle(s,a,o,e.side===Xi,r),l===null)return null;ir.copy(r),ir.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(ir);return u<t.near||u>t.far?null:{distance:u,point:ir.clone(),object:n}}function sr(n,e,t,i,s,a,o,r,l,u){n.getVertexPosition(r,jo),n.getVertexPosition(l,er),n.getVertexPosition(u,tr);let d=Em(n,e,t,i,jo,er,tr,Zd);if(d){let c=new D;xi.getBarycoord(Zd,jo,er,tr,c),s&&(d.uv=xi.getInterpolatedAttribute(s,r,l,u,c,new ze)),a&&(d.uv1=xi.getInterpolatedAttribute(a,r,l,u,c,new ze)),o&&(d.normal=xi.getInterpolatedAttribute(o,r,l,u,c,new D),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a:r,b:l,c:u,normal:new D,materialIndex:0};xi.getNormal(jo,er,tr,h.normal),d.face=h,d.barycoord=c}return d}var _n=class n extends an{constructor(e=1,t=1,i=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:o};let r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);let l=[],u=[],d=[],c=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,a,0),g("z","y","x",1,-1,i,t,-e,o,a,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Rn(u,3)),this.setAttribute("normal",new Rn(d,3)),this.setAttribute("uv",new Rn(c,2));function g(y,m,p,w,b,v,E,k,S,C,x){let M=v/S,P=E/C,V=v/2,O=E/2,Y=k/2,j=S+1,$=C+1,se=0,q=0,ue=new D;for(let be=0;be<$;be++){let Pe=be*P-O;for(let Ze=0;Ze<j;Ze++){let yt=Ze*M-V;ue[y]=yt*w,ue[m]=Pe*b,ue[p]=Y,u.push(ue.x,ue.y,ue.z),ue[y]=0,ue[m]=0,ue[p]=k>0?1:-1,d.push(ue.x,ue.y,ue.z),c.push(Ze/S),c.push(1-be/C),se+=1}}for(let be=0;be<C;be++)for(let Pe=0;Pe<S;Pe++){let Ze=h+Pe+j*be,yt=h+Pe+j*(be+1),J=h+(Pe+1)+j*(be+1),le=h+(Pe+1)+j*be;l.push(Ze,yt,le),l.push(yt,J,le),q+=6}r.addGroup(f,q,x),f+=q,h+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=wa(n[t]);for(let s in i)e[s]=i[s]}return e}function km(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ju(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Cm={clone:wa,merge:sn},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends ni{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wa(e.uniforms),this.uniformsGroups=km(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Dr=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new D,Kd=new ze,Qd=new ze,Wt=class extends Dr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oh*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Kd,Qd),t.subVectors(Qd,Kd)}setViewOffset(e,t,i,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ar*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,u=o.fullHeight;a+=o.offsetX*s/l,t-=o.offsetY*i/u,s*=o.width/l,i*=o.height/u}let r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Js=-90,js=1,Wh=class extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Js,js,e,t);s.layers=this.layers,this.add(s);let a=new Wt(Js,js,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Js,js,e,t);o.layers=this.layers,this.add(o);let r=new Wt(Js,js,e,t);r.layers=this.layers,this.add(r);let l=new Wt(Js,js,e,t);l.layers=this.layers,this.add(l);let u=new Wt(Js,js,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,o,r,l]=t;for(let u of t)this.remove(u);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===kr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,o,r,l,u,d]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,a),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,r),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,u),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,d),e.setRenderTarget(c,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Nr=class extends mn{constructor(e,t,i,s,a,o,r,l,u,d){e=e!==void 0?e:[],t=t!==void 0?t:fa,super(e,t,i,s,a,o,r,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gh=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Nr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),a=new ii({name:"CubemapFromEquirect",uniforms:wa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Gi});a.uniforms.tEquirect.value=t;let o=new Gt(s,a),r=t.minFilter;return t.minFilter===Ms&&(t.minFilter=jn),new Wh(1,10,this).update(e,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,s){let a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(a)}},Hl=new D,Pm=new D,Lm=new qe,Wn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Hl.subVectors(i,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lm.getNormalMatrix(e),s=this.coplanarPoint(Hl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gs=new Ai,ar=new D,uo=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,a=new Wn,o=new Wn){this.planes=[e,t,i,s,a,o]}set(e,t,i,s,a,o){let r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i){let i=this.planes,s=e.elements,a=s[0],o=s[1],r=s[2],l=s[3],u=s[4],d=s[5],c=s[6],h=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],w=s[13],b=s[14],v=s[15];if(i[0].setComponents(l-a,h-u,m-f,v-p).normalize(),i[1].setComponents(l+a,h+u,m+f,v+p).normalize(),i[2].setComponents(l+o,h+d,m+g,v+w).normalize(),i[3].setComponents(l-o,h-d,m-g,v-w).normalize(),i[4].setComponents(l-r,h-c,m-y,v-b).normalize(),t===_i)i[5].setComponents(l+r,h+c,m+y,v+b).normalize();else if(t===kr)i[5].setComponents(r,c,y,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ar.x=s.normal.x>0?e.max.x:e.min.x,ar.y=s.normal.y>0?e.max.y:e.min.y,ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ju(){let n=null,e=!1,t=null,i=null;function s(a,o){t(a,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Dm(n){let e=new WeakMap;function t(r,l){let u=r.array,d=r.usage,c=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,d),r.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(u instanceof Uint16Array)r.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:r.version,size:c}}function i(r,l,u){let d=l.array,c=l.updateRanges;if(n.bindBuffer(u,r),c.length===0)n.bufferSubData(u,0,d);else{c.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<c.length;f++){let g=c[h],y=c[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,c[h]=y)}c.length=h+1;for(let f=0,g=c.length;f<g;f++){let y=c[f];n.bufferSubData(u,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);let l=e.get(r);l&&(n.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let d=e.get(r);(!d||d.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let u=e.get(r);if(u===void 0)e.set(r,t(r,l));else if(u.version<r.version){if(u.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,r,l),u.version=r.version}}return{get:s,remove:a,update:o}}var va=class n extends an{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,o=t/2,r=Math.floor(i),l=Math.floor(s),u=r+1,d=l+1,c=e/r,h=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<d;p++){let w=p*h-o;for(let b=0;b<u;b++){let v=b*c-a;g.push(v,-w,0),y.push(0,0,1),m.push(b/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<r;w++){let b=w+u*p,v=w+u*(p+1),E=w+1+u*(p+1),k=w+1+u*p;f.push(b,v,k),f.push(v,E,k)}this.setIndex(f),this.setAttribute("position",new Rn(g,3)),this.setAttribute("normal",new Rn(y,3)),this.setAttribute("uv",new Rn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,a0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,w0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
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
#endif`,L0=`struct PhysicalMaterial {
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
}`,D0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`#define DISTANCE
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,ty=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,iy=`#define PHONG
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
}`,sy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,oy=`#define TOON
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
}`,ry=`#define TOON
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
}`,ly=`uniform float size;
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
}`,hy=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Bm,alphatest_fragment:Om,alphatest_pars_fragment:Hm,aomap_fragment:zm,aomap_pars_fragment:Vm,batching_pars_vertex:Wm,batching_vertex:Gm,begin_vertex:qm,beginnormal_vertex:Ym,bsdfs:Xm,iridescence_fragment:$m,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:jm,color_fragment:e0,color_pars_fragment:t0,color_pars_vertex:n0,color_vertex:i0,common:s0,cube_uv_reflection_fragment:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:r0,displacementmap_vertex:l0,emissivemap_fragment:h0,emissivemap_pars_fragment:c0,colorspace_fragment:d0,colorspace_pars_fragment:u0,envmap_fragment:f0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:E0,envmap_vertex:y0,fog_vertex:w0,fog_pars_vertex:v0,fog_fragment:b0,fog_pars_fragment:x0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:M0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:S0,lights_pars_begin:A0,lights_toon_fragment:k0,lights_toon_pars_fragment:C0,lights_phong_fragment:I0,lights_phong_pars_fragment:R0,lights_physical_fragment:P0,lights_physical_pars_fragment:L0,lights_fragment_begin:D0,lights_fragment_maps:N0,lights_fragment_end:U0,logdepthbuf_fragment:F0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:H0,map_fragment:z0,map_pars_fragment:V0,map_particle_fragment:W0,map_particle_pars_fragment:G0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:Y0,morphinstance_vertex:X0,morphcolor_vertex:$0,morphnormal_vertex:Z0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:J0,normal_fragment_maps:j0,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:ag,clearcoat_pars_fragment:og,iridescence_pars_fragment:rg,opaque_fragment:lg,packing:hg,premultiplied_alpha_fragment:cg,project_vertex:dg,dithering_fragment:ug,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:yg,shadowmap_vertex:wg,shadowmask_pars_fragment:vg,skinbase_vertex:bg,skinning_pars_vertex:xg,skinning_vertex:_g,skinnormal_vertex:Mg,specularmap_fragment:Tg,specularmap_pars_fragment:Sg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Eg,transmission_fragment:kg,transmission_pars_fragment:Cg,uv_pars_fragment:Ig,uv_pars_vertex:Rg,uv_vertex:Pg,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ng,backgroundCube_vert:Ug,backgroundCube_frag:Fg,cube_vert:Bg,cube_frag:Og,depth_vert:Hg,depth_frag:zg,distanceRGBA_vert:Vg,distanceRGBA_frag:Wg,equirect_vert:Gg,equirect_frag:qg,linedashed_vert:Yg,linedashed_frag:Xg,meshbasic_vert:$g,meshbasic_frag:Zg,meshlambert_vert:Kg,meshlambert_frag:Qg,meshmatcap_vert:Jg,meshmatcap_frag:jg,meshnormal_vert:ey,meshnormal_frag:ty,meshphong_vert:ny,meshphong_frag:iy,meshphysical_vert:sy,meshphysical_frag:ay,meshtoon_vert:oy,meshtoon_frag:ry,points_vert:ly,points_frag:hy,shadow_vert:cy,shadow_frag:dy,sprite_vert:uy,sprite_frag:fy},ce={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Qn={basic:{uniforms:sn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:sn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:sn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:sn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:sn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Le(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:sn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:sn([ce.points,ce.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:sn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:sn([ce.common,ce.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:sn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:sn([ce.sprite,ce.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:sn([ce.common,ce.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:sn([ce.lights,ce.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Qn.physical={uniforms:sn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var or={r:0,b:0,g:0},ys=new ti,py=new ut;function my(n,e,t,i,s,a,o){let r=new Le(0),l=a===!0?0:1,u,d,c=null,h=0,f=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?t:e).get(b)),b}function y(w){let b=!1,v=g(w);v===null?p(r,l):v&&v.isColor&&(p(v,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,b){let v=g(b);v&&(v.isCubeTexture||v.mapping===Yr)?(d===void 0&&(d=new Gt(new _n(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:wa(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,k,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ys.copy(b.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(py.makeRotationFromEuler(ys)),d.material.toneMapped=st.getTransfer(v.colorSpace)!==pt,(c!==v||h!==v.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,c=v,h=v.version,f=n.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new Gt(new va(2,2),new ii({name:"BackgroundMaterial",uniforms:wa(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=st.getTransfer(v.colorSpace)!==pt,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||h!==v.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,c=v,h=v.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null))}function p(w,b){w.getRGB(or,Ju(n)),i.buffers.color.setClear(or.r,or.g,or.b,b,o)}return{getClearColor:function(){return r},setClearColor:function(w,b=1){r.set(w),l=b,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(r,l)},render:y,addToRenderList:m}}function gy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,o=!1;function r(M,P,V,O,Y){let j=!1,$=c(O,V,P);a!==$&&(a=$,u(a.object)),j=f(M,O,V,Y),j&&g(M,O,V,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(M,P,V,O),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function u(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function c(M,P,V){let O=V.wireframe===!0,Y=i[M.id];Y===void 0&&(Y={},i[M.id]=Y);let j=Y[P.id];j===void 0&&(j={},Y[P.id]=j);let $=j[O];return $===void 0&&($=h(l()),j[O]=$),$}function h(M){let P=[],V=[],O=[];for(let Y=0;Y<t;Y++)P[Y]=0,V[Y]=0,O[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:O,object:M,attributes:{},index:null}}function f(M,P,V,O){let Y=a.attributes,j=P.attributes,$=0,se=V.getAttributes();for(let q in se)if(se[q].location>=0){let be=Y[q],Pe=j[q];if(Pe===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor)),be===void 0||be.attribute!==Pe||Pe&&be.data!==Pe.data)return!0;$++}return a.attributesNum!==$||a.index!==O}function g(M,P,V,O){let Y={},j=P.attributes,$=0,se=V.getAttributes();for(let q in se)if(se[q].location>=0){let be=j[q];be===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(be=M.instanceColor));let Pe={};Pe.attribute=be,be&&be.data&&(Pe.data=be.data),Y[q]=Pe,$++}a.attributes=Y,a.attributesNum=$,a.index=O}function y(){let M=a.newAttributes;for(let P=0,V=M.length;P<V;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){let V=a.newAttributes,O=a.enabledAttributes,Y=a.attributeDivisors;V[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),Y[M]!==P&&(n.vertexAttribDivisor(M,P),Y[M]=P)}function w(){let M=a.newAttributes,P=a.enabledAttributes;for(let V=0,O=P.length;V<O;V++)P[V]!==M[V]&&(n.disableVertexAttribArray(V),P[V]=0)}function b(M,P,V,O,Y,j,$){$===!0?n.vertexAttribIPointer(M,P,V,Y,j):n.vertexAttribPointer(M,P,V,O,Y,j)}function v(M,P,V,O){y();let Y=O.attributes,j=V.getAttributes(),$=P.defaultAttributeValues;for(let se in j){let q=j[se];if(q.location>=0){let ue=Y[se];if(ue===void 0&&(se==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),se==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){let be=ue.normalized,Pe=ue.itemSize,Ze=e.get(ue);if(Ze===void 0)continue;let yt=Ze.buffer,J=Ze.type,le=Ze.bytesPerElement,ke=J===n.INT||J===n.UNSIGNED_INT||ue.gpuType===xc;if(ue.isInterleavedBufferAttribute){let me=ue.data,Fe=me.stride,He=ue.offset;if(me.isInstancedInterleavedBuffer){for(let Ke=0;Ke<q.locationSize;Ke++)p(q.location+Ke,me.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ke=0;Ke<q.locationSize;Ke++)m(q.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let Ke=0;Ke<q.locationSize;Ke++)b(q.location+Ke,Pe/q.locationSize,J,be,Fe*le,(He+Pe/q.locationSize*Ke)*le,ke)}else{if(ue.isInstancedBufferAttribute){for(let me=0;me<q.locationSize;me++)p(q.location+me,ue.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let me=0;me<q.locationSize;me++)m(q.location+me);n.bindBuffer(n.ARRAY_BUFFER,yt);for(let me=0;me<q.locationSize;me++)b(q.location+me,Pe/q.locationSize,J,be,Pe*le,Pe/q.locationSize*me*le,ke)}}else if($!==void 0){let be=$[se];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(q.location,be);break;case 3:n.vertexAttrib3fv(q.location,be);break;case 4:n.vertexAttrib4fv(q.location,be);break;default:n.vertexAttrib1fv(q.location,be)}}}}w()}function E(){C();for(let M in i){let P=i[M];for(let V in P){let O=P[V];for(let Y in O)d(O[Y].object),delete O[Y];delete P[V]}delete i[M]}}function k(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let V in P){let O=P[V];for(let Y in O)d(O[Y].object),delete O[Y];delete P[V]}delete i[M.id]}function S(M){for(let P in i){let V=i[P];if(V[M.id]===void 0)continue;let O=V[M.id];for(let Y in O)d(O[Y].object),delete O[Y];delete V[M.id]}}function C(){x(),o=!0,a!==s&&(a=s,u(a.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:C,resetDefaultState:x,dispose:E,releaseStatesOfGeometry:k,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function yy(n,e,t){let i;function s(u){i=u}function a(u,d){n.drawArrays(i,u,d),t.update(d,i,1)}function o(u,d,c){c!==0&&(n.drawArraysInstanced(i,u,d,c),t.update(d,i,c))}function r(u,d,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,d,0,c);let f=0;for(let g=0;g<c;g++)f+=d[g];t.update(f,i,1)}function l(u,d,c,h){if(c===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u.length;g++)o(u[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,u,0,d,0,h,0,c);let g=0;for(let y=0;y<c;y++)g+=d[y]*h[y];t.update(g,i,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function wy(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(S){return!(S!==Gn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(S){let C=S===mo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Ti&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ei&&!C)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let c=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:u,logarithmicDepthBuffer:c,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:E,maxSamples:k}}function vy(n){let e=this,t=null,i=0,s=!1,a=!1,o=new Wn,r=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){let f=c.length!==0||h||i!==0||s;return s=h,i=c.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,h){t=d(c,h,0)},this.setState=function(c,h,f){let g=c.clippingPlanes,y=c.clipIntersection,m=c.clipShadows,p=n.get(c);if(!s||g===null||g.length===0||a&&!m)a?d(null):u();else{let w=a?0:i,b=w*4,v=p.clippingState||null;l.value=v,v=d(g,h,b,f);for(let E=0;E!==b;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(c,h,f,g){let y=c!==null?c.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,w=h.matrixWorldInverse;r.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,v=f;b!==y;++b,v+=4)o.copy(c[b]).applyMatrix4(w,r),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function by(n){let e=new WeakMap;function t(o,r){return r===rh?o.mapping=fa:r===lh&&(o.mapping=pa),o}function i(o){if(o&&o.isTexture){let r=o.mapping;if(r===rh||r===lh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let u=new Gh(l.height);return u.fromEquirectangularTexture(n,o),e.set(o,u),o.addEventListener("dispose",s),t(u.texture,o.mapping)}else return null}}return o}function s(o){let r=o.target;r.removeEventListener("dispose",s);let l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function a(){e=new WeakMap}return{get:i,dispose:a}}var ba=class extends Dr{constructor(e=-1,t=1,i=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,o=i+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,o=a+u*this.view.width,r-=d*this.view.offsetY,l=r-d*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oa=4,Jd=[.125,.215,.35,.446,.526,.582],xs=20,zl=new ba,jd=new Le,Vl=null,Wl=0,Gl=0,ql=!1,vs=(1+Math.sqrt(5))/2,ea=1/vs,eu=[new D(-vs,ea,0),new D(vs,ea,0),new D(-ea,0,vs),new D(ea,0,vs),new D(0,vs,-ea),new D(0,vs,ea),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ur=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,i,s,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vl,Wl,Gl),this._renderer.xr.enabled=ql,e.scissorTest=!1,rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fa||e.mapping===pa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),ql=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:mo,format:Gn,colorSpace:ka,depthBuffer:!1},s=tu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tu(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xy(a)),this._blurMaterial=_y(a,e,t)}return s}_compileMaterial(e){let t=new Gt(this._lodPlanes[0],e);this._renderer.compile(t,zl)}_sceneToCubeUV(e,t,i,s){let r=new Wt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,h=d.toneMapping;d.getClearColor(jd),d.toneMapping=qi,d.autoClear=!1;let f=new Pn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Gt(new _n,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(jd),y=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(r.up.set(0,l[p],0),r.lookAt(u[p],0,0)):w===1?(r.up.set(0,0,l[p]),r.lookAt(0,u[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,u[p]));let b=this._cubeSize;rr(s,w*b,p>2?b:0,b,b),d.setRenderTarget(s),y&&d.render(g,r),d.render(e,r)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fa||e.mapping===pa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=iu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nu());let a=s?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=e;let l=this._cubeSize;rr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,zl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=eu[(s-a-1)%eu.length];this._blur(e,a-1,a,o,r)}t.autoClear=i}_blur(e,t,i,s,a){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",a),this._halfBlur(o,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,o,r){let l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,c=new Gt(this._lodPlanes[s],u),h=u.uniforms,f=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*xs-1),y=a/g,m=isFinite(a)?1+Math.floor(d*y):xs;m>xs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let p=[],w=0;for(let S=0;S<xs;++S){let C=S/y,x=Math.exp(-C*C/2);p.push(x),S===0?w+=x:S<m&&(w+=2*x)}for(let S=0;S<p.length;S++)p[S]=p[S]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",r&&(h.poleAxis.value=r);let{_lodMax:b}=this;h.dTheta.value=g,h.mipInt.value=b-i;let v=this._sizeLods[s],E=3*v*(s>b-oa?s-b+oa:0),k=4*(this._cubeSize-v);rr(t,E,k,3*v,2*v),l.setRenderTarget(t),l.render(c,zl)}};function xy(n){let e=[],t=[],i=[],s=n,a=n-oa+1+Jd.length;for(let o=0;o<a;o++){let r=Math.pow(2,s);t.push(r);let l=1/r;o>n-oa?l=Jd[o-n+oa-1]:o===0&&(l=0),i.push(l);let u=1/(r-2),d=-u,c=1+u,h=[d,d,c,d,c,c,d,d,c,c,d,c],f=6,g=6,y=3,m=2,p=1,w=new Float32Array(y*g*f),b=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let k=0;k<f;k++){let S=k%3*2/3-1,C=k>2?0:-1,x=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];w.set(x,y*g*k),b.set(h,m*g*k);let M=[k,k,k,k,k,k];v.set(M,p*g*k)}let E=new an;E.setAttribute("position",new qt(w,y)),E.setAttribute("uv",new qt(b,m)),E.setAttribute("faceIndex",new qt(v,p)),e.push(E),s>oa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function tu(n,e,t){let i=new Si(n,e,t);return i.texture.mapping=Yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function _y(n,e,t){let i=new Float32Array(xs),s=new D(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function nu(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function iu(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function kc(){return`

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
	`}function My(n){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){let l=r.mapping,u=l===rh||l===lh,d=l===fa||l===pa;if(u||d){let c=e.get(r),h=c!==void 0?c.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==h)return t===null&&(t=new Ur(n)),c=u?t.fromEquirectangular(r,c):t.fromCubemap(r,c),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),c.texture;if(c!==void 0)return c.texture;{let f=r.image;return u&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new Ur(n)),c=u?t.fromEquirectangular(r):t.fromCubemap(r),c.texture.pmremVersion=r.pmremVersion,e.set(r,c),r.addEventListener("dispose",a),c.texture):null}}}return r}function s(r){let l=0,u=6;for(let d=0;d<u;d++)r[d]!==void 0&&l++;return l===u}function a(r){let l=r.target;l.removeEventListener("dispose",a);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ty(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&oo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Sy(n,e,t,i){let s={},a=new WeakMap;function o(c){let h=c.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let y=h.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}h.removeEventListener("dispose",o),delete s[h.id];let f=a.get(h);f&&(e.remove(f),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function r(c,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(c){let h=c.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER);let f=c.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function u(c){let h=[],f=c.index,g=c.attributes.position,y=0;if(f!==null){let w=f.array;y=f.version;for(let b=0,v=w.length;b<v;b+=3){let E=w[b+0],k=w[b+1],S=w[b+2];h.push(E,k,k,S,S,E)}}else if(g!==void 0){let w=g.array;y=g.version;for(let b=0,v=w.length/3-1;b<v;b+=3){let E=b+0,k=b+1,S=b+2;h.push(E,k,k,S,S,E)}}else return;let m=new(Ku(h)?Lr:Pr)(h,1);m.version=y;let p=a.get(c);p&&e.remove(p),a.set(c,m)}function d(c){let h=a.get(c);if(h){let f=c.index;f!==null&&h.version<f.version&&u(c)}else u(c);return a.get(c)}return{get:r,update:l,getWireframeAttribute:d}}function Ay(n,e,t){let i;function s(h){i=h}let a,o;function r(h){a=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,a,h*o),t.update(f,i,1)}function u(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,a,h*o,g),t.update(f,i,g))}function d(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function c(h,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)u(h[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,a,h,0,y,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*y[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=c}function Ey(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,r){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=r*(a/3);break;case n.LINES:t.lines+=r*(a/2);break;case n.LINE_STRIP:t.lines+=r*(a-1);break;case n.LINE_LOOP:t.lines+=r*a;break;case n.POINTS:t.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ky(n,e,t){let i=new WeakMap,s=new gt;function a(o,r,l){let u=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,c=d!==void 0?d.length:0,h=i.get(r);if(h===void 0||h.count!==c){let x=function(){S.dispose(),i.delete(r),r.removeEventListener("dispose",x)};h!==void 0&&h.texture.dispose();let f=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,y=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],p=r.morphAttributes.normal||[],w=r.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),y===!0&&(b=3);let v=r.attributes.position.count*b,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let k=new Float32Array(v*E*4*c),S=new Rr(k,v,E,c);S.type=ei,S.needsUpdate=!0;let C=b*4;for(let M=0;M<c;M++){let P=m[M],V=p[M],O=w[M],Y=v*E*4*M;for(let j=0;j<P.count;j++){let $=j*C;f===!0&&(s.fromBufferAttribute(P,j),k[Y+$+0]=s.x,k[Y+$+1]=s.y,k[Y+$+2]=s.z,k[Y+$+3]=0),g===!0&&(s.fromBufferAttribute(V,j),k[Y+$+4]=s.x,k[Y+$+5]=s.y,k[Y+$+6]=s.z,k[Y+$+7]=0),y===!0&&(s.fromBufferAttribute(O,j),k[Y+$+8]=s.x,k[Y+$+9]=s.y,k[Y+$+10]=s.z,k[Y+$+11]=O.itemSize===4?s.w:1)}}h={count:c,texture:S,size:new ze(v,E)},i.set(r,h),r.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<u.length;y++)f+=u[y];let g=r.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function Cy(n,e,t,i){let s=new WeakMap;function a(l){let u=i.render.frame,d=l.geometry,c=e.get(l,d);if(s.get(c)!==u&&(e.update(c),s.set(c,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return c}function o(){s=new WeakMap}function r(l){let u=l.target;u.removeEventListener("dispose",r),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Fr=class extends mn{constructor(e,t,i,s,a,o,r,l,u,d=la){if(d!==la&&d!==ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===la&&(i=Ts),i===void 0&&d===ga&&(i=ma),super(null,s,a,o,r,l,d,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ef=new mn,su=new Fr(1,1),tf=new Rr,nf=new Vh,sf=new Nr,au=[],ou=[],ru=new Float32Array(16),lu=new Float32Array(9),hu=new Float32Array(4);function Ca(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=au[s];if(a===void 0&&(a=new Float32Array(s),au[s]=a),e!==0){i.toArray(a,0);for(let o=1,r=0;o!==e;++o)r+=t,n[o].toArray(a,r)}return a}function Nt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $r(n,e){let t=ou[e];t===void 0&&(t=new Int32Array(e),ou[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function Py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function Dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;hu.set(i),n.uniformMatrix2fv(this.addr,!1,hu),Ut(t,i)}}function Ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;lu.set(i),n.uniformMatrix3fv(this.addr,!1,lu),Ut(t,i)}}function Uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Nt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,i))return;ru.set(i),n.uniformMatrix4fv(this.addr,!1,ru),Ut(t,i)}}function Fy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(su.compareFunction=Zu,a=su):a=ef,t.setTexture2D(e||a,s)}function Yy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nf,s)}function Xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||sf,s)}function $y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tf,s)}function Zy(n){switch(n){case 5126:return Iy;case 35664:return Ry;case 35665:return Py;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return Uy;case 5124:case 35670:return Fy;case 35667:case 35671:return By;case 35668:case 35672:return Oy;case 35669:case 35673:return Hy;case 5125:return zy;case 36294:return Vy;case 36295:return Wy;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return $y}}function Ky(n,e){n.uniform1fv(this.addr,e)}function Qy(n,e){let t=Ca(e,this.size,2);n.uniform2fv(this.addr,t)}function Jy(n,e){let t=Ca(e,this.size,3);n.uniform3fv(this.addr,t)}function jy(n,e){let t=Ca(e,this.size,4);n.uniform4fv(this.addr,t)}function ew(n,e){let t=Ca(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tw(n,e){let t=Ca(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nw(n,e){let t=Ca(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function iw(n,e){n.uniform1iv(this.addr,e)}function sw(n,e){n.uniform2iv(this.addr,e)}function aw(n,e){n.uniform3iv(this.addr,e)}function ow(n,e){n.uniform4iv(this.addr,e)}function rw(n,e){n.uniform1uiv(this.addr,e)}function lw(n,e){n.uniform2uiv(this.addr,e)}function hw(n,e){n.uniform3uiv(this.addr,e)}function cw(n,e){n.uniform4uiv(this.addr,e)}function dw(n,e,t){let i=this.cache,s=e.length,a=$r(t,s);Nt(i,a)||(n.uniform1iv(this.addr,a),Ut(i,a));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ef,a[o])}function uw(n,e,t){let i=this.cache,s=e.length,a=$r(t,s);Nt(i,a)||(n.uniform1iv(this.addr,a),Ut(i,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||nf,a[o])}function fw(n,e,t){let i=this.cache,s=e.length,a=$r(t,s);Nt(i,a)||(n.uniform1iv(this.addr,a),Ut(i,a));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sf,a[o])}function pw(n,e,t){let i=this.cache,s=e.length,a=$r(t,s);Nt(i,a)||(n.uniform1iv(this.addr,a),Ut(i,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||tf,a[o])}function mw(n){switch(n){case 5126:return Ky;case 35664:return Qy;case 35665:return Jy;case 35666:return jy;case 35674:return ew;case 35675:return tw;case 35676:return nw;case 5124:case 35670:return iw;case 35667:case 35671:return sw;case 35668:case 35672:return aw;case 35669:case 35673:return ow;case 5125:return rw;case 36294:return lw;case 36295:return hw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return dw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return pw}}var qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zy(t.type)}},Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mw(t.type)}},Xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,o=s.length;a!==o;++a){let r=s[a];r.setValue(e,t[r.id],i)}}},Yl=/(\w+)(\])?(\[|\.)?/g;function cu(n,e){n.seq.push(e),n.map[e.id]=e}function gw(n,e,t){let i=n.name,s=i.length;for(Yl.lastIndex=0;;){let a=Yl.exec(i),o=Yl.lastIndex,r=a[1],l=a[2]==="]",u=a[3];if(l&&(r=r|0),u===void 0||u==="["&&o+2===s){cu(t,u===void 0?new qh(r,n,e):new Yh(r,n,e));break}else{let c=t.map[r];c===void 0&&(c=new Xh(r),cu(t,c)),t=c}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let a=e.getActiveUniform(t,s),o=e.getUniformLocation(t,a.name);gw(a,o,this)}}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,o=t.length;a!==o;++a){let r=t[a],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function du(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yw=37297,ww=0;function vw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){let r=o+1;i.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return i.join(`
`)}var uu=new qe;function bw(n){st._getMatrix(uu,st.workingColorSpace,n);let e=`mat3( ${uu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Xr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fu(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+vw(n.getShaderSource(e),o)}else return s}function xw(n,e){let t=bw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _w(n,e){let t;switch(e){case Xp:t="Linear";break;case $p:t="Reinhard";break;case Zp:t="Cineon";break;case Kp:t="ACESFilmic";break;case Jp:t="AgX";break;case jp:t="Neutral";break;case Qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lr=new D;function Mw(){st.getLuminanceCoefficients(lr);let n=lr.x.toFixed(4),e=lr.y.toFixed(4),t=lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Sw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Aw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),o=a.name,r=1;a.type===n.FLOAT_MAT2&&(r=2),a.type===n.FLOAT_MAT3&&(r=3),a.type===n.FLOAT_MAT4&&(r=4),t[o]={type:a.type,location:n.getAttribLocation(e,o),locationSize:r}}return t}function ro(n){return n!==""}function pu(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ew=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(n){return n.replace(Ew,Cw)}var kw=new Map;function Cw(n,e){let t=Xe[e];if(t===void 0){let i=kw.get(e);if(i!==void 0)t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $h(t)}var Iw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gu(n){return n.replace(Iw,Rw)}function Rw(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function yu(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Pw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fa:case pa:e="ENVMAP_TYPE_CUBE";break;case Yr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dw(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===pa&&(e="ENVMAP_MODE_REFRACTION"),e}function Nw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bc:e="ENVMAP_BLENDING_MULTIPLY";break;case qp:e="ENVMAP_BLENDING_MIX";break;case Yp:e="ENVMAP_BLENDING_ADD";break}return e}function Uw(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Fw(n,e,t,i){let s=n.getContext(),a=t.defines,o=t.vertexShader,r=t.fragmentShader,l=Pw(t),u=Lw(t),d=Dw(t),c=Nw(t),h=Uw(t),f=Tw(t),g=Sw(a),y=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ro).join(`
`),p.length>0&&(p+=`
`)):(m=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),p=[yu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==qi?_w("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,xw("linearToOutputTexel",t.outputColorSpace),Mw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),o=$h(o),o=pu(o,t),o=mu(o,t),r=$h(r),r=pu(r,t),r=mu(r,t),o=gu(o),r=gu(r),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=w+m+o,v=w+p+r,E=du(s,s.VERTEX_SHADER,b),k=du(s,s.FRAGMENT_SHADER,v);s.attachShader(y,E),s.attachShader(y,k),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(P){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(y).trim(),O=s.getShaderInfoLog(E).trim(),Y=s.getShaderInfoLog(k).trim(),j=!0,$=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,E,k);else{let se=fu(s,E,"vertex"),q=fu(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+se+`
`+q)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(O===""||Y==="")&&($=!1);$&&(P.diagnostics={runnable:j,programLog:V,vertexShader:{log:O,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(E),s.deleteShader(k),C=new ca(s,y),x=Aw(s,y)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,yw)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ww++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=k,this}var Bw=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kh(e),t.set(e,i)),i}},Kh=class{constructor(e){this.id=Bw++,this.code=e,this.usedTimes=0}};function Ow(n,e,t,i,s,a,o){let r=new co,l=new Zh,u=new Set,d=[],c=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(x){return u.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,V,O){let Y=V.fog,j=O.geometry,$=x.isMeshStandardMaterial?V.environment:null,se=(x.isMeshStandardMaterial?t:e).get(x.envMap||$),q=se&&se.mapping===Yr?se.image.height:null,ue=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let be=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Pe=be!==void 0?be.length:0,Ze=0;j.morphAttributes.position!==void 0&&(Ze=1),j.morphAttributes.normal!==void 0&&(Ze=2),j.morphAttributes.color!==void 0&&(Ze=3);let yt,J,le,ke;if(ue){let dt=Qn[ue];yt=dt.vertexShader,J=dt.fragmentShader}else yt=x.vertexShader,J=x.fragmentShader,l.update(x),le=l.getVertexShaderID(x),ke=l.getFragmentShaderID(x);let me=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),He=O.isInstancedMesh===!0,Ke=O.isBatchedMesh===!0,kt=!!x.map,nt=!!x.matcap,Pt=!!se,B=!!x.aoMap,kn=!!x.lightMap,je=!!x.bumpMap,et=!!x.normalMap,Ne=!!x.displacementMap,_t=!!x.emissiveMap,De=!!x.metalnessMap,I=!!x.roughnessMap,T=x.anisotropy>0,z=x.clearcoat>0,te=x.dispersion>0,ie=x.iridescence>0,Q=x.sheen>0,Ce=x.transmission>0,ge=T&&!!x.anisotropyMap,xe=z&&!!x.clearcoatMap,it=z&&!!x.clearcoatNormalMap,oe=z&&!!x.clearcoatRoughnessMap,_e=ie&&!!x.iridescenceMap,Ue=ie&&!!x.iridescenceThicknessMap,Be=Q&&!!x.sheenColorMap,Me=Q&&!!x.sheenRoughnessMap,tt=!!x.specularMap,Ye=!!x.specularColorMap,wt=!!x.specularIntensityMap,N=Ce&&!!x.transmissionMap,pe=Ce&&!!x.thicknessMap,K=!!x.gradientMap,ne=!!x.alphaMap,ve=x.alphaTest>0,ye=!!x.alphaHash,We=!!x.extensions,Ct=qi;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let Kt={shaderID:ue,shaderType:x.type,shaderName:x.name,vertexShader:yt,fragmentShader:J,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ke,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Ke,batchingColor:Ke&&O._colorsTexture!==null,instancing:He,instancingColor:He&&O.instanceColor!==null,instancingMorph:He&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:ka,alphaToCoverage:!!x.alphaToCoverage,map:kt,matcap:nt,envMap:Pt,envMapMode:Pt&&se.mapping,envMapCubeUVHeight:q,aoMap:B,lightMap:kn,bumpMap:je,normalMap:et,displacementMap:h&&Ne,emissiveMap:_t,normalMapObjectSpace:et&&x.normalMapType===im,normalMapTangentSpace:et&&x.normalMapType===$u,metalnessMap:De,roughnessMap:I,anisotropy:T,anisotropyMap:ge,clearcoat:z,clearcoatMap:xe,clearcoatNormalMap:it,clearcoatRoughnessMap:oe,dispersion:te,iridescence:ie,iridescenceMap:_e,iridescenceThicknessMap:Ue,sheen:Q,sheenColorMap:Be,sheenRoughnessMap:Me,specularMap:tt,specularColorMap:Ye,specularIntensityMap:wt,transmission:Ce,transmissionMap:N,thicknessMap:pe,gradientMap:K,opaque:x.transparent===!1&&x.blending===ra&&x.alphaToCoverage===!1,alphaMap:ne,alphaTest:ve,alphaHash:ye,combine:x.combine,mapUv:kt&&y(x.map.channel),aoMapUv:B&&y(x.aoMap.channel),lightMapUv:kn&&y(x.lightMap.channel),bumpMapUv:je&&y(x.bumpMap.channel),normalMapUv:et&&y(x.normalMap.channel),displacementMapUv:Ne&&y(x.displacementMap.channel),emissiveMapUv:_t&&y(x.emissiveMap.channel),metalnessMapUv:De&&y(x.metalnessMap.channel),roughnessMapUv:I&&y(x.roughnessMap.channel),anisotropyMapUv:ge&&y(x.anisotropyMap.channel),clearcoatMapUv:xe&&y(x.clearcoatMap.channel),clearcoatNormalMapUv:it&&y(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&y(x.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&y(x.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&y(x.sheenColorMap.channel),sheenRoughnessMapUv:Me&&y(x.sheenRoughnessMap.channel),specularMapUv:tt&&y(x.specularMap.channel),specularColorMapUv:Ye&&y(x.specularColorMap.channel),specularIntensityMapUv:wt&&y(x.specularIntensityMap.channel),transmissionMapUv:N&&y(x.transmissionMap.channel),thicknessMapUv:pe&&y(x.thicknessMap.channel),alphaMapUv:ne&&y(x.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(et||T),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(kt||ne),fog:!!Y,useFog:x.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reverseDepthBuffer:Fe,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Ze,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:kt&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===pt,decodeVideoTextureEmissive:_t&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===pt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bi,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=u.has(1),Kt.vertexUv2s=u.has(2),Kt.vertexUv3s=u.has(3),u.clear(),Kt}function p(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(w(M,x),b(M,x),M.push(n.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function w(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapCubeUVHeight),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.morphAttributeCount),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function b(x,M){r.disableAll(),M.supportsVertexTextures&&r.enable(0),M.instancing&&r.enable(1),M.instancingColor&&r.enable(2),M.instancingMorph&&r.enable(3),M.matcap&&r.enable(4),M.envMap&&r.enable(5),M.normalMapObjectSpace&&r.enable(6),M.normalMapTangentSpace&&r.enable(7),M.clearcoat&&r.enable(8),M.iridescence&&r.enable(9),M.alphaTest&&r.enable(10),M.vertexColors&&r.enable(11),M.vertexAlphas&&r.enable(12),M.vertexUv1s&&r.enable(13),M.vertexUv2s&&r.enable(14),M.vertexUv3s&&r.enable(15),M.vertexTangents&&r.enable(16),M.anisotropy&&r.enable(17),M.alphaHash&&r.enable(18),M.batching&&r.enable(19),M.dispersion&&r.enable(20),M.batchingColor&&r.enable(21),x.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reverseDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),x.push(r.mask)}function v(x){let M=g[x.type],P;if(M){let V=Qn[M];P=Cm.clone(V.uniforms)}else P=x.uniforms;return P}function E(x,M){let P;for(let V=0,O=d.length;V<O;V++){let Y=d[V];if(Y.cacheKey===M){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new Fw(n,M,x,a),d.push(P)),P}function k(x){if(--x.usedTimes===0){let M=d.indexOf(x);d[M]=d[d.length-1],d.pop(),x.destroy()}}function S(x){l.remove(x)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:k,releaseShaderCache:S,programs:d,dispose:C}}function Hw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function i(o){n.delete(o)}function s(o,r,l){n.get(o)[r]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function zw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vu(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function o(c,h,f,g,y,m){let p=n[e];return p===void 0?(p={id:c.id,object:c,geometry:h,material:f,groupOrder:g,renderOrder:c.renderOrder,z:y,group:m},n[e]=p):(p.id=c.id,p.object=c,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=c.renderOrder,p.z=y,p.group=m),e++,p}function r(c,h,f,g,y,m){let p=o(c,h,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(c,h,f,g,y,m){let p=o(c,h,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function u(c,h){t.length>1&&t.sort(c||zw),i.length>1&&i.sort(h||wu),s.length>1&&s.sort(h||wu)}function d(){for(let c=e,h=n.length;c<h;c++){let f=n[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:r,unshift:l,finish:d,sort:u}}function Vw(){let n=new WeakMap;function e(i,s){let a=n.get(i),o;return a===void 0?(o=new vu,n.set(i,[o])):s>=a.length?(o=new vu,a.push(o)):o=a[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ww(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Gw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qw=0;function Yw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xw(n){let e=new Ww,t=Gw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new D);let s=new D,a=new ut,o=new ut;function r(u){let d=0,c=0,h=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,w=0,b=0,v=0,E=0,k=0,S=0;u.sort(Yw);for(let x=0,M=u.length;x<M;x++){let P=u[x],V=P.color,O=P.intensity,Y=P.distance,j=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=V.r*O,c+=V.g*O,h+=V.b*O;else if(P.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(P.sh.coefficients[$],O);S++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let se=P.shadow,q=t.get(P);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.directionalShadow[f]=q,i.directionalShadowMap[f]=j,i.directionalShadowMatrix[f]=P.shadow.matrix,w++}i.directional[f]=$,f++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(V).multiplyScalar(O),$.distance=Y,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[y]=$;let se=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,se.updateMatrices(P),P.castShadow&&k++),i.spotLightMatrix[y]=se.matrix,P.castShadow){let q=t.get(P);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.spotShadow[y]=q,i.spotShadowMap[y]=j,v++}y++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(V).multiplyScalar(O),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=$,m++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let se=P.shadow,q=t.get(P);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,q.shadowCameraNear=se.camera.near,q.shadowCameraFar=se.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=$,g++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(O),$.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[p]=$,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=c,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+E-k,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=S,C.directionalLength=f,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=S,i.version=qw++)}function l(u,d){let c=0,h=0,f=0,g=0,y=0,m=d.matrixWorldInverse;for(let p=0,w=u.length;p<w;p++){let b=u[p];if(b.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),c++}else if(b.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),a.copy(b.matrixWorld),a.premultiply(m),o.extractRotation(a),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),h++}else if(b.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:r,setupView:l,state:i}}function bu(n){let e=new Xw(n),t=[],i=[];function s(d){u.camera=d,t.length=0,i.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function r(){e.setup(t)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function $w(n){let e=new WeakMap;function t(s,a=0){let o=e.get(s),r;return o===void 0?(r=new bu(n),e.set(s,[r])):a>=o.length?(r=new bu(n),o.push(r)):r=o[a],r}function i(){e=new WeakMap}return{get:t,dispose:i}}var Qh=class extends ni{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jh=class extends ni{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Zw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kw=`uniform sampler2D shadow_pass;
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
}`;function Qw(n,e,t){let i=new uo,s=new ze,a=new ze,o=new gt,r=new Qh({depthPacking:nm}),l=new Jh,u={},d=t.maxTextureSize,c={[Xi]:pn,[pn]:Xi,[bi]:bi},h=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Zw,fragmentShader:Kw}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Gt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fu;let p=this.type;this.render=function(k,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||k.length===0)return;let x=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Gi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=p!==vi&&this.type===vi,Y=p===vi&&this.type!==vi;for(let j=0,$=k.length;j<$;j++){let se=k[j],q=se.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ue=q.getFrameExtents();if(s.multiply(ue),a.copy(q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(a.x=Math.floor(d/ue.x),s.x=a.x*ue.x,q.mapSize.x=a.x),s.y>d&&(a.y=Math.floor(d/ue.y),s.y=a.y*ue.y,q.mapSize.y=a.y)),q.map===null||O===!0||Y===!0){let Pe=this.type!==vi?{minFilter:xn,magFilter:xn}:{};q.map!==null&&q.map.dispose(),q.map=new Si(s.x,s.y,Pe),q.map.texture.name=se.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let be=q.getViewportCount();for(let Pe=0;Pe<be;Pe++){let Ze=q.getViewport(Pe);o.set(a.x*Ze.x,a.y*Ze.y,a.x*Ze.z,a.y*Ze.w),V.viewport(o),q.updateMatrices(se,Pe),i=q.getFrustum(),v(S,C,q.camera,se,this.type)}q.isPointLightShadow!==!0&&this.type===vi&&w(q,C),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(x,M,P)};function w(k,S){let C=e.update(y);h.defines.VSM_SAMPLES!==k.blurSamples&&(h.defines.VSM_SAMPLES=k.blurSamples,f.defines.VSM_SAMPLES=k.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Si(s.x,s.y)),h.uniforms.shadow_pass.value=k.map.texture,h.uniforms.resolution.value=k.mapSize,h.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(S,null,C,h,y,null),f.uniforms.shadow_pass.value=k.mapPass.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(S,null,C,f,y,null)}function b(k,S,C,x){let M=null,P=C.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:r,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let V=M.uuid,O=S.uuid,Y=u[V];Y===void 0&&(Y={},u[V]=Y);let j=Y[O];j===void 0&&(j=M.clone(),Y[O]=j,S.addEventListener("dispose",E)),M=j}if(M.visible=S.visible,M.wireframe=S.wireframe,x===vi?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:c[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let V=n.properties.get(M);V.light=C}return M}function v(k,S,C,x,M){if(k.visible===!1)return;if(k.layers.test(S.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===vi)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,k.matrixWorld);let O=e.update(k),Y=k.material;if(Array.isArray(Y)){let j=O.groups;for(let $=0,se=j.length;$<se;$++){let q=j[$],ue=Y[q.materialIndex];if(ue&&ue.visible){let be=b(k,ue,x,M);k.onBeforeShadow(n,k,S,C,O,be,q),n.renderBufferDirect(C,null,O,be,k,q),k.onAfterShadow(n,k,S,C,O,be,q)}}}else if(Y.visible){let j=b(k,Y,x,M);k.onBeforeShadow(n,k,S,C,O,j,null),n.renderBufferDirect(C,null,O,j,k,null),k.onAfterShadow(n,k,S,C,O,j,null)}}let V=k.children;for(let O=0,Y=V.length;O<Y;O++)v(V[O],S,C,x,M)}function E(k){k.target.removeEventListener("dispose",E);for(let C in u){let x=u[C],M=k.target.uuid;M in x&&(x[M].dispose(),delete x[M])}}}var Jw={[eh]:th,[nh]:ah,[ih]:oh,[ua]:sh,[th]:eh,[ah]:nh,[oh]:ih,[sh]:ua};function jw(n,e){function t(){let N=!1,pe=new gt,K=null,ne=new gt(0,0,0,0);return{setMask:function(ve){K!==ve&&!N&&(n.colorMask(ve,ve,ve,ve),K=ve)},setLocked:function(ve){N=ve},setClear:function(ve,ye,We,Ct,Kt){Kt===!0&&(ve*=Ct,ye*=Ct,We*=Ct),pe.set(ve,ye,We,Ct),ne.equals(pe)===!1&&(n.clearColor(ve,ye,We,Ct),ne.copy(pe))},reset:function(){N=!1,K=null,ne.set(-1,0,0,0)}}}function i(){let N=!1,pe=!1,K=null,ne=null,ve=null;return{setReversed:function(ye){if(pe!==ye){let We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Ct=ve;ve=null,this.setClear(Ct)}pe=ye},getReversed:function(){return pe},setTest:function(ye){ye?me(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(ye){K!==ye&&!N&&(n.depthMask(ye),K=ye)},setFunc:function(ye){if(pe&&(ye=Jw[ye]),ne!==ye){switch(ye){case eh:n.depthFunc(n.NEVER);break;case th:n.depthFunc(n.ALWAYS);break;case nh:n.depthFunc(n.LESS);break;case ua:n.depthFunc(n.LEQUAL);break;case ih:n.depthFunc(n.EQUAL);break;case sh:n.depthFunc(n.GEQUAL);break;case ah:n.depthFunc(n.GREATER);break;case oh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=ye}},setLocked:function(ye){N=ye},setClear:function(ye){ve!==ye&&(pe&&(ye=1-ye),n.clearDepth(ye),ve=ye)},reset:function(){N=!1,K=null,ne=null,ve=null,pe=!1}}}function s(){let N=!1,pe=null,K=null,ne=null,ve=null,ye=null,We=null,Ct=null,Kt=null;return{setTest:function(dt){N||(dt?me(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(dt){pe!==dt&&!N&&(n.stencilMask(dt),pe=dt)},setFunc:function(dt,Bn,ui){(K!==dt||ne!==Bn||ve!==ui)&&(n.stencilFunc(dt,Bn,ui),K=dt,ne=Bn,ve=ui)},setOp:function(dt,Bn,ui){(ye!==dt||We!==Bn||Ct!==ui)&&(n.stencilOp(dt,Bn,ui),ye=dt,We=Bn,Ct=ui)},setLocked:function(dt){N=dt},setClear:function(dt){Kt!==dt&&(n.clearStencil(dt),Kt=dt)},reset:function(){N=!1,pe=null,K=null,ne=null,ve=null,ye=null,We=null,Ct=null,Kt=null}}}let a=new t,o=new i,r=new s,l=new WeakMap,u=new WeakMap,d={},c={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,w=null,b=null,v=null,E=null,k=null,S=new Le(0,0,0),C=0,x=!1,M=null,P=null,V=null,O=null,Y=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,se=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=se>=2);let ue=null,be={},Pe=n.getParameter(n.SCISSOR_BOX),Ze=n.getParameter(n.VIEWPORT),yt=new gt().fromArray(Pe),J=new gt().fromArray(Ze);function le(N,pe,K,ne){let ve=new Uint8Array(4),ye=n.createTexture();n.bindTexture(N,ye),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<K;We++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(pe+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ye}let ke={};ke[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),me(n.DEPTH_TEST),o.setFunc(ua),je(!1),et(Td),me(n.CULL_FACE),B(Gi);function me(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function Fe(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function He(N,pe){return c[N]!==pe?(n.bindFramebuffer(N,pe),c[N]=pe,N===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=pe),N===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ke(N,pe){let K=f,ne=!1;if(N){K=h.get(pe),K===void 0&&(K=[],h.set(pe,K));let ve=N.textures;if(K.length!==ve.length||K[0]!==n.COLOR_ATTACHMENT0){for(let ye=0,We=ve.length;ye<We;ye++)K[ye]=n.COLOR_ATTACHMENT0+ye;K.length=ve.length,ne=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ne=!0);ne&&n.drawBuffers(K)}function kt(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let nt={[bs]:n.FUNC_ADD,[kp]:n.FUNC_SUBTRACT,[Cp]:n.FUNC_REVERSE_SUBTRACT};nt[Ip]=n.MIN,nt[Rp]=n.MAX;let Pt={[Pp]:n.ZERO,[Lp]:n.ONE,[Dp]:n.SRC_COLOR,[Jl]:n.SRC_ALPHA,[Hp]:n.SRC_ALPHA_SATURATE,[Bp]:n.DST_COLOR,[Up]:n.DST_ALPHA,[Np]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[Op]:n.ONE_MINUS_DST_COLOR,[Fp]:n.ONE_MINUS_DST_ALPHA,[zp]:n.CONSTANT_COLOR,[Vp]:n.ONE_MINUS_CONSTANT_COLOR,[Wp]:n.CONSTANT_ALPHA,[Gp]:n.ONE_MINUS_CONSTANT_ALPHA};function B(N,pe,K,ne,ve,ye,We,Ct,Kt,dt){if(N===Gi){y===!0&&(Fe(n.BLEND),y=!1);return}if(y===!1&&(me(n.BLEND),y=!0),N!==Ep){if(N!==m||dt!==x){if((p!==bs||v!==bs)&&(n.blendEquation(n.FUNC_ADD),p=bs,v=bs),dt)switch(N){case ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case da:n.blendFunc(n.ONE,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case da:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}w=null,b=null,E=null,k=null,S.set(0,0,0),C=0,m=N,x=dt}return}ve=ve||pe,ye=ye||K,We=We||ne,(pe!==p||ve!==v)&&(n.blendEquationSeparate(nt[pe],nt[ve]),p=pe,v=ve),(K!==w||ne!==b||ye!==E||We!==k)&&(n.blendFuncSeparate(Pt[K],Pt[ne],Pt[ye],Pt[We]),w=K,b=ne,E=ye,k=We),(Ct.equals(S)===!1||Kt!==C)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Kt),S.copy(Ct),C=Kt),m=N,x=!1}function kn(N,pe){N.side===bi?Fe(n.CULL_FACE):me(n.CULL_FACE);let K=N.side===pn;pe&&(K=!K),je(K),N.blending===ra&&N.transparent===!1?B(Gi):B(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),a.setMask(N.colorWrite);let ne=N.stencilWrite;r.setTest(ne),ne&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),_t(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function et(N){N!==Sp?(me(n.CULL_FACE),N!==P&&(N===Td?n.cullFace(n.BACK):N===Ap?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),P=N}function Ne(N){N!==V&&($&&n.lineWidth(N),V=N)}function _t(N,pe,K){N?(me(n.POLYGON_OFFSET_FILL),(O!==pe||Y!==K)&&(n.polygonOffset(pe,K),O=pe,Y=K)):Fe(n.POLYGON_OFFSET_FILL)}function De(N){N?me(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function I(N){N===void 0&&(N=n.TEXTURE0+j-1),ue!==N&&(n.activeTexture(N),ue=N)}function T(N,pe,K){K===void 0&&(ue===null?K=n.TEXTURE0+j-1:K=ue);let ne=be[K];ne===void 0&&(ne={type:void 0,texture:void 0},be[K]=ne),(ne.type!==N||ne.texture!==pe)&&(ue!==K&&(n.activeTexture(K),ue=K),n.bindTexture(N,pe||ke[N]),ne.type=N,ne.texture=pe)}function z(){let N=be[ue];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function te(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function oe(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(N){yt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),yt.copy(N))}function Me(N){J.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),J.copy(N))}function tt(N,pe){let K=u.get(pe);K===void 0&&(K=new WeakMap,u.set(pe,K));let ne=K.get(N);ne===void 0&&(ne=n.getUniformBlockIndex(pe,N.name),K.set(N,ne))}function Ye(N,pe){let ne=u.get(pe).get(N);l.get(pe)!==ne&&(n.uniformBlockBinding(pe,ne,N.__bindingPointIndex),l.set(pe,ne))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ue=null,be={},c={},h=new WeakMap,f=[],g=null,y=!1,m=null,p=null,w=null,b=null,v=null,E=null,k=null,S=new Le(0,0,0),C=0,x=!1,M=null,P=null,V=null,O=null,Y=null,yt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:me,disable:Fe,bindFramebuffer:He,drawBuffers:Ke,useProgram:kt,setBlending:B,setMaterial:kn,setFlipSided:je,setCullFace:et,setLineWidth:Ne,setPolygonOffset:_t,setScissorTest:De,activeTexture:I,bindTexture:T,unbindTexture:z,compressedTexImage2D:te,compressedTexImage3D:ie,texImage2D:_e,texImage3D:Ue,updateUBOMapping:tt,uniformBlockBinding:Ye,texStorage2D:it,texStorage3D:oe,texSubImage2D:Q,texSubImage3D:Ce,compressedTexSubImage2D:ge,compressedTexSubImage3D:xe,scissor:Be,viewport:Me,reset:wt}}function xu(n,e,t,i){let s=ev(i);switch(t){case Vu:return n*e;case Gu:return n*e;case qu:return n*e*2;case Tc:return n*e/s.components*s.byteLength;case Sc:return n*e/s.components*s.byteLength;case Yu:return n*e*2/s.components*s.byteLength;case Ac:return n*e*2/s.components*s.byteLength;case Wu:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case Ec:return n*e*4/s.components*s.byteLength;case xr:case _r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Mr:case Tr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:case ph:return Math.max(n,16)*Math.max(e,8)/4;case dh:case fh:return Math.max(n,8)*Math.max(e,8)/2;case mh:case gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Th:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ch:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ih:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sr:case Ph:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xu:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Nh:case Uh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ev(n){switch(n){case Ti:case Ou:return{byteLength:1,components:1};case ho:case Hu:case mo:return{byteLength:2,components:1};case _c:case Mc:return{byteLength:2,components:4};case Ts:case xc:case ei:return{byteLength:4,components:1};case zu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function tv(n,e,t,i,s,a,o){let r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ze,d=new WeakMap,c,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return f?new OffscreenCanvas(I,T):Cr("canvas")}function y(I,T,z){let te=1,ie=De(I);if((ie.width>z||ie.height>z)&&(te=z/Math.max(ie.width,ie.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(te*ie.width),Ce=Math.floor(te*ie.height);c===void 0&&(c=g(Q,Ce));let ge=T?g(Q,Ce):c;return ge.width=Q,ge.height=Ce,ge.getContext("2d").drawImage(I,0,0,Q,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Ce+")."),ge}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(I,T,z,te,ie=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=T;if(T===n.RED&&(z===n.FLOAT&&(Q=n.R32F),z===n.HALF_FLOAT&&(Q=n.R16F),z===n.UNSIGNED_BYTE&&(Q=n.R8)),T===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.R8UI),z===n.UNSIGNED_SHORT&&(Q=n.R16UI),z===n.UNSIGNED_INT&&(Q=n.R32UI),z===n.BYTE&&(Q=n.R8I),z===n.SHORT&&(Q=n.R16I),z===n.INT&&(Q=n.R32I)),T===n.RG&&(z===n.FLOAT&&(Q=n.RG32F),z===n.HALF_FLOAT&&(Q=n.RG16F),z===n.UNSIGNED_BYTE&&(Q=n.RG8)),T===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),z===n.UNSIGNED_INT&&(Q=n.RG32UI),z===n.BYTE&&(Q=n.RG8I),z===n.SHORT&&(Q=n.RG16I),z===n.INT&&(Q=n.RG32I)),T===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),z===n.UNSIGNED_INT&&(Q=n.RGB32UI),z===n.BYTE&&(Q=n.RGB8I),z===n.SHORT&&(Q=n.RGB16I),z===n.INT&&(Q=n.RGB32I)),T===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),z===n.BYTE&&(Q=n.RGBA8I),z===n.SHORT&&(Q=n.RGBA16I),z===n.INT&&(Q=n.RGBA32I)),T===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),T===n.RGBA){let Ce=ie?Xr:st.getTransfer(te);z===n.FLOAT&&(Q=n.RGBA32F),z===n.HALF_FLOAT&&(Q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Q=Ce===pt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(I,T){let z;return I?T===null||T===Ts||T===ma?z=n.DEPTH24_STENCIL8:T===ei?z=n.DEPTH32F_STENCIL8:T===ho&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ts||T===ma?z=n.DEPTH_COMPONENT24:T===ei?z=n.DEPTH_COMPONENT32F:T===ho&&(z=n.DEPTH_COMPONENT16),z}function E(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==jn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function k(I){let T=I.target;T.removeEventListener("dispose",k),C(T),T.isVideoTexture&&d.delete(T)}function S(I){let T=I.target;T.removeEventListener("dispose",S),M(T)}function C(I){let T=i.get(I);if(T.__webglInit===void 0)return;let z=I.source,te=h.get(z);if(te){let ie=te[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&x(I),Object.keys(te).length===0&&h.delete(z)}i.remove(I)}function x(I){let T=i.get(I);n.deleteTexture(T.__webglTexture);let z=I.source,te=h.get(z);delete te[T.__cacheKey],o.memory.textures--}function M(I){let T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let ie=0;ie<T.__webglFramebuffer[te].length;ie++)n.deleteFramebuffer(T.__webglFramebuffer[te][ie]);else n.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)n.deleteFramebuffer(T.__webglFramebuffer[te]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=I.textures;for(let te=0,ie=z.length;te<ie;te++){let Q=i.get(z[te]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(z[te])}i.remove(I)}let P=0;function V(){P=0}function O(){let I=P;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),P+=1,I}function Y(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function j(I,T){let z=i.get(I);if(I.isVideoTexture&&Ne(I),I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){let te=I.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,I,T);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+T)}function $(I,T){let z=i.get(I);if(I.version>0&&z.__version!==I.version){J(z,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+T)}function se(I,T){let z=i.get(I);if(I.version>0&&z.__version!==I.version){J(z,I,T);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+T)}function q(I,T){let z=i.get(I);if(I.version>0&&z.__version!==I.version){le(z,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+T)}let ue={[hh]:n.REPEAT,[_s]:n.CLAMP_TO_EDGE,[ch]:n.MIRRORED_REPEAT},be={[xn]:n.NEAREST,[em]:n.NEAREST_MIPMAP_NEAREST,[Vo]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[Ms]:n.LINEAR_MIPMAP_LINEAR},Pe={[sm]:n.NEVER,[cm]:n.ALWAYS,[am]:n.LESS,[Zu]:n.LEQUAL,[om]:n.EQUAL,[hm]:n.GEQUAL,[rm]:n.GREATER,[lm]:n.NOTEQUAL};function Ze(I,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===jn||T.magFilter===wl||T.magFilter===Vo||T.magFilter===Ms||T.minFilter===jn||T.minFilter===wl||T.minFilter===Vo||T.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,ue[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ue[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ue[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,be[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,be[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==Vo&&T.minFilter!==Ms||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function yt(I,T){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",k));let te=T.source,ie=h.get(te);ie===void 0&&(ie={},h.set(te,ie));let Q=Y(T);if(Q!==I.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ie[Q].usedTimes++;let Ce=ie[I.__cacheKey];Ce!==void 0&&(ie[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&x(T)),I.__cacheKey=Q,I.__webglTexture=ie[Q].texture}return z}function J(I,T,z){let te=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=n.TEXTURE_3D);let ie=yt(I,T),Q=T.source;t.bindTexture(te,I.__webglTexture,n.TEXTURE0+z);let Ce=i.get(Q);if(Q.version!==Ce.__version||ie===!0){t.activeTexture(n.TEXTURE0+z);let ge=st.getPrimaries(st.workingColorSpace),xe=T.colorSpace===Wi?null:st.getPrimaries(T.colorSpace),it=T.colorSpace===Wi||ge===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let oe=y(T.image,!1,s.maxTextureSize);oe=_t(T,oe);let _e=a.convert(T.format,T.colorSpace),Ue=a.convert(T.type),Be=b(T.internalFormat,_e,Ue,T.colorSpace,T.isVideoTexture);Ze(te,T);let Me,tt=T.mipmaps,Ye=T.isVideoTexture!==!0,wt=Ce.__version===void 0||ie===!0,N=Q.dataReady,pe=E(T,oe);if(T.isDepthTexture)Be=v(T.format===ga,T.type),wt&&(Ye?t.texStorage2D(n.TEXTURE_2D,1,Be,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Be,oe.width,oe.height,0,_e,Ue,null));else if(T.isDataTexture)if(tt.length>0){Ye&&wt&&t.texStorage2D(n.TEXTURE_2D,pe,Be,tt[0].width,tt[0].height);for(let K=0,ne=tt.length;K<ne;K++)Me=tt[K],Ye?N&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Me.width,Me.height,_e,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,K,Be,Me.width,Me.height,0,_e,Ue,Me.data);T.generateMipmaps=!1}else Ye?(wt&&t.texStorage2D(n.TEXTURE_2D,pe,Be,oe.width,oe.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe.width,oe.height,_e,Ue,oe.data)):t.texImage2D(n.TEXTURE_2D,0,Be,oe.width,oe.height,0,_e,Ue,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ye&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Be,tt[0].width,tt[0].height,oe.depth);for(let K=0,ne=tt.length;K<ne;K++)if(Me=tt[K],T.format!==Gn)if(_e!==null)if(Ye){if(N)if(T.layerUpdates.size>0){let ve=xu(Me.width,Me.height,T.format,T.type);for(let ye of T.layerUpdates){let We=Me.data.subarray(ye*ve/Me.data.BYTES_PER_ELEMENT,(ye+1)*ve/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,ye,Me.width,Me.height,1,_e,We)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Me.width,Me.height,oe.depth,_e,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Be,Me.width,Me.height,oe.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,Me.width,Me.height,oe.depth,_e,Ue,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Be,Me.width,Me.height,oe.depth,0,_e,Ue,Me.data)}else{Ye&&wt&&t.texStorage2D(n.TEXTURE_2D,pe,Be,tt[0].width,tt[0].height);for(let K=0,ne=tt.length;K<ne;K++)Me=tt[K],T.format!==Gn?_e!==null?Ye?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,Me.width,Me.height,_e,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Be,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?N&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Me.width,Me.height,_e,Ue,Me.data):t.texImage2D(n.TEXTURE_2D,K,Be,Me.width,Me.height,0,_e,Ue,Me.data)}else if(T.isDataArrayTexture)if(Ye){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Be,oe.width,oe.height,oe.depth),N)if(T.layerUpdates.size>0){let K=xu(oe.width,oe.height,T.format,T.type);for(let ne of T.layerUpdates){let ve=oe.data.subarray(ne*K/oe.data.BYTES_PER_ELEMENT,(ne+1)*K/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,oe.width,oe.height,1,_e,Ue,ve)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,Ue,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,oe.width,oe.height,oe.depth,0,_e,Ue,oe.data);else if(T.isData3DTexture)Ye?(wt&&t.texStorage3D(n.TEXTURE_3D,pe,Be,oe.width,oe.height,oe.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,Ue,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Be,oe.width,oe.height,oe.depth,0,_e,Ue,oe.data);else if(T.isFramebufferTexture){if(wt)if(Ye)t.texStorage2D(n.TEXTURE_2D,pe,Be,oe.width,oe.height);else{let K=oe.width,ne=oe.height;for(let ve=0;ve<pe;ve++)t.texImage2D(n.TEXTURE_2D,ve,Be,K,ne,0,_e,Ue,null),K>>=1,ne>>=1}}else if(tt.length>0){if(Ye&&wt){let K=De(tt[0]);t.texStorage2D(n.TEXTURE_2D,pe,Be,K.width,K.height)}for(let K=0,ne=tt.length;K<ne;K++)Me=tt[K],Ye?N&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,_e,Ue,Me):t.texImage2D(n.TEXTURE_2D,K,Be,_e,Ue,Me);T.generateMipmaps=!1}else if(Ye){if(wt){let K=De(oe);t.texStorage2D(n.TEXTURE_2D,pe,Be,K.width,K.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ue,oe)}else t.texImage2D(n.TEXTURE_2D,0,Be,_e,Ue,oe);m(T)&&p(te),Ce.__version=Q.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function le(I,T,z){if(T.image.length!==6)return;let te=yt(I,T),ie=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+z);let Q=i.get(ie);if(ie.version!==Q.__version||te===!0){t.activeTexture(n.TEXTURE0+z);let Ce=st.getPrimaries(st.workingColorSpace),ge=T.colorSpace===Wi?null:st.getPrimaries(T.colorSpace),xe=T.colorSpace===Wi||Ce===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let it=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,_e=[];for(let ne=0;ne<6;ne++)!it&&!oe?_e[ne]=y(T.image[ne],!0,s.maxCubemapSize):_e[ne]=oe?T.image[ne].image:T.image[ne],_e[ne]=_t(T,_e[ne]);let Ue=_e[0],Be=a.convert(T.format,T.colorSpace),Me=a.convert(T.type),tt=b(T.internalFormat,Be,Me,T.colorSpace),Ye=T.isVideoTexture!==!0,wt=Q.__version===void 0||te===!0,N=ie.dataReady,pe=E(T,Ue);Ze(n.TEXTURE_CUBE_MAP,T);let K;if(it){Ye&&wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,tt,Ue.width,Ue.height);for(let ne=0;ne<6;ne++){K=_e[ne].mipmaps;for(let ve=0;ve<K.length;ve++){let ye=K[ve];T.format!==Gn?Be!==null?Ye?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve,0,0,ye.width,ye.height,Be,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve,tt,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve,0,0,ye.width,ye.height,Be,Me,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve,tt,ye.width,ye.height,0,Be,Me,ye.data)}}}else{if(K=T.mipmaps,Ye&&wt){K.length>0&&pe++;let ne=De(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,tt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(oe){Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,_e[ne].width,_e[ne].height,Be,Me,_e[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,tt,_e[ne].width,_e[ne].height,0,Be,Me,_e[ne].data);for(let ve=0;ve<K.length;ve++){let We=K[ve].image[ne].image;Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve+1,0,0,We.width,We.height,Be,Me,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve+1,tt,We.width,We.height,0,Be,Me,We.data)}}else{Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Be,Me,_e[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,tt,Be,Me,_e[ne]);for(let ve=0;ve<K.length;ve++){let ye=K[ve];Ye?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve+1,0,0,Be,Me,ye.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ve+1,tt,Be,Me,ye.image[ne])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ke(I,T,z,te,ie,Q){let Ce=a.convert(z.format,z.colorSpace),ge=a.convert(z.type),xe=b(z.internalFormat,Ce,ge,z.colorSpace),it=i.get(T),oe=i.get(z);if(oe.__renderTarget=T,!it.__hasExternalTextures){let _e=Math.max(1,T.width>>Q),Ue=Math.max(1,T.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,xe,_e,Ue,T.depth,0,Ce,ge,null):t.texImage2D(ie,Q,xe,_e,Ue,0,Ce,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),et(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ie,oe.__webglTexture,0,je(T)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ie,oe.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(I,T,z){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){let te=T.depthTexture,ie=te&&te.isDepthTexture?te.type:null,Q=v(T.stencilBuffer,ie),Ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=je(T);et(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,Q,T.width,T.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Q,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Q,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,I)}else{let te=T.textures;for(let ie=0;ie<te.length;ie++){let Q=te[ie],Ce=a.convert(Q.format,Q.colorSpace),ge=a.convert(Q.type),xe=b(Q.internalFormat,Ce,ge,Q.colorSpace),it=je(T);z&&et(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,it,xe,T.width,T.height):et(T)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it,xe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,xe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),j(T.depthTexture,0);let ie=te.__webglTexture,Q=je(T);if(T.depthTexture.format===la)et(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(T.depthTexture.format===ga)et(T)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function He(I){let T=i.get(I),z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",ie)};te.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=te}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Fe(T.__webglFramebuffer,I)}else if(z){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=n.createRenderbuffer(),me(T.__webglDepthbuffer[te],I,!1);else{let ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),me(T.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(I,T,z){let te=i.get(I);T!==void 0&&ke(te.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&He(I)}function kt(I){let T=I.texture,z=i.get(I),te=i.get(T);I.addEventListener("dispose",S);let ie=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Ce=ie.length>1;if(Ce||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=T.version,o.memory.textures++),Q){z.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[ge]=[];for(let xe=0;xe<T.mipmaps.length;xe++)z.__webglFramebuffer[ge][xe]=n.createFramebuffer()}else z.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let ge=0;ge<T.mipmaps.length;ge++)z.__webglFramebuffer[ge]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ge=0,xe=ie.length;ge<xe;ge++){let it=i.get(ie[ge]);it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&et(I)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ge=0;ge<ie.length;ge++){let xe=ie[ge];z.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ge]);let it=a.convert(xe.format,xe.colorSpace),oe=a.convert(xe.type),_e=b(xe.internalFormat,it,oe,xe.colorSpace,I.isXRRenderTarget===!0),Ue=je(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,_e,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,z.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),me(z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Ze(n.TEXTURE_CUBE_MAP,T);for(let ge=0;ge<6;ge++)if(T.mipmaps&&T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)ke(z.__webglFramebuffer[ge][xe],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,xe);else ke(z.__webglFramebuffer[ge],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ge=0,xe=ie.length;ge<xe;ge++){let it=ie[ge],oe=i.get(it);t.bindTexture(n.TEXTURE_2D,oe.__webglTexture),Ze(n.TEXTURE_2D,it),ke(z.__webglFramebuffer,I,it,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),m(it)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,te.__webglTexture),Ze(ge,T),T.mipmaps&&T.mipmaps.length>0)for(let xe=0;xe<T.mipmaps.length;xe++)ke(z.__webglFramebuffer[xe],I,T,n.COLOR_ATTACHMENT0,ge,xe);else ke(z.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,ge,0);m(T)&&p(ge),t.unbindTexture()}I.depthBuffer&&He(I)}function nt(I){let T=I.textures;for(let z=0,te=T.length;z<te;z++){let ie=T[z];if(m(ie)){let Q=w(I),Ce=i.get(ie).__webglTexture;t.bindTexture(Q,Ce),p(Q),t.unbindTexture()}}}let Pt=[],B=[];function kn(I){if(I.samples>0){if(et(I)===!1){let T=I.textures,z=I.width,te=I.height,ie=n.COLOR_BUFFER_BIT,Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(I),ge=T.length>1;if(ge)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[xe]);let it=i.get(T[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,z,te,0,0,z,te,ie,n.NEAREST),l===!0&&(Pt.length=0,B.length=0,Pt.push(n.COLOR_ATTACHMENT0+xe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Pt.push(Q),B.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[xe]);let it=i.get(T[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,it,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function je(I){return Math.min(s.maxSamples,I.samples)}function et(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ne(I){let T=o.render.frame;d.get(I)!==T&&(d.set(I,T),I.update())}function _t(I,T){let z=I.colorSpace,te=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==ka&&z!==Wi&&(st.getTransfer(z)===pt?(te!==Gn||ie!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function De(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=se,this.setTextureCube=q,this.rebindTextures=Ke,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=kn,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=et}function nv(n,e){function t(i,s=Wi){let a,o=st.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Mc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.BYTE;if(i===Hu)return n.SHORT;if(i===ho)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===Ts)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===mo)return n.HALF_FLOAT;if(i===Vu)return n.ALPHA;if(i===Wu)return n.RGB;if(i===Gn)return n.RGBA;if(i===Gu)return n.LUMINANCE;if(i===qu)return n.LUMINANCE_ALPHA;if(i===la)return n.DEPTH_COMPONENT;if(i===ga)return n.DEPTH_STENCIL;if(i===Tc)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===Yu)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Ec)return n.RGBA_INTEGER;if(i===xr||i===_r||i===Mr||i===Tr)if(o===pt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===xr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_r)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===xr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_r)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dh||i===uh||i===fh||i===ph)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===dh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mh||i===gh||i===yh)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===mh||i===gh)return o===pt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===yh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wh||i===vh||i===bh||i===xh||i===_h||i===Mh||i===Th||i===Sh||i===Ah||i===Eh||i===kh||i===Ch||i===Ih||i===Rh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===wh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_h)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Th)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ah)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ih)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return o===pt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sr||i===Ph||i===Lh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Sr)return o===pt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xu||i===Dh||i===Nh||i===Uh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Sr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Dh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ma?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jh=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Qe=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},iv={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,o=null,r=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(u,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],h=d.position.distanceTo(c.position),f=.02,g=.005;u.inputState.pinching&&h>f+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=f-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(iv)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new mn,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ii({vertexShader:sv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Gt(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tc=class extends $i{constructor(e,t){super();let i=this,s=null,a=1,o=null,r="local-floor",l=1,u=null,d=null,c=null,h=null,f=null,g=null,y=new ec,m=t.getContextAttributes(),p=null,w=null,b=[],v=[],E=new ze,k=null,S=new Wt;S.viewport=new gt;let C=new Wt;C.viewport=new gt;let x=[S,C],M=new jh,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let le=b[J];return le===void 0&&(le=new lo,b[J]=le),le.getTargetRaySpace()},this.getControllerGrip=function(J){let le=b[J];return le===void 0&&(le=new lo,b[J]=le),le.getGripSpace()},this.getHand=function(J){let le=b[J];return le===void 0&&(le=new lo,b[J]=le),le.getHandSpace()};function O(J){let le=v.indexOf(J.inputSource);if(le===-1)return;let ke=b[le];ke!==void 0&&(ke.update(J.inputSource,J.frame,u||o),ke.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",j);for(let J=0;J<b.length;J++){let le=v[J];le!==null&&(v[J]=null,b[J].disconnect(le))}P=null,V=null,y.reset(),e.setRenderTarget(p),f=null,h=null,c=null,s=null,w=null,yt.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(J){u=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return c},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Si(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,ke=null,me=null;m.depth&&(me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?ga:la,ke=m.stencil?ma:Ts);let Fe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:a};c=new XRWebGLBinding(s,t),h=c.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Si(h.textureWidth,h.textureHeight,{format:Gn,type:Ti,depthTexture:new Fr(h.textureWidth,h.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await s.requestReferenceSpace(r),yt.setContext(s),yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(J){for(let le=0;le<J.removed.length;le++){let ke=J.removed[le],me=v.indexOf(ke);me>=0&&(v[me]=null,b[me].disconnect(ke))}for(let le=0;le<J.added.length;le++){let ke=J.added[le],me=v.indexOf(ke);if(me===-1){for(let He=0;He<b.length;He++)if(He>=v.length){v.push(ke),me=He;break}else if(v[He]===null){v[He]=ke,me=He;break}if(me===-1)break}let Fe=b[me];Fe&&Fe.connect(ke)}}let $=new D,se=new D;function q(J,le,ke){$.setFromMatrixPosition(le.matrixWorld),se.setFromMatrixPosition(ke.matrixWorld);let me=$.distanceTo(se),Fe=le.projectionMatrix.elements,He=ke.projectionMatrix.elements,Ke=Fe[14]/(Fe[10]-1),kt=Fe[14]/(Fe[10]+1),nt=(Fe[9]+1)/Fe[5],Pt=(Fe[9]-1)/Fe[5],B=(Fe[8]-1)/Fe[0],kn=(He[8]+1)/He[0],je=Ke*B,et=Ke*kn,Ne=me/(-B+kn),_t=Ne*-B;if(le.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(_t),J.translateZ(Ne),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Fe[10]===-1)J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let De=Ke+Ne,I=kt+Ne,T=je-_t,z=et+(me-_t),te=nt*kt/I*De,ie=Pt*kt/I*De;J.projectionMatrix.makePerspective(T,z,te,ie,De,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ue(J,le){le===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(le.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let le=J.near,ke=J.far;y.texture!==null&&(y.depthNear>0&&(le=y.depthNear),y.depthFar>0&&(ke=y.depthFar)),M.near=C.near=S.near=le,M.far=C.far=S.far=ke,(P!==M.near||V!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,V=M.far),S.layers.mask=J.layers.mask|2,C.layers.mask=J.layers.mask|4,M.layers.mask=S.layers.mask|C.layers.mask;let me=J.parent,Fe=M.cameras;ue(M,me);for(let He=0;He<Fe.length;He++)ue(Fe[He],me);Fe.length===2?q(M,S,C):M.projectionMatrix.copy(S.projectionMatrix),be(J,M,me)};function be(J,le,ke){ke===null?J.matrix.copy(le.matrixWorld):(J.matrix.copy(ke.matrixWorld),J.matrix.invert(),J.matrix.multiply(le.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(le.projectionMatrix),J.projectionMatrixInverse.copy(le.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Oh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let Pe=null;function Ze(J,le){if(d=le.getViewerPose(u||o),g=le,d!==null){let ke=d.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let me=!1;ke.length!==M.cameras.length&&(M.cameras.length=0,me=!0);for(let He=0;He<ke.length;He++){let Ke=ke[He],kt=null;if(f!==null)kt=f.getViewport(Ke);else{let Pt=c.getViewSubImage(h,Ke);kt=Pt.viewport,He===0&&(e.setRenderTargetTextures(w,Pt.colorTexture,h.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(w))}let nt=x[He];nt===void 0&&(nt=new Wt,nt.layers.enable(He),nt.viewport=new gt,x[He]=nt),nt.matrix.fromArray(Ke.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ke.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(kt.x,kt.y,kt.width,kt.height),He===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),me===!0&&M.cameras.push(nt)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let He=c.getDepthInformation(ke[0]);He&&He.isValid&&He.texture&&y.init(e,He,s.renderState)}}for(let ke=0;ke<b.length;ke++){let me=v[ke],Fe=b[ke];me!==null&&Fe!==void 0&&Fe.update(me,le,u||o)}Pe&&Pe(J,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}let yt=new ju;yt.setAnimationLoop(Ze),this.setAnimationLoop=function(J){Pe=J},this.dispose=function(){}}},ws=new ti,ov=new ut;function rv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ju(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),c(m,p)):p.isMeshPhongMaterial?(a(m,p),d(m,p)):p.isMeshStandardMaterial?(a(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),y(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,w,b):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),b=w.envMap,v=w.envMapRotation;b&&(m.envMap.value=b,ws.copy(v),ws.x*=-1,ws.y*=-1,ws.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),m.envMapRotation.value.setFromMatrix4(ov.makeRotationFromEuler(ws)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function c(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lv(n,e,t,i){let s={},a={},o=[],r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,b){let v=b.program;i.uniformBlockBinding(w,v)}function u(w,b){let v=s[w.id];v===void 0&&(g(w),v=d(w),s[w.id]=v,w.addEventListener("dispose",m));let E=b.program;i.updateUBOMapping(w,E);let k=e.render.frame;a[w.id]!==k&&(h(w),a[w.id]=k)}function d(w){let b=c();w.__bindingPointIndex=b;let v=n.createBuffer(),E=w.__size,k=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function c(){for(let w=0;w<r;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let b=s[w.id],v=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let k=0,S=v.length;k<S;k++){let C=Array.isArray(v[k])?v[k]:[v[k]];for(let x=0,M=C.length;x<M;x++){let P=C[x];if(f(P,k,x,E)===!0){let V=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],Y=0;for(let j=0;j<O.length;j++){let $=O[j],se=y($);typeof $=="number"||typeof $=="boolean"?(P.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,V+Y,P.__data)):$.isMatrix3?(P.__data[0]=$.elements[0],P.__data[1]=$.elements[1],P.__data[2]=$.elements[2],P.__data[3]=0,P.__data[4]=$.elements[3],P.__data[5]=$.elements[4],P.__data[6]=$.elements[5],P.__data[7]=0,P.__data[8]=$.elements[6],P.__data[9]=$.elements[7],P.__data[10]=$.elements[8],P.__data[11]=0):($.toArray(P.__data,Y),Y+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,b,v,E){let k=w.value,S=b+"_"+v;if(E[S]===void 0)return typeof k=="number"||typeof k=="boolean"?E[S]=k:E[S]=k.clone(),!0;{let C=E[S];if(typeof k=="number"||typeof k=="boolean"){if(C!==k)return E[S]=k,!0}else if(C.equals(k)===!1)return C.copy(k),!0}return!1}function g(w){let b=w.uniforms,v=0,E=16;for(let S=0,C=b.length;S<C;S++){let x=Array.isArray(b[S])?b[S]:[b[S]];for(let M=0,P=x.length;M<P;M++){let V=x[M],O=Array.isArray(V.value)?V.value:[V.value];for(let Y=0,j=O.length;Y<j;Y++){let $=O[Y],se=y($),q=v%E,ue=q%se.boundary,be=q+ue;v+=ue,be!==0&&E-be<se.storage&&(v+=E-be),V.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=se.storage}}}let k=v%E;return k>0&&(v+=E-k),w.__size=v,w.__cache={},this}function y(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},a={}}return{bind:l,update:u,dispose:p}}var xa=class{constructor(e={}){let{canvas:t=um(),context:i=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:c=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=qi,this.toneMappingExposure=1;let v=this,E=!1,k=0,S=0,C=null,x=-1,M=null,P=new gt,V=new gt,O=null,Y=new Le(0),j=0,$=t.width,se=t.height,q=1,ue=null,be=null,Pe=new gt(0,0,$,se),Ze=new gt(0,0,$,se),yt=!1,J=new uo,le=!1,ke=!1,me=new ut,Fe=new ut,He=new D,Ke=new gt,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Pt(){return C===null?q:1}let B=i;function kn(A,U){return t.getContext(A,U)}try{let A={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ye,!1),B===null){let U="webgl2";if(B=kn(U,A),B===null)throw kn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let je,et,Ne,_t,De,I,T,z,te,ie,Q,Ce,ge,xe,it,oe,_e,Ue,Be,Me,tt,Ye,wt,N;function pe(){je=new Ty(B),je.init(),Ye=new nv(B,je),et=new wy(B,je,e,Ye),Ne=new jw(B,je),et.reverseDepthBuffer&&h&&Ne.buffers.depth.setReversed(!0),_t=new Ey(B),De=new Hw,I=new tv(B,je,Ne,De,et,Ye,_t),T=new by(v),z=new My(v),te=new Dm(B),wt=new gy(B,te),ie=new Sy(B,te,_t,wt),Q=new Cy(B,ie,te,_t),Be=new ky(B,et,I),oe=new vy(De),Ce=new Ow(v,T,z,je,et,wt,oe),ge=new rv(v,De),xe=new Vw,it=new $w(je),Ue=new my(v,T,z,Ne,Q,f,l),_e=new Qw(v,Q,et),N=new lv(B,_t,et,Ne),Me=new yy(B,je,_t),tt=new Ay(B,je,_t),_t.programs=Ce.programs,v.capabilities=et,v.extensions=je,v.properties=De,v.renderLists=xe,v.shadowMap=_e,v.state=Ne,v.info=_t}pe();let K=new tc(v,B);this.xr=K,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize($,se,!1))},this.getSize=function(A){return A.set($,se)},this.setSize=function(A,U,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=A,se=U,t.width=Math.floor(A*q),t.height=Math.floor(U*q),W===!0&&(t.style.width=A+"px",t.style.height=U+"px"),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set($*q,se*q).floor()},this.setDrawingBufferSize=function(A,U,W){$=A,se=U,q=W,t.width=Math.floor(A*W),t.height=Math.floor(U*W),this.setViewport(0,0,A,U)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(Pe)},this.setViewport=function(A,U,W,G){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,U,W,G),Ne.viewport(P.copy(Pe).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(Ze)},this.setScissor=function(A,U,W,G){A.isVector4?Ze.set(A.x,A.y,A.z,A.w):Ze.set(A,U,W,G),Ne.scissor(V.copy(Ze).multiplyScalar(q).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(A){Ne.setScissorTest(yt=A)},this.setOpaqueSort=function(A){ue=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(A=!0,U=!0,W=!0){let G=0;if(A){let F=!1;if(C!==null){let re=C.texture.format;F=re===Ec||re===Ac||re===Sc}if(F){let re=C.texture.type,we=re===Ti||re===Ts||re===ho||re===ma||re===_c||re===Mc,Se=Ue.getClearColor(),Ae=Ue.getClearAlpha(),Oe=Se.r,Ge=Se.g,Ee=Se.b;we?(g[0]=Oe,g[1]=Ge,g[2]=Ee,g[3]=Ae,B.clearBufferuiv(B.COLOR,0,g)):(y[0]=Oe,y[1]=Ge,y[2]=Ee,y[3]=Ae,B.clearBufferiv(B.COLOR,0,y))}else G|=B.COLOR_BUFFER_BIT}U&&(G|=B.DEPTH_BUFFER_BIT),W&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),xe.dispose(),it.dispose(),De.dispose(),T.dispose(),z.dispose(),Q.dispose(),wt.dispose(),N.dispose(),Ce.dispose(),K.dispose(),K.removeEventListener("sessionstart",gd),K.removeEventListener("sessionend",yd),us.stop()};function ne(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=_t.autoReset,U=_e.enabled,W=_e.autoUpdate,G=_e.needsUpdate,F=_e.type;pe(),_t.autoReset=A,_e.enabled=U,_e.autoUpdate=W,_e.needsUpdate=G,_e.type=F}function ye(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function We(A){let U=A.target;U.removeEventListener("dispose",We),Ct(U)}function Ct(A){Kt(A),De.remove(A)}function Kt(A){let U=De.get(A).programs;U!==void 0&&(U.forEach(function(W){Ce.releaseProgram(W)}),A.isShaderMaterial&&Ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,W,G,F,re){U===null&&(U=kt);let we=F.isMesh&&F.matrixWorld.determinant()<0,Se=_p(A,U,W,G,F);Ne.setMaterial(G,we);let Ae=W.index,Oe=1;if(G.wireframe===!0){if(Ae=ie.getWireframeAttribute(W),Ae===void 0)return;Oe=2}let Ge=W.drawRange,Ee=W.attributes.position,at=Ge.start*Oe,vt=(Ge.start+Ge.count)*Oe;re!==null&&(at=Math.max(at,re.start*Oe),vt=Math.min(vt,(re.start+re.count)*Oe)),Ae!==null?(at=Math.max(at,0),vt=Math.min(vt,Ae.count)):Ee!=null&&(at=Math.max(at,0),vt=Math.min(vt,Ee.count));let Mt=vt-at;if(Mt<0||Mt===1/0)return;wt.setup(F,G,Se,W,Ae);let dn,rt=Me;if(Ae!==null&&(dn=te.get(Ae),rt=tt,rt.setIndex(dn)),F.isMesh)G.wireframe===!0?(Ne.setLineWidth(G.wireframeLinewidth*Pt()),rt.setMode(B.LINES)):rt.setMode(B.TRIANGLES);else if(F.isLine){let Ie=G.linewidth;Ie===void 0&&(Ie=1),Ne.setLineWidth(Ie*Pt()),F.isLineSegments?rt.setMode(B.LINES):F.isLineLoop?rt.setMode(B.LINE_LOOP):rt.setMode(B.LINE_STRIP)}else F.isPoints?rt.setMode(B.POINTS):F.isSprite&&rt.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)rt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))rt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ie=F._multiDrawStarts,fi=F._multiDrawCounts,lt=F._multiDrawCount,On=Ae?te.get(Ae).bytesPerElement:1,Hs=De.get(G).currentProgram.getUniforms();for(let wn=0;wn<lt;wn++)Hs.setValue(B,"_gl_DrawID",wn),rt.render(Ie[wn]/On,fi[wn])}else if(F.isInstancedMesh)rt.renderInstances(at,Mt,F.count);else if(W.isInstancedBufferGeometry){let Ie=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,fi=Math.min(W.instanceCount,Ie);rt.renderInstances(at,Mt,fi)}else rt.render(at,Mt)};function dt(A,U,W){A.transparent===!0&&A.side===bi&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,zo(A,U,W),A.side=Xi,A.needsUpdate=!0,zo(A,U,W),A.side=bi):zo(A,U,W)}this.compile=function(A,U,W=null){W===null&&(W=A),p=it.get(W),p.init(U),b.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),A!==W&&A.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let G=new Set;return A.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let re=F.material;if(re)if(Array.isArray(re))for(let we=0;we<re.length;we++){let Se=re[we];dt(Se,W,F),G.add(Se)}else dt(re,W,F),G.add(re)}),b.pop(),p=null,G},this.compileAsync=function(A,U,W=null){let G=this.compile(A,U,W);return new Promise(F=>{function re(){if(G.forEach(function(we){De.get(we).currentProgram.isReady()&&G.delete(we)}),G.size===0){F(A);return}setTimeout(re,10)}je.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Bn=null;function ui(A){Bn&&Bn(A)}function gd(){us.stop()}function yd(){us.start()}let us=new ju;us.setAnimationLoop(ui),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(A){Bn=A,K.setAnimationLoop(A),A===null?us.stop():us.start()},K.addEventListener("sessionstart",gd),K.addEventListener("sessionend",yd),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,U,C),p=it.get(A,b.length),p.init(U),b.push(p),Fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(Fe),ke=this.localClippingEnabled,le=oe.init(this.clippingPlanes,ke),m=xe.get(A,w.length),m.init(),w.push(m),K.enabled===!0&&K.isPresenting===!0){let re=v.xr.getDepthSensingMesh();re!==null&&yl(re,U,-1/0,v.sortObjects)}yl(A,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ue,be),nt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,nt&&Ue.addToRenderList(m,A),this.info.render.frame++,le===!0&&oe.beginShadows();let W=p.state.shadowsArray;_e.render(W,A,U),le===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,F=m.transmissive;if(p.setupLights(),U.isArrayCamera){let re=U.cameras;if(F.length>0)for(let we=0,Se=re.length;we<Se;we++){let Ae=re[we];vd(G,F,A,Ae)}nt&&Ue.render(A);for(let we=0,Se=re.length;we<Se;we++){let Ae=re[we];wd(m,A,Ae,Ae.viewport)}}else F.length>0&&vd(G,F,A,U),nt&&Ue.render(A),wd(m,A,U);C!==null&&(I.updateMultisampleRenderTarget(C),I.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,U),wt.resetDefaultState(),x=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],le===!0&&oe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function yl(A,U,W,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||J.intersectsSprite(A)){G&&Ke.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Fe);let we=Q.update(A),Se=A.material;Se.visible&&m.push(A,we,Se,W,Ke.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||J.intersectsObject(A))){let we=Q.update(A),Se=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ke.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ke.copy(we.boundingSphere.center)),Ke.applyMatrix4(A.matrixWorld).applyMatrix4(Fe)),Array.isArray(Se)){let Ae=we.groups;for(let Oe=0,Ge=Ae.length;Oe<Ge;Oe++){let Ee=Ae[Oe],at=Se[Ee.materialIndex];at&&at.visible&&m.push(A,we,at,W,Ke.z,Ee)}}else Se.visible&&m.push(A,we,Se,W,Ke.z,null)}}let re=A.children;for(let we=0,Se=re.length;we<Se;we++)yl(re[we],U,W,G)}function wd(A,U,W,G){let F=A.opaque,re=A.transmissive,we=A.transparent;p.setupLightsView(W),le===!0&&oe.setGlobalState(v.clippingPlanes,W),G&&Ne.viewport(P.copy(G)),F.length>0&&Ho(F,U,W),re.length>0&&Ho(re,U,W),we.length>0&&Ho(we,U,W),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function vd(A,U,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Si(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?mo:Ti,minFilter:Ms,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let re=p.state.transmissionRenderTarget[G.id],we=G.viewport||P;re.setSize(we.z,we.w);let Se=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(Y),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),nt&&Ue.render(W);let Ae=v.toneMapping;v.toneMapping=qi;let Oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),le===!0&&oe.setGlobalState(v.clippingPlanes,G),Ho(A,W,G),I.updateMultisampleRenderTarget(re),I.updateRenderTargetMipmap(re),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ee=0,at=U.length;Ee<at;Ee++){let vt=U[Ee],Mt=vt.object,dn=vt.geometry,rt=vt.material,Ie=vt.group;if(rt.side===bi&&Mt.layers.test(G.layers)){let fi=rt.side;rt.side=pn,rt.needsUpdate=!0,bd(Mt,W,G,dn,rt,Ie),rt.side=fi,rt.needsUpdate=!0,Ge=!0}}Ge===!0&&(I.updateMultisampleRenderTarget(re),I.updateRenderTargetMipmap(re))}v.setRenderTarget(Se),v.setClearColor(Y,j),Oe!==void 0&&(G.viewport=Oe),v.toneMapping=Ae}function Ho(A,U,W){let G=U.isScene===!0?U.overrideMaterial:null;for(let F=0,re=A.length;F<re;F++){let we=A[F],Se=we.object,Ae=we.geometry,Oe=G===null?we.material:G,Ge=we.group;Se.layers.test(W.layers)&&bd(Se,U,W,Ae,Oe,Ge)}}function bd(A,U,W,G,F,re){A.onBeforeRender(v,U,W,G,F,re),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),F.onBeforeRender(v,U,W,G,A,re),F.transparent===!0&&F.side===bi&&F.forceSinglePass===!1?(F.side=pn,F.needsUpdate=!0,v.renderBufferDirect(W,U,G,F,A,re),F.side=Xi,F.needsUpdate=!0,v.renderBufferDirect(W,U,G,F,A,re),F.side=bi):v.renderBufferDirect(W,U,G,F,A,re),A.onAfterRender(v,U,W,G,F,re)}function zo(A,U,W){U.isScene!==!0&&(U=kt);let G=De.get(A),F=p.state.lights,re=p.state.shadowsArray,we=F.state.version,Se=Ce.getParameters(A,F.state,re,U,W),Ae=Ce.getProgramCacheKey(Se),Oe=G.programs;G.environment=A.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(A.isMeshStandardMaterial?z:T).get(A.envMap||G.environment),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",We),Oe=new Map,G.programs=Oe);let Ge=Oe.get(Ae);if(Ge!==void 0){if(G.currentProgram===Ge&&G.lightsStateVersion===we)return _d(A,Se),Ge}else Se.uniforms=Ce.getUniforms(A),A.onBeforeCompile(Se,v),Ge=Ce.acquireProgram(Se,Ae),Oe.set(Ae,Ge),G.uniforms=Se.uniforms;let Ee=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ee.clippingPlanes=oe.uniform),_d(A,Se),G.needsLights=Tp(A),G.lightsStateVersion=we,G.needsLights&&(Ee.ambientLightColor.value=F.state.ambient,Ee.lightProbe.value=F.state.probe,Ee.directionalLights.value=F.state.directional,Ee.directionalLightShadows.value=F.state.directionalShadow,Ee.spotLights.value=F.state.spot,Ee.spotLightShadows.value=F.state.spotShadow,Ee.rectAreaLights.value=F.state.rectArea,Ee.ltc_1.value=F.state.rectAreaLTC1,Ee.ltc_2.value=F.state.rectAreaLTC2,Ee.pointLights.value=F.state.point,Ee.pointLightShadows.value=F.state.pointShadow,Ee.hemisphereLights.value=F.state.hemi,Ee.directionalShadowMap.value=F.state.directionalShadowMap,Ee.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ee.spotShadowMap.value=F.state.spotShadowMap,Ee.spotLightMatrix.value=F.state.spotLightMatrix,Ee.spotLightMap.value=F.state.spotLightMap,Ee.pointShadowMap.value=F.state.pointShadowMap,Ee.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=Ge,G.uniformsList=null,Ge}function xd(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=ca.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function _d(A,U){let W=De.get(A);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function _p(A,U,W,G,F){U.isScene!==!0&&(U=kt),I.resetTextureUnits();let re=U.fog,we=G.isMeshStandardMaterial?U.environment:null,Se=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ka,Ae=(G.isMeshStandardMaterial?z:T).get(G.envMap||we),Oe=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ge=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ee=!!W.morphAttributes.position,at=!!W.morphAttributes.normal,vt=!!W.morphAttributes.color,Mt=qi;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Mt=v.toneMapping);let dn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,rt=dn!==void 0?dn.length:0,Ie=De.get(G),fi=p.state.lights;if(le===!0&&(ke===!0||A!==M)){let Cn=A===M&&G.id===x;oe.setState(G,A,Cn)}let lt=!1;G.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==fi.state.version||Ie.outputColorSpace!==Se||F.isBatchedMesh&&Ie.batching===!1||!F.isBatchedMesh&&Ie.batching===!0||F.isBatchedMesh&&Ie.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ie.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ie.instancing===!1||!F.isInstancedMesh&&Ie.instancing===!0||F.isSkinnedMesh&&Ie.skinning===!1||!F.isSkinnedMesh&&Ie.skinning===!0||F.isInstancedMesh&&Ie.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ie.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ie.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ie.instancingMorph===!1&&F.morphTexture!==null||Ie.envMap!==Ae||G.fog===!0&&Ie.fog!==re||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==oe.numPlanes||Ie.numIntersection!==oe.numIntersection)||Ie.vertexAlphas!==Oe||Ie.vertexTangents!==Ge||Ie.morphTargets!==Ee||Ie.morphNormals!==at||Ie.morphColors!==vt||Ie.toneMapping!==Mt||Ie.morphTargetsCount!==rt)&&(lt=!0):(lt=!0,Ie.__version=G.version);let On=Ie.currentProgram;lt===!0&&(On=zo(G,U,F));let Hs=!1,wn=!1,Xa=!1,Tt=On.getUniforms(),Kn=Ie.uniforms;if(Ne.useProgram(On.program)&&(Hs=!0,wn=!0,Xa=!0),G.id!==x&&(x=G.id,wn=!0),Hs||M!==A){Ne.buffers.depth.getReversed()?(me.copy(A.projectionMatrix),pm(me),mm(me),Tt.setValue(B,"projectionMatrix",me)):Tt.setValue(B,"projectionMatrix",A.projectionMatrix),Tt.setValue(B,"viewMatrix",A.matrixWorldInverse);let Ni=Tt.map.cameraPosition;Ni!==void 0&&Ni.setValue(B,He.setFromMatrixPosition(A.matrixWorld)),et.logarithmicDepthBuffer&&Tt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Tt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,wn=!0,Xa=!0)}if(F.isSkinnedMesh){Tt.setOptional(B,F,"bindMatrix"),Tt.setOptional(B,F,"bindMatrixInverse");let Cn=F.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Tt.setValue(B,"boneTexture",Cn.boneTexture,I))}F.isBatchedMesh&&(Tt.setOptional(B,F,"batchingTexture"),Tt.setValue(B,"batchingTexture",F._matricesTexture,I),Tt.setOptional(B,F,"batchingIdTexture"),Tt.setValue(B,"batchingIdTexture",F._indirectTexture,I),Tt.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&Tt.setValue(B,"batchingColorTexture",F._colorsTexture,I));let $a=W.morphAttributes;if(($a.position!==void 0||$a.normal!==void 0||$a.color!==void 0)&&Be.update(F,W,On),(wn||Ie.receiveShadow!==F.receiveShadow)&&(Ie.receiveShadow=F.receiveShadow,Tt.setValue(B,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Kn.envMap.value=Ae,Kn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Kn.envMapIntensity.value=U.environmentIntensity),wn&&(Tt.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ie.needsLights&&Mp(Kn,Xa),re&&G.fog===!0&&ge.refreshFogUniforms(Kn,re),ge.refreshMaterialUniforms(Kn,G,q,se,p.state.transmissionRenderTarget[A.id]),ca.upload(B,xd(Ie),Kn,I)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ca.upload(B,xd(Ie),Kn,I),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Tt.setValue(B,"center",F.center),Tt.setValue(B,"modelViewMatrix",F.modelViewMatrix),Tt.setValue(B,"normalMatrix",F.normalMatrix),Tt.setValue(B,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Cn=G.uniformsGroups;for(let Ni=0,Ui=Cn.length;Ni<Ui;Ni++){let Md=Cn[Ni];N.update(Md,On),N.bind(Md,On)}}return On}function Mp(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Tp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,U,W){De.get(A.texture).__webglTexture=U,De.get(A.depthTexture).__webglTexture=W;let G=De.get(A);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=W===void 0,G.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,U){let W=De.get(A);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,W=0){C=A,k=U,S=W;let G=!0,F=null,re=!1,we=!1;if(A){let Ae=De.get(A);if(Ae.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(B.FRAMEBUFFER,null),G=!1;else if(Ae.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(Ae.__hasExternalTextures)I.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ee=A.depthTexture;if(Ae.__boundDepthTexture!==Ee){if(Ee!==null&&De.has(Ee)&&(A.width!==Ee.image.width||A.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(we=!0);let Ge=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?F=Ge[U][W]:F=Ge[U],re=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?F=De.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?F=Ge[W]:F=Ge,P.copy(A.viewport),V.copy(A.scissor),O=A.scissorTest}else P.copy(Pe).multiplyScalar(q).floor(),V.copy(Ze).multiplyScalar(q).floor(),O=yt;if(Ne.bindFramebuffer(B.FRAMEBUFFER,F)&&G&&Ne.drawBuffers(A,F),Ne.viewport(P),Ne.scissor(V),Ne.setScissorTest(O),re){let Ae=De.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ae.__webglTexture,W)}else if(we){let Ae=De.get(A.texture),Oe=U||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.__webglTexture,W||0,Oe)}x=-1},this.readRenderTargetPixels=function(A,U,W,G,F,re,we){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we]),Se){Ne.bindFramebuffer(B.FRAMEBUFFER,Se);try{let Ae=A.texture,Oe=Ae.format,Ge=Ae.type;if(!et.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&W>=0&&W<=A.height-F&&B.readPixels(U,W,G,F,Ye.convert(Oe),Ye.convert(Ge),re)}finally{let Ae=C!==null?De.get(C).__webglFramebuffer:null;Ne.bindFramebuffer(B.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(A,U,W,G,F,re,we){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&we!==void 0&&(Se=Se[we]),Se){let Ae=A.texture,Oe=Ae.format,Ge=Ae.type;if(!et.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=A.width-G&&W>=0&&W<=A.height-F){Ne.bindFramebuffer(B.FRAMEBUFFER,Se);let Ee=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ee),B.bufferData(B.PIXEL_PACK_BUFFER,re.byteLength,B.STREAM_READ),B.readPixels(U,W,G,F,Ye.convert(Oe),Ye.convert(Ge),0);let at=C!==null?De.get(C).__webglFramebuffer:null;Ne.bindFramebuffer(B.FRAMEBUFFER,at);let vt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await fm(B,vt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ee),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,re),B.deleteBuffer(Ee),B.deleteSync(vt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,U=null,W=0){A.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,A=arguments[1]);let G=Math.pow(2,-W),F=Math.floor(A.image.width*G),re=Math.floor(A.image.height*G),we=U!==null?U.x:0,Se=U!==null?U.y:0;I.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,we,Se,F,re),Ne.unbindTexture()},this.copyTextureToTexture=function(A,U,W=null,G=null,F=0){A.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,A=arguments[1],U=arguments[2],F=arguments[3]||0,W=null);let re,we,Se,Ae,Oe,Ge,Ee,at,vt,Mt=A.isCompressedTexture?A.mipmaps[F]:A.image;W!==null?(re=W.max.x-W.min.x,we=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Ae=W.min.x,Oe=W.min.y,Ge=W.isBox3?W.min.z:0):(re=Mt.width,we=Mt.height,Se=Mt.depth||1,Ae=0,Oe=0,Ge=0),G!==null?(Ee=G.x,at=G.y,vt=G.z):(Ee=0,at=0,vt=0);let dn=Ye.convert(U.format),rt=Ye.convert(U.type),Ie;U.isData3DTexture?(I.setTexture3D(U,0),Ie=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(I.setTexture2DArray(U,0),Ie=B.TEXTURE_2D_ARRAY):(I.setTexture2D(U,0),Ie=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let fi=B.getParameter(B.UNPACK_ROW_LENGTH),lt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),On=B.getParameter(B.UNPACK_SKIP_PIXELS),Hs=B.getParameter(B.UNPACK_SKIP_ROWS),wn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Mt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ae),B.pixelStorei(B.UNPACK_SKIP_ROWS,Oe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ge);let Xa=A.isDataArrayTexture||A.isData3DTexture,Tt=U.isDataArrayTexture||U.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Kn=De.get(A),$a=De.get(U),Cn=De.get(Kn.__renderTarget),Ni=De.get($a.__renderTarget);Ne.bindFramebuffer(B.READ_FRAMEBUFFER,Cn.__webglFramebuffer),Ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Ui=0;Ui<Se;Ui++)Xa&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(A).__webglTexture,F,Ge+Ui),A.isDepthTexture?(Tt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(U).__webglTexture,F,vt+Ui),B.blitFramebuffer(Ae,Oe,re,we,Ee,at,re,we,B.DEPTH_BUFFER_BIT,B.NEAREST)):Tt?B.copyTexSubImage3D(Ie,F,Ee,at,vt+Ui,Ae,Oe,re,we):B.copyTexSubImage2D(Ie,F,Ee,at,vt+Ui,Ae,Oe,re,we);Ne.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Tt?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ie,F,Ee,at,vt,re,we,Se,dn,rt,Mt.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,F,Ee,at,vt,re,we,Se,dn,Mt.data):B.texSubImage3D(Ie,F,Ee,at,vt,re,we,Se,dn,rt,Mt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Ee,at,re,we,dn,rt,Mt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Ee,at,Mt.width,Mt.height,dn,Mt.data):B.texSubImage2D(B.TEXTURE_2D,F,Ee,at,re,we,dn,rt,Mt);B.pixelStorei(B.UNPACK_ROW_LENGTH,fi),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,lt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,On),B.pixelStorei(B.UNPACK_SKIP_ROWS,Hs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,wn),F===0&&U.generateMipmaps&&B.generateMipmap(Ie),Ne.unbindTexture()},this.copyTextureToTexture3D=function(A,U,W=null,G=null,F=0){return A.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,G=arguments[1]||null,A=arguments[2],U=arguments[3],F=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,U,W,G,F)},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),Ne.unbindTexture()},this.resetState=function(){k=0,S=0,C=null,Ne.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var _a=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},nc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new D,Br=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),a=mt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qi=class extends ni{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ta,ja=new D,na=new D,ia=new D,sa=new ze,eo=new ze,af=new ut,hr=new D,to=new D,cr=new D,_u=new ze,Xl=new ze,Mu=new ze,Ss=class extends It{constructor(e=new Qi){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new an;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nc(t,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new Br(i,3,0,!1)),ta.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=ta,this.material=e,this.center=new ze(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let o=this.center;dr(hr.set(-.5,-.5,0),ia,o,na,s,a),dr(to.set(.5,-.5,0),ia,o,na,s,a),dr(cr.set(.5,.5,0),ia,o,na,s,a),_u.set(0,0),Xl.set(1,0),Mu.set(1,1);let r=e.ray.intersectTriangle(hr,to,cr,!1,ja);if(r===null&&(dr(to.set(-.5,.5,0),ia,o,na,s,a),Xl.set(0,1),r=e.ray.intersectTriangle(hr,cr,to,!1,ja),r===null))return;let l=e.ray.origin.distanceTo(ja);l<e.near||l>e.far||t.push({distance:l,point:ja.clone(),uv:xi.getInterpolation(ja,hr,to,cr,_u,Xl,Mu,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function dr(n,e,t,i,s,a){sa.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(eo.x=a*sa.x-s*sa.y,eo.y=s*sa.x+a*sa.y):eo.copy(sa),n.copy(e),n.x+=eo.x,n.y+=eo.y,n.applyMatrix4(af)}var ic=class extends mn{constructor(e=null,t=1,i=1,s,a,o,r,l,u=xn,d=xn,c,h){super(null,o,r,l,u,d,s,a,c,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new ut,Tu=new ut,ur=[],Su=new qn,hv=new ut,no=new Gt,io=new Ai,Ma=class extends Gt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),Su.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,aa),io.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,o=e*a+1;for(let r=0;r<i.length;r++)i[r]=s[o+r]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),e.ray.intersectsSphere(io)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,aa),Tu.multiplyMatrices(i,aa),no.matrixWorld=Tu,no.raycast(e,ur);for(let o=0,r=ur.length;o<r;o++){let l=ur[o];l.instanceId=a,l.object=this,t.push(l)}ur.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ic(new Float32Array(s*this.count),s,this.count,Tc,ei));let a=this.morphTexture.source.data.data,o=0;for(let u=0;u<i.length;u++)o+=i[u];let r=this.geometry.morphTargetsRelative?1:1-o,l=s*e;a[l]=r,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var fo=class extends ni{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Hr=new D,zr=new D,Au=new ut,so=new ya,fr=new Ai,$l=new D,Eu=new D,sc=class extends It{constructor(e=new an,t=new fo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)Hr.fromBufferAttribute(t,s-1),zr.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Hr.distanceTo(zr);e.setAttribute("lineDistance",new Rn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere),fr.applyMatrix4(s),fr.radius+=a,e.ray.intersectsSphere(fr)===!1)return;Au.copy(s).invert(),so.copy(e.ray).applyMatrix4(Au);let r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,u=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=u){let p=d.getX(y),w=d.getX(y+1),b=pr(this,e,so,l,p,w);b&&t.push(b)}if(this.isLineLoop){let y=d.getX(g-1),m=d.getX(f),p=pr(this,e,so,l,y,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=u){let p=pr(this,e,so,l,y,y+1);p&&t.push(p)}if(this.isLineLoop){let y=pr(this,e,so,l,g-1,f);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}};function pr(n,e,t,i,s,a){let o=n.geometry.attributes.position;if(Hr.fromBufferAttribute(o,s),zr.fromBufferAttribute(o,a),t.distanceSqToSegment(Hr,zr,$l,Eu)>i)return;$l.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo($l);if(!(l<e.near||l>e.far))return{distance:l,point:Eu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var ku=new D,Cu=new D,Vr=class extends sc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)ku.fromBufferAttribute(t,s),Cu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ku.distanceTo(Cu);e.setAttribute("lineDistance",new Rn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var As=class extends ni{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new ut,ac=new ya,mr=new Ai,gr=new D,Ta=class extends It{constructor(e=new an,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mr.copy(i.boundingSphere),mr.applyMatrix4(s),mr.radius+=a,e.ray.intersectsSphere(mr)===!1)return;Iu.copy(s).invert(),ac.copy(e.ray).applyMatrix4(Iu);let r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,u=i.index,c=i.attributes.position;if(u!==null){let h=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=h,y=f;g<y;g++){let m=u.getX(g);gr.fromBufferAttribute(c,m),Ru(gr,m,l,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=h,y=f;g<y;g++)gr.fromBufferAttribute(c,g),Ru(gr,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){let r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}};function Ru(n,e,t,i,s,a,o){let r=ac.distanceSqToPoint(n);if(r<t){let l=new D;ac.closestPointToPoint(n,l),l.applyMatrix4(i);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;a.push({distance:u,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sa=class extends mn{constructor(e,t,i,s,a,o,r,l,u){super(e,t,i,s,a,o,r,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yr=new D,wr=new D,Zl=new D,vr=new xi,Wr=class extends an{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),a=Math.cos(Ar*t),o=e.getIndex(),r=e.getAttribute("position"),l=o?o.count:r.count,u=[0,0,0],d=["a","b","c"],c=new Array(3),h={},f=[];for(let g=0;g<l;g+=3){o?(u[0]=o.getX(g),u[1]=o.getX(g+1),u[2]=o.getX(g+2)):(u[0]=g,u[1]=g+1,u[2]=g+2);let{a:y,b:m,c:p}=vr;if(y.fromBufferAttribute(r,u[0]),m.fromBufferAttribute(r,u[1]),p.fromBufferAttribute(r,u[2]),vr.getNormal(Zl),c[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,c[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,c[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let w=0;w<3;w++){let b=(w+1)%3,v=c[w],E=c[b],k=vr[d[w]],S=vr[d[b]],C=`${v}_${E}`,x=`${E}_${v}`;x in h&&h[x]?(Zl.dot(h[x].normal)<=a&&(f.push(k.x,k.y,k.z),f.push(S.x,S.y,S.z)),h[x]=null):C in h||(h[C]={index0:u[w],index1:u[b],normal:Zl.clone()})}}for(let g in h)if(h[g]){let{index0:y,index1:m}=h[g];yr.fromBufferAttribute(r,y),wr.fromBufferAttribute(r,m),f.push(yr.x,yr.y,yr.z),f.push(wr.x,wr.y,wr.z)}this.setAttribute("position",new Rn(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var Mn=class extends ni{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$u,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function br(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Aa=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let r=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===r)break;if(a=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=a)){let r=t[1];e<r&&(i=2,a=r);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}o=i,i=0;break t}break n}for(;i<o;){let r=i+o>>>1;e<t[r]?o=r:i=r+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let o=0;o!==s;++o)t[o]=i[a+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends Aa{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ed,endingEnd:Ed}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,o=e+1,r=s[a],l=s[o];if(r===void 0)switch(this.getSettings_().endingStart){case kd:a=e,r=2*t-i;break;case Cd:a=s.length-2,r=t+s[a]-s[a+1];break;default:a=e,r=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kd:o=e,l=2*i-t;break;case Cd:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let u=(i-t)*.5,d=this.valueSize;this._weightPrev=u/(t-r),this._weightNext=u/(l-i),this._offsetPrev=a*d,this._offsetNext=o*d}interpolate_(e,t,i,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=e*r,u=l-r,d=this._offsetPrev,c=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,w=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,b=(-1-f)*m+(1.5+f)*y+.5*g,v=f*m-f*y;for(let E=0;E!==r;++E)a[E]=p*o[d+E]+w*o[u+E]+b*o[l+E]+v*o[c+E];return a}},rc=class extends Aa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=e*r,u=l-r,d=(i-t)/(s-t),c=1-d;for(let h=0;h!==r;++h)a[h]=o[u+h]*c+o[l+h]*d;return a}},lc=class extends Aa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Er:t=this.InterpolantFactoryMethodDiscrete;break;case Fh:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Fh;case this.InterpolantFactoryMethodSmooth:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,a=0,o=s-1;for(;a!==s&&i[a]<e;)++a;for(;o!==-1&&i[o]>t;)--o;if(++o,a!==0||o!==s){a>=o&&(o=Math.max(o,1),a=o-1);let r=this.getValueSize();this.times=i.slice(a,o),this.values=this.values.slice(a*r,o*r)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let r=0;r!==a;r++){let l=i[r];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,l,o),e=!1;break}o=l}if(s!==void 0&&cv(s))for(let r=0,l=s.length;r!==l;++r){let u=s[r];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vl,a=e.length-1,o=1;for(let r=1;r<a;++r){let l=!1,u=e[r],d=e[r+1];if(u!==d&&(r!==1||u!==e[0]))if(s)l=!0;else{let c=r*i,h=c-i,f=c+i;for(let g=0;g!==i;++g){let y=t[c+g];if(y!==t[h+g]||y!==t[f+g]){l=!0;break}}}if(l){if(r!==o){e[o]=e[r];let c=r*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[c+f]}++o}}if(a>0){e[o]=e[a];for(let r=a*i,l=o*i,u=0;u!==i;++u)t[l+u]=t[r+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Fh;var Es=class extends Yn{constructor(e,t,i){super(e,t,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Er;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends Yn{};hc.prototype.ValueTypeName="color";var cc=class extends Yn{};cc.prototype.ValueTypeName="number";var dc=class extends Aa{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,o=this.sampleValues,r=this.valueSize,l=(i-t)/(s-t),u=e*r;for(let d=u+r;u!==d;u+=4)Zi.slerpFlat(a,0,o,u-r,o,u,l);return a}},Gr=class extends Yn{InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Yn{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Er;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends Yn{};uc.prototype.ValueTypeName="vector";var fc=class{constructor(e,t,i){let s=this,a=!1,o=0,r=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){r++,a===!1&&s.onStart!==void 0&&s.onStart(d,o,r),a=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,r),o===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,c){return u.push(d,c),this},this.removeHandler=function(d){let c=u.indexOf(d);return c!==-1&&u.splice(c,2),this},this.getHandler=function(d){for(let c=0,h=u.length;c<h;c+=2){let f=u[c],g=u[c+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}},dv=new fc,pc=class{constructor(e){this.manager=e!==void 0?e:dv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var po=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ji=class extends po{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kl=new ut,Pu=new D,Lu=new D,qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pu),Lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lu),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Du=new ut,ao=new D,Ql=new D,mc=class extends qr{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,a=e.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),i.position.copy(ao),Ql.copy(i.position),Ql.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ql),i.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),Du.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Du)}},Cs=class extends po{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gc=class extends qr{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ji=class extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new gc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Cc="\\[\\]\\.:\\/",uv=new RegExp("["+Cc+"]","g"),Ic="[^"+Cc+"]",fv="[^"+Cc.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Ic),mv=/(WCOD+)?/.source.replace("WCOD",fv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),yv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),wv=new RegExp("^"+pv+mv+gv+yv+"$"),vv=["material","materials","bones","map"],yc=class{constructor(e,t,i){let s=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uv,"")}static parseTrackName(e){let t=wv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);vv.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let o=0;o<a.length;o++){let r=a[o];if(r.name===t||r.uuid===t)return r;let l=i(r.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let o=e[s];if(o===void 0){let u=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=yc;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _b=new Float32Array(1);var Nu=new ut,Ea=class{constructor(e,t,i=0,s=1/0){this.ray=new ya(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(e,t=!0,i=[]){return wc(e,this,i,t),i.sort(Uu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)wc(e[s],this,i,t);return i.sort(Uu),i}};function Uu(n,e){return n.distance-e.distance}function wc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let o=0,r=a.length;o<r;o++)wc(a[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Rc={"before-dawn":[["A smoke covers the people. A creature comes out of the earth and speaks to them.","Q44:10-11 Q27:82"],["You think the mountains are solid, but they will drift past like clouds.","Q27:88"],["Someone asked: who can give life to bones that have crumbled? Say: the One who made them the first time.","Q36:78-79"],["The earth opens for Muhammad ﷺ before anyone else. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T3148 T3615"]],"white-plain":[["The whole world will feel as if it had lasted one hour, or one evening, or one morning.","Q10:45 Q79:46"],["Nobody is left behind. Everyone is brought before their Lord in rows.","Q18:47-48"],["Each person comes alone, just as they were first created, with everything they owned left behind.","Q6:94 Q19:93-95"],["All people, the first and the last, are on one level place. Everyone can hear the caller, and one look can take them all in.","B3340"],["People become three groups: those of the right, those of the left, and those who raced ahead. They are the ones brought near.","Q56:7-11"],["A pilgrim fell and died at Arafat. The Prophet ﷺ said he will be raised saying labbayk.","B1265"],["Someone wounded in Allah's cause comes with a wound the color of blood and the scent of musk.","B2803"],["Every human, jinn or creature that hears the call to prayer will be a witness for the one who called it.","B609"],["Those who are fair, in ruling and with their families, sit on pulpits of light.","M1827"],["The proud are gathered as small as specks, with shame covering them from every side.","T2492",1],["Whoever turned away from Allah's reminder is raised blind, and asks: my Lord, why, when I used to see?","Q20:124-126",1],["Everyone who betrayed a trust has a flag that shows what they did.","B6178 B3188",1],["What people greedily held back is hung around their necks. Whoever took land that was not theirs wears it, down through seven earths.","Q3:180 B2452",1],["Whoever stole from what belonged to everybody comes carrying it: a sheep bleating, a horse neighing, a camel grunting.","B3073",1],["Someone who kept begging from people comes with no flesh on his face.","B1474",1],["No friend asks after a friend. The guilty would give up everyone on earth to be saved.","Q70:10-14",1],["The wrongdoer bites his hands and says: I wish I had followed the Messenger. I wish I had not taken that one for a friend.","Q25:27-29",1],["Those who were followed turn away from those who followed them.","Q2:166-167",1],["Shaytan says: Allah's promise to you was true. I made you a promise, and I broke it. I only called you, and you answered. Blame yourselves.","Q14:22",1]],"long-wait":[["The banner of praise is in his hand ﷺ. Adam and every other prophet stand under it, and he says: this is no boast. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T3148 T3615"],["Whoever hears the call to prayer, and then asks Allah to raise Muhammad ﷺ to the Praised Station, will have his intercession.","B614"]],"blotted-page":[["The earth shines with the light of its Lord. The book is laid open, and the prophets and the witnesses are brought.","Q39:69"],["Every people is called with its record. Nobody is wronged by even as much as a thread.","Q17:71"],["Every secret is tested on that day.","Q86:9-10"],["Nobody carries the load of another. Each person sees what they worked for, and is repaid in full.","Q6:164 Q53:38-41"]],"five-lamps":[["A witness is brought from every people, and Muhammad ﷺ is brought as a witness.","Q4:41 Q16:89"],["Allah gathers the messengers and asks how people answered them. They say: we have no knowledge. You know everything unseen.","Q5:109"],["Allah asks Isa: did you tell people to worship you and your mother? He says: glory to You! I told them only what You commanded me: worship Allah, my Lord and your Lord.","Q5:116-117"],["Allah says: this is the day when truthful people are helped by their truth.","Q5:119"],["Allah will not look at a person who kept spare water from a traveler, one who gave his promise to a ruler only for gain, or one who swore a false oath to sell his goods.","B2358",1],["Someone who refused to believe is asked: if you had the whole earth in gold, would you give it to be free? Yes, he says. He is told: you were asked for something easier than that.","B6538 Q3:91",1]],"honest-merchant":[["Charity as small as one date, if it was earned honestly, Allah accepts and makes it grow until it is like a mountain.","B1410"],["People come forward in separate groups to be shown what they did.","Q99:6"],["The deeds of those who did not expect to meet Allah become like scattered dust.","Q25:21-23",1]],"bridge-of-lanterns":[["Before the bridge a caller says: let everyone follow what they used to worship. Those who worshipped the sun follow the sun. This people stays, and waits for its Lord.","B7437 B4581"],["On the day the Quran calls the day the Shin is uncovered, every believing man and woman bows down to Allah. Those who prayed only to be seen try to bow, and their backs stay stiff.","Q68:42-43 B4919"],["Among the first people to cross are the poor who left their homes for Allah.","M315"],["The Fire does not touch an eye that wept from awe of Allah, or an eye that stayed awake on guard for His sake.","T1639"],["A mother who lost young children, even two, is shielded from the Fire by them.","B1249",1]],home:[["There is a gate for those who prayed, a gate for those who strove, a gate for those who gave, and Ar-Rayyan for those who fasted. Abu Bakr asked if anyone would be called from all of them. The Prophet ﷺ said: yes, and I hope you will be one of them.","B1897"],["A man had nothing ready for that day except love for Allah and His Messenger. The Prophet ﷺ told him: you will be with those you love.","B3688 B6169"],["Whoever looks after an orphan is as near to the Prophet ﷺ in Paradise as two fingers of one hand.","B6005"],["Whoever raises two girls well until they are grown comes on that day side by side with him ﷺ.","M2631"],["The one who kept the Quran close is told: recite, and rise. Your place is at the last verse you recite.","AD1464 T2914"],["It is as wide as the heavens and the earth.","Q57:21"],["The people of Paradise call across: we found our Lord's promise true. Did you find it true? They say: yes. The people of the Fire call back: pour some water on us.","Q7:44 Q7:50",1],["The person who had the easiest life is dipped once in the Fire and remembers no comfort. The person who had the hardest life is dipped once in Paradise and remembers no hardship.","M2807",1]]};var jt=[{id:"before-dawn",n:1,title:"Before Dawn",stage:"The Horn",ask:"If you had to leave tonight, whom would you want to say something kind to first?",verse:{ref:"36:51",say:"The Horn is blown, and at once they are hurrying from their graves to their Lord."},tell:[["You packed in a hurry, and you still stopped to say goodbye. That was wise."],["One day this whole world will come to its end. Nobody knows when. People asked the Prophet ﷺ, and he was told to say: only my Lord knows."],["It will come suddenly. Two people will be holding a cloth between them to buy and sell, and they will not finish folding it."],["An angel already holds the Horn to his lips, listening for the order. When the companions felt afraid, the Prophet ﷺ gave them words: Allah is enough for us, and He is the best to rely on."],["The Horn is blown once. Everyone in the heavens and on the earth falls, except whoever Allah wills."],["The sky splits and turns the color of a rose. The stars fall. The mountains drift apart like fluffed wool, until the earth is flat and bare."],["Allah holds the earth and folds up the heavens, and says: I am the King. Where are the kings of the earth?"],["Then rain comes down, and people grow again the way plants grow. The Horn is blown a second time, and everyone is standing."],["The One who made you once can make you again. That is not hard for Him."]],all:[["Only Allah knows when the Hour is. The Prophet ﷺ was told to say so.","Q7:187 Q31:34"],["It comes suddenly. Two people with a cloth between them will not finish their sale. Someone will lift food to his mouth and not eat it.","B6506"],["Ten great signs come before it: the smoke, the Dajjal, the beast, the sun rising from the west, the return of Isa son of Maryam, Gog and Magog, three great landslides in the east, the west and Arabia, and a fire from Yemen that drives people to their gathering place.","M2901"],["When the sun rises from the west everyone will believe, but belief that begins only then will not help.","B6506 Q6:158",1],["The last Hour will come on a Friday.","M854"],["The Horn is a thing that is blown into.","AD4742"],["The angel of the Horn has it at his lips, listening for the order. The Prophet ﷺ taught us to say: Allah is enough for us, and He is the best to rely on. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T2431"],["At the first blast, everyone in the heavens and on the earth falls, except whoever Allah wills.","Q39:68 Q27:87"],["People will be in the middle of an argument. They will have no time to leave a message or go home.","Q36:49-50"],["Between the two blasts is forty. Abu Hurairah would not say if it was days, months or years.","B4814 B4935"],["The sky splits and turns rose-red. The stars fall and scatter. The sun is wrapped up, and the sun and moon are joined.","Q55:37 Q81:1-2 Q82:1-2 Q75:8-9"],["The mountains are moved, become like fluffed wool, and vanish until the land is level. The seas burst out.","Q101:5 Q81:3 Q20:105-107 Q82:3"],["The earth shakes with its last earthquake, throws out what is inside it, and tells its news, because its Lord told it to.","Q99:1-5 Q84:1-5"],["This earth is changed for another earth, and the heavens too.","Q14:48"],["Allah holds the earth and rolls up the heavens and says: I am the King. Where are the kings of the earth?","B4812 Q39:67 Q21:104"],["Allah sends water from the sky, and bodies grow again. Everything of a person had turned to dust except one small bone at the base of the back, and from it they are made again.","B4935 B4814"],["At the second blast, all at once, everyone is standing and looking.","Q39:68 Q36:51 Q79:13-14"],["The Prophet ﷺ will be the first to wake, and will find Musa holding the side of the Throne.","B2411"],["The Quran gives that day many names: the Day of Decision, the Day of Gathering, the Day of Meeting, the Day of Regret, the Striking Calamity.","Q78:17 Q64:9 Q40:15 Q19:39 Q101:1-3"]]},{id:"white-plain",n:2,title:"The White Plain",stage:"The Gathering",ask:"Who could use a little shade from you this week?",verse:{ref:"21:103",say:"The greatest terror does not sadden them. The angels meet them: This is your day, the one you were promised."},tell:[["You gave seven tired people shade. Listen to why that number matters."],["On that day everyone who ever lived will be gathered on one wide, pale land, smooth as a loaf of bread, with nothing on it to hide behind."],["They come as they were first made, barefoot and with nothing. Aisha asked if people would not stare at each other. The Prophet ﷺ said it would be far too serious for that."],["The first to be given clothes will be Ibrahim."],["Every voice is hushed. You would hear only the whisper of footsteps."],["The sun is brought close, and people stand in their own sweat. For some it reaches the knees, for some the waist, for some the mouth.",1],["People run from their own brother, mother and father, because each has enough to think about.",1],["The angels stand in rows upon rows. The Fire is brought into view, held by seventy thousand reins.",1],["But there is shade. Allah will shade seven: a fair leader. Someone young who grew up worshipping Him. Someone whose heart is tied to the mosque."],["Two who love each other for Allah. Someone invited to do wrong who says, I fear Allah. Someone who gives so secretly that the left hand does not know. And someone who remembers Allah alone, and cries."],["To the people who believed, the angels say: this is your day. Nobody will be wronged today."]],all:[["People come out of their graves and hurry toward the caller, like locusts spreading.","Q36:51 Q54:7-8"],["They ask: who woke us from our sleeping place? The answer comes: this is what the Most Merciful promised.","Q36:52"],["They are gathered barefoot and unclothed, as they were first created. It will be too serious for anyone to look at another.","B6527 M2859 Q21:104"],["The first to be clothed is Ibrahim.","B3349"],["The land is reddish-white like a loaf of fine bread, with no landmarks.","B6521"],["Every voice is hushed before the Most Merciful. Only a whisper is heard.","Q20:108"],["The day is as long as fifty thousand years.","Q70:4 M987"],["The sun is brought within a mile. People sweat as much as their deeds deserve: some to the knees, some to the waist, some to the mouth.","M2864 B6532",1],["A person runs from his brother, his mother, his father, his wife and his children.","Q80:34-37",1],["That day turns the hair of children white, and a nursing mother forgets her baby.","Q73:17 Q22:1-2",1],["Every soul comes with one who drives it and one who bears witness.","Q50:21"],["The angels stand rank upon rank. Eight carry the Throne.","Q89:22 Q69:17"],["The Fire is brought into view with seventy thousand reins, and seventy thousand angels hold each rein.","Q89:23 M2842",1],["Some are gathered on their faces. The One who made them walk on two feet is able to do that.","B6523 Q17:97",1],["People are gathered in three ways: some hoping and fearing, some riding two, three or ten to a camel, and the rest driven by a fire that stays with them.","B6522",1],["Whose is the kingdom today? It is Allah's, the One. No injustice today.","Q40:16-17"],["Allah gives shade to seven: a fair ruler, a youth who grew up in worship, one whose heart is attached to the mosque, two who love each other for Allah, one who refuses temptation out of fear of Allah, one who gives in secret, and one who remembers Allah alone and weeps.","B660"],["Allah asks: where are those who loved each other for My glory? Today I shade them.","M2566"],["Whoever gives more time to someone who cannot pay a debt, or lets it go, is given that shade.","T1306"],["Surah Al-Baqarah and Surah Al Imran come like two clouds or two flocks of birds, pleading for those who recited them.","M804"],["Those who kept back the share of the poor are punished with that very gold and silver.","M987",1],["Some faces are bright, laughing at good news. Others are covered in dust.","Q80:38-41",1],["The greatest terror does not sadden the good. The angels meet them and say: this is your day.","Q21:101-103"]]},{id:"long-wait",n:3,title:"The Long Wait",stage:"The great intercession",ask:"When did somebody speak up for you?",verse:{ref:"17:79",say:"Rise from sleep to pray in part of the night, an extra gift for you. It may be that your Lord will raise you to a praised station."},tell:[["You listened to people nobody was listening to, and you spoke for them. There is a word for speaking for someone. It is intercession."],["On that day people will wait so long that they look for someone to speak to Allah for them."],["They go to Adam. He says, go to Nuh. Nuh says, go to Ibrahim. Ibrahim sends them to Musa, and Musa sends them to Isa."],["Isa says, go to Muhammad ﷺ. And he says yes."],["He bows down before Allah, and praises Him with words that Allah teaches him in that moment."],["Then it is said: Muhammad, raise your head. Ask, and you will be given. Speak for them, and it will be accepted. And he says: my people, my Lord. My people."],["Every prophet had one prayer that was sure to be answered. The others used theirs in this world. He ﷺ saved his for that day, for us."],["Nobody speaks for anyone unless Allah allows it. The angels will speak for people, and the prophets, and the believers. The Quran will speak for those who kept it close."],["Even people who had fallen into the Fire will be brought out, if there was a speck of faith in the heart.",1],["Abu Hurairah asked who would be happiest with this gift. The Prophet ﷺ said: whoever says La ilaha illallah and means it with the whole heart."]],all:[["People wait so long that they look for someone to ask their Lord to relieve them.","B7410"],["They go to Adam, then Nuh, Ibrahim, Musa and Isa. Each sends them on to the next.","B4712 B7410"],["Isa sends them to Muhammad ﷺ. He bows down and praises Allah with words Allah gives him then.","B4712 B7410"],["He is told: raise your head. Ask, and you will be given. Intercede, and it will be accepted. He says: my people, my Lord.","B4712"],["This is the Praised Station.","Q17:79 B4718"],["He ﷺ is the first to intercede, and the first whose intercession is accepted.","M2278"],["Every prophet had one prayer sure to be answered. He ﷺ kept his for his people on that day.","B6304 M199"],["He was given a choice: half of his people in Paradise, or intercession. He chose intercession, for everyone who dies without worshipping anything beside Allah.","T2441"],["The happiest with it is whoever says La ilaha illallah sincerely from the heart.","B99"],["It is also for those of his people who did major sins.","T2435 AD4739"],["Nobody intercedes except by Allah's permission.","Q2:255 Q20:109 Q21:28"],["The Quran comes as an intercessor for those who recited it.","M804"],["The angels, the prophets and the believers intercede.","M183 B7439"],["Whoever said La ilaha illallah with the weight of a barley grain of good in the heart is brought out of the Fire. Then the weight of a wheat grain. Then the weight of a speck.","B7410",1],["Then Allah says that by His might He will bring out everyone who said La ilaha illallah.","B7510",1],["Last of all, the Most Merciful brings out people who had never done any good.","M183",1],["Those who did wrong and never turned back will have no close friend and nobody to speak for them.","Q40:18",1]]},{id:"blotted-page",n:4,title:"The Blotted Page",stage:"The books",ask:"What is a mistake you were glad you put right?",verse:{ref:"69:19",say:"As for the one given his book in his right hand, he says: Here! Read my book!"},tell:[["You could have hidden that blot. You told her, and you wrote the page again. Now listen to this."],["Two noble angels write down what each of us does. If you mean to do something good and cannot, it is still written as good. If you do it, it is written ten times, and up to seven hundred times."],["If you think of doing wrong and stop yourself, that is written as good too."],["On that day the books are opened. Each person is told: read your own book. Nothing small or large is missing from it."],["Some are given their book in the right hand. They are so happy that they call out to everyone: here, read my book!"],["Some are given it in the left hand, or behind the back, and wish they had never seen it.",1],["If someone argues, his mouth is closed, and his hands and feet tell what they did.",1],["But listen to how Allah treats the one who believes. He brings him close and covers him, so nobody else can hear. He asks: do you remember this mistake? And this one?"],["Yes, my Lord, he says, and he thinks he is lost. Allah says: I hid these for you in the world, and today I forgive them."],["Another man is shown his small mistakes, and told that every one has been changed into a good deed. My Lord, he says, I did other things, and I don't see them here! When the Prophet ﷺ told this, he laughed until his teeth showed."],["Whoever covers someone's fault, Allah will cover his on that day."]],all:[["Noble angels write down everything we do and say.","Q82:10-12 Q50:17-18"],["A good deed you intend is written as one. Done, it is written as ten, and up to seven hundred times and more. A wrong you give up is written as a good deed. Done, it is written as one.","B6491 Q6:160"],["Each person's book is brought out, wide open: read your book.","Q17:13-14"],["It leaves out nothing, small or great. Everyone finds what they did in front of them.","Q18:49 Q3:30"],["Every nation is kneeling, and is called to its book.","Q45:28-29"],["Those given their book in the right hand say: here, read my book. Their account is easy, and they go back to their people happy.","Q69:19-22 Q84:7-9"],["Those given it in the left hand, or behind the back, wish they had never been given it.","Q69:25-29 Q84:10-12",1],["The record of the good is in Illiyyun. The record of the wicked is in Sijjin.","Q83:18-21 Q83:7-9"],["The easy account means only being shown your deeds. Whoever is questioned closely about them is ruined.","B6537",1],["Allah brings a believer close, covers him, and says: I hid these sins for you in the world, and I forgive them today.","B2441"],["A man is shown his small sins and told each is replaced by a good deed. He says: my Lord, I did things I do not see here.","M190"],["Whoever repents, believes and does good, Allah changes their bad deeds into good ones.","Q25:70"],["If someone denies, his mouth is sealed, and his hands, feet and skin speak.","Q36:65 Q41:20-21 M2969",1],["Whoever covers the fault of a Muslim, Allah covers his on the Day of Resurrection.","B2442"]]},{id:"five-lamps",n:5,title:"Five Lamps",stage:"The questions",ask:"What was the best hour of your day, and what made it good?",verse:{ref:"102:8",say:"Then on that day you will surely be asked about every comfort."},tell:[["Eight hours, and you lit all five lamps. Those five were not chosen by chance."],["The Prophet ﷺ said that nobody's feet will move on that day until they are asked. What did you do with your life? What did you do with your body, while it was strong?"],["What did you do with what you knew? And your money: how did you earn it, and where did you spend it?"],["Of all our deeds, the first to be looked at is prayer. If something is missing from it, Allah says: see if My servant prayed extra. And the gap is filled."],["We will be asked about comforts too. Once the Prophet ﷺ was hungry, and a friend gave him dates and cool water. He said: you will be asked about this."],["Allah will speak to each of us, with nobody in between."],["He will say: I was sick, and you did not visit Me. The person will say: how could I visit You, when You are the Lord of the worlds? And Allah will say: My servant was sick. If you had visited him, you would have found Me with him."],["Even the sheep with no horns will be given its rights from the sheep that butted it."],["Some will come with prayers and fasts, but they insulted this one and took from that one. Their good deeds are given away to the people they hurt, until nothing is left.",1],["The first to be judged are three who fought, taught and gave only so that people would praise them. They are thrown into the Fire.",1],["So give what you can, even half a date. And if you do not have that, give a kind word. The Prophet ﷺ said that even this protects you."]],all:[["Nobody's feet move until they are asked about their life, their knowledge, their wealth and how they earned and spent it, and their body. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T2417 T2416"],["The first deed looked at is prayer. If something is missing, it is completed from extra prayers.","AD864 T413"],["The first matter judged between people is the shedding of blood.","B6533",1],["Hearing, sight and the heart will all be asked about.","Q17:36"],["We will be asked about every comfort, even dates and cool water.","Q102:8 M2038"],["Allah will speak to each person with no translator between them.","B6539"],["Protect yourself from the Fire, even with half a date in charity. If you have none, with a good word.","B6540 M1016",1],["Allah will say: I was sick and you did not visit Me. I was hungry and you did not feed Me. I was thirsty and you did not give Me a drink. It was His servant who was sick, hungry and thirsty.","M2569"],["The truly bankrupt person comes with prayer, fasting and charity, but hurt so many people that his good deeds are given to them. When these run out, their sins are put on him.","M2581",1],["Every right is given back, even to the hornless sheep from the horned one.","M2582"],["The messengers are asked too. Nuh's people deny that he warned them, and the people of Muhammad ﷺ bear witness for him.","Q7:6 B4487 Q2:143"],["The first judged are a fighter, a scholar and a rich giver who did it all to be praised. They are thrown into the Fire.","M1905",1],["Whoever eases someone's hardship, Allah eases one of theirs on that day.","B2442"],["Doing wrong to others will be darkness on the Day of Resurrection.","B2447 M2578"],["Seventy thousand enter Paradise with no account at all, and with every thousand of them seventy thousand more.","B6541 T2437"]]},{id:"honest-merchant",n:6,title:"The Honest Merchant",stage:"The Scales",ask:"What small good thing did you see somebody do today?",verse:{ref:"99:7",say:"Whoever does a speck's weight of good will see it."},tell:[["You found the bag that was short. A cheating scale can fool a market. It cannot fool the One who made the market."],["The Quran says: woe to those who give less than they should. Do they not think they will be raised, for a mighty day?"],["On that day Allah sets up Scales that are perfectly fair. Nobody is wronged by anything, not even by the weight of a mustard seed. Allah brings it out and counts it."],["Whose scale is heavy with good will live in happiness."],["Whose scale is light has lost, and his home is the Fire.",1],["A big, important man may come and not weigh as much as a mosquito's wing.",1],["Do you know the heaviest thing on it? The Prophet ﷺ said: nothing is heavier than good character."],["Alhamdulillah fills the Scales. And there are two small phrases, light on the tongue and heavy there, that the Most Merciful loves: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim."],["One man will see ninety-nine scrolls of his mistakes, each as long as the eye can see. Then one small card is brought. It says: La ilaha illallah, Muhammad is His servant and messenger."],["What can one card do against all this, he asks. He is told: you will not be wronged. And the card outweighs every scroll."]],all:[["Allah sets up fair Scales. Nobody is wronged, not even by the weight of a mustard seed.","Q21:47"],["Those whose scales are heavy are the successful, in a pleasant life.","Q7:8 Q23:102 Q101:6-7"],["Those whose scales are light have lost themselves. Their home is the Fire.","Q7:9 Q23:103 Q101:8-11",1],["Nothing is heavier on the Scales than good character.","AD4799 T2002"],["Two phrases are light on the tongue, heavy on the Scales and loved by the Most Merciful: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim.","B7563"],["Alhamdulillah fills the Scales.","M223"],["A card with the testimony of faith outweighs ninety-nine scrolls of sins.","T2639"],["A huge man may not weigh a mosquito's wing before Allah.","B4729 Q18:105",1],["Whoever does a speck's weight of good will see it, and whoever does a speck's weight of wrong will see it.","Q99:7-8"],["A good deed is multiplied. A bad deed is repaid only with one like it.","Q4:40 Q6:160"],["The balance is in Allah's hand. He lowers and raises.","B7411"],["Woe to those who cheat in measuring. Do they not think they will be raised for a mighty day?","Q83:1-6"],["Anas asked the Prophet ﷺ where to find him on that day. He said: look for me first at the bridge, then at the Scales, then at the Basin.","T2433"]]},{id:"thirsty-caravan",n:7,title:"The Thirsty Caravan",stage:"The Basin",ask:"Who waits for you when you come home?",verse:{ref:"108:1",say:"We have given you al-Kawthar, the great abundance."},tell:[["You brought the water to everyone, even the last tent. Now I will tell you about water that ends all thirst."],["The Prophet ﷺ has a great Basin on that day. It takes a month to walk across."],["Its water is whiter than milk and sweeter than honey, and it smells better than musk. Its cups are more than the stars on a clear night."],["Two streams pour into it from Paradise. Whoever drinks from it will never be thirsty again."],["He said: I will be there before you. He will be waiting."],["His friends asked how he would know people he had never met. He said: your faces, hands and feet will shine from the water of wudu."],["Some will come near and be turned away. He will call for them, and be told: you do not know what they changed after you.",1],["In Paradise there is a river given to him, called al-Kawthar. Its banks are tents of hollow pearl, and its mud is musk."],["To people who were treated unfairly he said: be patient until you meet me at the Basin."]],all:[["The Basin takes a month to cross. Its water is whiter than milk, its smell better than musk, its cups like the stars. Whoever drinks is never thirsty again.","B6579"],["Its water is sweeter than honey, and two spouts from Paradise pour into it.","M2300"],["It is as wide as from Aila to Sana in Yemen.","B6580"],["He ﷺ goes there ahead of us.","B6575"],["He will know his people by their shining faces, hands and feet, from wudu.","M247"],["Some who had known him are turned away, because of what they changed after him.","B6582 B6585",1],["Al-Kawthar is a river given to him, with tents of hollow pearl on both banks and mud of musk.","Q108:1 B6581 M400"],["He ﷺ said: my pulpit is on my Basin.","B1196"],["Every prophet has a basin, and he ﷺ hopes his will have the most visitors. (Al-Albani graded this sound, Zubair Ali Zai weak.)","T2443"],["Be patient until you meet me at the Basin.","B3792"]]},{id:"bridge-of-lanterns",n:8,title:"The Bridge of Lanterns",stage:"As-Sirat, the bridge",ask:"What is a promise you are glad you kept?",verse:{ref:"57:12",say:"On the day you see the believing men and women, their light running ahead of them and on their right: Good news for you today: gardens with rivers flowing beneath them, where you will stay forever. That is the great success."},tell:[["Everyone is across. Sit. There is another bridge we are told about."],["It is called As-Sirat. Before it there is darkness. On the other side is Jannah."],["It is laid over the Fire, and everyone must pass that way.",1],["It is slippery, and along its sides are hooks, like the thorns of the sa'dan plant. Only Allah knows how large they are.",1],["The Quran says the light of the believers will run ahead of them and on their right. They will say: our Lord, make our light complete, and forgive us."],["Those who only pretended to believe will call out: wait for us, let us share your light. And a wall is set between them, with a door. Inside it is mercy.",1],["Two things are sent to stand on either side of the bridge: trust, and family. That is why we keep promises. That is why we call our grandmothers."],["The Prophet ﷺ crosses first, with his people. Then he stands there asking for us: my Lord, save, save."],["Some cross like the blink of an eye. Some like lightning, some like the wind, some like birds and fast horses, some running, some walking. The last is dragged across."],["Some arrive safe. Some arrive scratched. And some fall.",1],["Those who are safe do not forget them. They plead: our Lord, our brothers! They prayed with us and fasted with us. And Allah says: go, and bring out anyone with faith in the heart, even the weight of a speck.",1],["They are put in the River of Life, and they grow again like seeds beside a stream. The very last one to leave the Fire is given as much as this world, and ten times more.",1],["Allah wrote: My mercy overcomes My anger. He kept ninety-nine parts of mercy for that day."],["So we gather light while we can. And we ask Allah to carry us, because nobody crosses without His mercy."]],all:[["The bridge is laid over the Fire.","B806 B7439",1],["Every one of you will come to it. Then Allah saves those who were mindful of Him, and leaves the wrongdoers there on their knees.","Q19:71-72 M2496",1],["People are in darkness beside the bridge when the earth is changed.","M315"],["The light of believing men and women runs ahead of them and on their right. They pray: our Lord, make our light complete.","Q57:12 Q66:8"],["The hypocrites ask to borrow their light. A wall with a door is set between them, with mercy inside and punishment outside.","Q57:13-15",1],["It is slippery, with clamps and hooks like the thorns of sa'dan, which catch people according to their deeds.","B806 B7439",1],["Abu Sa'id said he had been told it is thinner than a hair and sharper than a sword.","M183",1],["Muhammad ﷺ and his people are the first to cross.","B806"],["Nobody speaks then but the messengers. They say: O Allah, save, save.","B806 M195"],["Trust and family ties are sent to stand on the two sides of the path.","M195"],["People cross like the blink of an eye, like lightning, wind, birds, fast horses, running, walking, crawling, each by their deeds.","B7439 M195 T3159"],["Some are saved unharmed, some are saved after being scratched, and some fall into the Fire. The last to cross is dragged.","B7439",1],["Those who are safe plead for their brothers who prayed, fasted and did good with them. They are told to bring out whoever has a dinar's weight of faith, then half, then a speck.","B7439",1],["The Fire is not allowed to touch the marks of prostration, and the angels know people by them.","B806",1],["Those brought out are put in the River of Life and grow like seeds beside a stream.","B22 B6560 B806",1],["The last person out of the Fire is given what equals the world and ten times more.","B6571 M187",1],["The Fire has seven gates. Its fuel is people and stones. Nineteen angels are set over it.","Q15:44 Q66:6 Q74:30-31",1],["The fire we know is one part of seventy of its heat.","B3265",1],["Its lightest punishment is an ember under the arch of the foot that makes the brain boil.","B6561",1],["Those promised good by Allah are kept far from it, and do not hear its sound.","Q21:101-102"],["Whoever asks for Paradise three times, Paradise says: O Allah, let him in. Whoever asks three times to be saved from the Fire, the Fire says: O Allah, save him.","IM4340"],["Those who walk to the mosque in the dark are promised complete light.","AD561"],["Allah wrote: My mercy overcomes My anger.","B7404"],["Allah made mercy a hundred parts. One part is all the love in this world. Ninety-nine He kept for the Day of Resurrection.","M2752 M2753"],["Do not lose hope in Allah's mercy. He forgives all sins.","Q39:53"]]},{id:"the-archway",n:9,title:"The Archway",stage:"The last bridge",ask:"Is there someone you would like to make peace with?",verse:{ref:"15:47",say:"We take away any bitterness that was in their hearts. They are brothers, on couches, facing each other."},tell:[["Two friends walked in together who would not walk side by side this morning. That is what this last story is about."],["When the believers have crossed the great bridge, they are not taken straight in. They are stopped at one more bridge, between the Fire and the Garden."],["There, every wrong between them is settled. They give each other back what was owed, until nobody owes anybody."],["Only when they are clean of all of it are they let into Paradise. Nobody carries a grudge through that gate."],["And the Prophet ﷺ said that each of them will find the way to their home in Paradise better than they knew the way to their home here."],["He told us not to wait. If you have wronged someone, ask them today, before a day comes when there is no money to pay with, only good deeds."],["Every Monday and Thursday Allah forgives the people who believe in Him. But two who are angry with each other are left until they make peace."],["He said that putting things right between people is higher than fasting, prayer and charity. Scholars explain that he meant the extra ones. And he said that nobody forgives without Allah raising their honor."],["There are people who will stand on the Heights, between the two places, looking at the Garden and hoping. To them it is said: enter Paradise. No fear for you now, and no sadness."]],all:[["After crossing, the believers are stopped at a bridge between Paradise and the Fire. They settle the wrongs between them, and are let in when they are cleansed.","B2440 B6535"],["Each one knows their home in Paradise better than their home in this world.","B2440"],["Allah removes all bitterness from their hearts.","Q7:43 Q15:47"],["Ask forgiveness today from anyone you wronged, before a day with no money, when good deeds are taken to repay it.","B2449"],["Deeds are shown on Mondays and Thursdays, and people are forgiven, except two who hold a grudge. They are left until they make peace.","M2565"],["Mending things between people is higher than fasting, prayer and charity. (Al-Albani graded this sound, Zubair Ali Zai weak.)","AD4919"],["Whoever forgives, Allah raises in honor.","M2588"],["A dua from the Quran: our Lord, forgive us and our brothers who believed before us, and leave no bitterness in our hearts.","Q59:10"],["The people of the Heights stand between the two, greet the people of Paradise and long to enter. They are told: enter Paradise, with no fear and no sadness.","Q7:46-49"],["Close friends will be enemies that day, except those who were mindful of Allah.","Q43:67",1]]},{id:"home",n:10,title:"Home",stage:"The gates",ask:"Who do you want to walk in with?",verse:{ref:"89:27-30",say:"O soul at peace, return to your Lord, pleased and pleasing to Him. Come in among My servants. Come into My Garden."},tell:[["The sun is up, and you are home. This is the last campfire, so I saved the best for it."],["Paradise is brought near. It has eight gates. The Prophet ﷺ is the first to knock, and the keeper says: I was told not to open for anyone before you."],["His people came last in this world, and they go in first. The first group shine like the full moon. Seventy thousand of them walk in side by side, all at once."],["The poor go in before the rich, by half a day of that time. It is five hundred years."],["The gates are already open, and the angels say: peace be upon you. You did well. Come in, and stay forever."],["Parents, husbands, wives and children who were good come in together. Angels greet them from every gate: peace, because you were patient."],["There are no quarrels there. Their hearts are like one heart. They rest in the shade with the people they love."],["A voice calls: you will be well and never sick. You will live and never die. You will be young and never grow old."],["Then death itself is brought, in the shape of a ram, and it is ended. No more death, for anyone."],["And to the people of the Fire it is said as well: no more death. That is their sorrow.",1],["Allah asks: are you pleased? They say: how could we not be? He says: I will give you something better. I am pleased with you, and I will never be angry with you again."],["Then the veil is lifted, and they see their Lord, as clearly as you see the full moon. Nothing they were given is dearer to them than that."],["No eye has seen what is waiting there. So keep your lantern lit. Assalamu alaikum, traveler."]],all:[["Paradise is brought near to those who were mindful of Allah.","Q50:31 Q81:13"],["The Prophet ﷺ is the first to knock. The keeper was ordered to open for nobody before him.","M196 M197"],["It has eight gates. One, Ar-Rayyan, is for those who fasted.","B3257"],["The gates are open when they arrive. The keepers say: peace be upon you, you have done well, enter and stay forever.","Q39:73"],["The last community is the first to go in.","M855"],["The first group have faces like the full moon. The next are like the brightest star.","B3245 B3254"],["Seventy thousand, or seven hundred thousand, enter together, the first and last at the same moment.","B3247"],["The poor enter five hundred years before the rich, which is half a day.","T2353"],["He ﷺ hoped that his people would be half of all the people of Paradise.","B6528"],["They enter with the good among their parents, spouses and children. Angels greet them from every gate.","Q13:23-24"],["Children who followed in faith are joined with their parents, and nobody loses any of their reward.","Q52:21"],["They and their spouses rest in the shade on couches. It is said: enter Paradise, you and your spouses, full of joy.","Q36:55-58 Q43:70"],["Spouses there are made pure.","Q2:25 Q3:15"],["The Quran also speaks of the Hur, companions of Paradise, compared to pearls kept safe.","Q44:54 Q56:22-23"],["There are no quarrels and no hatred. Their hearts are like one heart.","B3245"],["They are told: you will be healthy and never sick, live and never die, stay young and never grow old, be happy and never be in need.","M2837 M2836"],["They thank Allah who took all sadness away from them.","Q35:34-35"],["Death is brought in the shape of a ram and ended. The people of Paradise are happier than ever.","B4730 B6548"],["For the people of the Fire there is also no more death, and it adds to their sorrow.","B6548",1],["Those who refused to believe are driven to the Fire in groups. Its keepers ask: did no messengers come to you?","Q39:71-72",1],["Allah says: I give you My pleasure, and I will never be angry with you again.","B6549"],["They see their Lord as clearly as the full moon. Nothing is dearer to them.","M181 B554 Q75:22-23 Q10:26"],["Allah said to Paradise: you are My mercy.","B4850"],["No eye has seen it, no ear has heard it, no heart has imagined it.","B3244 Q32:17"],["It has a hundred ranks. The highest is Al-Firdaws, where its rivers begin. Ask Allah for it by name.","T2531 B2790"],["Nobody enters by deeds alone, only by Allah's mercy.","B6463"],["O soul at peace, return to your Lord, pleased and pleasing. Enter My Garden.","Q89:27-30"]]}];for(let n of jt)Rc[n.id]&&n.all.splice(n.all.length-1,0,...Rc[n.id]);var of={B:["Bukhari","bukhari"],M:["Muslim","muslim"],T:["Tirmidhi","tirmidhi"],AD:["Abu Dawud","abudawud"],IM:["Ibn Majah","ibnmajah"]};function Ra(n){return n.split(" ").map(e=>{let t=e.match(/^Q(\d+):(.+)$/);if(t)return{t:`Quran ${t[1]}:${t[2]}`,u:`https://quran.com/${t[1]}/${t[2]}`};let i=e.match(/^(AD|IM|B|M|T)(\d+)$/);return{t:`${of[i[1]][0]} ${i[2]}`,u:`https://sunnah.com/${of[i[1]][1]}:${i[2]}`}})}var rf={"before-dawn":["وَنُفِخَ فِي ٱلصُّورِ فَإِذَا هُم مِّنَ ٱلۡأَجۡدَاثِ إِلَىٰ رَبِّهِمۡ يَنسِلُونَ"],"white-plain":["لَا يَحۡزُنُهُمُ ٱلۡفَزَعُ ٱلۡأَكۡبَرُ وَتَتَلَقَّىٰهُمُ ٱلۡمَلَـٰٓئِكَةُ هَٰذَا يَوۡمُكُمُ ٱلَّذِي كُنتُمۡ تُوعَدُونَ"],"long-wait":["وَمِنَ ٱلَّيۡلِ فَتَهَجَّدۡ بِهِۦ نَافِلَةً لَّكَ عَسَىٰٓ أَن يَبۡعَثَكَ رَبُّكَ مَقَامًا مَّحۡمُودًا"],"blotted-page":["فَأَمَّا مَنۡ أُوتِيَ كِتَٰبَهُۥ بِيَمِينِهِۦ فَيَقُولُ هَآؤُمُ ٱقۡرَءُواْ كِتَٰبِيَهۡ"],"five-lamps":["ثُمَّ لَتُسۡـَٔلُنَّ يَوۡمَئِذٍ عَنِ ٱلنَّعِيمِ"],"honest-merchant":["فَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٍ خَيۡرًا يَرَهُۥ"],"thirsty-caravan":["إِنَّآ أَعۡطَيۡنَٰكَ ٱلۡكَوۡثَرَ"],"bridge-of-lanterns":["يَوۡمَ تَرَى ٱلۡمُؤۡمِنِينَ وَٱلۡمُؤۡمِنَٰتِ يَسۡعَىٰ نُورُهُم بَيۡنَ أَيۡدِيهِمۡ وَبِأَيۡمَٰنِهِمۖ بُشۡرَىٰكُمُ ٱلۡيَوۡمَ جَنَّـٰتٌ تَجۡرِي مِن تَحۡتِهَا ٱلۡأَنۡهَٰرُ خَٰلِدِينَ فِيهَاۚ ذَٰلِكَ هُوَ ٱلۡفَوۡزُ ٱلۡعَظِيمُ"],"the-archway":["وَنَزَعۡنَا مَا فِي صُدُورِهِم مِّنۡ غِلٍّ إِخۡوَٰنًا عَلَىٰ سُرُرٍ مُّتَقَٰبِلِينَ"],home:["يَـٰٓأَيَّتُهَا ٱلنَّفۡسُ ٱلۡمُطۡمَئِنَّةُ","ٱرۡجِعِيٓ إِلَىٰ رَبِّكِ رَاضِيَةً مَّرۡضِيَّةً","فَٱدۡخُلِي فِي عِبَٰدِي","وَٱدۡخُلِي جَنَّتِي"]};var go=new D;function Ln(n,e,t,i,s,a){let o=2*Math.PI*s/4,r=Math.max(a-2*s,0),l=Math.PI/4;go.copy(e),go[i]=0,go.normalize();let u=.5*o/(o+r),d=1-go.angleTo(n)/l;return Math.sign(go[t])===1?d*u:r/(o+r)+u+u*(1-d)}var Pa=class extends _n{constructor(e=1,t=1,i=1,s=2,a=.1){if(s=s*2+1,a=Math.min(e/2,t/2,i/2,a),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let r=new D,l=new D,u=new D(e,t,i).divideScalar(2).subScalar(a),d=this.attributes.position.array,c=this.attributes.normal.array,h=this.attributes.uv.array,f=d.length/6,g=new D,y=.5/s;for(let m=0,p=0;m<d.length;m+=3,p+=2)switch(r.fromArray(d,m),l.copy(r),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),d[m+0]=u.x*Math.sign(r.x)+l.x*a,d[m+1]=u.y*Math.sign(r.y)+l.y*a,d[m+2]=u.z*Math.sign(r.z)+l.z*a,c[m+0]=l.x,c[m+1]=l.y,c[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),h[p+0]=Ln(g,l,"z","y",a,i),h[p+1]=1-Ln(g,l,"y","z",a,t);break;case 1:g.set(-1,0,0),h[p+0]=1-Ln(g,l,"z","y",a,i),h[p+1]=1-Ln(g,l,"y","z",a,t);break;case 2:g.set(0,1,0),h[p+0]=1-Ln(g,l,"x","z",a,e),h[p+1]=Ln(g,l,"z","x",a,i);break;case 3:g.set(0,-1,0),h[p+0]=1-Ln(g,l,"x","z",a,e),h[p+1]=1-Ln(g,l,"z","x",a,i);break;case 4:g.set(0,0,1),h[p+0]=1-Ln(g,l,"x","y",a,e),h[p+1]=1-Ln(g,l,"y","x",a,t);break;case 5:g.set(0,0,-1),h[p+0]=Ln(g,l,"x","y",a,e),h[p+1]=1-Ln(g,l,"y","x",a,t);break}}};var lf=new Pa(1,1,1,1,.07),xv=new _n(1,1,1),Pc=new Map,_v=(n,e)=>{let t=n+(e?"e"+e:"");return Pc.has(t)||Pc.set(t,e?new Pn({color:n,fog:!1}):new Mn({color:n})),Pc.get(t)},H=(n,e,t,i,s,a,o,r)=>{let l=new Gt(i<.12||s<.12||a<.12?xv:lf,_v(o,r));return l.position.set(n,e,t),l.scale.set(i,s,a),l.castShadow=!r,l.receiveShadow=!r,l},Tn=(n,e=0)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},Zr=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.35,"rgba(255,255,255,.45)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new Sa(n)})(),Lc=(n,e,t=.8)=>{let i=new Ss(new Qi({map:Zr,color:e,transparent:!0,opacity:t,depthWrite:!1,blending:da,fog:!1}));return i.scale.setScalar(n),i};function Xt(n={}){let e=new Qe,t=new Qe;e.add(t);let{robe:i="#6b4a8a",trim:s="#e0b45c",hat:a="kufi",hatC:o="#f2e6cc",skin:r="#b98255",belt:l,size:u=1,staff:d,cloak:c}=n;t.add(H(0,.42,0,.52,.72,.38,i),H(0,.1,0,.6,.18,.46,i),H(0,.21,.005,.61,.05,.47,s)),l&&t.add(H(0,.5,0,.55,.09,.41,l)),c&&t.add(H(0,.45,-.21,.58,.78,.1,c));let h=new Qe,f=new Qe;h.position.set(-.33,.7,0),f.position.set(.33,.7,0);for(let y of[h,f])y.add(H(0,-.2,0,.16,.44,.2,i),H(0,-.45,0,.14,.13,.15,r));t.add(h,f);let g=new Qe;return g.position.y=.98,t.add(g),g.add(H(0,0,0,.42,.4,.38,r)),a==="kufi"&&g.add(H(0,.2,0,.45,.16,.41,o),H(0,.14,0,.47,.05,.43,s)),a==="turban"&&g.add(H(0,.2,0,.52,.16,.48,o),H(0,.32,0,.4,.12,.36,o)),a==="hijab"&&g.add(H(0,.13,-.03,.5,.26,.45,o),H(0,-.04,-.14,.52,.5,.2,o),H(-.23,-.06,.02,.08,.42,.36,o),H(.23,-.06,.02,.08,.42,.36,o),H(0,-.24,.05,.52,.14,.42,o)),a==="hood"&&g.add(H(0,.14,-.04,.52,.24,.48,o),H(0,-.02,-.18,.52,.46,.14,o),H(-.24,0,-.02,.07,.36,.42,o),H(.24,0,-.02,.07,.36,.42,o)),n.beard&&g.add(H(0,-.2,.1,.36,.2,.22,n.beard)),d&&f.add(H(.02,-.25,.14,.06,1.2,.06,"#7a5230")),e.scale.setScalar(u),e.userData={L:h,R:f,head:g,body:t,t:Math.random()*9,walk:0,sad:!!n.sad},e}function yo(n,e,t){let i=n.userData;i.t+=e*(t?9:1.6),i.walk+=((t?1:0)-i.walk)*Math.min(1,e*10);let s=Math.sin(i.t);i.L.rotation.x=s*.7*i.walk+(i.lift?-1.3:0),i.R.rotation.x=-s*.7*i.walk+(i.hold?-.9:i.lift?-1.3:0),i.body.position.y=Math.abs(Math.cos(i.t))*.06*i.walk,i.body.rotation.z=s*.03*i.walk,i.head.rotation.x+=((i.sad?.35:0)-i.head.rotation.x)*Math.min(1,e*3),t||(i.body.scale.y=1+s*.008)}function Is(n=1,e=!0){let t=new Qe,i="#b98a3e";t.add(H(0,0,0,.26,.05,.26,i),H(0,.34,0,.26,.05,.26,i),H(0,.41,0,.14,.09,.14,i));for(let[r,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])t.add(H(r*.11,.17,l*.11,.03,.32,.03,i));let s=H(0,.17,0,.18,.26,.18,"#ffe3a0",1),a=H(0,.17,0,.18,.26,.18,"#394a5a"),o=Lc(1.5,"#ffc864",.7);return o.position.y=.18,t.add(s,a,o),t.scale.setScalar(n),t.userData.set=r=>{s.visible=o.visible=r,a.visible=!r},t.userData.set(e),t}function hf(){let n=Is(.9),e=t=>{let i=new Qe;return i.position.set(t*.14,.24,0),i.add(H(t*.16,.05,0,.3,.05,.2,"#fff2cf",1),H(t*.3,.09,0,.18,.04,.13,"#ffe3a0",1)),n.add(i),i};return n.userData.wings=[e(-1),e(1)],n}var Kr=class{constructor(e){this.r=new xa({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=vc,this.scene=new Ki,this.cam=new Wt(34,1,.5,90),this.hemi=new Ji("#8fa8d8","#2a2438",.7),this.moon=new ji("#a9c0ff",.8),this.moon.castShadow=!0,this.moon.shadow.mapSize.set(1024,1024);let t=this.moon.shadow.camera;t.left=t.bottom=-13,t.right=t.top=13,t.far=50,this.moon.shadow.bias=-.002,this.moon.shadow.normalBias=.03,this.scene.add(this.hemi,this.moon,this.moon.target),this.pool=Array.from({length:5},()=>{let i=new Cs("#ffbf66",0,7,1.4);return this.scene.add(i),i}),this.lamp=new Cs("#ffb765",20,12,1.15),this.scene.add(this.lamp),this.halo=new Gt(new va(2,2),new Pn({map:Zr,color:"#ffb84d",transparent:!0,opacity:.32,depthWrite:!1,blending:da})),this.halo.rotation.x=-Math.PI/2,this.halo.position.y=.09,this.scene.add(this.halo),this.ray=new Ea,this.focus=new D,this.zoom=1,this.t=0,this.radius=5,this.radiusNow=5,this.sparks=[],this.root=new Qe,this.scene.add(this.root),this.hero=null,this.follow=null,this.shift=0,this.clear()}resize(e,t){this.w=e,this.h=t,this.r.setPixelRatio(Math.min(devicePixelRatio||1,2)),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.dist=e/t<.8?21:e/t<1.2?18.5:16.5,this.cam.updateProjectionMatrix()}clear(){this.scene.remove(this.root),this.root.traverse(e=>{e.isInstancedMesh&&e.dispose()}),this.root=new Qe,this.scene.add(this.root),this.lights=[],this.mist={},this.anim=[],this.sparks=[],this.ents=[],this.water=null}build(e,t){this.clear(),this.th=t,this.H=e.length,this.W=Math.max(...e.map(h=>h.length)),this.map=e.map(h=>h.padEnd(this.W," ").split("")),this.pass=[],this.top=[],this.scene.fog=new _a(t.fog,this.dist+5,this.dist+26),this.hemi.color.set(t.amb[0]),this.hemi.groundColor.set(t.amb[1]),this.hemi.intensity=t.amb[2],this.moon.color.set(t.moon[0]),this.moon.intensity=t.moon[1];let i=[],s=[],a=[],o=(...h)=>i.push(h),r=(h,f,g,y=.06)=>{let m=new Le(h),p=1+(Tn(f,g)-.5)*2*y;return m.multiplyScalar(p)},l=(h,f)=>(this.map[f]||[])[h]??" ";for(let h=0;h<this.H;h++){this.pass.push([]);for(let f=0;f<this.W;f++){let g=l(f,h),y=Tn(f+3,h+9),m=!0;if(g===" "){this.pass[h].push(!1);continue}if(g==="~"){a.push([f,h]),o(f,-1.1,h,1,.8,1,r(t.deep||"#24506a",f,h)),this.pass[h].push(!1);continue}let p=g===","?t.path:g==="="?"#8a5f38":(f+h)%2?t.ground[0]:t.ground[1],w=g==="="?0:y*.05-.05;if(g==="="?o(f,-.06,h,.94,.12,1,r(p,f,h,.12)):(o(f,w-.5,h,1,1,1,r(p,f,h)),(l(f,h+1)===" "||l(f+1,h)===" "||l(f-1,h)===" ")&&(o(f,-1.5,h,.98,1,.98,r(t.under,f,h,.12)),y>.35&&o(f,-2.4,h,.8,1,.8,r(t.under,h,f,.16)))),g==="T"){m=!1;let b=.7+y*.5;o(f,b/2,h,.28,b,.28,r(t.trunk,f,h)),o(f,b+.35,h,1.05,.75,1.05,r(t.leaf,f,h,.14)),o(f+.08,b+.95,h-.04,.72,.6,.72,r(t.leaf,h,f,.2))}if(g==="P"){m=!1;let b=1.9+y*.6;for(let v=0;v<4;v++)o(f+v*.04,b*(v+.5)/4,h,.24-v*.02,b/4+.03,.24-v*.02,r(t.trunk,f+v,h,.1));for(let v=0;v<6;v++){let E=v*1.047+y*3;i.push([f+.14+Math.cos(E)*.48,b+.05,h+Math.sin(E)*.48,.95,.09,.28,r(t.leaf,f+v,h,.18),-E,-.35])}}if(g==="b"&&(m=!1,o(f,.25,h,.8,.55,.75,r(t.leaf,f,h,.2)),o(f+.15,.55,h+.05,.4,.3,.4,r(t.leaf,h,f,.25))),g==="#"){m=!1;let b=.7+y*1.1;o(f,b/2,h,.98,b,.98,r(t.rock,f,h,.1)),y>.5&&o(f+.1,b+.2,h,.6,.5,.6,r(t.rock,h,f,.14))}if(g==="f"||g==="."&&y>.93){let b=t.flower[Math.floor(y*97)%t.flower.length];for(let v=0;v<3;v++){let E=f+Tn(f+v,h)*.7-.35,k=h+Tn(h+v,f)*.7-.35;o(E,.1,k,.05,.2,.05,new Le("#4f8a45")),o(E,.22,k,.14,.1,.14,new Le(b))}}if(g==="s")for(let b=0;b<2;b++)o(f+Tn(f,b)*.6-.3,.08,h+Tn(h,b)*.6-.3,.26,.18,.22,r(t.rock,f,h+b));if(g==="F"){m=!1,o(f,.42,h,.14,.85,.14,r("#8a5f38",f,h));let b=l(f,h+1)==="F"||l(f,h-1)==="F",v=b?.07:1,E=b?1:.07;o(f,.55,h,v,.1,E,r("#9a6c42",f,h)),o(f,.28,h,v,.1,E,r("#9a6c42",f,h))}if(g==="H"||g==="K"){m=!1;let b=g==="K"?3:2;o(f,b/2,h,1,b,1,r(t.wall,f,h,.04)),o(f,b+.07,h,1.08,.16,1.08,r(t.roof,f,h,.06)),l(f,h+1)!==g&&l(f,h+1)!==" "&&(y>.6?(s.push([f,.62,h+.505,.46,1.1,.03,"#f3b04c"]),o(f,1.22,h+.52,.62,.1,.08,new Le(t.roof))):y>.22&&s.push([f,1.25,h+.505,.3,.42,.03,"#ffd484"]))}"123456".includes(g)&&(m=!1,(this.mist[g]||={cells:[],meshes:[],a:1}).cells.push([f,h])),g==="o"&&(m=!1),this.pass[h].push(m)}}let u=(h,f,g)=>{if(!h.length)return;let y=new Ma(lf,f,h.length),m=new It;return m.rotation.order="YXZ",h.forEach((p,w)=>{m.position.set(p[0],p[1],p[2]),m.rotation.set(0,p[7]||0,p[8]||0),m.scale.set(p[3],p[4],p[5]),m.updateMatrix(),y.setMatrixAt(w,m.matrix),y.setColorAt(w,p[6].isColor?p[6]:new Le(p[6]))}),y.castShadow=y.receiveShadow=g,y.frustumCulled=!1,this.root.add(y),y};u(i,new Mn({color:"#fff"}),!0),u(s,new Pn({color:"#fff"}),!1),a.length&&(this.water=u(a.map(([h,f])=>[h,-.3,f,1.001,.2,1.001,new Le(t.water||"#3f8fb0").multiplyScalar(.9+Tn(h,f)*.2)]),new Mn({color:"#fff",transparent:!0,opacity:.85}),!1),this.water.receiveShadow=!0);for(let h of Object.values(this.mist))for(let[f,g]of h.cells)for(let y=0;y<3;y++){let m=new Ss(new Qi({map:Zr,color:t.mist||"#1b2a44",transparent:!0,opacity:.85,depthWrite:!1,fog:!1}));m.position.set(f+Tn(f,y)-.5,.4+y*.45,g+Tn(g,y)-.5),m.scale.setScalar(2+Tn(f+y,g)),this.root.add(m),h.meshes.push(m)}let d=46,c=new Float32Array(d*3);for(let h=0;h<d;h++)c[h*3]=Tn(h,1)*this.W,c[h*3+1]=.5+Tn(h,2)*2.4,c[h*3+2]=Tn(h,3)*this.H;this.flies=new Ta(new an().setAttribute("position",new qt(c,3)),new As({map:Zr,color:"#ffd98a",size:.2,transparent:!0,depthWrite:!1,blending:da})),this.root.add(this.flies)}put(e,t,i,s=0,a=0){return e.position.set(t,s,i),e.rotation.y=a,this.root.add(e),e}solid(e,t,i=!1){this.pass[t]?.[e]!==void 0&&(this.pass[t][e]=i)}light(e,t,i,s="#ffbf66",a=9,o=6){let r={p:new D(e,t,i),c:s,i:a,d:o,on:!0};return this.lights.push(r),r}clearMist(e){let t=this.mist[e];!t||t.off||(t.off=!0,t.cells.forEach(([i,s])=>this.solid(i,s,!0)))}lampPost(e,t,i=!1){let s=new Qe;s.add(H(0,.7,0,.13,1.4,.13,"#6b4a2c"),H(0,.08,0,.4,.16,.4,"#6f6a78"),H(.16,1.4,0,.42,.08,.08,"#6b4a2c"));let a=Is(.95,i);a.position.set(.3,.92,0),s.add(a),this.put(s,e,t),this.solid(e,t);let o=this.light(e+.3,1.2,t);return o.on=i,s.userData.set=r=>{a.userData.set(r),o.on=r,r&&this.burst(e+.3,1.1,t)},s.userData.lit=a,s}campfire(e,t){let i=new Qe;for(let r=0;r<7;r++){let l=r*.9;i.add(H(Math.cos(l)*.42,.08,Math.sin(l)*.42,.22,.18,.2,"#6c6674"))}i.add(H(0,.1,0,.6,.12,.14,"#6b4526"),H(0,.14,0,.14,.12,.6,"#5c3a1f"));let s=new Qe;s.add(H(0,.32,0,.26,.4,.26,"#ff9a3c",1),H(.03,.44,.02,.15,.42,.15,"#ffd36b",1),H(-.1,.25,.08,.13,.26,.13,"#ff7a2c",1));let a=Lc(3.4,"#ff9a3c",.55);a.position.y=.4,s.add(a),i.add(s),s.visible=!1,this.put(i,e,t),this.solid(e,t);let o=this.light(e,1,t,"#ff9d4a",9,9);return o.on=!1,i.userData.set=r=>{s.visible=r,o.on=r},this.anim.push(r=>{s.visible&&(s.scale.set(1+Math.sin(r*9)*.06,1+Math.sin(r*13)*.14,1),o.i=9+Math.sin(r*11)*1.5)}),i}burst(e,t,i,s=14,a="#ffd98a"){for(let o=0;o<s;o++){let r=Lc(.22,a,1);r.position.set(e,t,i),this.root.add(r),this.sparks.push({s:r,v:new D(Math.random()-.5,Math.random()*1.2+.3,Math.random()-.5).multiplyScalar(2.4),l:1})}}free(e,t){return!!this.pass[t]?.[e]}path(e,t,i=0){let s=[Math.round(e.x),Math.round(e.z)],a=(c,h)=>c+h*100,o=new Map([[a(...s),null]]),r=[s],l=null,u=1e9;for(;r.length;){let[c,h]=r.shift(),f=Math.hypot(c-t.x,h-t.z);if(f<u-1e-6&&(u=f,l=[c,h]),f<=i+.01){l=[c,h];break}for(let[g,y]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let m=c+g,p=h+y;!this.free(m,p)||o.has(a(m,p))||g&&y&&!(this.free(c+g,h)&&this.free(c,h+y))||(o.set(a(m,p),[c,h]),r.push([m,p]))}}let d=[];for(let c=l;c;c=o.get(a(...c)))d.unshift({x:c[0],z:c[1]});return d.shift(),{cells:d,dist:u}}pick(e,t){this.ray.setFromCamera(new ze(e/this.w*2-1,-(t/this.h)*2+1),this.cam);let i=new D;return this.ray.ray.intersectPlane(new Wn(new D(0,1,0),0),i)?i:null}project(e,t,i){let s=new D(e,t,i).project(this.cam);return{x:(s.x+1)/2*this.w,y:(1-s.y)/2*this.h,on:s.z<1&&Math.abs(s.x)<1.05&&Math.abs(s.y)<1.05}}edge(e){if(this.zoom<1)return e;let t=Math.min(this.W/2,.306*this.dist*(this.w/this.h)*.62);return Math.max(t-.5,Math.min(this.W-t-1.5,e))}snap(){this.follow&&(this.focus.x=this.edge(this.follow.x),this.focus.z=this.follow.z)}tick(e){this.t+=e;let t=this.t,i=this.follow;if(i){let r=Math.min(1,e*3.2);this.focus.x+=(this.edge(i.x)-this.focus.x)*r,this.focus.z+=(i.z-this.focus.z)*r}let s=this.dist*this.zoom,a=.78;this.cam.position.set(this.focus.x,s*Math.sin(a),this.focus.z+s*Math.cos(a)),this.cam.lookAt(this.focus.x,.4-this.shift,this.focus.z);{let r=this.th?.sun||[-7,15,5];this.moon.position.set(this.focus.x+r[0],r[1],this.focus.z+r[2])}if(this.moon.target.position.set(this.focus.x,0,this.focus.z),this.radiusNow+=(this.radius-this.radiusNow)*Math.min(1,e*1.6),this.hero){let r=this.hero.position,l=this.radiusNow,u=1+Math.sin(t*7)*.015;this.lamp.position.set(r.x+.25,2.5,r.z+.7),this.lamp.intensity=(13+l*2.6)*u*(this.th.lampK??1),this.lamp.distance=l*2,this.halo.position.x=r.x,this.halo.position.z=r.z,this.halo.scale.setScalar(l*u),this.halo.material.opacity=.24*(this.th.lampK??1)}let o=this.lights.filter(r=>r.on).sort((r,l)=>r.p.distanceToSquared(this.focus)-l.p.distanceToSquared(this.focus));this.pool.forEach((r,l)=>{let u=o[l];r.intensity=u?u.i:0,u&&(r.position.copy(u.p),r.color.set(u.c),r.distance=u.d)});for(let r of Object.values(this.mist))r.off&&r.a>0?(r.a=Math.max(0,r.a-e*.9),r.meshes.forEach(l=>{l.material.opacity=.85*r.a,l.position.y+=e,r.a||(l.visible=!1)})):r.off||r.meshes.forEach((l,u)=>{l.material.rotation=Math.sin(t*.3+u)*.5});for(let r of this.sparks)r.l-=e*.9,r.v.y-=e*1.4,r.s.position.addScaledVector(r.v,e),r.s.material.opacity=Math.max(0,r.l),r.l<=0&&this.root.remove(r.s);this.sparks=this.sparks.filter(r=>r.l>0),this.water&&(this.water.position.y=Math.sin(t*1.1)*.035),this.flies&&(this.flies.position.y=Math.sin(t*.7)*.15,this.flies.material.opacity=.45+Math.sin(t*1.7)*.25);for(let r of this.anim)r(t,e);this.r.render(this.scene,this.cam)}};var Mv={ground:["#5d7d54","#577650"],path:"#b8996b",under:"#5a4636",rock:"#6f6c80",leaf:"#3f7a4c",trunk:"#6b4a30",wall:"#d8c3a0",roof:"#2f8f86",water:"#3f8fb0",flower:["#f2c9d6","#ffe08a","#cfe0ff"],sky:["#070b20","#20305e"],fog:"#141d3c",amb:["#8fa4e0","#2b2440",.85],moon:["#aebfff",.95],mist:"#18233f"},Tv=n=>({...Mv,...n}),Xn=(n,e)=>{let t={},i=n.map((s,a)=>[...s].map((o,r)=>o==="@"||o==="%"||/[a-z]/.test(o)&&!"bfs".includes(o)?(t[o]=[r,a],s[r-1]===","||s[r+1]===","?",":s[r-1]==="="?"=":"."):o).join(""));if(t["%"]){let[s,a]=t["%"];for(let o=a+1;o<=a+3;o++)i[o]&&(i[o]=[...i[o]].map((r,l)=>Math.abs(l-s)<3&&"TPb#H".includes(r)?".":r).join(""))}return{map:i,marks:t,start:t["@"],fire:t["%"],...e,theme:Tv(e.theme||{})}},Ft=(...n)=>{let e=new Qe;return n.forEach(t=>e.add(t)),e},Dc=(n,e)=>new Promise(t=>{let i=performance.now(),s=0,a=()=>{let o=Math.min(1,(performance.now()-i)/n);e(o<.5?2*o*o:1-(-2*o+2)**2/2),o<1?setTimeout(a,16):s++||t()};a()}),Sv=(n,e,t)=>{let i=Ft(H(0,.4,0,1.7,.8,.8,"#8a5f38"),H(0,.84,0,1.85,.08,.95,"#a8784a"));for(let s of[-.85,.85])i.add(H(s,.95,-.35,.09,1.9,.09,"#6b4a2c"));for(let s=0;s<6;s++){let a=H(-.83+s*.333,1.95,.02,.34,.07,1.25,s%2?n:e);a.rotation.x=.22,i.add(a)}return t.forEach((s,a)=>i.add(H(-.6+a*.4,.98,a%2*.2-.05,.28,.2,.28,s))),i},cf=n=>{let e=new Qe;for(let t=0;t<5;t++)e.add(H(0,.16+t*.3,0,1.9-t*.36,.32,1.5-t*.24,t%2?n:"#e9dcc0"));return e.add(H(0,.42,.72,.44,.82,.12,"#3a2c3a")),e},Av=(n="#c8764a",e=1)=>{let t=Ft(H(0,.2,0,.34,.4,.34,n),H(0,.44,0,.2,.12,.2,n),H(0,.52,0,.27,.06,.27,"#e0a070"));return t.scale.setScalar(e),t},Ev=(n,e)=>Ft(H(0,.2,0,.5,.36,.38,n),H(0,.41,0,.54,.09,.42,e),H(0,.3,.2,.1,.12,.05,"#f0c860")),df=()=>Ft(H(0,.18,0,.3,.34,.2,"#8a5a34"),H(0,.4,0,.12,.12,.12,"#6b4426")),kv=(n="#f0ece4")=>Ft(H(0,.2,0,.24,.26,.46,n),H(0,.4,.24,.24,.22,.2,n),H(-.07,.54,.24,.07,.1,.06,n),H(.07,.54,.24,.07,.1,.06,n),H(0,.4,-.27,.07,.36,.07,n)),uf=()=>{let n=new Qe;for(let e=0;e<8;e++){let t=e*.785,i=H(Math.cos(t)*.5,.25,Math.sin(t)*.5,.36,.5,.3,"#8d8798");i.rotation.y=-t,n.add(i)}return n.add(H(0,.3,0,.7,.1,.7,"#2d6f93"),H(-.55,.9,0,.1,1.5,.1,"#6b4a2c"),H(.55,.9,0,.1,1.5,.1,"#6b4a2c"),H(0,1.68,0,1.5,.12,.9,"#2f8f86")),n},ot={gran:{robe:"#7a5a8e",hat:"hijab",hatC:"#e9dcc6",skin:"#a87048",size:.92},zayd:{robe:"#c8773a",hat:"kufi",hatC:"#f2e6cc",skin:"#8a5a38",size:.7,sad:!0},safiya:{robe:"#2d5f8a",hat:"hijab",hatC:"#c94f5d",skin:"#c08a5e",cloak:"#234a6c"},mother:{robe:"#5b8a6a",hat:"hijab",hatC:"#f0d9a8",skin:"#9c6640"},healer:{robe:"#e8e0cc",hat:"turban",hatC:"#f6f0e0",skin:"#7d4d2d",beard:"#d8d4cc",staff:!0},layla:{robe:"#d0688a",hat:"hijab",hatC:"#fbe3c0",skin:"#c98f5f",size:.76},pusher:{robe:"#8a2f3a",hat:"turban",hatC:"#e0b45c",skin:"#b98255",beard:"#3a2a20",belt:"#e0b45c"},ferry:{robe:"#3a5a78",hat:"kufi",hatC:"#2a3e52",skin:"#8a5a38",beard:"#8a8580"},yasin:{robe:"#4f7a4a",hat:"kufi",hatC:"#fff3d8",skin:"#a56c42",beard:"#40301f"},umm:{robe:"#a8648a",hat:"hijab",hatC:"#dfe8f4",skin:"#a56c42"},keeper:{robe:"#6a5a3a",hat:"turban",hatC:"#d8c08a",skin:"#7d4d2d",beard:"#e6e2da",staff:!0,size:.96},umar:{robe:"#2f8f86",hat:"kufi",hatC:"#fff3d8",skin:"#c98f5f",beard:"#5a4028",belt:"#e0b45c"},jabir:{robe:"#6a4a7a",hat:"turban",hatC:"#c8b8e0",skin:"#a87048",beard:"#2c2220"},saeed:{robe:"#7d6a52",hat:"turban",hatC:"#efe6d2",skin:"#8a5a38",beard:"#eceae4",staff:!0,size:.95},tariq:{robe:"#3f7fae",hat:"kufi",hatC:"#fff3d8",skin:"#8a5a38",size:.78},salim:{robe:"#b0803a",hat:"kufi",hatC:"#fff3d8",skin:"#b98255",beard:"#3a2a20"},haris:{robe:"#4a6aa0",hat:"turban",hatC:"#e8d8b8",skin:"#7d4d2d",beard:"#201814"},trav:n=>({robe:["#7a5a8e","#b5653a","#4f7a4a","#3f7fae","#a8648a","#8a7a3a","#5a6a8a"][n%7],hat:["hijab","turban","kufi"][n%3],hatC:["#efe2c4","#e6c27a","#fff3d8"][n%3],skin:["#7d4d2d","#c98f5f","#a56c42","#e0b083"][n%4],size:.85+n*7%4*.05,sad:!0})},La={water:["Water",1],bread:["Bread",1],blanket:["Blanket",1],herbs:["Herbs",1],mirror:["Mirror",1],gold:["Gold chest",4]},Da=(n,e)=>n.S.bag.includes(e),es={title:Xn(["      TT.....................   ","    T.........T.......T.......  ","   T..b.....................T   ","    ....,,,,,,.......,,,,,,...  ","  @,,,,,,....,,,,,,,,,....,,,,  ","   ..f......T......f........... ","    ......b......T......b....   ","       ..............f....      "],{theme:{sky:["#0a1030","#e08a5a"],fog:"#3a3458",amb:["#a0a4e0","#4a3048",.95],moon:["#ffc9a0",.9]},dress(n,{person:e,lanternMesh:t,noorMesh:i,block:s}){let a=e({robe:"#1f9e94",hat:"hood",hatC:"#167a72",skin:"#a56c42",belt:"#7a5230",cloak:"#145f59"}),o=t(.8),r=i();o.position.set(0,-.86,.05),a.userData.R.add(o),a.userData.R.rotation.x=-.9,n.put(a,15.4,5.1,0,.75),n.put(r,13.9,5,1.4),n.hero=a,n.zoom=.92,n.shift=0,n.follow=n.w/n.h<.8?{x:14.8,z:2.4}:{x:13.2,z:3.2},n.snap(),n.lampPost(19,5,!0),n.lampPost(24,3,!1),n.anim.push(l=>{r.position.y=1.4+Math.sin(l*2)*.12,r.userData.wings.forEach((u,d)=>u.rotation.z=(d?-1:1)*(Math.sin(l*13)*.35-.1))})}}),"before-dawn":Xn(["   TTTTTTTTTTTTTTTT         ","  T.HHH..HHHH..HHH.T   TTT  ","  T.HHH..HHHH..HHH.T  T...T ","  T..a..w..d....e..F  ....T ","  T,,,,,,,,,,,,,,,,F.f..... ","  T.n.,.x.,...p.,,,1,,,,,%. ","  Tb..,...,.~~..,..F....b.. ","  T.j.,...,.~~.z,..F ..f.T  ","  T...,,,,@,,,,,,..F  ...   ","   b.f...b...f..b.TF        "],{hints:{water:"Water, bread, something warm, something for a hurt. A road asks for small things. If you change your mind, tap the bag to put a thing back."},async play(n){let{flags:e,S:t}=n,i=this.marks,s={};t.bag=[];let a=()=>t.bag.reduce((h,f)=>h+La[f][1],0);n.W.lampPost(8,4,!0),n.W.put(uf(),11.5,6.5);let o=()=>{let h=document.querySelector("#bag");h.hidden=!1,h.textContent="";let f=0;for(let g of t.bag){let y=document.createElement("button");y.className="slot full",y.style.flexGrow=La[g][1],y.textContent=La[g][0],y.title="Put it back",y.onclick=()=>{n.busyNow?.()||(t.bag=t.bag.filter(m=>m!==g),s[g](),n.soft(),o())},h.append(y),f+=La[g][1]}for(;f<4;f++){let g=document.createElement("span");g.className="slot",h.append(g)}},r=(h,f,g)=>{let[y,m]=i[f],p=n.add({id:h,x:y,z:m,mesh:g,name:La[h][0],act:"Pack",y:1.1,solid:!1,use:async()=>{if(a()+La[h][1]>4)return n.toast(h==="gold"?"The chest needs the whole bag":"The bag is full. Tap something in it to put it back.");t.bag.push(h),g.visible=!1,p.on=!1,n.burst(y,m,.6),n.chime(),o()}});s[h]=()=>{g.visible=!0,p.on=!0}};r("water","w",df()),r("bread","d",Ft(H(0,.12,0,.5,.14,.4,"#c98a45"),H(.04,.24,0,.42,.12,.34,"#dba05a"))),r("blanket","e",Ft(H(0,.12,0,.6,.2,.42,"#a83f4a"),H(0,.26,0,.56,.1,.4,"#e0b45c"))),r("herbs","n",Ft(H(0,.12,0,.3,.24,.22,"#e8dcc0"),H(0,.32,0,.24,.2,.16,"#5f9a50"))),r("mirror","j",Ft(H(0,.3,0,.36,.5,.06,"#e0b45c"),H(0,.31,.03,.27,.38,.04,"#cfe6f0"))),r("gold","x",Ev("#8a5a30","#b98a3e"));let l=0,u=0,d=0;for(n.folk("gran","Grandmother",...i.a,ot.gran,async()=>{if(l)return n.say("Grandmother","Go in peace, my heart. I will follow by the caravan road.");await n.say("Grandmother","So it is tonight. Did you think you could leave without a hug?"),await n.choose("You","Grandmother is holding your hands.",["Forgive me for anything I did wrong","Please make dua for me"]),await n.say("Grandmother","Always. When the road is dark, do one good thing. Then do the next one."),l=1,n.brighter()}),n.folk("zayd","Zayd",...i.z,ot.zayd,async(h,f)=>{if(u)return n.say("Zayd","Bring me back a story!");await n.say("Zayd","You stepped on my kite yesterday. You laughed."),await n.choose("You","Zayd is looking at the ground.",["It was only a kite","I am sorry. I should not have laughed."])===0&&(f.mesh.userData.sad=!0,await n.say("Zayd","I made it with my father."),await n.choose("You","He made it with his father.",["I am sorry, Zayd. Will you let me fix it?"])),f.mesh.userData.sad=!1,await n.say("Zayd","The stick only came loose. Look, it flies! Go on, before the stars leave."),u=1,n.brighter()}),n.folk("safiya","A traveler",...i.p,ot.safiya,async()=>{if(d)return n.say("Safiya","I will look for you at the great bridge.");await n.say("Safiya","Peace be upon you. I must run ahead tonight, and this is too precious to run with. Will you keep it for me?"),await n.choose("You","A small box, tied with string. It is heavier than it looks.",["I will keep it safe","Where will I find you?"]),await n.say("Safiya","At the great bridge, if Allah wills. You did not ask what is inside. I noticed that."),d=1,e.box=!0,n.brighter()}),await n.noorSays("Peace be upon you, traveler. I am Noor. The road home is long, and tonight it is dark."),await n.noorSays("My light is small. It grows when somebody is kind. Tap the ground to walk, and tap whatever has a golden light above it."),o();a()<4;){let h=a();if(n.goal("Pack four things for the road",["water","bread","blanket","herbs","mirror"].find(f=>!Da(n,f))),await n.until(()=>a()!==h),n.dead())return}let c=()=>l?u?d?null:["Someone is waiting near the gate","safiya"]:["Make things right with Zayd","zayd"]:["Say goodbye to Grandmother","gran"];for(let h;h=c();)if(n.goal(...h),await n.until(()=>c()?.[1]!==h[1]),n.dead())return;a()<4&&(n.goal("Fill the last place in the bag","bread"),await n.until(()=>a()>=4)),document.querySelector("#bag").hidden=!0,Da(n,"gold")&&(await n.choose("Noor","The chest fills the whole bag. There is no room for water.",["Leave the chest here","Take it anyway"])===0?(t.bag=["water","bread","blanket","herbs"],s.gold(),n.off("gold")):await n.noorSays("Then we will have to ask people for what we need. That is allowed too.")),Da(n,"water")||(await n.say("Zayd","Wait! You forgot water! Take mine."),t.bag.push("water")),n.light("1"),await n.noorSays("Look. The mist by the gate is letting us through.")}}),"white-plain":Xn(["   ..................     ...  ","  ....................  .....  ","  ...a.........i......  ..%... "," @,,,.jc.,,,,,,l,,,,,,,1,,,... ","  .w.d..n............. ......  ","  ........e...........  .....  ","  .........k.m........   ..    ","  ........h.g.........         ","   ..s............s..          "],{theme:{ground:["#efe6d4","#e6dcc8"],path:"#d9c7a4",under:"#a88f70",rock:"#c8b8a0",sky:["#5fa8d8","#fbe3b0"],stars:0,fog:"#f4e2bc",amb:["#fff6e0","#e0c090",1.5],moon:["#fff0c8",2.6],sun:[-1.5,18,2],lampK:.12,flower:["#d8c8a8"],mist:"#fff2d6"},hints:{wagon:"The cloths are in the wagon. One cloth covers one step in every direction around its pole.",poles:"Put a cloth between three people, not beside one. If a cloth covers only one, try another pole."},async play(n){let e=this.marks,t=n.W,i=[..."acdeghi"],s=["Old woman","Shepherd","Boy","Weaver","Porter","Girl","Teacher"],a=["Shade! May Allah shade you.","I thought nobody had seen me.","It's like a tiny house!","My hands had stopped working from the heat.","I can put my load down now.","Can I stay under here a while?","I was alone over here. You came anyway."],o=3,r={},l=new Set,u=Ft(H(0,.45,0,1.2,.4,.8,"#8a5f38"),H(-.35,.25,.42,.4,.4,.1,"#5c3f26"),H(.35,.25,.42,.4,.4,.1,"#5c3f26")),d=[0,1,2].map(m=>{let p=H(-.36+m*.36,.76,0,.26,.26,.7,["#c94f5d","#2f8f86","#e0a43c"][m]);return u.add(p),p}),c=m=>H(0,0,0,1.1,.24,.24,m),h=["#c94f5d","#2f8f86","#e0a43c"],f=[0,1,2],g=null,y=()=>{let m=new Set;for(let p of Object.values(r))p.cloth&&i.forEach((w,b)=>{Math.abs(e[w][0]-p.x)<=1&&Math.abs(e[w][1]-p.z)<=1&&m.add(b)});for(let p of m)l.has(p)||(l.add(p),t.burst(e[i[p]][0],1.2,e[i[p]][1]),n.ents.get("p"+p).mesh.userData.sad=!1);for(let p of[...l])m.has(p)||(l.delete(p),n.ents.get("p"+p).mesh.userData.sad=!0);m.size&&n.toast(m.size===7?"Everyone has shade":`${m.size} of 7 have shade`)};n.add({id:"wagon",x:e.w[0],z:e.w[1],mesh:u,name:"Wagon of cloth",act:"Take a cloth",r:1.3,use:async()=>{if(g!=null)return n.toast("Your hands are full. Hang this one first.");if(!f.length)return n.toast("The wagon is empty. Take a cloth back from a pole.");g=f.shift(),d[g].visible=!1,n.carry(c(h[g]))}});for(let m of"jklmn"){let[p,w]=e[m],b=r[m]={x:p,z:w,cloth:null},v=n.add({id:"pole"+m,x:p,z:w,mesh:Ft(H(0,.95,0,.12,1.9,.12,"#7a5230"),H(0,.06,0,.36,.12,.36,"#b0a088")),name:"Pole",act:"Hang the cloth",y:2.2,use:async()=>{if(b.cloth){if(g!=null)return n.toast("This pole already has a cloth");t.root.remove(b.cloth.m),g=b.cloth.c,b.cloth=null,n.carry(c(h[g])),v.act="Hang the cloth",n.soft(),y();return}if(g==null)return n.toast("Take a cloth from the wagon first");let E=g,k=Ft(H(0,1.92,0,3,.07,3,h[E]),H(0,1.97,0,2.2,.04,2.2,"#fff3d8"));k.children.forEach(S=>{S.material=S.material.clone(),S.material.transparent=!0,S.material.opacity=.74}),t.put(k,p,w),b.cloth={m:k,c:E},g=null,n.carry(null),v.act="Take the cloth down",n.chime(),y()}})}i.forEach((m,p)=>n.folk("p"+p,s[p],...e[m],ot.trav(p),async()=>l.has(p)?n.say(s[p],a[p]):p===0&&Da(n,"water")&&!n.flags.shared?(n.flags.shared=1,await n.say(s[0],"Is that water? I have not asked anyone. I did not want to trouble them."),await n.noorSays("You pour her half of yours. The bag feels lighter, and so do you."),n.brighter()):n.say(s[p],["The sun is standing right on my head.","I keep walking around my own shadow.","Is there any shade? Anywhere?","I can not go one step more.","I will rest when I find a tree. There are no trees.","My feet are hot.","Look after the others first."][p]))),await n.noorSays("The White Plain. Nothing grows here, so there is nowhere to hide from the sun."),await n.noorSays("Seven travelers, and only three cloths. Nobody should be left out."),n.goal("Take a cloth from the wagon","wagon"),await n.until(()=>g!=null||o<3||Object.values(r).some(m=>m.cloth)),n.goal("Hang three cloths so that all seven have shade",null),n.want="poles",await n.until(()=>l.size===7),await n.wait(500),n.brighter(1),n.light("1"),await n.say("Teacher","We will sleep now, and walk when it is cool. Go on. You gave us the whole afternoon.")}}),"long-wait":Xn(["TTT.TT...T..~~~~~~..T.TTT.T ","T..........,~~~~~~,......T  ","T.f.a...c..,~~~~~~,.f......  ","...........,=~~~~=,,,,,..... ","@,,,,,,,,,,g=~~~~=,.....%... ","....d...e..,~~~~~~,..f....T  "," ......f...,~~~~~~,......T   "," ...b....b..~~~~~~..b..T.T   "],{theme:{sky:["#241c4a","#d0718a"],fog:"#5a3f68",amb:["#d0a8d8","#4a3450",1.05],moon:["#ffb8a0",1.1],ground:["#6f8a58","#688252"],water:"#7a78b8",deep:"#3a3a70",mist:"#4a3862"},async play(n){let e=this.marks,t=new Set,i=n.W,s=Ft(H(0,-.02,0,1.9,.26,1.1,"#7a4f2c"),H(-1,.14,0,.3,.36,.8,"#8a5c34"),H(1,.14,0,.3,.36,.8,"#8a5c34"),H(0,.2,.55,1.9,.2,.1,"#9a6a3e"),H(0,.2,-.55,1.9,.2,.1,"#9a6a3e"));i.put(s,13.4,3.5);let a=(c,h)=>{let f=s.position.x;return Dc(2600,g=>{s.position.x=f+(c-f)*g,s.position.y=Math.sin(i.t*3)*.04,h.forEach((y,m)=>{y.position.set(s.position.x-.4+m*.75,.12,3.5)})})},o=0;n.folk("mother","Mother with a child",...e.a,{...ot.mother,sad:!0},async()=>{t.add("mother"),await n.say("Mother",Da(n,"blanket")&&!n.flags.warm?"She is burning with fever, and she is shivering. I asked once. He did not hear me.":"She has a fever, and it is getting worse. I asked once. He did not hear me."),Da(n,"blanket")&&!n.flags.warm&&(n.flags.warm=1,await n.noorSays("You wrap your blanket around the little one."),n.brighter())}),n.ents.get("mother").mesh.add((()=>{let c=Xt({robe:"#e6c27a",hat:"hijab",hatC:"#f6ead0",skin:"#9c6640",size:.5});return c.position.set(.42,.1,.1),c})()),n.folk("healer","Old man",...e.c,{...ot.healer,sad:!0},async()=>{let c=!t.has("healer");t.add("healer"),c&&(await n.say("Old man","Me? Oh, it is nothing. I am used to standing."),await n.choose("You","He is holding a bag that smells of mint.",["What is in your bag?","I have time. Tell me."])),await n.say("Old man","They call me Luqman. I am a healer, and there is fever in the village on the other side. I do not like to shout, so I wait.")}),n.folk("layla","Girl",...e.d,ot.layla,async()=>{t.add("layla"),await n.say("Layla","I'm going to my aunt. Tomorrow is fine for me, really. I like the frogs.")}),n.folk("pusher","Cloth merchant",...e.e,ot.pusher,async()=>{t.add("pusher"),await n.say("Merchant","Out of my way, child! I am next. My cloth sells for less every hour I stand here."),n.flags.pushed=1,await n.noorSays("He pushed past you. You are not hurt, only surprised.")}),n.folk("ferry","Ferryman",...e.g,{...ot.ferry,ry:-1.4},async()=>{if(o)return;if(t.size<4)return n.say("Ferryman",t.size?"I hear only shouting. If someone knows what these people need, let them tell me.":"Everybody talks at once. The loudest goes first. That is how it always is.");for(;;){let h=await n.choose("Ferryman","You listened to them all? Good. I have two seats before dark. Who cannot wait?",["The merchant with the cloth","The mother with the sick child","The girl going to her aunt"]);if(h===1)break;await n.say("Ferryman",h?"She told you herself that tomorrow is fine.":"He loses a little money. Is that the worst thing here?")}for(;;){let h=await n.choose("Ferryman","The child, of course. And the second seat?",["The merchant. He is the loudest.","Me","The old man. He is a healer, and he was too shy to say so."]);if(h===2)break;await n.say("Ferryman",h?"You? You may. But look at the old man's bag first.":"Loud is not the same as in need.")}await n.say("Ferryman","A healer, and he stood there all day! Come, grandfather. Come, sister.");let c=await n.choose("Ferryman","That leaves no seat for you.",["I can wait","Could I row?"]);await n.say("Ferryman",c?"Ha! Then row. It is hard work.":"Wait? No. Someone who speaks for others should not be left on the shore. Take the oar."),o=1}),await n.noorSays("The ferry. Look how many people are waiting, and how tired they are."),await n.noorSays("Listen to each of them. Some people never ask twice.");let r=[["mother","Mother"],["healer","Old man"],["layla","Girl"],["pusher","Merchant"]],l=()=>r.find(([c])=>!t.has(c));for(let c;c=l();){n.goal(`Listen to everyone who is waiting (${t.size} of 4)`,c[0]);let h=t.size;if(await n.until(()=>t.size>h&&!n.busyNow()),n.dead())return}n.goal("Speak to the ferryman for them","ferry"),await n.until(()=>o),n.goal("Crossing the river",null),n.brighter(1);for(let c of["mother","healer"])n.off(c),n.ents.get(c).mesh.rotation.y=1.57;n.off("ferry");let u=n.ents.get("mother").mesh,d=n.ents.get("healer").mesh;n.hero.rotation.y=1.57,await n.scene(()=>a(16.6,[u,d,n.hero])),u.position.set(19,0,2),d.position.set(20,0,5),n.ents.get("mother").x=19,n.ents.get("mother").z=2,n.ents.get("healer").x=20,n.ents.get("healer").z=5,u.userData.sad=d.userData.sad=!1,n.place(18,4),n.W.solid(17,3),n.W.solid(17,4),await n.say("Old man","Come, sister, bring her here. She will be well, if Allah wills. You spoke for me when I did not. I will not forget it.")}}),"blotted-page":Xn(["TTTTTTTTTTTTTTTTTTTTTTTTTT","T.HHH.....~~.....HHHH...T ","T.HHH..f..~~..f..HHHH..f. ","T...a.....~~.......c....  ","T@,,,,,,,,==,,,,,,,,,,... "," ..f..b...~~...b...f.,%.T "," .........~~..........  T ","  ...b..f.~~.f......b..   "],{theme:{sky:["#0a1430","#26506a"],fog:"#14304a",amb:["#8ab4d8","#243048",.85],ground:["#4f7a56","#497250"],leaf:"#2f6a4c",roof:"#a8553f",mist:"#16324a"},async play(n){let e=this.marks,t=n.W,i=0;t.lampPost(6,3,!0),t.lampPost(16,3,!0);let s=()=>H(0,0,0,.44,.04,.32,"#fbf3dc");n.folk("yasin","Yasin",...e.a,ot.yasin,async()=>{if(i===0){await n.say("Yasin","Peace be upon you! My arm is broken, and my sister across the stream is waiting for news. I wrote with the wrong hand. It took all day."),await n.say("Yasin","Would you carry this letter to her? She has worried for weeks."),n.carry(s()),i=1;return}if(i===3){await n.choose("You","He sees the wet page in your hand.",["I let it fall in the water. I am sorry.","It was my fault. Can we write it again?"]),await n.say("Yasin","All day it took me."),await n.say("Yasin","But you walked back to say so. Sit. Help me write it once more. I remember every line."),await n.panel.letter(),n.carry(s()),i=4,n.brighter(1);return}return n.say("Yasin",i<3?"The house with the red roof, past the stones.":"Go, go! She is waiting.")}),n.folk("umm","Yasin's sister",...e.c,{...ot.umm,sad:!0},async(o,r)=>{if(i===2){await n.say("Sister","From Yasin! Let me see. The baby came on... on... and she is... I cannot read it. Is she well? Is she not well?"),await n.choose("You","Her hands are shaking.",["The blot is my fault. I dropped it, and then I hid it.","I should have told you. I will go back and make it right."]),await n.say("Sister","Then please go quickly. Not knowing is worse than anything."),i=3;return}if(i===4){await n.say("Sister","The baby came on Friday, and she is well! Amina! They named her Amina!"),r.mesh.userData.sad=!1,n.carry(null),await n.say("Sister","Yasin writes that you came back to tell him. That is a harder walk than any road."),i=5,n.brighter(1);return}return n.say("Sister",i===5?"I am packing already!":"Is there any word from my brother?")}),await n.noorSays("Somebody is standing at that door, looking at the road. I think he is looking for you."),n.goal("Talk to Yasin","yasin"),await n.until(()=>i===1),n.goal("Take the letter across the stream","umm"),await n.until(()=>n.hero.position.x>9.6);let a=0;await n.scene(async()=>{await Dc(500,o=>{n.held&&(n.held.position.y=1.45-o*1.2,n.held.rotation.z=o*2)}),n.soft(),t.burst(10.6,.3,4,10,"#9fd8f0"),await n.noorSays("Oh! It slipped. You caught it, but the water touched it first. The ink has run into one large blot."),n.held&&(n.held.position.y=1.45,n.held.rotation.z=0,n.held.add(H(.1,.7,0,.5,.6,.6,"#2a3a6a"))),a=await n.choose("You","Nobody saw.",["Fold it, so she sees only the clean side","Go back and tell Yasin"])}),a===0?(i=2,n.goal("Bring the letter to his sister","umm"),await n.until(()=>i===3)):i=3,n.goal("Go back to Yasin and tell him","yasin"),await n.until(()=>i===4),n.goal("Bring her the new letter","umm"),await n.until(()=>i===5),await n.noorSays("Two letters. The second one is better. It has the truth in it.")}}),"five-lamps":Xn(["   TT.......TTT.......TT   ","  T....................... "," T..h....f...i......j....T "," ....,......,,,......,.... ","@,,,,,,,,,a,,.,,,,,,,,,,%. "," .......,..,,,.....,...... "," .....k....f.......l..f.T  ","  .b..................bT   ","    ..T..........T...      "],{theme:{sky:["#12183e","#6a5a9a"],fog:"#2e2c5a",amb:["#a8a8e8","#342c50",.85],ground:["#5f7a5e","#597358"],mist:"#26264c"},async play(n){let e=this.marks,t=n.W,i=["Lamp of Life","Lamp of the Body","Lamp of Knowledge","Lamp of Earning","Lamp of Giving"],s=["Two hours beside an old friend. He told you the same story twice, and you laughed twice.","Your arms ache from the water jars. It is a good ache.","Zayd's cousin can write his name now. He wrote it on everything.","You carried stones for a wall, and the money in your hand is clean.","You ate half, and gave half. You are not even hungry."],a=0,o=new Set;t.put(uf(),13,4),t.solid(13,4);let r=[..."hijkl"].map((l,u)=>{let[d,c]=e[l],h=t.lampPost(d,c);return t.root.remove(h),n.add({id:"l"+u,x:d,z:c,mesh:h,name:i[u],act:"Light it",y:1.9,on:!1,use:async(f,g)=>{h.userData.set(!0),o.add(u),g.on=!1,n.brighter(.25),await n.say("Noor",s[u])}}),h});n.folk("keeper","Lamp keeper",...e.a,ot.keeper,async()=>{if(a)return n.say("Lamp keeper","Five lamps. Every person has the same five.");await n.say("Lamp keeper","Five lamps, and you have one day of oil. Eight hours, no more."),await n.say("Lamp keeper","How you spend the day is what lights them. Choose well. The day does not come back to be spent again."),await n.panel.hours(),a=1}),await n.noorSays("A crossroads with no light at all. Travelers get lost here."),n.goal("Talk to the lamp keeper","keeper"),await n.until(()=>a),await n.say("Lamp keeper","Eight hours, and not one wasted. Now take my flame and light them.");for(let l=0;l<5;l++)n.on("l"+l);for(;o.size<5;){let l=[0,1,2,3,4].find(d=>!o.has(d));n.goal(`Light the five lamps (${o.size} of 5)`,"l"+l);let u=o.size;if(await n.until(()=>o.size>u),n.dead())return}await n.say("Lamp keeper","Look at that. You can see every road from here.")}}),"honest-merchant":Xn(["  HHHH..KKK..HHHHH..HHH     ","  HHHH..KKK..HHHHH..HHH.TT  "," ...................,.....  "," .......,.........,.,....T  ","@,,,,,,,,,,,,,,,,,,,,,,,%.  "," ...g...,....f....,......T  "," .q.....,..r......,..f...   "," ....f......s....t...b.T    ","    ...b...T.....f..        "],{theme:{sky:["#0c1234","#4a3a78"],fog:"#241f4a",amb:["#a898e0","#3a2a44",.8],ground:["#9a8468","#927c62"],path:"#c2a67c",wall:"#cbb08a",roof:"#7a3f58",lampK:.75,mist:"#201c44"},hints:{w:"The weights are small and dark. Walk close to the walls and let your light find them."},async play(n){let e=this.marks,t=n.W,i=0,s=0;for(let[a,o,r,l,u]of[[5,2.6,"#c94f5d","#fff3d8",["#e0a43c","#c8553d","#e0a43c","#7aa850"]],[10,2.6,"#2f8f86","#fff3d8",["#7a5a8e","#c94f5d","#3f7fae","#e0b45c"]],[15,2.6,"#e0a43c","#8a2f3a",["#d8c3a0","#c8a878","#d8c3a0","#c8a878"]]]){t.put(Sv(r,l,u),a,o);for(let d=-1;d<=1;d++)t.solid(a+d,2),t.solid(a+d,3)}t.lampPost(8,3,!0),t.lampPost(18,3,!0);for(let a=0;a<4;a++){let[o,r]=e["gqrt"[a]],l=[1,2,4,8][a],u=Ft(H(0,.14+a*.02,0,.24+a*.05,.24+a*.05,.24+a*.05,"#b98a3e"),H(0,.33+a*.05,0,.1,.1,.1,"#e0b45c"));n.add({id:"w"+a,x:o,z:r,mesh:u,name:`Weight of ${l}`,act:"Pick up",y:1,solid:!1,use:async(d,c)=>{u.visible=!1,c.on=!1,i++,n.chime(),n.burst(o,r,.5)}})}for(n.folk("umar","Umar the grocer",6,4,ot.umar,async()=>{if(s===0){await n.say("Umar","My weights! The cart hit my table and they rolled away in the dark. I cannot sell by guessing. That would be cheating."),s=1;return}if(s===1)return n.say("Umar",i<4?`Four weights. You have ${i}.`:"You have them all!");if(s===2){await n.say("Umar","All four! Will you help me weigh? The customers have waited long enough."),await n.panel.scales(1),await n.say("Umar","Exactly level. One more."),await n.panel.scales(2),s=3,n.brighter(1);return}return n.say("Umar","Give a little more than you must. Nobody ever lost by it.")}),n.folk("jabir","Jabir the grain seller",15,4,ot.jabir,async(a,o)=>{if(s<4)return n.say("Jabir","Grain! Full bags! All the same weight, on my word!");if(s===5)return n.say("Jabir","I am filling every bag again. All of them.");await n.say("Jabir","Four bags, all the same. Weigh them if you like."),await n.panel.bags(),await n.choose("You","One bag is short, and he knew it.",["Shout, so the whole market hears","Step close and tell him quietly"])===0&&(await n.noorSays("People turn to look. Jabir goes red and folds his arms. Now he is only thinking about them."),await n.choose("Noor","How would you want to be told?",["Quietly","By someone who wants good for me"])),await n.say("You","One of these is short. I think you want to put that right before someone buys it."),o.mesh.userData.sad=!0,await n.say("Jabir","My rent was short, and I made the bags short. I told myself nobody would notice."),o.mesh.userData.sad=!1,await n.say("Jabir","Somebody always sees. Thank you for not saying it loudly."),s=5,n.brighter(1)}),await n.noorSays("A night market. Smell the bread! But the grocer looks unhappy."),n.goal("Talk to Umar","umar"),await n.until(()=>s===1);i<4;){let a=[0,1,2,3].find(r=>n.ents.get("w"+r).on);n.goal(`Find the lost weights (${i} of 4)`,"w"+a);let o=i;if(await n.until(()=>i>o),n.dead())return}s=2,n.goal("Bring the weights to Umar","umar"),await n.until(()=>s===3),await n.say("Umar","Before you go. People say the grain bags across the way feel light. I do not like to accuse anyone. Would you look?"),s=4,n.goal("Look at the grain bags","jabir"),await n.until(()=>s===5)}}),"thirsty-caravan":Xn(["    P.........P......        ","  .......................P   "," .c..............e........   "," ...,..........,......,...1..","@,,,,,,,,,,,,,,,,,,,,,,,,,1.%"," ....,.....f..........,..... "," .a..........d......g....... ","  P.....P..................  ","     ........   ....P.       "],{theme:{ground:["#d8b27a","#d0aa72"],path:"#e6c894",under:"#8a6442",rock:"#a8845c",leaf:"#4a8a50",sky:["#0d1a44","#3f6a9a"],fog:"#2a4468",amb:["#a8c4f0","#5a4438",.9],moon:["#cfe0ff",1.2],lampK:.6,mist:"#24406a"},async play(n){let e=this.marks,t=n.W,i=0,s=0,a=Ft(H(-.4,.35,-.2,.7,.7,.6,"#8d8798"),H(.35,.25,-.25,.6,.5,.5,"#7d788a"),H(0,.12,.3,.9,.16,.6,"#5fc4e6"));t.lampPost(4,5,!0);let o=[["d","#b5653a"],["e","#4a6aa0"],["g","#7a5a8e"]].map(([l,u])=>{let d=cf(u);t.put(d,e[l][0],e[l][1]);for(let c of[-1,0,1])t.solid(e[l][0]+c,e[l][1]);return e[l]});o.forEach(([l,u],d)=>{let c=u<4?1:-1;n.folk("c"+d,["Camel driver","Cook","Drummer's mother"][d],l+(d===1?2:-2),u,ot.trav(d+2),async()=>n.say(["Camel driver","Cook","Mother"][d],i?["The camels drink first. They worked hardest.","Soup tonight! Soup for everyone!","He has stopped crying. Listen to that quiet."][d]:["Two days without a drop. The channels are all turned wrong.","I have lentils, salt and onions. And no water.","He is too thirsty to sleep."][d]))});let r=cf("#8a7a3a");t.put(r,24,1.4),t.solid(24,1),t.solid(23,1),n.folk("old","Woman in the last tent",23,2,{...ot.gran,robe:"#8a6a3a",sad:!0},async(l,u)=>{if(!s)return n.say("Old woman","The channel does not come this far. It never has. See to the others.");if(s===1){n.carry(null),u.mesh.userData.sad=!1,await n.say("Old woman","You carried it all this way? For me?"),await n.say("Old woman","I was sure I had been forgotten. May you never be thirsty, child."),s=2,n.brighter(1);return}return n.say("Old woman","Sweet water. The sweetest.")}),n.add({id:"spring",x:e.c[0],z:e.c[1],mesh:a,name:"Spring",act:"Look at the channels",r:1.3,y:1.4,use:async()=>{if(!i){await n.panel.channels(),i=1;for(let[l,u]of o)t.burst(l,.8,u,18,"#8fdcf5");["c0","c1","c2"].forEach(l=>n.ents.get(l).mesh.userData.sad=!1),n.ents.get("spring").act="Fill a waterskin";return}if(s===0&&n.askLast){let l=df();l.scale.setScalar(1.5),n.carry(l),s=1,n.chime()}}}),await n.noorSays("A caravan, and it is far too quiet. They have run out of water."),await n.noorSays("There is a spring here, and old channels to carry it. Somebody has only to turn them."),n.goal("Look at the spring","spring"),await n.until(()=>i),n.brighter(1);for(let[l,u]of o)t.put(Ft(H(0,.05,0,.9,.1,.5,"#6b5a48"),H(0,.1,0,.76,.06,.36,"#5fc4e6")),l,u+(u<4?1:-1));await n.say("Camel driver","Water! Three tents have water!"),await n.noorSays("Three. But I count four tents."),n.askLast=!0,n.goal("Fill a waterskin for the last tent","spring"),await n.until(()=>s===1),n.goal("Carry it to the last tent","old"),await n.until(()=>s===2),n.light("1")}}),"bridge-of-lanterns":Xn([" ##TT.....               ...TT  "," #........              .......  "," ..a....t.              ....f... "," .......,.              ,,...... ","@,,,,,,,,,=============,,,,,,%.. "," ...,.....              ,....... "," .p.....c.              .......  "," #..q.....              ..f..TT  "," ##...b..                ...T    "],{theme:{sky:["#04060f","#16203c"],stars:.35,fog:"#0c1428",amb:["#6a80c0","#1c1a30",.62],moon:["#8aa0e0",.55],ground:["#4a6250","#455c4b"],leaf:"#2c5442",under:"#3a3040",mist:"#141d38"},hints:{bridge:"Hang the widest lantern first, somewhere near the middle, then fill the two ends."},async play(n){let e=this.marks,t=n.W,i=n.flags,s=0,a=0,o=0,r=0,l=0,u=Array.from({length:13},(m,p)=>10+p);u.forEach(m=>{if(t.solid(m,4),t.put(H(0,0,0,.05,.05,1,"#c8a878"),m,4.52,.72,1.571),t.put(H(0,0,0,.05,.05,1,"#c8a878"),m,3.48,.72,1.571),m%2)for(let p of[3.48,4.52])t.put(H(0,0,0,.05,.74,.05,"#a8845c"),m,p,.36)});let d=[];{let m=new Qi({map:t.halo.material.map,color:"#5a6a94",transparent:!0,opacity:.3,depthWrite:!1,fog:!1});for(let p=0;p<60;p++){let w=new Ss(m);w.position.set(9.6+p*7.3%14,-1.6+p%4*.22,p*3.7%10-1),w.scale.setScalar(3.4+p%3),t.root.add(w),d.push(w)}t.anim.push(p=>d.forEach((w,b)=>{w.position.y=-1.6+b%4*.22+Math.sin(p*.5+b)*.12}))}let c=m=>{let p=Ft(H(0,1,0,.4,2,.4,"#6b4a2c"),H(0,2.05,0,.55,.18,.55,"#b98a3e"),H(0,.12,0,.7,.24,.7,"#6f6a78")),w=Is(.9,!1);return w.position.y=2.15,p.add(w),p.userData.set=w.userData.set,t.put(p,9,m),p},h=c(3),f=c(5);for(t.solid(9,3),t.solid(9,5),n.add({id:"pT",x:9,z:3,name:"Post named Trust",act:"Look",y:2.9,use:async()=>n.say("Noor",s?"The rope of Trust is tight.":i.box?"One word is carved in it: Trust. Its rope is loose. Are you keeping something that belongs to someone?":"One word is carved in it: Trust. Its rope is loose.")}),n.add({id:"pF",x:9,z:5,name:"Post named Family",act:"Look",y:2.9,use:async()=>n.say("Noor",a?"The rope of Family is tight.":"One word is carved in it: Family. Its rope is loose. Two people here are not looking at each other.")}),n.folk("safiya","Safiya",...e.t,ot.safiya,async()=>{if(s)return n.say("Safiya","I will walk behind you, if you don't mind.");await n.say("Safiya","You came! I have been counting travelers all night.");let m=await n.choose("You","The small box is still in your bag, still tied.",["Here it is, just as you gave it","It was heavy. I nearly left it, but I promised."]);await n.say("Safiya",m?"And you did not leave it.":"The knot is the same. You never opened it."),await n.say("Safiya","It holds letters from my mother. There is nothing else like it in the world."),s=1,h.userData.set(!0),t.burst(9,2.4,3,20),n.brighter(1)}),n.folk("saeed","Grandfather Saeed",...e.a,{...ot.saeed,sad:!0},async()=>{if(a)return n.say("Saeed","Hold my arm, Tariq. No, I am holding yours.");r=1,await n.say("Saeed","My grandson has not spoken to me since the spring. I sold his horse."),o?(await n.choose("You","Tariq thinks you did not care.",["Why did you sell it?"]),await n.say("Saeed","He was ill. The medicine cost as much as a horse. I never told him. I did not want him to feel he owed me."),r=2):await n.say("Saeed","He is over there. He will not hear it from me.")}),n.folk("tariq","Tariq",...e.c,{...ot.tariq,sad:!0},async(m,p)=>{if(a)return n.say("Tariq","He gave up his best horse. For me.");if(o=o||1,r<2)return n.say("Tariq","He sold Barq without a word. My horse! If he loved me he would have asked.");await n.choose("You","Tariq kicks a stone into the fog.",["He sold Barq to buy your medicine","Ask him what the money was for"]),await n.say("Tariq","The medicine? When I had the fever? He never said."),p.mesh.userData.sad=!1,a=1;let w=n.ents.get("saeed");n.goal("",null),await Promise.all([n.move("tariq",w.x+1,w.z)]),n.face("tariq",w.x,w.z),n.face("saeed",p.x,p.z),w.mesh.userData.sad=!1,p.mesh.userData.lift=w.mesh.userData.lift=!0,await n.say("Tariq","Grandfather. I am sorry. I should have asked you."),await n.say("Saeed","And I should have told you."),p.mesh.userData.lift=w.mesh.userData.lift=!1,f.userData.set(!0),t.burst(9,2.4,5,20),n.brighter(1)}),[["r0",e.p[0],e.p[1]],["r1",e.q[0],e.q[1]],["r2",5,1],["r3",6,7]].forEach(([m,p,w],b)=>n.folk(m,["Runner","Potter","Widow","Old soldier"][b],p,w,ot.trav(b+1),async()=>n.say(["Runner","Potter","Widow","Old soldier"][b],["I can run it in ten breaths. If I could see it.","I will walk slowly. Somebody has to be last.","Is there anything on the other side?","I have crossed worse. My knees have not."][b]))),i.box||(i.box=!0,await n.noorSays("Safiya gave you a small box to keep, on the first night. It is still in your bag.")),await n.noorSays("The great bridge. The other side is home country."),await n.noorSays("It hangs from two posts, and both ropes are loose. And it is so dark that nobody dares to step on it."),await n.noorSays("There is only fog below, and a river somewhere. Nobody will fall. The bridge simply waits until it is ready."),n.goal("Read the two posts at the bridge","pT"),await n.until(()=>n.near("pT")||s||r||o),n.goal("Give Safiya her box","safiya"),await n.until(()=>s);!a;){let m=r===0?"saeed":o===0?"tariq":r===1?"saeed":"tariq",p=[r,o].join();if(n.goal("Bring Saeed and Tariq back together",m),await n.until(()=>a||[r,o].join()!==p),n.dead())return}await n.noorSays("Both ropes are tight. Trust on one side, and family on the other. Now it needs light."),n.add({id:"bridge",x:9,z:4,name:"Dark bridge",act:"Hang the lanterns",y:1.6,mesh:null,use:async()=>{(await n.panel.lanterns()).forEach(([p,w])=>{let b=Is(.9+w*.12),v=9+p;t.put(H(0,0,0,.09,1.7,.09,"#6b4a2c"),v,3.42,.85),t.put(b,v,3.42,1.7),t.light(v,1.6,3.8,"#ffbf66",9+w*3,3+w*1.6),t.burst(v,2,3.5)}),l=1,n.off("bridge")}}),n.goal("Hang the lanterns on the bridge","bridge"),await n.until(()=>l),u.forEach(m=>t.solid(m,4,!0)),n.brighter(1),n.goal("Cross the bridge",null),n.add({id:"far",x:24,z:4,name:"The other side",y:1.2,solid:!1}),n.want="far",await n.say("Everyone","It is light! We can go!");let y=[["r0",25,2,5.2],["tariq",26,6,2.6],["saeed",25,6,2.4],["safiya",27,3,2.9],["r2",24,6,2],["r3",26,1,1.6],["r1",25,7,1.3]];y.forEach(([m,p,w,b],v)=>{n.off(m),setTimeout(()=>{n.dead()||(n.ents.get(m).ghost=!0,n.ents.get(m).mesh.userData.sad=!1,n.move(m,p,w,b))},v*700)}),await n.until(()=>n.hero.position.x>22.6),n.off("far"),await n.noorSays("Some ran, some walked, and the potter is still coming. Look back. Everyone is on their way."),await n.until(()=>y.every(([m])=>n.ents.get(m).mesh.position.x>22.5))}}),"the-archway":Xn(["  TT......T....KKKKK KKKK   "," T.............KKKKK KKKK   "," ....a..........F.....F.... "," .......,.......F.....F.... ","@,,,,,,,,,,,,,,,1,,,,,,,,%. "," ....,.....p....F.....F.... "," .c........f....F.....F.... "," ......q......r.F  ..fF.T   ","  .b.......b...TF    TTF    "],{theme:{sky:["#142a4e","#d99a86"],stars:.5,fog:"#4a4a6a",amb:["#b8c0e8","#4a3a4c",1.05],moon:["#ffd0b0",1],ground:["#6a8a60","#64835a"],wall:"#dcc8a4",roof:"#3f8f9a",mist:"#5a5474"},hints:{shard:"The pieces are lying in the grass, away from the path. Let your light touch them."},async play(n){let e=this.marks,t=n.W,i=0,s=0,a=!n.flags.pushed,o=0,r=0;for(let l of[2.7,5.3])t.put(Ft(H(0,1.4,0,.8,2.8,.8,"#dcc8a4"),H(0,2.85,0,1,.16,1,"#3f8f9a")),16,l);t.put(H(0,0,0,.8,.5,3.6,"#dcc8a4"),16,4,3.1),t.put(H(0,0,0,1,.14,3.9,"#3f8f9a"),16,4,3.42),[3,5].forEach(l=>t.solid(16,l)),t.lampPost(14,3,!0),[["q",0],["r",1],[null,2]].forEach(([l,u])=>{let[d,c]=l?e[l]:[10,1],h=H(0,.1,0,.3,.12,.22,"#4f9ab0");h.rotation.y=u,n.add({id:"s"+u,x:d,z:c,mesh:h,my:.1,name:"Piece of a jar",act:"Pick up",y:.9,on:!1,solid:!1,use:async(f,g)=>{h.visible=!1,g.on=!1,i++,n.chime(),n.burst(d,c,.4)}})}),n.folk("salim","Salim",...e.a,{...ot.salim,sad:!0},async()=>{if(s===9)return n.say("Salim","He tells the same joke every day. I missed it.");if(!o)return o=1,n.say("Salim","Haris lent my jar to strangers, and it came back in pieces. My grandfather made that jar.");if(s===1&&i===3&&n.told){for(;!await n.choose("You","What will you carry from Haris to Salim?",["He says it was only a jar","It hurt him that you called him a thief in front of everyone"]);)await n.say("Salim","Only a jar! You see? You see how he is?"),await n.noorSays("That is true, but it is not the true thing. Try again.");await n.say("Salim","I did call him that. I was so angry I did not hear myself."),s=2;return}return n.say("Salim","I have nothing to say to him.")}),n.folk("haris","Haris",...e.c,{...ot.haris,sad:!0},async()=>{if(s===9)return n.say("Haris","Walk slowly, Salim. I am carrying the jar.");if(!r)return r=1,n.say("Haris","Travelers were thirsty, so I lent them a jar. It broke. And he called me a thief, in front of my children.");if(s===1&&i===3&&!n.told){for(;!await n.choose("You","What will you carry from Salim to Haris?",["Salim is furious with you","It was the last thing he had from his grandfather"]);)await n.say("Haris","Good. I am furious with him too."),await n.noorSays("Words can carry fire or water. Try again.");await n.say("Haris","His grandfather's? He never told me. I thought it came from the market."),n.told=1;return}return n.say("Haris","Let him come to me first.")}),n.folk("pusher","Cloth merchant",...e.p,{...ot.pusher,sad:!0},async(l,u)=>{if(a===2)return n.say("Merchant","Peace go with you.");await n.say("Merchant","You. From the ferry. I have been standing here hoping you would come this way."),await n.say("Merchant","I pushed a child so I could sell cloth an hour sooner. I am ashamed of it. Will you forgive me?"),await n.choose("You","He is waiting for your answer.",["I forgive you","It upset me. Thank you for saying it."])?(await n.say("Merchant","You are right to say so. I will wait as long as you need."),await n.noorSays("You can take your time. When you are ready, it is lighter to put it down than to carry it.")):await n.say("Merchant","May Allah raise you for it. I will let others go first from now on."),u.mesh.userData.sad=!1,a=2,n.brighter(1)}),await n.noorSays("The city gate, at last. But look at those two. They came all this way together, and now each looks at a different wall."),await n.noorSays("I do not think that archway will feel like coming home while they stand like that."),n.goal("Listen to Salim","salim"),await n.until(()=>o),n.goal("Listen to Haris","haris"),await n.until(()=>r),await n.noorSays("Three pieces of the jar must be here in the grass. A mended thing helps people talk."),s=1;for(let l=0;l<3;l++)n.on("s"+l);for(;i<3;){let l=[0,1,2].find(d=>n.ents.get("s"+d).on);n.goal(`Find the pieces of the jar (${i} of 3)`,"s"+l);let u=i;if(await n.until(()=>i>u),n.dead())return}n.goal("Take the right words to Haris","haris"),await n.until(()=>n.told),n.goal("Take the right words to Salim","salim"),await n.until(()=>s===2),n.goal("",null),await n.scene(async()=>{await Promise.all([n.move("salim",8,4),n.move("haris",6,4)]),n.face("salim",6,4),n.face("haris",8,4),n.place(7,5),await n.choose("You","They are standing face to face. The mended jar is in your hands.",["Salim, would you like to tell him yourself?"]),await n.say("Salim","I called you a thief. You were giving water to thirsty people. Forgive me."),await n.say("Haris","I broke something you loved. Forgive me.");for(let l of["salim","haris"]){let u=n.ents.get(l).mesh.userData;u.sad=!1,u.lift=!0}n.brighter(1),t.burst(7,1.4,4,30),await n.wait(900);for(let l of["salim","haris"])n.ents.get(l).mesh.userData.lift=!1;s=9}),a!==2&&(n.goal("Someone from the ferry is waiting","pusher"),await n.until(()=>a===2)),n.light("1"),await n.noorSays("Now the gate looks like a gate.")}}),home:Xn(["   HHHHH..HHHHHP.HHHHH..HHHHH.KKKKK ","   HHHHH..HHHHHP.HHHHH..HHHHH.KKKKK "," ....d.......h.....g.....e......,..."," .......,........,.......,......,...","@,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,.%."," .......,..~~~...,.......,......,..."," ..x.v..,..~~~...,..w..y.,..f..b...."," ....f.....~~~....f.......... ...   ","   ..b..f.......b....f..b..f.       "],{theme:{sky:["#3a4a80","#ffb070"],stars:.25,fog:"#b88a80",amb:["#ffd8c0","#6a4a50",1.15],moon:["#ffc890",1.3],ground:["#d8c09a","#d0b892"],path:"#ecd9b4",wall:"#f0e0c0",roof:"#2f9a90",mist:"#d8a890",lampK:.42},async play(n){let e=this.marks,t=n.W,i=t,s=null,a=new Set,o={layla:["d","Aunt",{...ot.umm},"Layla! Look how tall you are!"],healer:["h","Luqman's wife",{...ot.mother},"You are late for supper by eleven days. Come here."],safiya:["g","Safiya's brothers",{...ot.haris},"You carried mother's letters all this way? Come in, come in!"],tariq:["e","Tariq's mother",{...ot.gran,robe:"#3f7fae"},"Tariq! Your grandfather is inside already, telling everyone what you did for him."]},r={layla:["Layla","x",ot.layla,"My aunt hangs a blue cloth beside her door."],healer:["Luqman","v",ot.healer,"My wife planted a palm tree by our step. It must be tall now."],safiya:["Safiya","w",ot.safiya,"My brothers have a white cat. It sits outside, always."],tariq:["Tariq","y",ot.tariq,"Our house is the one with all the pots. My mother makes them."]};t.put(H(0,0,0,.7,1.1,.06,"#3f7fd0"),e.d[0]+1,1.56,1.15),t.put(kv(),e.g[0]+1,e.g[1]),t.solid(e.g[0]+1,e.g[1]);for(let c=0;c<4;c++)t.put(Av(["#c8764a","#4f9ab0","#c8764a","#e0a43c"][c],.9+c%2*.25),e.e[0]+1+c*.55,e.e[1]+c%2*.3);[1,2].forEach(c=>t.solid(e.e[0]+c,e.e[1])),t.put(Ft(H(0,.25,0,.9,.5,.9,"#e8dcc4"),H(0,.7,0,.3,.5,.3,"#e8dcc4"),H(0,1,0,.6,.1,.6,"#8fdcf5")),12,6);for(let[c,[h,f,g,y]]of Object.entries(r))n.folk(c,h,...e[f],g,async()=>{if(a.has(c))return n.say(h,"We are home.");s=c,await n.say(h,y),n.toast(`${h} is looking to you. Find the door.`)});for(let[c,[h,f,g,y]]of Object.entries(o))n.folk("f"+c,f,...e[h],g,async(m,p)=>{if(a.has(c))return n.say(f,"Stay and eat. There is plenty.");if(!s)return n.say(f,"We have been listening for the gate all night.");if(s!==c)return n.say(f,`${r[s][0]}? Not one of ours, but what a dear face. Keep looking.`);s=null;let[w,b]=[p.x+(c==="healer"?1:-1),p.z];n.ents.get(c).ghost=!0,await n.move(c,w,b,5),n.face(c,p.x,p.z),n.face("f"+c,w,b);let v=n.ents.get(c).mesh.userData,E=p.mesh.userData;v.lift=E.lift=!0,a.add(c),t.burst(p.x,1.3,p.z,24),n.chime(),await n.say(f,y),v.lift=E.lift=!1,n.brighter(.4)});for(await n.noorSays("We are inside the walls. Do you hear that? Every door is open, and everyone is looking for somebody."),await n.noorSays("Our friends from the road do not know the way in the dark. Ask what they remember about home.");a.size<4;){let c=s||Object.keys(r).find(g=>!a.has(g));n.goal(s?`Find ${r[s][0]}'s door`:`Bring everyone home (${a.size} of 4)`,s?null:c),s&&(n.want="door");let h=a.size,f=s;if(await n.until(()=>a.size>h||s!==f),n.dead())return}await n.noorSays("Everyone is home. Except one."),await n.noorSays("Look up.");let l=[new Le("#ffd8c0"),new Le("#fff3d8")],u=document.documentElement.style;await Dc(4200,c=>{i.hemi.intensity=1.15+c*.9,i.hemi.color.lerpColors(l[0],l[1],c),i.moon.intensity=1.3+c*1.5,i.th.lampK=.42*(1-c),u.setProperty("--sky1",`rgb(${58+c*60},${74+c*90},${128+c*92})`),u.setProperty("--sky2",`rgb(255,${176+c*40},${112+c*60})`)}),document.querySelector("#stars").style.opacity=0,n.folk("gran","Grandmother",32,2,{...ot.gran,stay:!0},async()=>{}),await n.move("gran",30,4,3),n.goal("Go to her","gran");let d=0;n.ents.get("gran").use=async(c,h)=>{d||(n.hero.userData.lift=h.mesh.userData.lift=!0,t.burst(h.x,1.4,h.z,40),n.chime(),await n.say("Grandmother","There you are. I came by the caravan road, and I have been at this gate since midnight."),await n.say("Grandmother","Look at that lantern! It was no bigger than a spark when you left."),await n.choose("You","She is holding both your hands.",["I did one good thing, and then the next one","I was not alone"]),await n.say("Grandmother","Come. Everybody is waiting for you."),n.hero.userData.lift=h.mesh.userData.lift=!1,d=1)},await n.until(()=>d),n.brighter(2)}})};var Ve=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i},si=n=>document.querySelector(n),de=Ve,Nc=n=>(t,i,s)=>new Promise(a=>{let o=si("#panel"),r=si("#panelBody");o.hidden=!1,si("#panelTitle").textContent=t,si("#panelNote").textContent=i,r.textContent="",si("#panelMsg").textContent="",si("#panelBox").scrollTop=0;let l=n();l.hold(),l.speak?.(i);let u=si("#panelDone"),d=si("#panelHelp");u.hidden=!0,d.hidden=!1;let c={msg:h=>si("#panelMsg").textContent=h,win:(h,f)=>{si("#panelMsg").textContent=h,l.chime(),u.hidden=!1,d.hidden=!0,r.classList.add("won"),u.focus({preventScroll:!0}),u.onclick=()=>{o.hidden=!0,r.classList.remove("won"),l.free(a,f)}}};d.onclick=s(r,c,l)});function Qr(n){let e=Nc(n);return{letter(){let t=["Peace be upon you, my dear sister.","The baby came on Friday, and she is well.","We have named her Amina.","Please come to us before the rain.","Bring nothing but yourself. Your brother, Yasin."],i=[3,0,4,2,1];return e("Write the letter again","Tap the lines in the order Yasin would write them. Tap a line on the page to take it back.",(s,a,o)=>{let r=Ve("ol","paper"),l=Ve("div","lines");s.append(r,l);let u=[],d=()=>{r.textContent="",l.textContent="",u.forEach(c=>{let h=Ve("li"),f=Ve("button","",t[c]);f.onclick=()=>{u=u.filter(g=>g!==c),o.soft(),d()},h.append(f),r.append(h)});for(let c=u.length;c<5;c++)r.append(Ve("li","gap"));i.filter(c=>!u.includes(c)).forEach(c=>{let h=Ve("button","pick",t[c]);h.dataset.i=c,h.onclick=()=>{u.push(c),d(),u.length===5?u.every((f,g)=>f===g)?(r.querySelectorAll("button").forEach(f=>f.disabled=!0),a.win("That is it, word for word.")):a.msg("Yasin reads it and smiles. Not quite in that order."):a.msg("")},l.append(h)})};return d(),()=>{let c=0;for(;u[c]===c;)c++;u=[...Array(Math.min(5,c+1)).keys()],d(),u.length===5?a.win("That is it, word for word."):a.msg(`Next comes: ${t[Math.min(c,4)]}`)}})},hours(){let t=[["Sit with an old friend who is lonely",2,0],["Sleep until noon",3,-1],["Carry water for a widow",2,1],["Argue about who is strongest",3,-1],["Teach a child three letters",1,2],["Do an honest job",2,3],["Show off at the fountain",2,-1],["Share your meal",1,4]],i=["Life","Body","Knowledge","Earning","Giving"];return e("One day, eight hours","Choose what to do so that all five lamps have oil.",(s,a)=>{let o=Ve("div","lamps"),r=Ve("div","hours"),l=Ve("div","tasks"),u=new Set([1]);i.forEach(c=>{let h=Ve("div","lampi");h.append(Ve("i"),Ve("span","",c)),o.append(h)});for(let c=0;c<8;c++)r.append(Ve("i"));s.append(o,r,l);let d=()=>{let c=[...u].reduce((f,g)=>f+t[g][1],0);[...r.children].forEach((f,g)=>f.className=g<c?"on":""),[...o.children].forEach((f,g)=>f.classList.toggle("lit",[...u].some(y=>t[y][2]===g))),[...l.children].forEach((f,g)=>f.setAttribute("aria-pressed",u.has(g)));let h=i.filter((f,g)=>[...u].some(y=>t[y][2]===g)).length;h===5?([...l.children].forEach(f=>f.disabled=!0),a.win("Five lamps, eight hours, and nothing wasted.")):a.msg(`${8-c} ${8-c===1?"hour":"hours"} left. ${h} of 5 lamps have oil.`)};return t.forEach(([c,h],f)=>{let g=Ve("button","task");g.append(Ve("span","",c),Ve("b","",`${h} h`)),g.onclick=()=>{if(u.has(f))u.delete(f);else{if([...u].reduce((y,m)=>y+t[m][1],0)+h>8)return a.msg("There are not enough hours left. Let something go first.");u.add(f)}d()},l.append(g)}),d(),()=>{let c=[...u].find(h=>t[h][2]<0);c!=null?u.delete(c):u.add(t.findIndex((h,f)=>h[2]>=0&&!u.has(f))),d()}})},scales(t){let i=t===1?7:13,s=t===1?"A bag of dates":"A sack of flour";return e("Weigh it fairly",`${s} is on the left. Put weights on the right until the beam is level.`,(a,o)=>{let r=wo(a),l=new Set,u=Ve("div","weights");a.append(u),r.left([[s.split(" of ")[1],i]]);let d=()=>{let c=[...l].reduce((h,f)=>h+f,0);r.right([...l].map(h=>[h,h])),r.tilt(c-i),[...u.children].forEach(h=>h.setAttribute("aria-pressed",l.has(+h.dataset.w))),c===i?([...u.children].forEach(h=>h.disabled=!0),o.win("Level. Exactly fair.")):o.msg(c?c<i?"The goods are still heavier.":"Now the weights are too heavy.":"")};return[1,2,4,8].forEach(c=>{let h=Ve("button","weight",c);h.dataset.w=c,h.onclick=()=>{l.has(c)?l.delete(c):l.add(c),d()},u.append(h)}),d(),()=>{let c=[1,2,4,8].filter(f=>i&f),h=[...l].find(f=>!(i&f));h?l.delete(h):l.add(c.find(f=>!l.has(f))),d()}})},bags(){let t={A:5,B:5,C:4,D:5};return e("Which bag is short?","Tap a bag to move it: left pan, right pan, off. Compare them, then name the short one.",(i,s)=>{let a=wo(i),o={A:0,B:0,C:0,D:0},r=Ve("div","weights"),l=Ve("div","answer");i.append(r,l),l.append(Ve("span","","The short one is"));let u=()=>{let d=Object.keys(t).filter(f=>o[f]===1),c=Object.keys(t).filter(f=>o[f]===2),h=f=>f.reduce((g,y)=>g+t[y],0);a.left(d.map(f=>[f,3])),a.right(c.map(f=>[f,3])),a.tilt(h(c)-h(d)),[...r.children].forEach(f=>{let g=o[f.dataset.k];f.lastChild.textContent=["off","left","right"][g],f.setAttribute("aria-pressed",!!g)}),s.msg(d.length&&c.length?h(d)===h(c)?"Level.":h(d)>h(c)?"The right side is lighter.":"The left side is lighter.":"")};for(let d in t){let c=Ve("button","weight bag");c.dataset.k=d,c.append(Ve("b","",d),Ve("small","","off")),c.onclick=()=>{o[d]=(o[d]+1)%3,u()},r.append(c);let h=Ve("button","pick small",d);h.onclick=()=>{d==="C"?(l.querySelectorAll("button").forEach(f=>f.disabled=!0),s.win("Bag C. A whole handful is missing.")):s.msg(`Bag ${d} is a full bag. Weigh them against each other.`)},l.append(h)}return u(),()=>{Object.assign(o,{A:1,B:0,C:2,D:0}),u(),s.msg("Look at A against C. Then try A against B.")}})},channels(t){let{Z:i,spin:s,out:a,src:o,must:r,label:l,title:u,note:d,done:c,some:h}=t||{Z:[[0,6,10,10,10],[10,13,0,3,5],[3,3,14,10,10],[5,9,5,6,10]],spin:[[0,1,1,0,1],[1,2,0,1,0],[2,3,1,1,0],[1,0,1,2,1]],out:[[4,0,2],[4,2,2],[2,3,4]],src:1,must:[[0,1],[1,1],[1,0],[2,0],[3,0],[4,0],[1,2],[2,2],[3,2],[4,2],[2,3]],label:"Tent",title:"Turn the channels",note:"Tap a stone to turn it. Bring water from the spring to all three tents.",done:"The water is running to every tent.",some:"tents have water"},f=i.length,g=i[0].length,y=(m,p)=>{for(;p--;)m=(m<<1|m>>3)&15;return m};return e(u,d,(m,p)=>{let w=i.map((x,M)=>x.map((P,V)=>y(P,s[M][V]))),b=Ve("div","canal"),v=[];m.append(b),b.style.gridTemplateRows=`repeat(${f},1fr) auto`;{let x=Ve("div","src","Spring");x.style.gridArea=`${o+1}/1`,b.append(x),a.forEach(([M,P,V],O)=>{let Y=Ve("div",`tent t${O}${t?" grove":""}`,l);Y.style.gridArea=V===4?`${f+1}/2`:`${P+1}/3`,V===4&&(Y.style.justifySelf="start",Y.style.marginLeft=`calc(${(M+.5)/g*100}% - 1.4rem)`),b.append(Y)})}let E=Ve("div","grid5");E.style.gridTemplateColumns=`repeat(${g},1fr)`,E.style.gridArea=`1/2/${f+1}/3`,b.append(E);let k=[[1,0,-1,4],[2,1,0,8],[4,0,1,1],[8,-1,0,2]],S=0,C=()=>{let x=new Set;if(w[o][0]&8){let P=[[0,o]];for(x.add("0,"+o);P.length;){let[V,O]=P.pop();for(let[Y,j,$,se]of k)if(w[O][V]&Y){let q=w[O+$]?.[V+j];q&&q&se&&!x.has([V+j,O+$]+"")&&(x.add([V+j,O+$]+""),P.push([V+j,O+$]))}}}let M=0;a.forEach(([P,V,O],Y)=>{let j=x.has([P,V]+"")&&w[V][P]&O;b.querySelector(".t"+Y).classList.toggle("wet",!!j),M+=j?1:0}),v.forEach(({q:P,x:V,y:O})=>{let Y=w[O][V];P.classList.toggle("wet",x.has([V,O]+"")),P.querySelectorAll("line").forEach((j,$)=>j.style.display=Y&1<<$?"":"none")}),M===a.length&&!S?(S=1,v.forEach(P=>P.q.disabled=!0),p.win(c)):S||p.msg(M?`${M} of ${a.length} ${h}.`:"")};return w.forEach((x,M)=>x.forEach((P,V)=>{if(!P)return E.append(Ve("span","stone"));let O=Ve("button","pipe");O.setAttribute("aria-label",`Channel, row ${M+1}, column ${V+1}`),O.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><line x1="20" y1="20" x2="20" y2="0"/><line x1="20" y1="20" x2="40" y2="20"/><line x1="20" y1="20" x2="20" y2="40"/><line x1="20" y1="20" x2="0" y2="20"/></svg>',O.onclick=()=>{w[M][V]=y(w[M][V],1),C()},v.push({q:O,x:V,y:M}),E.append(O)})),C(),()=>{let x=r.find(([M,P])=>w[P][M]!==i[P][M]);x&&(w[x[1]][x[0]]=i[x[1]][x[0]],C())}})},lanterns(){let t=[2,3,5,6,8,9,11,12],i=[[3,"Wide"],[2,"Middle"],[1,"Small"]];return e("Light the whole bridge","Choose a lantern, then tap a hook. Every plank needs light.",(s,a,o)=>{let r=[null,null,null],l=0,u=Ve("div","weights"),d=Ve("div","planks");s.append(u,d);let c=Array.from({length:13},(g,y)=>{let m=Ve("div","plank"),p=t.includes(y+1)?Ve("button","hook"):Ve("span","hook none");return m.append(p,Ve("i")),t.includes(y+1)&&(p.setAttribute("aria-label",`Hook ${y+1}`),p.onclick=()=>{let w=r.indexOf(y+1);if(w>=0)r[w]=null,l=w,o.soft();else{r[l]=y+1;let b=r.indexOf(null);b>=0&&(l=b)}h()}),d.append(m),m}),h=()=>{let g=new Set;r.forEach((y,m)=>{if(y)for(let p=y-i[m][0];p<=y+i[m][0];p++)p>0&&p<14&&g.add(p)}),c.forEach((y,m)=>{y.classList.toggle("lit",g.has(m+1));let p=r.indexOf(m+1),w=y.firstChild;w.className=`hook${w.tagName==="SPAN"?" none":""}${p>=0?` on s${i[p][0]}`:""}`}),[...u.children].forEach((y,m)=>{y.setAttribute("aria-pressed",l===m),y.lastChild.textContent=r[m]?"hung":`${i[m][0]*2+1} planks`}),g.size===13?(s.querySelectorAll("button").forEach(y=>y.disabled=!0),a.win("From one end to the other. No dark plank left.",r.map((y,m)=>[y,i[m][0]]))):a.msg(r.some(Boolean)?`${13-g.size} dark ${13-g.size===1?"plank":"planks"} left.`:"")};i.forEach(([g,y],m)=>{let p=Ve("button","weight bag");p.append(Ve("b","",y),Ve("small","","")),p.onclick=()=>{l=m,h()},u.append(p)}),h();let f=Cv(t,i.map(g=>g[0]));return()=>{let g=f.findIndex((y,m)=>r[m]!==y);if(g>=0){let y=r.indexOf(f[g]);y>=0&&(r[y]=null),r[g]=f[g],l=Math.max(0,r.indexOf(null)),h()}}})}}}function Cv(n,e){for(let t of n)for(let i of n)for(let s of n){if(t===i||i===s||t===s)continue;let a=new Set;if([t,i,s].forEach((o,r)=>{for(let l=o-e[r];l<=o+e[r];l++)l>0&&l<14&&a.add(l)}),a.size===13)return[t,i,s]}return[]}function wo(n){let e=Ve("div","scale");e.innerHTML='<svg viewBox="0 0 320 170" aria-hidden="true"><path d="M160 22V150M124 156h72" class="post"/><g class="beam"><path d="M50 30H270" class="bar"/><circle cx="160" cy="30" r="8" class="hub"/></g><g class="pl"><path d="M50 30L22 96M50 30L78 96" class="cord"/><path d="M14 96h72a36 15 0 0 1-72 0z" class="pan"/><g class="gl"></g></g><g class="pr"><path d="M270 30L242 96M270 30L298 96" class="cord"/><path d="M234 96h72a36 15 0 0 1-72 0z" class="pan"/><g class="gr"></g></g></svg>',n.append(e);let t=a=>e.querySelector(a),i="http://www.w3.org/2000/svg",s=(a,o,r)=>{a.textContent="";let l=r.length;r.forEach(([u,d,c],h)=>{if(c){let p=Math.min(46,24+d*4),w=document.createElementNS(i,"image"),b=o+(h-(l-1)/2)*Math.min(26,74/l);w.setAttribute("href",c),w.setAttribute("x",b-p/2),w.setAttribute("y",99-p),w.setAttribute("width",p),w.setAttribute("height",p),a.append(w);return}let f=Math.min(34,13+(typeof u=="number"?d*2.2:u.length>1?22:12)),g=o+(h-(l-1)/2)*Math.min(24,66/l),y=document.createElementNS(i,"rect"),m=document.createElementNS(i,"text");y.setAttribute("x",g-f/2),y.setAttribute("y",95-f),y.setAttribute("width",f),y.setAttribute("height",f),y.setAttribute("rx",5),y.setAttribute("class",typeof u=="number"?"brass":"sack"),m.setAttribute("x",g),m.setAttribute("y",95-f/2+4),m.textContent=u,a.append(y,m)})};return{left:a=>s(t(".gl"),50,a),right:a=>s(t(".gr"),270,a),tilt(a){let o=Math.max(-13,Math.min(13,a*2.4)),r=o*Math.PI/180,l=Math.sin(r)*110,u=110-Math.cos(r)*110;t(".beam").style.transform=`rotate(${o}deg)`,t(".pl").style.transform=`translate(${u}px,${-l}px)`,t(".pr").style.transform=`translate(${-u}px,${l}px)`}}}var ht="#e8d3a6",Sn="#d9bd88",Je="#c49a4a",$n="#2f8f86",ff="#257a73",$e="#e9b93f",Jr="#c98f2a",gn="#f1e8d6",pf="#ddcfb4",Rt="#8a5f38",bt="#6b4728",Ei="#5f9a50",ts="#4a8245",Bt="#a8a0a4",Rs="#8d8590",Uc="#bfe6ee",Dn="#58b8d8",mf="#3b5a45",xo="#ffd98a",Fc="#d3dae2",_=(n,e,t,i,s,a,o,r)=>[n,e,t,i,s,a,o,r],ai=(n,e,t,i=1)=>[_(n,e+.03*i,t,.3*i,.06*i,.3*i,Je),_(n,e+.22*i,t,.2*i,.3*i,.2*i,xo,"g"),_(n-.12*i,e+.22*i,t-.12*i,.04,.34*i,.04,Je),_(n+.12*i,e+.22*i,t-.12*i,.04,.34*i,.04,Je),_(n-.12*i,e+.22*i,t+.12*i,.04,.34*i,.04,Je),_(n+.12*i,e+.22*i,t+.12*i,.04,.34*i,.04,Je),_(n,e+.42*i,t,.3*i,.07*i,.3*i,Je),_(n,e+.5*i,t,.14*i,.1*i,.14*i,Je)],vo=(n,e,t,i,s=5,a="s")=>{let o=n/2,r=[_(o,.1,o,n,.2,n,i,a)];for(let l=0;l<s;l++){let u=(l+.25)/s,d=Math.sqrt(Math.max(.03,1-u*u))*n*.94,c=.2+(l+.5)/s*(e-.42),h=(e-.42)/s+.01;r.push(_(o,c,o,d,h,d*.74,(l%2,t),a),_(o,c,o,d*.74,h,d,t,a))}return r.push(_(o,e-.13,o,.22,.16,.22,$e),_(o,e-.04,o,.1,.12,.1,$e)),r},Bc=(n,e,t,i,s,a,o=.3)=>{let r=n/2,l=e*.46,u=[_(r,l/2,r,o,l,o,t),_(r,l+e*.17,r,n*.94,e*.3,n*.94,i),_(r,l+e*.38,r,n*.68,e*.24,n*.68,s)];return a&&[[-.42,.02,.36],[.36,.06,.42],[.44,-.04,-.3],[-.3,0,-.44],[.02,.1,.48],[.48,.12,.06],[-.48,.1,-.06]].forEach(([d,c,h])=>u.push(_(r+d*n,l+e*.1+c*e,r+h*n,.18,.18,.18,a))),u},jr=(n,e=Bt)=>{let t=[];return n.includes("w")&&t.push(_(.07,.07,.5,.14,.16,1,e)),n.includes("e")&&t.push(_(.93,.07,.5,.14,.16,1,e)),n.includes("n")&&t.push(_(.5,.07,.07,1,.16,.14,e)),n.includes("s")&&t.push(_(.5,.07,.93,1,.16,.14,e)),t},bo=(n,e,t=Bt,i=Dn)=>[_(n/2,.05,e/2,n-.2,.08,e-.2,i,"w"),_(.1,.1,e/2,.2,.2,e,t,"s"),_(n-.1,.1,e/2,.2,.2,e,t,"s"),_(n/2,.1,.1,n,.2,.2,t,"s"),_(n/2,.1,e-.1,n,.2,.2,t,"s")],el=(n,e,t,i=ht,s=Je,a=.8)=>{let r=[_(.21,e/2,.5,.42,e,a,i,"s"),_(n-.21,e/2,.5,.42,e,a,i,"s"),_(n/2,e-.2,.5,n,.4,a,i,"s"),_(n/2,e-.03,.5,n+.1,.1,a+.12,s)],l=n-.42*2,u=e-.4,d=t==="point"?[[.13,.75],[.27,.48],[.4,.22]]:t==="horse"?[[.12,1.02],[.2,.62],[.33,.26]]:[[.1,.72],[.2,.4],[.34,.18]];for(let[c,h]of d)for(let f of[0,1])r.push(_(f?n-.42-l*(.44-c)/2:.42+l*(.44-c)/2,u-h/2,.5,l*(.44-c),h,a,i,"s"));return t==="horse"&&r.push(_(.52,u-1.12,.5,.2,.16,a,s),_(n-.42-.1,u-1.12,.5,.2,.16,a,s)),r},gf=(n,e=gn,t=Je,i=.5,s=.5,a=1)=>[_(i,.1,s,.62*a,.2,.62*a,t),_(i,n/2,s,.4*a,n-.3,.4*a,e,"s"),_(i,n/2,s,.4*a,n-.32,.4*a,e,{ry:.785,s:1}),_(i,n-.1,s,.62*a,.2,.62*a,t)],vf=["#e88aa0","#f6c65a","#b99be8","#f4f0e6","#ee7a4e"],Iv=(n,e,t,i=.3,s=1)=>{let a=[];for(let o=0;o<n;o++){let r=Math.sin((o+s)*12.9898)*43758.5,l=r-Math.floor(r),u=Math.sin((o+s)*78.233)*12543.1,d=u-Math.floor(u),c=.18+l*(e-.36),h=.18+d*(t-.36);a.push(_(c,i+.1,h,.05,.24,.05,ts),_(c,i+.26,h,.17,.13,.17,vf[o%5]))}return a},Rv=(n="#f0e6d6",e=.5,t=.5)=>[_(e,.2,t,.28,.28,.5,n),_(e,.42,t+.24,.28,.25,.24,n),_(e-.09,.59,t+.24,.08,.12,.08,"#d98f55"),_(e+.09,.59,t+.24,.08,.12,.08,"#d98f55"),_(e,.42,t-.28,.09,.44,.09,"#d98f55")],yf=(n,e,t="#fff4d6")=>[_(n,.24,e,.24,.2,.36,t),_(n,.42,e+.13,.17,.18,.17,t),_(n,.4,e+.25,.1,.06,.1,"#ee9a3c")],wf=(n,e,t,i)=>[_(n,e,t,.16,.16,.24,i),_(n,e+.13,t+.09,.13,.13,.13,i),_(n,e+.12,t+.18,.05,.05,.08,"#ee9a3c"),_(n,e+.02,t-.17,.1,.05,.14,i)],he=(n,e,t,i,s,a={})=>({id:n,n:e,fam:t,size:i,box:s,...a}),Oc=["Walls and floors","Lights and glass","Arches and windows","Domes and roofs","Water","Garden and rest","From the road"],tl=[he("block","Sandstone block",0,[1,1,1],()=>[_(.5,.5,.5,1,1,1,ht,"s")]),he("floor","Sandstone floor",0,[1,1,1],()=>[_(.5,.04,.5,1,.1,1,Sn,"s")],{flat:1}),he("lantern","Brass lantern",1,[1,1,1],()=>[_(.5,.06,.5,.5,.12,.5,Rs),...ai(.5,.12,.5,1.3)],{light:1}),he("pane","Glass pane",1,[1,1,1],()=>[_(.5,.5,.5,.9,.9,.1,Uc,"a"),_(.5,.03,.5,1,.08,.18,Je),_(.5,.97,.5,1,.08,.18,Je),_(.03,.5,.5,.08,1,.18,Je),_(.97,.5,.5,.08,1,.18,Je)]),he("doorway","Plain doorway",2,[1,2,1],()=>[_(.09,1,.5,.18,2,.7,ht,"s"),_(.91,1,.5,.18,2,.7,ht,"s"),_(.5,1.85,.5,1,.3,.7,ht,"s"),_(.5,1.68,.5,.64,.06,.74,Je)],{walk:1,door:1}),he("window","Small window",2,[1,1,1],()=>[_(.5,.12,.5,1,.24,1,ht,"s"),_(.5,.88,.5,1,.24,1,ht,"s"),_(.12,.5,.5,.24,.54,1,ht,"s"),_(.88,.5,.5,.24,.54,1,ht,"s"),_(.5,.5,.5,.52,.52,.1,Uc,"a"),_(.5,.22,.98,.66,.08,.16,Je)]),he("flatroof","Flat roof",3,[2,1,2],()=>[_(1,.28,1,2,.56,2,ht,"s"),_(1,.72,.09,2,.34,.18,Sn,"s"),_(1,.72,1.91,2,.34,.18,Sn,"s"),_(.09,.72,1,.18,.34,1.7,Sn,"s"),_(1.91,.72,1,.18,.34,1.7,Sn,"s")],{roof:1}),he("smalldome","Small dome",3,[2,2,2],()=>vo(2,1.7,gn,Je),{roof:1,top:1}),he("pool","Pool",4,[2,1,2],()=>bo(2,2),{flat:1,water:1}),he("stream","Straight stream",4,[1,1,1],()=>[_(.5,.04,.5,.78,.09,1,Dn,"w"),...jr("we")],{flat:1,water:1,flow:1}),he("flowers","Flower bed",5,[1,1,1],()=>[_(.5,.13,.5,.96,.26,.96,Rt),_(.5,.24,.5,.82,.12,.82,"#5a4030"),...Iv(7,1,1,.28)],{bloom:1}),he("fruittree","Fruit tree",5,[2,3,2],()=>Bc(2,3,Rt,Ei,ts,"#ee8a3a"),{tree:1}),he("step","Stone step",0,[1,1,1],()=>[_(.5,.17,.5,1,.34,1,Bt,"s"),_(.5,.5,.34,1,.34,.68,Bt,"s"),_(.5,.83,.17,1,.34,.34,Bt,"s")],{step:1,seat:1}),he("lowwall","Low wall",0,[1,1,1],()=>[_(.5,.25,.5,1,.5,.5,ht,"s"),_(.5,.55,.5,1,.12,.62,Sn)],{seat:1}),he("hanging","Hanging lantern",1,[1,1,1],()=>[_(.5,.88,.5,.04,.26,.04,Je),...ai(.5,.2,.5,1.1)],{light:1}),he("colorglass","Colored glass",1,[1,1,1],()=>[["#e2606f",.28,.72],["#f3bd4e",.72,.72],["#4fa7d6",.28,.28],["#62b276",.72,.28]].map(([n,e,t])=>_(e,t,.5,.4,.4,.12,n,"a")).concat([_(.5,.5,.5,.06,1,.18,Je),_(.5,.5,.5,1,.06,.18,Je),_(.5,.03,.5,1,.07,.2,Je),_(.5,.97,.5,1,.07,.2,Je),_(.03,.5,.5,.07,1,.2,Je),_(.97,.5,.5,.07,1,.2,Je)]),{color:1}),he("roundarch","Round arch",2,[3,3,1],()=>el(3,3,"round"),{walk:1,door:1}),he("woodgate","Wooden gate",2,[2,2,1],()=>[_(.1,1,.5,.2,2,.3,bt),_(1.9,1,.5,.2,2,.3,bt),_(1,1.93,.5,2,.16,.34,bt),_(.26,.85,.92,.1,1.5,.76,Rt,"s"),_(1.74,.85,.92,.1,1.5,.76,Rt,"s"),_(.33,.9,1.2,.06,.12,.12,$e),_(1.67,.9,1.2,.06,.12,.12,$e)],{walk:1,door:1}),he("finial","Gold finial",3,[1,1,1],()=>[_(.5,.08,.5,.5,.16,.5,Jr),_(.5,.3,.5,.3,.3,.3,$e,{ry:.785}),_(.5,.3,.5,.3,.3,.3,$e),_(.5,.56,.5,.18,.24,.18,$e),_(.5,.8,.5,.08,.32,.08,$e)],{top:1}),he("roofedge","Roof edge",3,[1,1,1],()=>[_(.5,.14,.5,1,.28,1,Sn,"s"),_(.5,.36,.5,1.1,.16,1.1,Je),_(.25,.66,.5,.36,.44,.5,ht,"s"),_(.75,.66,.5,.36,.44,.5,ht,"s")],{top:1}),he("bend","Stream bend",4,[1,1,1],()=>[_(.46,.04,.54,.92,.09,.92,Dn,"w"),...jr("ne")],{flat:1,water:1,flow:1}),he("spring","Flowing spring",4,[1,1,1],()=>[_(.5,.05,.6,.86,.1,.8,Dn,"w"),_(.3,.3,.25,.5,.6,.44,Bt),_(.72,.22,.24,.42,.44,.42,Rs),_(.5,.52,.32,.26,.5,.2,"#8fd6ea","w"),_(.5,.18,.52,.3,.2,.2,"#c9f0f8","w"),_(.14,.12,.8,.2,.2,.2,Bt)],{card:1,water:1,flow:1}),he("palm","Palm tree",5,[1,4,1],()=>{let n=[0,1,2,3,4].map(e=>_(.5+e*.03,.36+e*.66,.5,.3-e*.02,.7,.3-e*.02,e%2?"#8a6038":"#7a5230"));for(let e=0;e<7;e++){let t=e*.898;n.push(_(.64+Math.cos(t)*.52,3.42,.5+Math.sin(t)*.52,1.02,.09,.3,e%2?Ei:ts,{ry:-t,rz:-.35}))}return n.push(_(.76,3.16,.7,.2,.26,.2,"#a2562c"),_(.42,3.14,.64,.18,.24,.18,"#a2562c")),n},{card:1,tree:1}),he("cat","Courtyard cat",5,[1,1,1],()=>Rv(),{small:1}),he("tallwall","Tall wall",0,[1,3,1],()=>[_(.5,1.5,.5,1,3,.9,ht,"s"),_(.5,.14,.5,1.04,.28,1,Sn),_(.5,2.9,.5,1.04,.2,1,Sn)]),he("tower","Tower wall",0,[2,2,2],()=>[_(1,1,1,1.9,2,1.34,ht,"s"),_(1,1,1,1.34,2,1.9,ht,"s"),_(1,1,1,1.66,1.99,1.66,ht,"s"),_(1,1.94,1,1.98,.12,1.42,Je),_(1,1.94,1,1.42,.12,1.98,Je)]),he("windowlamp","Window lamp",1,[1,1,1],()=>[_(.5,.5,.07,.3,.7,.14,bt),_(.5,.78,.3,.08,.08,.4,Je),...ai(.5,.22,.44,.95)],{light:1}),he("lamppost","Lamp post",1,[1,3,1],()=>[_(.5,.12,.5,.5,.24,.5,Rs),_(.5,1.15,.5,.14,2.1,.14,bt),...ai(.5,2.2,.5,1.3)],{light:1}),he("pointarch","Pointed arch",2,[3,3,1],()=>el(3,3,"point",gn,$n),{walk:1,door:1}),he("shutter","Shuttered window",2,[2,1,1],()=>[_(1,.1,.5,2,.2,.9,ht,"s"),_(1,.92,.5,2,.16,.9,ht,"s"),_(.12,.5,.5,.24,.7,.9,ht,"s"),_(1.88,.5,.5,.24,.7,.9,ht,"s"),_(1,.52,.5,.8,.66,.1,Uc,"a"),_(.42,.52,.94,.4,.68,.1,$n),_(1.58,.52,.94,.4,.68,.1,$n)]),he("tealdome","Teal dome",3,[3,2,3],()=>vo(3,2,$n,Je),{roof:1,top:1}),he("slope","Sloped roof",3,[1,1,1],()=>[0,1,2,3].map(n=>_(.5,.125+n*.25,.5-n*.125,1.02,.25,1-n*.25,n%2?"#b8573f":"#c9654a","s")),{roof:1}),he("watersteps","Water steps",4,[1,1,1],()=>[_(.5,.16,.5,1,.32,1,Bt),_(.5,.48,.32,1,.32,.64,Bt),_(.5,.78,.15,1,.3,.3,Bt),_(.5,.35,.8,.6,.08,.42,Dn,"w"),_(.5,.67,.47,.6,.08,.36,Dn,"w"),_(.5,.96,.15,.6,.08,.32,Dn,"w"),_(.5,.5,.65,.6,.34,.07,"#a8e2f0","w"),_(.5,.8,.31,.6,.32,.07,"#a8e2f0","w")],{water:1,flow:1,step:1}),he("fountain","Small fountain",4,[2,2,2],()=>[...bo(2,2,gn),_(1,.5,1,.34,.8,.34,gn),_(1,.94,1,.9,.12,.9,Je),_(1,1.02,1,.74,.08,.74,Dn,"w"),_(1,1.26,1,.14,.44,.14,"#d5f3fa","w"),...[[-.36,0],[.36,0],[0,.36],[0,-.36]].map(([n,e])=>_(1+n,.6,1+e,.1,.7,.1,"#d5f3fa","w"))],{water:1}),he("birds","Songbirds",5,[1,1,1],()=>[_(.5,.28,.5,.1,.56,.1,bt),_(.5,.56,.5,.9,.07,.09,bt),...wf(.24,.7,.5,"#4f97c9"),...wf(.74,.7,.5,"#e8b04a")],{small:1}),he("goldtree","Gold-trunk tree",5,[2,3,2],()=>Bc(2,3,$e,"#7fb35a","#69a04c","#f6c84e",.36),{card:1,tree:1}),he("column","Round column",0,[1,3,1],()=>gf(3)),he("carpet","Spread carpet",0,[2,1,3],()=>[_(1,.03,1.5,1.9,.07,2.86,"#8f2f3f","s"),_(1,.06,1.5,1.5,.05,2.4,mf),_(1,.08,1.5,.6,.04,.6,$e,{ry:.785}),_(1,.08,.62,.3,.04,.3,$e,{ry:.785}),_(1,.08,2.38,.3,.04,.3,$e,{ry:.785}),_(1,.03,.04,1.8,.05,.1,"#f0dfb4"),_(1,.03,2.96,1.8,.05,.1,"#f0dfb4")],{card:1,flat:1,rug:1}),he("starstone","Star stone",1,[1,1,1],()=>[_(.5,.04,.5,1,.1,1,Bt),_(.5,.09,.5,.46,.06,.46,xo,"g"),_(.5,.09,.5,.46,.06,.46,xo,{ry:.785,g:1})],{flat:1,glowpath:1}),he("glowpath","Glowing path",1,[1,1,1],()=>[_(.5,.04,.5,1,.1,1,Sn),_(.5,.08,.5,.62,.05,.62,"#ffe7b0","g"),_(.5,.1,.5,.36,.05,.36,Sn,{ry:.785})],{flat:1,glowpath:1}),he("trellis","Trellis arch",2,[2,3,1],()=>{let n=[_(.12,1.4,.3,.1,2.8,.1,Rt),_(.12,1.4,.7,.1,2.8,.1,Rt),_(1.88,1.4,.3,.1,2.8,.1,Rt),_(1.88,1.4,.7,.1,2.8,.1,Rt),_(1,2.76,.5,2,.12,.7,Rt)];for(let e=0;e<8;e++)n.push(_(e%2?1.88:.12,.5+e*.3,.5,.3,.3,.6,e%3?Ei:ts));for(let e=0;e<6;e++)n.push(_(.25+e*.3,2.84,.4+e%2*.25,.34,.2,.34,Ei),_(.25+e*.3,2.92,.4+e%2*.25,.14,.14,.14,vf[e%5]));return n},{walk:1,door:1}),he("balcony","Wooden balcony",2,[3,1,1],()=>[_(1.5,.1,.5,3,.2,1,Rt,"s"),_(1.5,.82,.93,3,.1,.1,bt),_(.05,.82,.5,.1,.1,.9,bt),_(2.95,.82,.5,.1,.1,.9,bt),...[.06,.55,1.03,1.5,1.97,2.45,2.94].map(n=>_(n,.5,.93,.08,.64,.08,bt))]),he("golddome","Gold dome",3,[3,2,3],()=>vo(3,2,$e,pf,6),{roof:1,top:1}),he("vineroof","Vine roof",3,[2,1,2],()=>{let n=[_(.1,.12,1,.14,.18,2,Rt),_(1.9,.12,1,.14,.18,2,Rt),...[.15,.58,1,1.42,1.85].map(e=>_(1,.26,e,2.1,.12,.12,bt))];for(let e=0;e<9;e++)n.push(_(.3+e%3*.7,.42,.3+Math.floor(e/3)*.7,.6,.24,.6,e%2?Ei:ts));return n.push(_(.6,.08,.7,.16,.26,.16,"#7b4a94"),_(1.4,.06,1.3,.16,.26,.16,"#7b4a94")),n},{roof:1}),he("milk","Milk stream",4,[1,1,1],()=>[_(.5,.04,.5,.78,.09,1,"#fffaf0","w"),...jr("we",pf)],{card:1,flat:1,water:1,flow:1}),he("honey","Honey stream",4,[1,1,1],()=>[_(.5,.04,.5,.78,.09,1,"#f0ab35","w"),...jr("we",Jr)],{card:1,flat:1,water:1,flow:1}),he("lote","Lote tree",5,[3,3,3],()=>[_(1.5,.7,1.5,.44,1.4,.44,"#7d5c3a"),_(1.5,1.6,1.5,2.8,.5,2.2,"#7da35c"),_(1.5,1.6,1.5,2.2,.5,2.8,"#7da35c"),_(1.5,2.1,1.5,1.9,.5,1.9,"#6c9350"),_(1.5,2.55,1.5,1.1,.36,1.1,"#7da35c"),...[[.5,.9],[2.4,1.1],[1.2,2.6],[2,.5],[.7,2],[2.5,2.1]].map(([n,e])=>_(n,1.32,e,.17,.17,.17,"#d8b23c"))],{card:1,tree:1}),he("pomegranate","Pomegranate tree",5,[2,3,2],()=>Bc(2,2.8,"#8a6a4a","#5a9156","#497f48","#c93a45"),{card:1,tree:1}),he("bridge","Stone bridge",0,[1,1,3],()=>[_(.5,.2,.25,1,.4,.5,Bt,"s"),_(.5,.2,2.75,1,.4,.5,Bt,"s"),_(.5,.46,.8,1,.22,.8,Bt,"s"),_(.5,.46,2.2,1,.22,.8,Bt,"s"),_(.5,.56,1.5,1,.22,1,Bt,"s"),_(.06,.84,1.5,.12,.34,2.4,Rs),_(.94,.84,1.5,.12,.34,2.4,Rs)],{step:1,over:1,span:1}),he("upper","Upper room",0,[3,4,3],()=>{let n=[];for(let e of[.3,2.7])for(let t of[.3,2.7])n.push(...gf(1.7,gn,Je,e,t,.8));n.push(_(1.5,1.8,1.5,3,.22,3,ht,"s"));for(let e of[.2,2.8])for(let t of[.2,2.8])n.push(_(e,2.75,t,.4,1.7,.4,ht,"s"));n.push(_(1.5,3.6,1.5,3.1,.24,3.1,$n),_(1.5,3.8,1.5,2.2,.24,2.2,ff));for(let e of[.16,2.84])n.push(_(1.5,2.12,e,2.3,.4,.16,Sn),_(e,2.12,1.5,.16,.4,2.3,Sn));return n.push(...ai(1.5,2.9,1.5,1.1)),n},{card:1,walk:1,light:1,roof:1}),he("floating","Floating lantern",1,[1,1,1],()=>[_(.5,.12,.5,.62,.08,.62,ts,{ry:.4}),...ai(.5,.16,.5,1.1)],{light:1}),he("clearwall","Clear wall",1,[1,3,1],()=>[_(.5,1.5,.5,.94,2.86,.14,"#d9f2f4","a"),_(.5,.05,.5,1,.12,.26,$e),_(.5,2.95,.5,1,.12,.26,$e),_(.04,1.5,.5,.08,3,.22,$e),_(.96,1.5,.5,.08,3,.22,$e)],{card:1}),he("horsearch","Horseshoe arch",2,[3,3,1],()=>el(3,3,"horse","#efdcc0","#b8573f"),{walk:1,door:1}),he("roundwindow","Round window",2,[2,2,1],()=>[_(1,.16,.5,2,.32,.9,ht,"s"),_(1,1.84,.5,2,.32,.9,ht,"s"),_(.16,1,.5,.32,1.4,.9,ht,"s"),_(1.84,1,.5,.32,1.4,.9,ht,"s"),...[[.42,.42],[1.58,.42],[.42,1.58],[1.58,1.58]].map(([n,e])=>_(n,e,.5,.3,.3,.9,ht,"s")),_(1,1,.5,1.4,1.4,.1,"#9fd8e4","a"),_(1,1,.52,.08,1.4,.14,Je),_(1,1,.52,1.4,.08,.14,Je)]),he("ribdome","Ribbed dome",3,[3,3,3],()=>{let n=vo(3,2.9,"#3f7fae",$e,7);for(let e=0;e<6;e++){let t=(e+.3)/6.4,i=Math.sqrt(Math.max(.05,1-t*t))*2.9,s=.2+(e+.5)*.36;n.push(_(1.5,s,1.5,i+.06,.37,.22,$e),_(1.5,s,1.5,.22,.37,i+.06,$e))}return n},{roof:1,top:1}),he("awning","Striped awning",3,[2,1,1],()=>[0,1,2,3,4,5].map(n=>_(.17+n*.333,.62,.5,.335,.08,1.16,n%2?"#fff3d8":"#c94f5d",{rx:.45})).concat([0,1,2,3,4,5].map(n=>_(.17+n*.333,.3,1,.33,.22,.06,n%2?"#fff3d8":"#c94f5d"))),{roof:1}),he("tallfountain","Tall fountain",4,[3,3,3],()=>[...bo(3,3,gn),_(1.5,.6,1.5,.5,1.1,.5,gn),_(1.5,1.14,1.5,1.7,.14,1.7,Je),_(1.5,1.24,1.5,1.5,.08,1.5,Dn,"w"),_(1.5,1.6,1.5,.3,.8,.3,gn),_(1.5,2,1.5,.9,.12,.9,Je),_(1.5,2.08,1.5,.74,.08,.74,Dn,"w"),_(1.5,2.4,1.5,.16,.6,.16,"#d5f3fa","w"),...[0,1,2,3,4,5,6,7].map(n=>_(1.5+Math.cos(n*.785)*.8,.65,1.5+Math.sin(n*.785)*.8,.12,1.1,.12,"#d5f3fa","w")),...[0,1,2,3].map(n=>_(1.5+Math.cos(n*1.57)*.4,1.62,1.5+Math.sin(n*1.57)*.4,.1,.74,.1,"#d5f3fa","w"))],{water:1}),he("lily","Lily pond",4,[2,1,2],()=>[...bo(2,2,Bt,"#4a9fb8"),...[[.6,.7,.42],[1.35,.55,.32],[1.3,1.35,.46],[.55,1.45,.3]].flatMap(([n,e,t])=>[_(n,.11,e,t,.04,t,Ei,{ry:n}),_(n,.11,e,t,.04,t,ts,{ry:n+.785})]),_(1.3,.2,1.35,.2,.14,.2,"#f3a6bd"),_(.6,.2,.7,.18,.12,.18,"#fff4e6")],{flat:1,water:1}),he("couch","Raised couch",5,[3,1,1],()=>[_(.2,.18,.2,.16,.36,.16,$e),_(2.8,.18,.2,.16,.36,.16,$e),_(.2,.18,.8,.16,.36,.16,$e),_(2.8,.18,.8,.16,.36,.16,$e),_(1.5,.42,.5,2.9,.18,.94,Jr),_(1.5,.58,.54,2.6,.18,.8,mf,"s"),_(1.5,.82,.1,2.8,.5,.16,gn),_(.12,.78,.5,.2,.4,.86,gn),_(2.88,.78,.5,.2,.4,.86,gn),_(.5,.76,.3,.44,.32,.2,"#d6a83e"),_(2.5,.76,.3,.44,.32,.2,"#d6a83e")],{card:1,seat:1}),he("cushions","Row of cushions",5,[3,1,1],()=>["#3f7a5a","#d6a83e","#8f2f3f","#3f7a5a"].flatMap((n,e)=>[_(.42+e*.72,.16,.5,.64,.3,.7,n,"s"),_(.42+e*.72,.32,.5,.2,.06,.2,"#f0dfb4",{ry:.785})]),{card:1,cushion:4,seat:1}),he("silver","Silver brick",0,[1,1,1],()=>[_(.5,.5,.5,1,1,1,Fc,"s"),_(.5,.5,.5,1.02,.06,1.02,"#f4f7fa"),_(.5,.97,.5,1.02,.06,1.02,"#f4f7fa")],{card:1}),he("gold","Gold brick",0,[1,1,1],()=>[_(.5,.5,.5,1,1,1,"#f2c14a","s"),_(.5,.5,.5,1.02,.06,1.02,"#ffe49a"),_(.5,.97,.5,1.02,.06,1.02,"#ffe49a")],{card:1}),he("cups","Silver cups",1,[1,1,1],()=>[_(.5,.2,.5,.4,.4,.4,bt),_(.5,.43,.5,.94,.08,.94,$e),...[[.28,.3],[.72,.32],[.5,.72]].flatMap(([n,e])=>[_(n,.52,e,.14,.1,.14,Fc),_(n,.67,e,.2,.22,.2,"#e8f3f8","a"),_(n,.62,e,.13,.12,.13,Fc)])],{card:1}),he("stars","Starry ceiling",1,[2,1,2],()=>{let n=[_(1,.12,1,2,.24,2,"#23356e","s")];for(let e=0;e<9;e++)n.push(_(.35+e%3*.65,.26,.35+Math.floor(e/3)*.65,.18,.05,.18,xo,{ry:e*.5,g:1}),_(.35+e%3*.65,-.01,.35+Math.floor(e/3)*.65,.18,.05,.18,xo,{ry:e*.5,g:1}));return n},{roof:1}),he("greatgate","Great gate",2,[4,4,1],()=>[...el(4,4,"round",gn,$e,.95),_(.62,1.35,1.02,.14,2.6,1,"#2f8f86","s"),_(3.38,1.35,1.02,.14,2.6,1,"#2f8f86","s"),...[.7,1.35,2].flatMap(n=>[_(.7,n,1.05,.06,.2,.2,$e),_(3.3,n,1.05,.06,.2,.2,$e)]),_(2,4.02,.5,.5,.26,.5,$e)],{card:1,walk:1,door:1}),he("lattice","Star-lattice window",2,[2,2,1],()=>{let n=[_(1,.1,.5,2,.2,.5,Rt,"s"),_(1,1.9,.5,2,.2,.5,Rt,"s"),_(.1,1,.5,.2,2,.5,Rt,"s"),_(1.9,1,.5,.2,2,.5,Rt,"s"),_(1,1,.42,1.6,1.6,.05,"#ffe0a0","a")];for(let e of[.6,1.4])for(let t of[.6,1.4])n.push(_(e,t,.5,.5,.5,.07,bt),_(e,t,.5,.5,.5,.08,bt,{rz:.785}),_(e,t,.55,.26,.26,.06,$e,{rz:.785}));return n}),he("pearldome","Pearl dome",3,[4,3,4],()=>vo(4,3,"#fbf6ec",$e,8),{card:1,roof:1,top:1}),he("towertop","Tower top",3,[2,2,2],()=>[_(1,.12,1,2.1,.24,1.5,Je),_(1,.12,1,1.5,.24,2.1,Je),_(1,.55,1,1.5,.7,1.5,ht,"s"),_(1,.55,1,1.5,.7,1.5,ht,{ry:.785,s:1}),_(1,1.06,1,1.9,.34,1.5,$n),_(1,1.06,1,1.5,.34,1.9,$n),_(1,1.36,1,1.3,.3,1.3,ff),_(1,1.6,1,.7,.2,.7,$n),_(1,1.78,1,.24,.2,.24,$e)],{roof:1,top:1}),he("waterfall","Waterfall",4,[2,3,1],()=>[_(1,1.5,.25,2,3,.5,Rs),_(.2,.9,.6,.4,1.8,.4,Bt),_(1.8,1.1,.6,.4,2.2,.4,Bt),_(1,1.5,.56,1.16,2.9,.12,"#8fd6ea","w"),_(.8,1.6,.64,.18,2.4,.06,"#e2f7fc","w"),_(1.25,1.3,.64,.14,2,.06,"#e2f7fc","w"),_(1,.08,.76,1.6,.14,.48,Dn,"w"),_(1,2.98,.3,1.2,.08,.5,Dn,"w")],{water:1,flow:1}),he("grandpool","Grand pool",4,[4,1,4],()=>[...bo(4,4,gn),_(2,.06,2,1.1,.07,1.1,"#2f86a8",{ry:.785}),_(2,.06,2,1.1,.07,1.1,"#2f86a8"),...[[.1,.1],[3.9,.1],[.1,3.9],[3.9,3.9]].map(([n,e])=>_(n,.2,e,.32,.4,.32,$e))],{flat:1,water:1}),he("shadetree","Great shade tree",5,[4,4,4],()=>[_(2,1,2,.7,2,.7,"#7a5433"),_(2,1,2,.7,2,.7,"#6b4728",{ry:.785}),_(1.2,1.9,2,1.2,.26,.26,"#7a5433",{rz:-.4}),_(2.8,1.9,2,1.2,.26,.26,"#7a5433",{rz:.4}),_(2,2.5,2,4.2,.7,3,Ei),_(2,2.5,2,3,.7,4.2,Ei),_(2,3.05,2,3.3,.6,3.3,ts),_(2,3.55,2,2,.5,2,Ei)],{card:1,tree:1,walk:1}),he("ducks","Ducks",5,[1,1,1],()=>[...yf(.36,.42),...yf(.72,.62,"#e8c46a")],{small:1,duck:1}),he("kite","Zayd's kite",6,[1,3,1],()=>[_(.5,.06,.5,.3,.12,.3,Rs),_(.5,1,.5,.03,1.9,.03,"#fff3d8"),_(.5,2.3,.5,.74,.74,.06,"#c94f5d",{rz:.785}),_(.5,2.3,.53,.36,.36,.05,"#f6c65a",{rz:.785}),_(.5,1.7,.54,.16,.08,.05,$n),_(.56,1.45,.54,.16,.08,.05,"#f6c65a")],{road:"before-dawn"}),he("shadecloth","Shade cloth",6,[3,2,3],()=>[...[[.1,.1],[2.9,.1],[.1,2.9],[2.9,2.9]].map(([n,e])=>_(n,.95,e,.12,1.9,.12,Rt)),_(1.5,1.9,1.5,3,.08,3,$n,"s"),_(1.5,1.95,1.5,2,.06,2,"#fff3d8")],{road:"white-plain",walk:1,roof:1}),he("ferry","Little ferry",6,[3,1,1],()=>[_(1.5,.18,.5,2.4,.24,.8,Rt),_(.24,.32,.5,.4,.4,.6,bt),_(2.76,.32,.5,.4,.4,.6,bt),_(1.5,.38,.1,2.3,.2,.1,bt),_(1.5,.38,.9,2.3,.2,.1,bt),_(1.5,.4,.5,.3,.1,.8,"#a8784a"),...ai(.24,.52,.5,.7)],{road:"long-wait",light:1}),he("desk","Writing desk",6,[1,1,1],()=>[_(.5,.52,.5,.96,.1,.7,Rt,"s"),...[[.1,.22],[.9,.22],[.1,.78],[.9,.78]].map(([n,e])=>_(n,.24,e,.1,.48,.1,bt)),_(.44,.59,.52,.42,.03,.34,"#fff8e4"),_(.8,.65,.36,.14,.16,.14,"#2a3a6a"),_(.8,.82,.36,.05,.26,.05,"#fff3d8",{rz:.4})],{road:"blotted-page"}),he("fivelamps","Five-lamp stand",6,[2,2,1],()=>[_(1,.08,.5,.8,.16,.6,Jr),_(1,.6,.5,.12,1,.12,$e),_(1,1.08,.5,1.9,.1,.12,$e),...[.14,.57,1,1.43,1.86].flatMap(n=>ai(n,1.12,.5,.8))],{road:"five-lamps",light:1}),he("stall","Market stall",6,[2,2,1],()=>[_(1,.4,.5,1.8,.8,.8,Rt),_(1,.84,.5,1.96,.08,.96,"#a8784a"),_(.1,1.2,.1,.1,1.5,.1,bt),_(1.9,1.2,.1,.1,1.5,.1,bt),...[0,1,2,3,4,5].map(n=>_(.17+n*.333,1.82,.5,.335,.08,1.2,n%2?"#fff3d8":$n,{rx:.25})),...["#e0a43c","#c8553d","#7aa850","#e0a43c"].map((n,e)=>_(.34+e*.44,.98,.5,.3,.2,.36,n))],{road:"honest-merchant"}),he("tent","Caravan tent",6,[3,2,3],()=>[0,1,2,3,4,5].map(n=>_(1.5,.17+n*.32,1.5,2.9-n*.44,.34,2.9-n*.44,n%2?"#f0e2c4":"#b5653a","s")).concat([_(1.5,.55,2.86,.7,1.1,.2,"#4a2f34"),_(1.5,2,1.5,.2,.2,.2,$e)]),{road:"thirsty-caravan",roof:1}),he("ropebridge","Rope bridge",6,[1,1,4],()=>[...Array.from({length:8},(n,e)=>_(.5,.34-Math.sin((e+.5)/8*Math.PI)*.12,.25+e*.5,.94,.09,.42,Rt)),...[.06,.94].flatMap(n=>[_(n,.5,.1,.14,1,.14,bt),_(n,.5,3.9,.14,1,.14,bt),_(n,.8,2,.05,.05,3.8,"#d8bd8a")]),...ai(.06,1,.1,.6),...ai(.94,1,3.9,.6)],{road:"bridge-of-lanterns",step:1,over:1,span:1,light:1}),he("jar","Mended jar",6,[1,1,1],()=>[_(.5,.06,.5,.36,.12,.36,"#4f9ab0"),_(.5,.36,.5,.6,.5,.6,"#4f9ab0"),_(.5,.36,.5,.52,.5,.52,"#4f9ab0",{ry:.785}),_(.5,.68,.5,.3,.18,.3,"#4f9ab0"),_(.5,.8,.5,.44,.08,.44,"#6fb6c8"),_(.42,.4,.81,.04,.4,.03,$e,{rz:.4}),_(.6,.34,.81,.04,.3,.03,$e,{rz:-.7})],{road:"the-archway"}),he("table","Long table",6,[4,1,1],()=>[_(2,.5,.5,3.9,.1,.9,Rt,"s"),...[.2,3.8].flatMap(n=>[_(n,.24,.2,.14,.46,.14,bt),_(n,.24,.8,.14,.46,.14,bt)]),_(2,.56,.5,3.4,.04,.4,"#fff3d8"),...[.6,1.5,2.5,3.4].flatMap((n,e)=>[_(n,.62,.5,.42,.08,.42,e%2?"#4f9ab0":"#c8764a"),_(n,.7,.5,.28,.14,.28,["#e0a43c","#c93a45","#d9a05a","#7aa850"][e])])],{road:"home"})],Re=Object.fromEntries(tl.map(n=>[n.id,n])),bf=["block","floor","lantern","pane","doorway","window","flatroof","smalldome","pool","stream","flowers","fruittree"],Ps=[["Sandstone stripe",(n,e)=>{e("#e8d3a6",0,0,64,64);for(let t=0;t<4;t++)e("#cda468",0,t*16+4,64,7)}],["Brass star",(n,e,t)=>{e("#6d4f2a",0,0,64,64),t(32,32,26,8,"#e9b93f")}],["Blue wave",(n,e)=>{e("#3f8fb8",0,0,64,64),n.strokeStyle="#d9f1f7",n.lineWidth=5;for(let t=10;t<64;t+=21){n.beginPath();for(let i=-8;i<72;i++)n.lineTo(i,t+Math.sin(i/64*Math.PI*4)*5);n.stroke()}}],["Teal tile",(n,e)=>{e("#e9dcc0",0,0,64,64);for(let t=0;t<2;t++)for(let i=0;i<2;i++)e("#2f8f86",i*32+2,t*32+2,28,28),e("#4fb0a4",i*32+9,t*32+9,14,14)}],["Reed green",(n,e)=>{e("#7fa35a",0,0,64,64);for(let t=0;t<8;t++)e(t%2?"#5d8146":"#9cbb74",t*8+1,0,5,64)}],["Blossom",(n,e,t,i)=>{e("#fbeee2",0,0,64,64);for(let[s,a]of[[16,16],[48,48],[48,16],[16,48]]){for(let o=0;o<5;o++)i(s+Math.cos(o*1.257)*7,a+Math.sin(o*1.257)*7,5,"#e88aa0");i(s,a,4,"#f6c65a")}}],["Rainbow glass",(n,e)=>["#d9566a","#ee9a4a","#f3cf5a","#6db873","#4fa0cf","#8f79c9"].forEach((t,i)=>e(t,0,i*10.7,64,11))],["Night sky",(n,e,t)=>{e("#1d2c62",0,0,64,64),[[14,16,7],[46,12,5],[32,38,8],[12,52,5],[54,50,6]].forEach(([i,s,a])=>t(i,s,a,4,"#ffe2a0"))}],["Mosaic",(n,e)=>{let t=["#2f8f86","#e0a43c","#c8553d","#f1e8d6","#3f7fae"];for(let i=0;i<8;i++)for(let s=0;s<8;s++)e(t[(s*3+i*5+s*i%3)%5],s*8+.6,i*8+.6,6.8,6.8)}],["Gold thread",(n,e)=>{e("#7c2f43",0,0,64,64),n.strokeStyle="#f0c25a",n.lineWidth=2.5;for(let t=-64;t<128;t+=16)n.beginPath(),n.moveTo(t,0),n.lineTo(t+64,64),n.moveTo(t+64,0),n.lineTo(t,64),n.stroke()}],["Woven rug",(n,e)=>{for(let t=0;t<8;t++)for(let i=0;i<8;i++)e((i+t)%2?"#a83f4a":"#e0b45c",i*8,t*8,8,8);e("#2f5d50",0,26,64,12),e("#f1e2c0",0,30,64,4)}],["Eight-point star",(n,e,t)=>{e("#e9dcc0",0,0,64,64),t(32,32,30,8,"#2f6f9a"),t(32,32,15,8,"#f1e8d6"),t(32,32,8,8,"#e0a43c")}]];var ct=(n,e,t,i,s,a,o,r,l,u,d,c)=>({id:n,place:e,name:t,learns:i,skill:s,gives:a,home:o,who:r,at:l,act:u,...d,run:c}),$t=[{id:"well-lane",quest:"well-lane-lit",name:"Well Lane",about:"A narrow lane with blue doors",story:"khadijah"},{id:"bakers-square",quest:"bakers-square-lit",name:"Baker's Square",about:"Warm ovens and striped awnings",story:"fatimah"},{id:"orchard",quest:"orchard-lit",name:"The Orchard",about:"Goats, stone walls and a small stream",story:"maryam"},{id:"harbor",quest:"harbor-lit",name:"The Harbor",about:"Wooden boats, nets and a lighthouse",story:"asiyah"},{id:"hilltop-school",quest:"hilltop-school-lit",name:"Hilltop School",about:"A school with a view of everything"}],ns=[ct("water-for-grandmother",0,"Water for Grandmother","Helping elders","Planning a path",["step","lowwall"],"Carry something heavy for a grown-up.","Grandmother","c","Help",{see:"A water jar, and nobody to carry it.",ask:"My knees say no to the steps today.",thanks:"JazakAllahu khayran. That means: may Allah reward you with good.",feel:"Her knees can rest now."},["route",{title:"Find a path with no steps",note:"Tap the squares, one by one, from the jar to her door.",item:"jar",goal:"house",wall:"steps",maps:[["S..",".#.","..G"],["S.#.",".#..","...#","#..G"],["S.#..","..#.#","#....","..##.",".#..G"]]}]),ct("the-lost-kite",0,"The Lost Kite","Caring about someone else's worry","Looking carefully",["hanging","colorglass"],"Help someone look for something they lost.","Zayd","d","Help",{see:"Zayd keeps looking up, and then down.",ask:"My kite flew off! It has a red tail.",thanks:"You found it! I thought it was gone forever.",feel:"He was worried, and you kept looking."},["search"]),ct("the-broken-bench",0,"The Broken Bench","Fixing things everyone uses","Fitting shapes",["roundarch","woodgate"],"Mend one small thing with a grown-up.","Ammu Bilal","e","Help",{see:"Nobody can sit here. The bench has holes.",ask:"I have the pieces. Which one goes where?",thanks:"Come and sit. It holds!",feel:"Now everyone who passes by can rest."},["fit",{title:"Mend the bench",note:"Tap a piece, then tap the hole it fits.",sets:[["square","circle","tri"],["square","circle","tri","hex"],["square","circle","tri","hex","star"]]}]),ct("dates-at-the-well",0,"Dates at the Well","Sharing fairly","Dividing equally",["finial","roofedge"],"Share a snack so that it comes out even.","Ammu Tariq","g","Help",{see:"Three friends, and one bowl of dates.",ask:"I want each of them to have the same.",thanks:"Nobody got more. Nobody is looking sideways.",feel:"Fair feels calm, doesn't it?"},["share",{title:"The same for everyone",note:"Tap a plate to put a date on it. Tap a date to take it back.",item:"date",people:["Sara","Umar","Lina"],n:[6,9,12]}]),ct("a-safe-path",0,"A Safe Path","Moving harm out of the way","Sorting",["bend","spring"],"Clear the toys off one walkway.","Khala Noura","h","Help",{see:"Look at the ground. Somebody could get hurt.",ask:"My cart cannot pass. What should we move?",thanks:"Now the little ones can run here.",feel:"The Prophet ﷺ said that moving harm from the road is charity."},["sort",{title:"Clear the path",note:"What could hurt somebody? Move it. Leave the rest.",bins:["Move it away","Leave it"],items:[["thorn",0,"Thorny branch","Thorns can scratch little legs. Move it away."],["flower",1,"Flower","A flower hurts nobody. Leave it growing."],["rock",0,"Big rock","Somebody could trip on that rock in the dark."],["glass",0,"Broken glass","Broken glass is sharp. It could cut a foot."],["cat",1,"Cat","The cat is only resting. She is no danger to anyone."],["nail",0,"Old nails","Nails are sharp. Somebody could step on them."],["grass",1,"Grass","Grass is soft to walk on. Leave it."],["rope",0,"Rope","A rope can catch somebody's foot."]],n:[4,6,8]}]),ct("the-thirsty-cat",0,"The Thirsty Cat","Kindness to animals","Pouring and measuring",["palm","cat"],"Fill a water bowl for a pet or the birds.","Thirsty cat","i","Help",{see:"Listen. Somebody small is thirsty.",by:"Ammu Tariq",ask:"The well is deep, and she is little. Could you help her?",thanks:"Ah, look at her drink. JazakAllahu khayran.",feel:"She can't say thank you. You helped her anyway."},["pour",{title:"Fill her bowl",note:"Pour until the water reaches the line. Stop before it spills.",fill:"water",cups:[[["bowl",4]],[["bowl",5]],[["bowl",6]]]}]),ct("bread-before-sunset",1,"Bread Before Sunset","Feeding others","Planning a route",["tallwall","tower"],"Take a plate of food to a neighbor with a grown-up.","Khala Salma","c","Help",{see:"Warm bread, and doors that are waiting.",ask:"Every house needs a loaf before sunset. I baked too much, as always.",thanks:"Every table has bread tonight.",feel:"Somebody is smelling warm bread right now."},["route",{title:"Bread for every door",note:"Visit every house, then come back to the oven. No street twice.",item:"bread",goal:"oven",wall:"wall",must:"house",maps:[["S*.",".#.","G.*"],["S...",".#G#","*..*","..*."],["S.*.#","#.#..","..*.*",".#.#.","*...G"]]}]),ct("the-missing-coin",1,"The Missing Coin","Honesty","Following clues",["windowlamp","lamppost"],"Give back something that is not yours.","A coin on the ground","d","Pick up",{see:"A coin, shining by the awning. It is not ours.",by:"Khala Salma",ask:"Somebody dropped it. I saw a little. Shall we work it out?",thanks:"My coin! You could have kept it.",feel:"You gave it back. That is honesty."},["clues",{title:"Whose coin is it?",note:"Listen to each clue. Then tap the person it belongs to."}]),ct("the-oven-door",1,"The Oven Door","Helping someone with their work","Putting steps in order",["pointarch","shutter"],"Help cook one part of dinner.","Karim","e","Help",{see:"Karim has flour up to his elbows.",ask:"I forgot what comes next! Can you help me?",thanks:"It rose! It never rises for me.",feel:"Work is lighter with two."},["order",{title:"Bake the bread",note:"What comes first? Tap the steps in order.",steps:[["flour","Mix the flour and water"],["dough","Push and fold the dough","There is no dough yet. Mix the flour and water first."],["rise","Let it rest and rise","Push and fold the dough first. Then it can rest."],["loaf","Shape the loaves","Let the dough rise first, or the loaves will be flat."],["oven","Bake them in the oven","The oven comes last. The bread is not ready for it yet."]],pick:[[0,1,4],[0,1,2,4],[0,1,2,3,4]]}]),ct("soup-for-everyone",1,"Soup for Everyone","Making sure nobody is left out","Measuring",["tealdome","slope"],"Serve everyone else first.","Khala Salma","g","Help",{see:"One pot, and a long table.",ask:"Everyone gets a bowl. Nobody should be left out.",thanks:"Look, the last bowl is as full as the first.",feel:"Nobody had to ask, what about me?"},["pour",{title:"The same in every bowl",note:"Fill every bowl up to the line.",fill:"soup",cups:[[["bowl",3],["bowl",3]],[["bowl",4],["bowl",4],["bowl",4]],[["bowl",4],["bowl",4],["bowl",4],["bowl",4]]]}]),ct("after-the-market",1,"After the Market","Not wasting","Sorting",["watersteps","fountain"],"Sort the recycling.","Uncle Hamza","h","Help",{see:"The market went home. The mess stayed.",ask:"Some of this is not rubbish at all.",thanks:"There is hardly anything left to throw!",feel:"You saw what each thing could still be."},["sort",{title:"What could this still be?",note:"Tap where each thing should go.",bins:["Someone can eat it","For the goats","Use it again"],items:[["loaf",0,"Loaf of bread","This bread is still good. Somebody is hungry."],["peel",1,"Orange peel","We do not eat the peel, but the goats will."],["crate",2,"Wooden crate","Nobody can eat a crate! It can carry something tomorrow."],["apple",0,"Apple","This apple is still good to eat."],["leaf",1,"Leaves","Leaves are dinner for a goat."],["pot",2,"Clay pot","The pot is not broken. Wash it and use it again."],["date",0,"Date","The date is still sweet. Somebody can eat it."],["cloth",2,"Piece of cloth","Cloth can be washed and used again."]],n:[4,6,8]}]),ct("crumbs-for-the-birds",1,"Crumbs for the Birds","Small kindnesses count","Counting",["birds","goldtree"],"Put out seeds for the birds.","Samira","i","Help",{see:"Little birds, watching the bread.",ask:"One crumb for each bird. Can you count them?",thanks:"They ate from your hand!",feel:"It was only crumbs. To them it was dinner."},["count",{title:"One crumb for each bird",note:"Put out as many crumbs as there are birds.",rounds:[[2,3],[4,6,5],[6,9,8]]}]),ct("the-heavy-basket",2,"The Heavy Basket","Working together","Balancing weight",["column","carpet"],"Carry the shopping in with someone.","Ammu Rashid","c","Help",{see:"That basket is bigger than he is.",ask:"If we make it into two, we can each take one.",thanks:"The same on both sides. Now we can walk!",feel:"You carried half, and he carried half."},["balance",{title:"Two baskets, the same weight",note:"Tap a fruit to move it: left, right, or back. Make the beam level.",sets:[[["apple",1],["apple",1],["melon",2]],[["melon",3],["apple",1],["apple",1],["apple",1],["orange",2]],[["melon",5],["orange",2],["orange",2],["apple",1],["melon",4],["orange",2]]]}]),ct("the-little-lost-goat",2,"The Little Lost Goat","Looking after what you are trusted with (amanah)","Following tracks",["starstone","glowpath"],"Look after one thing all day without being asked.","Hana","d","Help",{see:"Hana is counting her goats again.",ask:"I looked away once, and Biscuit was gone.",thanks:"Biscuit! I promised to look after you.",feel:"Amanah means looking after what you are trusted with."},["tracks"]),ct("mend-the-fence",2,"Mend the Fence","Looking after shared things","Patterns",["trellis","balcony"],"Fix a toy that everyone uses.","Khala Zainab","e","Help",{see:"There are gaps in the fence.",ask:"It goes in a pattern. Help me finish it.",thanks:"Straight and strong. The goats will complain.",feel:"You fixed something that belongs to everyone."},["pattern",{title:"What comes next?",note:"Look at the fence. Tap the board that fits the gap.",rounds:[["ABABAb","ABaBAB"],["AABAAb","ABBAbB","ABCABc"],["AABBAaBB","ABCABcABC","ABBCAbBC"]]}]),ct("half-for-the-neighbors",2,"Half for the Neighbors","Generosity","Halves and quarters",["golddome","vineroof"],"Give away half of something you like.","Khala Dina","g","Help",{see:"So many oranges, for such a small house.",ask:"We picked so much! Half of it is for next door.",thanks:"Go and knock on the door. You tell them!",feel:"There is less in the basket, and more in the street."},["part",{title:"Half for next door",note:"Tap pieces to put them on the neighbor's plate.",rounds:[[["orange",4,2,"half"],["loaf",6,3,"half"]],[["orange",8,4,"half"],["loaf",4,1,"one quarter"],["apple",10,5,"half"]],[["orange",12,6,"half"],["loaf",8,2,"one quarter"],["apple",12,9,"three quarters"]]]}]),ct("let-the-stream-run",2,"Let the Stream Run","Caring for the earth","Cause and effect",["milk","honey"],"Pick up fallen leaves outside.","Grandfather Jamil","h","Help",{see:"The stream is full, and the trees are dry.",ask:"The channels are turned the wrong way.",thanks:"Listen! The water remembers the way.",feel:"Every tree down the hill is drinking."},["stream"]),ct("plant-a-tree",2,"Plant a Tree","Planting for people you may never meet","Putting steps in order",["lote","pomegranate"],"Plant a seed and water it.","Amal","i","Help",{see:"Amal has a tiny tree and a big shovel.",ask:"Will it be tall when I am ten?",thanks:"Somebody will sit here one day. Maybe a bird!",feel:"The Prophet ﷺ said: if a bird or a person eats from it, that is charity."},["order",{title:"Plant the little tree",note:"What comes first? Tap the steps in order.",steps:[["shovel","Dig a hole"],["sapling","Put the little tree in","The little tree needs a hole first."],["soil","Fill in the soil","Put the tree in before you fill the hole."],["can","Give it water","Water comes after the tree is in the ground."],["fence","Put a fence around it","The fence comes last, when the tree is planted and watered."]],pick:[[0,1,3],[0,1,2,3],[0,1,2,3,4]]}]),ct("bags-for-a-traveler",3,"Bags for a Traveler","Welcoming travelers","Comparing weights",["bridge","upper"],"Carry a guest's bag or coat.","A traveler","c","Help",{see:"She has just climbed off the boat, and nobody has said salam.",ask:"Four boats today. My arms are finished!",thanks:"You helped me before you knew my name.",feel:"Now this harbor feels less strange to her."},["weigh",{title:"Heavy ones first",note:"Put two bags on the scale to compare them. Then load the cart, heaviest first.",sets:[[2,5],[4,2,6],[5,3,6,2]]}]),ct("which-way-home",3,"Which Way Home?","Guiding someone who is lost","Reading a map",["floating","clearwall"],"Show someone new where things are.","Sami","d","Help",{see:"He has walked past us three times.",ask:"I can see the lighthouse. I can't see my street!",thanks:"That's my door! That's my mother!",feel:"Being lost is lonely. You walked with him."},["route",{title:"Read the map",note:"Go past the well first, then the palm tree, then home.",item:"boy",goal:"house",wall:"water",marks:["well","palmtree"],maps:[["S.1","#..","G.2"],["S.#.","#1..","..#2","#..G"],["S.#..","..1.#","#.#..","...2.","#G..#"]]}]),ct("patch-the-boat",3,"Patch the Boat","Patience (sabr)","Matching shapes",["horsearch","roundwindow"],"Try a hard thing one more time.","Captain Faris","e","Help",{see:"Captain Faris is looking at his feet. They are wet.",ask:"She floats. Mostly.",thanks:"Dry feet. First time this year.",feel:"You kept turning it until it fit. That is sabr: patience."},["fit",{title:"Patch the boat",note:"Tap a patch. Turn it until it matches, then tap the hole.",turn:1,sets:[["ell","tri"],["ell","tri","half"],["ell","tri","half","zed"]]}]),ct("one-boat-two-families",3,"One Boat, Two Families","Taking turns","Logic",["ribdome","awning"],"Let someone else go first.","Two families","g","Help",{see:"One boat, two families, and a cold wind.",by:"Captain Faris",ask:"Nobody is wrong. Everybody is cold.",thanks:"That took sense, not shouting.",feel:"They waited for each other."},["cross"]),ct("clean-the-shore",3,"Clean the Shore","Cleaning up after others","Sorting",["tallfountain","lily"],"Fill one bag with litter, with a grown-up.","Nadia","h","Help",{see:"The tide has left a mess.",ask:"Some of this lives here. Some of it does not.",thanks:"The gulls have noticed. Look at them.",feel:"You cleaned up something you did not drop."},["sort",{title:"What lives on the beach?",note:"Leave what belongs here. Put the rest in the bag.",bins:["In the bag","It lives here"],items:[["bottle",0,"Empty bottle","A bottle does not grow here. Somebody left it."],["shell",1,"Shell","A shell is somebody's little home. It belongs on the beach."],["net",0,"Old net","Fish and turtles get caught in old nets."],["crab",1,"Crab","The beach is the crab's home. Let him walk on."],["can2",0,"Empty can","An empty can is litter, and its edge is sharp."],["seaweed",1,"Seaweed","Seaweed comes from the sea. Small animals hide in it."],["rope",0,"Rope","Somebody left this rope. An animal could get caught in it."],["pebble",1,"Pebbles","The pebbles were always here."]],n:[4,6,8]}]),ct("the-stuck-turtle",3,"The Stuck Turtle","Being gentle","Undoing steps in order",["couch","cushions"],"Do one job slowly and gently.","Stuck turtle","i","Help",{see:"Don't run. He is frightened.",by:"Nadia",ask:"The ropes go round and round. Undo the top one first.",thanks:"Off he goes. Slowly, of course.",feel:"Gentle was faster than strong."},["undo",{title:"Undo the ropes",note:"Always lift the rope that is on top of the others.",n:[3,4,6]}]),ct("books-up-the-hill",4,"Books up the Hill","Helping your teacher","Planning trips",["silver","gold"],"Carry something up the stairs for someone.","Ustadha Rania","c","Help",{see:"So many books, and so many steps.",ask:"How would you bring these up without hurting your back?",thanks:"You planned before you lifted. I noticed.",feel:"She looks after the whole class. Today you looked after her."},["trips",{title:"Not too heavy",note:"Each trip can carry what the bag can hold. Fill the trips.",sets:[{cap:4,trips:2,w:[3,1,2,2]},{cap:6,trips:2,w:[4,3,2,3]},{cap:7,trips:3,w:[5,4,3,2,6,1]}]}]),ct("a-friend-on-the-wall",4,"A Friend on the Wall","Including someone who is alone","Noticing how others feel",["cups","stars"],"Invite someone to play.","Nabil","d","Sit with him",{see:"Four children are playing. One is not.",ask:"It's fine. I like walls.",thanks:"I thought nobody saw me.",feel:"You saw him. That was the whole gift."},["friend"]),ct("the-quarrel",4,"The Quarrel","Making peace","Choosing words",["greatgate","lattice"],"Say sorry first.","Aya and Omar","e","Help",{see:"Two friends, two backs turned.",ask:"He took it! No, she had it yesterday!",thanks:"Sorry. You can have the first turn.",feel:"Somebody has to be the first to say sorry."},["peace"]),ct("enough-pencils",4,"Enough Pencils","Sharing when there is not much","Dividing with some left over",["pearldome","towertop"],"Lend something you are using.","Tala","g","Help",{see:"The pencil box is nearly empty.",ask:"That is never going to be enough for all of us.",thanks:"There is one spare, for whoever breaks theirs.",feel:"There was not much, and there was enough."},["share",{title:"Is there enough?",note:"Give everyone the same. One will be left over.",item:"pencil",people:["Tala","Yusra","Adam","Noor"],left:1,n:[4,9,13],ppl:[3,4,4]}]),ct("after-the-rain",4,"After the Rain","Keeping places clean","Working in order",["waterfall","grandpool"],"Wipe up a spill before anyone asks.","Ammu Yasin","h","Help",{see:"Mud, leaves and puddles, all before the bell.",ask:"Where would you start?",thanks:"If we mop first, we mop twice. You knew!",feel:"The next class will never know. That's all right."},["order",{title:"From the top down",note:"Start high and finish low. Tap the jobs in order.",steps:[["awn","Shake the rain off the awning"],["bench","Wipe the benches","The awning is still dripping. The benches would get wet again."],["broom","Sweep up the leaves","Start higher up. More rain and leaves will still fall on the floor."],["mop","Mop the floor","Sweep first, or the mop only pushes the leaves around."],["bell","Ring the bell","The bell comes last, when everything is clean."]],pick:[[0,2,3],[0,1,2,3],[0,1,2,3,4]]}]),ct("the-school-garden",4,"The School Garden","Looking after living things","Measuring",["shadetree","ducks"],"Water a plant at home.","Rayan","i","Help",{see:"Three plants, all leaning over.",ask:"They don't all want the same amount.",thanks:"Exactly enough. Too much is not kind either.",feel:"They are alive, and they were waiting for you."},["pour",{title:"A drink for each plant",note:"Pour to the line on each one. The lines are different.",fill:"water",cups:[[["bean",2],["rose",4]],[["bean",2],["rose",4],["pumpkin",6]],[["bean",1],["rose",3],["mint",5],["pumpkin",7]]]}])],Pv=" Ours is a little one. The real one is more beautiful than anything we can build.",Nn={spring:["The Quran tells us about a flowing spring in a high garden.","Q88:10-12"],palm:["The Quran tells us about fruit, palm trees and pomegranates.","Q55:68"],goldtree:["The Prophet ﷺ said that every tree there has a trunk of gold.","T2525"],carpet:["The Quran tells us about beautiful carpets, spread out.","Q88:16"],milk:["The Quran tells us about rivers of milk that never goes sour.","Q47:15"],honey:["The Quran tells us about rivers of pure honey.","Q47:15"],lote:["The Quran tells us about lote trees with no thorns.","Q56:28"],pomegranate:["The Quran tells us about fruit, palm trees and pomegranates.","Q55:68"],upper:["The Quran tells us about rooms built above rooms, with rivers flowing beneath.","Q39:20"],clearwall:["The Prophet ﷺ told us about rooms you can see into from outside, and out of from inside. They are for people who speak kindly, feed others, fast often, and pray at night while others sleep.","T1984"],couch:["The Quran tells us about couches raised high.","Q88:13"],cushions:["The Quran tells us about cushions set in rows.","Q88:15"],silver:["The Prophet ﷺ told us about two gardens where the cups, and everything in them, are silver.","B4878"],gold:["The Prophet ﷺ told us about two gardens where the cups, and everything in them, are gold.","B4878"],cups:["The Quran tells us about cups of silver, as clear as glass.","Q76:15-16 Q88:14"],greatgate:["The Quran tells us the gates will be open, and the angels will say: peace be upon you. There are eight gates.","Q39:73 B3257"],pearldome:["The Prophet ﷺ told us about a tent like one hollow pearl, miles high.","B3243"],shadetree:["The Prophet ﷺ told us about a tree so wide that a rider could travel in its shade for a hundred years.","B3252"]};for(let n in Nn)Nn[n][0]+=Pv;var Na={khadijah:{title:"Khadijah",sub:"the one who comforted him",refs:"B3 B3818 B3820",also:"Her business, being the first to believe, and sharing her wealth come from the books of the Prophet's life.",tell:["Khadijah ran her own trading business in Makkah, and people trusted her. She married Muhammad ﷺ before he was a prophet.","One day he came home from the cave of Hira, shaking. The angel Jibril had come to him for the first time.","Cover me, he said. And she covered him, until the fear passed.","Then he told her everything. Khadijah did not panic. She said: Allah will never let you down.","And she told him why. You look after your family. You help the poor. You welcome guests. You stand by people in trouble.","She believed him before anyone else did. When others turned on him, she stood beside him and shared what she owned.","Later, Jibril brought her a greeting of peace from Allah, and news of a home in Paradise with no noise and no tiredness.","Years after she died, the Prophet ﷺ still sent food to her friends.","When someone you love is scared, stay close. Remind them of the good in them."]},fatimah:{title:"Fatimah",sub:"the one with tired hands",refs:"B240 B3623 B3705 AD5217",tell:["Fatimah was the daughter of the Prophet ﷺ. Nobody was more like him in how she walked, spoke and sat.","When she came in, he stood up, took her hand, and gave her his own seat.","She was brave when she was young. Once, while he prayed, cruel men put filth on his back and laughed. Fatimah came and cleared it away with her own hands.","When she was grown, she ground grain for bread with a heavy stone, until her hands hurt. She went to ask her father for a helper.","He came that night with something he said was better. Before you sleep, say SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times.","Before he died, he told her a secret that made her smile. She would be the chief of the women of Paradise.","Work that nobody claps for still matters. And remembering Allah gives you strength."]},maryam:{title:"Maryam",sub:"the one who trusted",refs:"Q3:35-37 Q3:42 Q19:16-26",tell:["Before Maryam was born, her mother promised her to the service of Allah. She grew up in a place of prayer, cared for by the prophet Zakariya.","Whenever he visited, he found food beside her. Where did this come from? he asked. From Allah, she said. Allah provides for whoever He wills.","Angels told her that Allah had chosen her above the women of all the worlds.","Then she was given something very hard. She would have a baby, Isa, by a miracle, and people would not understand.","She went far away, alone and in pain, and held on to the trunk of a palm tree.","A voice called to her: do not be sad. There is a stream at your feet. Shake the tree, and fresh dates will fall.","She was tired, and still she was asked to shake the tree. She did her small part, and Allah did the rest.","Do the small part that you can. Trust Allah with what is left."]},asiyah:{title:"Asiyah",sub:"the one who was brave in a palace",refs:"Q28:7-9 Q66:11 B3411",tell:["Asiyah lived in the richest palace in Egypt. Her husband was Pharaoh, who was cruel, and wanted everyone to worship him.","One day a basket came floating down the river, with a baby inside. It was Musa.","They wanted to harm him. Asiyah said: he will be a comfort to my eyes and yours. Do not kill him. So the baby lived.","She believed in Allah, in a house where that was dangerous.","She had gold and servants and a palace, and she did not ask to keep any of it. She asked: my Lord, build for me, near You, a house in Paradise.","Allah put her words in the Quran, and made her an example for everyone who believes, men and women.","You can do what is right, even when nobody around you does."]}},_o={ar:"رَبِّ ابْنِ لِي عِنْدَكَ بَيْتًا فِي الْجَنَّةِ",say:"My Lord, build for me, near You, a house in Paradise.",ref:"Q66:11"},xf=[["Carrying something for someone","B2989"],["Showing the way to someone who is lost","T1956"],["Helping someone with their work","B2518"],["Giving food and wanting no thanks","Q76:8-9"],["Moving harm off the road","B652 T1956"],["Water for a thirsty animal","B2363"],["Planting a tree","B2320"]],nl={"before-dawn":"kite","white-plain":"shadecloth","long-wait":"ferry","blotted-page":"desk","five-lamps":"fivelamps","honest-merchant":"stall","thirsty-caravan":"tent","bridge-of-lanterns":"ropebridge","the-archway":"jar",home:"table"},Hc=["Stretch up as tall as a palm tree.","Shake your hands like leaves in the wind.","Walk to the window and find something green.","Stand on one foot, like a gull. Now the other.","Get a drink of water. The cat did!","Reach up, and pick an orange from the highest branch."],Ua=["Quiet Garden","Garden of Kindness","Lantern Garden","Morning Garden","Garden of Patience","Sharing Garden","River Garden","Garden of Shade","Friendly Garden"];var ol=new Pa(1,1,1,1,.06),Wc=new _n(1,1,1),zc=new Map,Gc=n=>typeof n=="string"?{[n]:1}:n||{},Lv=(n,e,t)=>{let i=n+(e.g?"g":e.a?"a":"")+(t?"h":"");return zc.has(i)||zc.set(i,e.g?new Pn({color:n}):new Mn({color:n,transparent:!!(e.a||t),opacity:t?.62:e.a?.5:1,depthWrite:!t})),zc.get(i)};function Zn(n,e){let t=new Qe;for(let[i,s,a,o,r,l,u,d]of n){let c=Gc(d),h=new Gt(ol,Lv(u,c,e));h.position.set(i,s,a),h.scale.set(o,r,l),h.rotation.set(c.rx||0,c.ry||0,c.rz||0,"YXZ"),h.castShadow=!c.g&&!e,t.add(h)}return t}var Mo,Fa,ki,Vc=new Map;function qc(n,e,t=.5,i=.62,s=0){if(Vc.has(n))return Vc.get(n);if(!Mo){let g=document.createElement("canvas");Mo=new xa({canvas:g,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Mo.setSize(176,176,!1),Fa=new Ki,Fa.add(new Ji("#fff6e0","#8a7a68",2.1));let y=new ji("#fff0cc",2.4);y.position.set(3,6,4),Fa.add(y),ki=new ba(-1,1,1,-1,.1,60)}Fa.add(e);let a=new qn().setFromObject(e),o=a.getCenter(new D),r=a.getSize(new D),l=new D(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),u=Math.abs(r.x*Math.cos(i))+Math.abs(r.z*Math.sin(i)),d=r.y*Math.cos(t)+(Math.abs(r.x*Math.sin(i))+Math.abs(r.z*Math.cos(i)))*Math.sin(t),c=Math.max(u,d)*.53+.02;s&&(o.y=s);let h=s?s*1.08:c;ki.left=ki.bottom=-h,ki.right=ki.top=h,ki.position.copy(o).addScaledVector(l,25),ki.lookAt(o),ki.updateProjectionMatrix(),Mo.render(Fa,ki);let f=Mo.domElement.toDataURL("image/png");return Fa.remove(e),Vc.set(n,f),f}var ss=n=>qc("p:"+n,Zn(Re[n].box()),.42),Ba=(n,e,t=0)=>{let i=Xt(e);return qc("w:"+n,i,.18,.35,t)},L=(...n)=>n,en="#8a5f38",on="#6b4728",Ii="#5f9a50",To="#4a8245",il="#9a929c",Dv="#d09a52",Ls="#c94f5d",An="#e9b93f",Ci="#fff3d8",is="#2f8f86",sl=(n,e,t)=>[L(0,.16,0,.6,.32,.6,"#b5653a"),L(0,.32,0,.5,.06,.5,"#4f3a2a"),L(0,.32+n/2,0,.09,n,.09,To),L(-.16,.34+n*.5,0,.3,.12,.2,Ii),L(.16,.34+n*.75,0,.3,.12,.2,Ii),L(0,.4+n,0,.3,.26,.3,e),...t||[]],al={jar:[L(0,.3,0,.5,.56,.5,"#c8764a"),L(0,.64,0,.26,.16,.26,"#c8764a"),L(0,.74,0,.38,.07,.38,"#e0a070"),L(.32,.46,0,.1,.3,.1,"#a85c36")],house:[L(0,.45,0,1,.9,.8,"#e8d3a6"),L(0,.95,0,1.12,.14,.92,is),L(0,.32,.41,.32,.6,.04,"#2f6f9a"),L(.32,.55,.41,.18,.2,.04,"#ffd98a")],steps:[0,1,2].map(n=>L(0,.12+n*.24,-n*.2,.9,.24,.9-n*.3,il)),wall:[L(0,.35,0,1,.7,.4,"#c9ad80"),L(0,.72,0,1.06,.08,.46,"#a88a5c")],water:[L(0,.05,0,1,.1,1,"#58b8d8"),L(-.2,.11,.1,.3,.03,.08,"#d5f3fa"),L(.2,.11,-.2,.3,.03,.08,"#d5f3fa")],well:[L(0,.22,0,.8,.44,.8,il),L(0,.45,0,.56,.04,.56,"#3f8fb0"),L(-.34,.7,0,.08,.9,.08,on),L(.34,.7,0,.08,.9,.08,on),L(0,1.16,0,.96,.12,.7,is)],palmtree:Re.palm.box().map(([n,e,t,...i])=>[n-.5,e,t-.5,...i]),bread:[L(0,.14,0,.8,.26,.46,Dv),L(0,.27,0,.6,.12,.34,"#e3b36a"),L(-.16,.34,0,.06,.03,.26,Ci),L(.1,.34,0,.06,.03,.26,Ci)],oven:[L(0,.35,0,1,.7,.8,"#b5653a"),L(0,.78,0,.7,.2,.6,"#a0552e"),L(0,.32,.41,.44,.4,.04,"#2c1a18"),L(0,.24,.43,.3,.2,.04,"#ff9a3c","g")],date:[L(0,.14,0,.26,.26,.42,"#7a3d20"),L(0,.2,.2,.08,.08,.1,"#c49a5a"),L(0,.27,0,.1,.03,.26,"#a05a34")],pencil:[L(0,.09,0,.94,.15,.15,An,{ry:.5}),L(.46,.09,-.25,.14,.1,.1,Ci,{ry:.5}),L(-.44,.09,.24,.1,.16,.16,Ls,{ry:.5})],thorn:[L(0,.1,0,1,.1,.1,on,{ry:.4}),L(-.2,.2,.1,.06,.24,.06,en,{rz:.4}),L(.12,.2,-.05,.06,.24,.06,en,{rz:-.4}),L(.34,.18,-.14,.06,.2,.06,en),L(0,.12,.22,.5,.07,.07,on,{ry:-.7})],flower:[L(0,.24,0,.07,.48,.07,To),L(0,.52,0,.4,.14,.4,"#e88aa0"),L(0,.6,0,.16,.1,.16,An),L(.16,.2,0,.26,.06,.14,Ii)],rock:[L(0,.24,0,.7,.48,.6,il),L(.2,.42,.05,.36,.3,.36,"#b0a8b0")],pebble:[L(-.2,.09,0,.32,.18,.26,il),L(.18,.08,.14,.26,.16,.22,"#c4b8b0"),L(.1,.07,-.2,.2,.14,.2,"#7d7888")],glass:[L(-.24,.08,.06,.4,.09,.24,"#2f93b8",{ry:.5}),L(.24,.08,.16,.34,.09,.36,"#1f7696",{ry:-.5}),L(.02,.32,-.12,.2,.62,.09,"#3fa9cc",{rz:.35}),L(-.26,.24,-.16,.14,.44,.08,"#1f7696",{rz:-.4}),L(.05,.36,-.065,.06,.42,.03,"#d8f4fb",{rz:.35}),L(.26,.135,.17,.08,.02,.24,"#bfe9f4",{ry:-.5})],cat:Re.cat.box().map(([n,e,t,...i])=>[n-.5,e,t-.5,...i]),nail:[L(0,.08,0,.7,.09,.09,"#8f98a4",{ry:.6}),L(-.3,.08,.2,.09,.26,.26,"#aab4c0",{ry:.6}),L(.2,.08,.26,.5,.08,.08,"#8f98a4",{ry:-.5})],grass:[-.24,-.08,.08,.24].map((n,e)=>L(n,.2+e%2*.06,e%2*.12,.1,.42+e%2*.12,.1,e%2?Ii:To)),rope:[L(0,.08,0,.8,.14,.2,"#d8bd8a"),L(0,.08,.3,.8,.14,.2,"#c8a86c"),L(.36,.1,.15,.16,.16,.46,"#d8bd8a"),L(-.3,.2,.1,.5,.12,.16,"#c8a86c",{ry:.6})],peel:[L(0,.06,0,.5,.08,.24,"#ee8a3a",{ry:.4}),L(.14,.12,.16,.36,.08,.2,"#f2a04e",{ry:-.6})],crate:[L(0,.3,0,.8,.56,.6,"#a8784a"),L(0,.18,.31,.86,.12,.04,en),L(0,.44,.31,.86,.12,.04,en),L(0,.58,0,.66,.03,.46,"#4f3522")],apple:[L(0,.24,0,.44,.42,.44,Ls),L(0,.5,0,.06,.16,.06,on),L(.1,.52,0,.18,.05,.1,Ii)],orange:[L(0,.23,0,.44,.44,.44,"#ee8a3a"),L(0,.47,0,.12,.05,.12,To)],melon:[L(0,.34,0,.84,.66,.68,"#5f9a50"),L(-.2,.34,0,.1,.68,.7,"#3f7238"),L(.2,.34,0,.1,.68,.7,"#3f7238"),L(0,.7,0,.08,.14,.08,on)],leaf:[L(0,.08,0,.46,.07,.3,"#d08a3a",{ry:.5}),L(.18,.12,.2,.36,.07,.26,Ii,{ry:-.4}),L(-.22,.1,-.16,.3,.07,.22,"#c0632e")],pot:[L(0,.24,0,.56,.46,.56,"#7d8792"),L(0,.48,0,.64,.06,.64,"#a4aeb8"),L(.4,.4,0,.2,.08,.12,"#5a636c"),L(-.4,.4,0,.2,.08,.12,"#5a636c")],cloth:[L(0,.1,0,.8,.12,.56,"#3f7fae"),L(0,.2,0,.76,.1,.5,"#5a9ac6"),L(0,.26,0,.12,.04,.5,Ci)],loaf:null,flour:[L(0,.3,0,.56,.6,.44,"#efe2c4"),L(0,.62,0,.3,.12,.3,"#d8c08a"),L(0,.32,.23,.26,.26,.03,An),L(.4,.06,.2,.3,.1,.3,"#fffaf0")],dough:[L(0,.08,0,.9,.14,.7,en),L(0,.24,0,.5,.2,.42,"#f3dfb4"),L(.1,.4,0,.9,.13,.13,"#c49a5a",{ry:.6})],rise:[L(0,.16,0,.8,.3,.8,"#4f9ab0"),L(0,.38,0,.66,.3,.66,"#f3dfb4"),L(0,.52,0,.46,.14,.46,"#f7e8c6")],shovel:[L(0,.62,0,.1,.9,.1,en),L(0,1.08,0,.32,.08,.1,en),L(0,.16,0,.36,.4,.08,"#9aa4b0")],sapling:[L(0,.14,0,.5,.28,.5,"#6b4a30"),L(0,.44,0,.09,.5,.09,en),L(0,.8,0,.46,.36,.46,Ii),L(0,1,0,.26,.2,.26,To)],soil:[L(0,.12,0,.9,.24,.8,"#6b4a30"),L(.05,.3,0,.5,.2,.46,"#7d5638")],can:[L(0,.26,0,.5,.5,.4,is),L(.38,.4,0,.44,.09,.09,is,{rz:.6}),L(.58,.54,0,.12,.16,.2,"#257a73"),L(-.32,.36,0,.09,.4,.09,"#257a73")],fence:[-.34,0,.34].map(n=>L(n,.36,0,.16,.72,.1,"#b98a56")).concat([L(0,.5,.06,1,.1,.06,en),L(0,.24,.06,1,.1,.06,en)]),bottle:[L(0,.3,0,.3,.56,.3,"#7fc6b0","a"),L(0,.64,0,.14,.2,.14,"#7fc6b0","a"),L(0,.76,0,.18,.08,.18,Ls),L(0,.32,.16,.24,.2,.03,Ci)],shell:[L(0,.12,0,.6,.18,.46,"#f0c0a8"),L(0,.24,-.06,.42,.12,.32,"#f8dac8"),L(0,.32,-.12,.2,.08,.18,"#e8a88c")],net:[-.3,-.1,.1,.3].flatMap(n=>[L(n,.07,0,.05,.05,.8,"#c8b48a"),L(0,.09,n,.8,.05,.05,"#c8b48a")]).concat([L(.36,.14,.36,.2,.2,.2,"#ee7a3a")]),crab:[L(0,.2,0,.5,.24,.36,"#e0603a"),L(-.38,.3,.16,.2,.2,.14,"#e8744c"),L(.38,.3,.16,.2,.2,.14,"#e8744c"),L(-.32,.08,-.08,.16,.08,.08,"#c84e2c"),L(.32,.08,-.08,.16,.08,.08,"#c84e2c"),L(-.32,.08,.1,.16,.08,.08,"#c84e2c"),L(.32,.08,.1,.16,.08,.08,"#c84e2c")],can2:[L(0,.24,0,.36,.46,.36,"#c94f5d"),L(0,.48,0,.3,.05,.3,"#c8d0d8"),L(0,.02,0,.3,.05,.3,"#c8d0d8"),L(0,.26,.19,.24,.14,.02,Ci)],seaweed:[-.2,0,.2].map((n,e)=>L(n,.3,e*.08,.12,.6,.08,e%2?"#4d7a3f":"#3b6a46",{rz:(e-1)*.3})),bowl:[L(0,.14,0,.5,.24,.5,"#4f9ab0"),L(0,.28,0,.7,.1,.7,"#6fb6c8"),L(0,.32,0,.54,.04,.54,"#2c4a5a")],bean:sl(.5,Ii),rose:sl(.6,Ls),mint:sl(.36,"#7fc08a"),pumpkin:sl(.3,"#e8863a",[L(.4,.2,.3,.36,.3,.36,"#e8863a"),L(.4,.38,.3,.07,.1,.07,on)]),awn:[0,1,2,3].map(n=>L(-.36+n*.24,.7,0,.24,.08,.7,n%2?Ci:Ls,{rx:.4})).concat([L(-.44,.36,-.26,.08,.72,.08,on),L(.44,.36,-.26,.08,.72,.08,on),L(-.2,.2,.4,.05,.14,.05,"#58b8d8"),L(.16,.34,.4,.05,.14,.05,"#58b8d8")]),bench:[L(0,.36,0,1,.1,.42,en),L(-.38,.16,0,.12,.32,.36,on),L(.38,.16,0,.12,.32,.36,on)],broom:[L(0,.66,0,.08,.9,.08,en),L(0,.16,0,.44,.34,.16,An),L(0,.32,0,.36,.07,.18,Ls)],mop:[L(0,.66,0,.08,.9,.08,en),L(0,.14,0,.5,.26,.3,"#e4e8ee"),L(.4,.2,.3,.4,.4,.36,"#4f97c9")],bell:[L(0,.5,0,.44,.4,.44,An),L(0,.28,0,.62,.1,.62,"#c98f2a"),L(0,.18,0,.14,.14,.14,on),L(0,.76,0,.14,.14,.14,An)],book:[L(0,.12,0,.66,.2,.86,Ci),L(0,.23,0,.72,.05,.9,is),L(0,.02,0,.72,.05,.9,is),L(-.35,.12,0,.05,.24,.9,is),L(0,.26,0,.3,.03,.3,An)],crumb:[L(0,.12,0,.36,.24,.34,"#e3b36a"),L(.14,.2,.1,.2,.16,.18,"#f0cf90")],bird:[L(0,.26,0,.36,.34,.5,"#4f97c9"),L(0,.52,.2,.28,.28,.28,"#4f97c9"),L(0,.5,.38,.1,.09,.14,"#ee9a3c"),L(0,.32,-.32,.2,.09,.24,"#3a7aa8"),L(0,.24,.24,.26,.22,.06,Ci),L(-.08,.05,0,.05,.12,.05,"#ee9a3c"),L(.08,.05,0,.05,.12,.05,"#ee9a3c")],goat:[L(0,.46,0,.36,.36,.66,"#efe6d6"),L(0,.76,.36,.26,.28,.32,"#efe6d6"),L(-.09,.98,.3,.06,.18,.06,on),L(.09,.98,.3,.06,.18,.06,on),L(0,.6,.5,.09,.16,.06,"#d8c8b0"),...[[-.12,.24],[.12,.24],[-.12,-.24],[.12,-.24]].map(([n,e])=>L(n,.15,e,.1,.3,.1,"#d8c8b0"))],greens:[L(0,.18,0,.66,.34,.5,"#b98a56"),L(-.16,.42,0,.3,.26,.3,Ii),L(.16,.44,.04,.3,.3,.3,"#7fb35a")],cage:[L(0,.05,0,.6,.1,.6,en),L(0,.7,0,.6,.08,.6,en),...[-.26,0,.26].flatMap(n=>[L(n,.38,.27,.04,.6,.04,An),L(n,.38,-.27,.04,.6,.04,An)]),L(0,.24,0,.2,.2,.3,"#f3cf5a")],bag:[L(0,.32,0,.62,.6,.4,"#a0602e"),L(0,.68,0,.3,.07,.08,on),L(0,.4,.21,.4,.14,.03,An)],turtle:[L(0,.26,0,.7,.3,.8,"#4f7a4a"),L(0,.44,0,.5,.16,.56,"#6a9a5a"),L(0,.2,.52,.24,.2,.26,"#8aa86a"),...[[-.4,.28],[.4,.28],[-.4,-.28],[.4,-.28]].map(([n,e])=>L(n,.1,e,.26,.12,.2,"#8aa86a"))],A:[L(0,.55,0,.42,1.1,.16,"#b98a56"),L(0,1.12,0,.3,.3,.15,"#b98a56",{rz:.785})],B:[L(0,.32,0,.42,.64,.16,is),L(0,.66,0,.5,.08,.2,"#257a73")],C:[L(0,.42,0,.42,.84,.16,Ls),L(0,.98,0,.3,.3,.3,An)],coin:[L(0,.06,0,.5,.1,.36,An),L(0,.06,0,.36,.1,.5,An),L(0,.12,0,.2,.04,.2,"#fff0b0")]};al.loaf=al.bread;var Et=n=>qc("i:"+n,Zn(al[n]),/^[ABC]$/.test(n)?.2:.5,.45,/^[ABC]$/.test(n)?.68:0),rn=(n,e=1)=>{let t=Zn(al[n]);return t.scale.setScalar(e),t};var yn=(n,e="pic")=>{let t=de("img",e);return t.src=n,t.alt="",t.draggable=!1,t},as=(n,e,t)=>{let i=de("button",n);return e&&i.append(yn(e)),t&&i.append(de("span","",t)),i},_f=(n,e=7)=>n.map((t,i)=>[(i+1)*e*7919%101,t]).sort((t,i)=>t[0]-i[0]).map(t=>t[1]),Ds=n=>{n.classList.remove("bounce"),n.offsetWidth,n.classList.add("bounce")},tn={mother:{robe:"#a8648a",hat:"hijab",hatC:"#dfe8f4",skin:"#a56c42"},father:{robe:"#4a6aa0",hat:"turban",hatC:"#e8d8b8",skin:"#7d4d2d",beard:"#2c2018"},girl:{robe:"#e6a24a",hat:"hijab",hatC:"#fbe3c0",skin:"#a56c42",size:.62},boy:{robe:"#2f8f86",hat:"kufi",hatC:"#fff3d8",skin:"#7d4d2d",size:.62},gran:{robe:"#7a5a8e",hat:"hijab",hatC:"#e9dcc6",skin:"#a87048",staff:!0,size:.9}},Nv=[{g:1,s:1,k:0,look:{robe:"#4f8a4a",hat:"turban",hatC:"#f6f0e0",skin:"#7d4d2d",beard:"#e6e2da",staff:!0}},{g:0,s:0,k:0,look:{robe:"#a83f4a",hat:"hijab",hatC:"#fbe3c0",skin:"#c98f5f"}},{g:0,s:1,k:0,look:{robe:"#3f6fae",hat:"turban",hatC:"#e8d8b8",skin:"#a56c42",beard:"#5a4028",staff:!0}},{g:1,s:0,k:0,look:{robe:"#4f8a4a",hat:"hijab",hatC:"#f0d9a8",skin:"#a87048"}},{g:1,s:1,k:1,look:{robe:"#4f8a4a",hat:"kufi",hatC:"#fff3d8",skin:"#8a5a38",staff:!0,size:.66}},{g:0,s:0,k:1,look:{robe:"#e0a43c",hat:"hijab",hatC:"#c94f5d",skin:"#9c6640",size:.66}}];function Mf(n,e,t,i){let s=n.length,a=n[0].length,o=(f,g)=>n[g]?.[f],r=t?n.join("").split("*").length-1:0,l=new Set(e.map(String)),u=0,d=f=>f.filter(([g,y])=>o(g,y)==="*").length,c=f=>f.map(([g,y])=>o(g,y)).filter(g=>g==="1"||g==="2").join(""),h=f=>{if(++u>4e4)return null;let[g,y]=f[f.length-1],m=c(f);if(m&&!"12".startsWith(m))return null;if(o(g,y)==="G")return d(f)===r&&(!i||m==="12".slice(0,i.length)||m==="12")?f:null;let p=null;for(let[w,b]of[[1,0],[0,1],[-1,0],[0,-1]]){let v=g+w,E=y+b,k=o(v,E),S=[v,E]+"";if(!k||k==="#"||l.has(S))continue;l.add(S);let C=h([...f,[v,E]]);if(l.delete(S),C&&(!p||C.length<p.length)&&(p=C,r||i))return C}return p};return h(e)}function Uv(n,e,t,i=null){let s=n.map(u=>u.id),a=u=>[...u.left].sort().join()+u.side,o=i||{left:new Set(s),side:0},r=[[o,[]]],l=new Set([a(o)]);for(;r.length;){let[u,d]=r.shift();if(!u.left.size)return d;let c=s.filter(f=>u.left.has(f)===(u.side===0)),h=[[]];for(let f of c)for(let g of[...h])g.length<e&&h.push([...g,f]);for(let f of h){if(!u.side&&!f.length)continue;let g=new Set(u.left);f.forEach(p=>u.side?g.add(p):g.delete(p));let y={left:g,side:1-u.side},m=s.filter(p=>g.has(p)===(u.side===0));t(m)!==!0||l.has(a(y))||(l.add(a(y)),r.push([y,[...d,f]]))}}return null}var Fv=[{who:["mother","girl","father","boy"],cap:2},{who:["mother","girl","father","goat","greens"],cap:2},{who:["mother","girl","father","goat","greens","cat","cage"],cap:3}],Bv=n=>n.includes("mother")||n.includes("father"),Tf=n=>Bv(n)?!0:n.includes("girl")||n.includes("boy")?"A child would be left alone on the shore.":n.includes("goat")&&n.includes("greens")?"The goat is looking at the greens. Somebody should stay with them.":n.includes("cat")&&n.includes("cage")?"The cat is looking at the bird. Somebody should stay with them.":!0,Ov={square:"M22 22H78V78H22z",circle:"M50 18a32 32 0 1 0 .01 0z",tri:"M50 18L84 80H16z",hex:"M32 20H68L88 50L68 80H32L12 50z",star:"M50 10L60 38L90 38L66 56L75 86L50 68L25 86L34 56L10 38L40 38z",ell:"M20 16H48V56H82V84H20z",half:"M14 66a36 40 0 0 1 72 0z",zed:"M12 26H58V44H88V74H42V56H12z"},Sf={square:"square",circle:"circle",tri:"triangle",hex:"six-sided piece",star:"star",ell:"corner piece",half:"half circle",zed:"stair piece"},Af=(n,e=0,t="")=>{let i=de("span","shape "+t);return i.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${Ov[n]}"/></svg>`,i.firstChild.style.transform=`rotate(${e*90}deg)`,i},Hv=[{Z:[[10,12,0],[0,3,10]],spin:[[1,1,0],[0,2,1]],out:[[2,1,2]],src:0,must:[[0,0],[1,0],[1,1],[2,1]]},{Z:[[10,14,10,10],[6,5,9,5],[12,3,10,10]],spin:[[1,2,0,1],[1,1,0,0],[0,2,1,1]],out:[[3,0,2],[3,2,2]],src:0,must:[[0,0],[1,0],[2,0],[3,0],[1,1],[1,2],[2,2],[3,2]]},{Z:[[6,10,14,10,10],[5,6,5,3,9],[15,9,3,14,10],[3,12,6,5,3]],spin:[[2,1,3,0,1],[1,0,1,2,0],[0,1,2,1,1],[0,1,0,1,2]],out:[[4,0,2],[4,2,2],[3,3,4]],src:2,must:[[0,2],[0,1],[0,0],[1,0],[2,0],[3,0],[4,0],[2,1],[2,2],[3,2],[4,2],[3,3]]}],zv=n=>{let e=n.toUpperCase(),t=1;for(;[...e].some((i,s)=>i!==e[s%t]);)t++;return t};function Ef(n){let e=Nc(n),t=()=>n(),i=()=>n().soft(),s=()=>n().tap?.();return{route(o,r){let l=o.maps[r],u=l.length,d=l[0].length,c=(f,g)=>l[g][f],h;return l.forEach((f,g)=>{let y=f.indexOf("S");y>=0&&(h=[y,g])}),e(o.title,o.note,(f,g)=>{let y=de("div","route");y.style.gridTemplateColumns=`repeat(${d},1fr)`,y.style.setProperty("--w",d),f.append(y);let m=[h],p=0,w=0,b={},v=o.item==="boy"?Ba("sami",tn.boy):Et(o.item),E=(S,C)=>{if(w)return;let x=m.findIndex(V=>V[0]===S&&V[1]===C);if(x>=0){x<m.length-1&&(m=m.slice(0,x+1),k());return}let[M,P]=m[m.length-1];Math.abs(M-S)+Math.abs(P-C)!==1||c(S,C)==="#"||c(M,P)!=="G"&&(s(),m.push([S,C]),k())},k=()=>{l.forEach((O,Y)=>[...O].forEach((j,$)=>{let se=b[[$,Y]],q=m.findIndex(ue=>ue[0]===$&&ue[1]===Y);se.className=`cell${j==="#"?" no":""}${q>=0?" on":""}${q===m.length-1?" head":""}`}));let[S,C]=m[m.length-1],x=O=>m.some(([Y,j])=>c(Y,j)===O);if(c(S,C)!=="G")return g.msg("");let M=l.join("").split("*").length-1-m.filter(([O,Y])=>c(O,Y)==="*").length,P=m.map(([O,Y])=>c(O,Y)).filter(O=>O>"0"&&O<"3").join(""),V=(l.join("").match(/[12]/g)||[]).sort().join("");if(M>0)return g.msg(M===1?"One house is still waiting. Tap a square to go back.":`${M} houses are still waiting. Tap a square to go back.`);if(P!==V)return g.msg(P.length<V.length?"You missed one of the places. Tap a square to go back.":"The well comes first, then the palm tree.");w=1,Object.values(b).forEach(O=>O.disabled=!0),g.win("You found the way.")};return l.forEach((S,C)=>[...S].forEach((x,M)=>{let P=de("button");b[[M,C]]=P;let V=x==="S"?null:x==="G"?o.goal:x==="#"?o.wall:x==="*"?o.must:x==="1"?o.marks[0]:x==="2"?o.marks[1]:null;x==="S"&&P.append(yn(v)),V&&P.append(yn(Et(V))),P.setAttribute("aria-label",`${x==="#"?"Blocked":x==="G"?"The end":V||"Path"}, row ${C+1}, column ${M+1}`),P.onpointerdown=O=>{p=1;try{P.releasePointerCapture(O.pointerId)}catch{}E(M,C)},P.onpointerenter=()=>p&&E(M,C),P.onclick=O=>O.detail===0&&E(M,C),y.append(P)})),y.onpointerup=y.onpointerleave=()=>p=0,k(),()=>{let S=Mf(l,m,o.must,o.marks);for(;!S&&m.length>1;)m.pop(),S=Mf(l,m,o.must,o.marks);S&&S.length>m.length&&(m=S.slice(0,m.length+1)),k()}})},sort(o,r){let l=o.items.slice(0,o.n[r]);return e(o.title,o.note,(u,d)=>{let c=0,h=de("div","bigpic"),f=de("div","bins"),g=de("div","dots");u.append(h,f,g),l.forEach(()=>g.append(de("i")));let y=o.bins.map((w,b)=>{let v=de("button","bin");return v.append(de("b","",w),de("div","kept")),v.onclick=()=>m(b),f.append(v),v.lastChild}),m=w=>{if(!(c>=l.length)){if(l[c][1]!==w)return i(),Ds(h.firstChild),d.msg(l[c][3]);s(),y[w].append(yn(Et(l[c][0]),"mini")),g.children[c].className="on",c++,d.msg(""),p()}},p=()=>{if(h.textContent="",c>=l.length)return f.querySelectorAll("button").forEach(w=>w.disabled=!0),h.hidden=!0,d.win("Everything has a place.");h.append(yn(Et(l[c][0]),"huge"),de("b","what",l[c][2])),t().speak?.(l[c][2])};return p(),()=>m(l[c][1])})},order(o,r){let l=o.pick[r].map(u=>o.steps[u]);return e(o.title,o.note,(u,d)=>{let c=de("ol","slots"),h=de("div","stepsp");u.append(c,h);let f=0;l.forEach((m,p)=>{let w=de("li","","");w.append(de("i","",p+1)),c.append(w)});let g=(m,p)=>{if(m!==f)return i(),Ds(p),d.msg(l[m][2]);s(),p.remove(),c.children[f].append(yn(Et(l[m][0])),de("span","",l[m][1])),c.children[f].className="full",f++,d.msg(""),f===l.length&&(h.hidden=!0,d.win("That is the right order."))},y={};return _f(l.map((m,p)=>p),5).forEach(m=>{let p=as("stepc",Et(l[m][0]),l[m][1]);p.onclick=()=>g(m,p),y[m]=p,h.append(p)}),()=>g(f,y[f])})},share(o,r){let l=o.n[r],u=o.people.slice(0,o.ppl?o.ppl[r]:3),d=o.left||0,c=(l-d)/u.length;return e(o.title,o.note,(h,f)=>{let g=de("div","poolr"),y=de("div","plates"),m=u.map(()=>0);h.append(g,y);let p=0,w=()=>{let b=m.reduce((v,E)=>v+E,0);g.textContent="";for(let v=0;v<l-b;v++)g.append(yn(Et(o.item),"it"));[...y.children].forEach((v,E)=>{let k=v.querySelector(".food");k.textContent="";for(let S=0;S<m[E];S++){let C=yn(Et(o.item),"it");C.onclick=x=>{x.stopPropagation(),!p&&(i(),m[E]--,w())},k.append(C)}}),l-b===d?m.every(v=>v===c)?(p=1,y.querySelectorAll("button").forEach(v=>v.disabled=!0),f.win(d?`${c} each, and one to spare.`:`${c} each. The same for everyone.`)):f.msg("Look at the plates. Somebody has less."):f.msg(d&&l===b?"Everyone should have the same. Take one back.":"")};return u.forEach((b,v)=>{let E=de("button","plate");E.append(de("b","",b),de("span","food")),E.onclick=()=>{p||m.reduce((k,S)=>k+S,0)>=l||(s(),m[v]++,w())},y.append(E)}),w(),()=>{let b=m.findIndex(v=>v>c);if(b>=0)m[b]--;else{let v=m.findIndex(E=>E<c);v>=0&&m[v]++}w()}})},pour(o,r){let l=o.cups[r];return e(o.title,o.note,(u,d)=>{let c=de("div","cups");u.append(c);let h=l.map(()=>0),f=[],g=0,y=-1,m=0,p=0,w=S=>Math.abs(h[S]-l[S][1])<=.5,b=()=>l.forEach((S,C)=>{f[C].fill.style.height=`${h[C]/8*100}%`,f[C].cup.classList.toggle("ok",w(C))}),v=()=>{if(!p)if(l.every((S,C)=>w(C)))p=1,c.querySelectorAll("button").forEach(S=>S.disabled=!0),d.win("Just right.");else{let S=l.findIndex((C,x)=>h[x]>C[1]+.5);d.msg(S>=0?"A little too much. Tip some back.":"")}},E=()=>{clearInterval(g),g=0,y>=0&&(y=-1,v())},k=(S,C)=>{h[S]=Math.max(0,Math.min(8,h[S]+C)),b(),h[S]>=8&&C>0&&(E(),d.msg("It is nearly spilling. Tip some back."))};return l.forEach(([S,C],x)=>{let M=de("div","cupw"),P=de("div",`cup ${o.fill}`),V=de("i"),O=de("u");O.style.bottom=`${C/8*100}%`,P.append(V,O);let Y=de("button","main","Pour"),j=de("button","quiet","Tip back");for(let[$,se]of[[Y,.11],[j,-.11]])$.onpointerdown=q=>{p||(q.preventDefault(),E(),y=x,k(x,se),g=setInterval(()=>k(x,se),45))},$.onpointerup=$.onpointerleave=$.onpointercancel=E,$.onclick=q=>{q.detail===0&&!p&&(k(x,se>0?1:-1),v())},$.oncontextmenu=q=>q.preventDefault();(S!=="bowl"||l.length===1)&&M.append(yn(Et(S))),M.append(P,Y,j),f.push({cup:P,fill:V}),c.append(M)}),b(),()=>{let S=l.findIndex((C,x)=>!w(x));S>=0&&(h[S]=l[S][1],b(),v())}})},fit(o,r){let l=o.sets[r];return e(o.title,o.note,(u,d)=>{let c=de("div",`board${o.turn?" hull":""}`),h=de("div","weights"),f=_f(l,3).map((S,C)=>({k:S,r:o.turn?(C+1)%4:0})),g=l.map((S,C)=>({k:S,r:o.turn?(C+2)%4:0}));u.append(c,h);let y=0,m=l.length,p=f.map(S=>{let C=de("button","holeb");return C.append(Af(S.k,S.r,"hole")),C.setAttribute("aria-label",`Hole for a ${Sf[S.k]}`),C.onclick=()=>k(S,C),c.append(C),C}),w=g.map((S,C)=>{let x=de("button","patch");return x.append(Af(S.k,S.r)),x.setAttribute("aria-label",Sf[S.k]),x.onclick=()=>{y=C,s(),E()},h.append(x),x}),b;o.turn&&(b=de("button","quiet","Turn it"),b.onclick=()=>{g[y].r++,s(),E()},u.append(b));let v=(S,C)=>S.k===C.k&&(S.r-C.r)%(C.k==="zed"?2:4)===0,E=()=>w.forEach((S,C)=>{S.setAttribute("aria-pressed",y===C),S.querySelector("svg").style.transform=`rotate(${g[C].r*90}deg)`}),k=(S,C)=>{let x=g[y];if(!(S.done||x.done)){if(!v(x,S))return i(),Ds(w[y]),d.msg(x.k===S.k?"The right piece. Try turning it.":"Not this one. Look at the corners.");s(),S.done=x.done=1,C.classList.add("filled"),C.disabled=!0,w[y].hidden=!0,m--,d.msg(""),y=g.findIndex(M=>!M.done),m?E():(b&&(b.hidden=!0),h.hidden=!0,d.win("Every hole is closed."))}};return E(),()=>{let S=g[y],C=f.findIndex(x=>!x.done&&x.k===S.k);v(S,f[C])?k(f[C],p[C]):(S.r=f[C].r,E(),d.msg("Now it fits. Find its hole."))}})},pattern(o,r){let l=o.rounds[r];return e(o.title,o.note,(u,d)=>{let c=0,h=de("div","fencer"),f=de("div","weights");u.append(h,f);let g=(m,p)=>{let w=l[c],b=w.match(/[a-c]/)[0].toUpperCase();if(m!==b){i(),p&&Ds(p);{let v=zv(w);return[...h.children].forEach((E,k)=>E.classList.toggle("group",k<v)),d.msg(`The pattern starts again after every ${v} boards. The first ${v} are marked.`)}}s(),h.querySelector(".gapb").replaceWith(yn(Et(m),"plank")),d.msg(""),c++,c===l.length?(f.hidden=!0,d.win("No more gaps.")):(f.querySelectorAll("button").forEach(v=>v.disabled=!0),setTimeout(y,650))},y=()=>{h.textContent="",f.textContent="";let m=l[c];for(let p of m)h.append(/[a-c]/.test(p)?de("span","gapb","?"):yn(Et(p),"plank"));[...new Set(m.toUpperCase())].sort().forEach(p=>{let w=as("patch",Et(p));w.setAttribute("aria-label",`Board ${p}`),w.onclick=()=>g(p,w),f.append(w)})};return y(),()=>c<l.length&&!f.querySelector(":disabled")&&g(l[c].match(/[a-c]/)[0].toUpperCase())})},part(o,r){let l=o.rounds[r];return e(o.title,o.note,(u,d)=>{let c=0,h,f=de("p","ask2"),g=de("div","two"),y=de("div","platter"),m=de("div","platter");y.append(de("b","","Here"),de("span","food")),m.append(de("b","","Next door"),de("span","food")),g.append(y,m),u.append(f,g);let p=()=>{let[v,E,k,S]=l[c];h=Array(E).fill(!1),f.textContent=`Give ${S}.`,t().speak?.(`Give ${S}.`),w()},w=()=>{let[v,E,k]=l[c];for(let S of[y,m])S.lastChild.textContent="";h.forEach((S,C)=>{let x=as("bit",Et(v));x.setAttribute("aria-label",S?"Take back":"Give"),x.onclick=()=>{s(),h[C]=!S,w(),b()},(S?m:y).lastChild.append(x)})},b=()=>{let[,v,E]=l[c],k=h.filter(Boolean).length;if(k!==E)return d.msg(k>E?"That is more than we said. Keep some here too.":"");g.querySelectorAll("button").forEach(S=>S.disabled=!0),c++,c===l.length?d.win("That is a proper share."):(d.msg("Just right. One more."),setTimeout(()=>{d.msg(""),p()},1100))};return p(),()=>{if(g.querySelector(":disabled"))return;let v=l[c][2],E=h.filter(Boolean).length,k=E>v?h.indexOf(!0):h.indexOf(!1);h[k]=!h[k],w(),b()}})},count(o,r){let l=o.rounds[r];return e(o.title,o.note,(u,d)=>{let c=0,h=0,f=de("div","poolr birds"),g=de("div","poolr floor"),y=de("div","row mid"),m=de("button","main","One more crumb"),p=de("button","quiet","Take one back"),w=de("button","quiet","That is enough");y.append(m,p,w),u.append(f,g,y);let b=()=>{f.textContent="",g.textContent="";for(let E=0;E<l[c];E++)f.append(yn(Et("bird"),"it"));for(let E=0;E<h;E++)g.append(yn(Et("crumb"),"it"));p.disabled=!h},v=()=>{if(h!==l[c])return i(),d.msg(h<l[c]?l[c]-h===1?"One bird is still looking at you.":"Some birds have no crumb yet.":"There are crumbs left over. Take one back.");if(c++,s(),c===l.length)return y.hidden=!0,d.win("One each. Listen to them!");d.msg("Just right. More birds are coming!"),h=0,setTimeout(()=>{d.msg(""),b()},900)};return m.onclick=()=>{h<12&&(s(),h++,b(),d.msg(""))},p.onclick=()=>{i(),h=Math.max(0,h-1),b(),d.msg("")},w.onclick=v,b(),()=>{if(!(c>=l.length)){if(h<l[c])h++;else if(h>l[c])h--;else return v();b()}}})},balance(o,r){let l=o.sets[r];return e(o.title,o.note,(u,d)=>{let c=wo(u),h=l.map(()=>0),f=de("div","weights");u.append(f);let g=w=>l.reduce((b,v,E)=>b+(h[E]===w?v[1]:0),0),y=()=>{for(let[w,b]of[[1,c.left],[2,c.right]])b(l.filter((v,E)=>h[E]===w).map(([v,E])=>["",E,Et(v)]));c.tilt(g(2)-g(1)),[...f.children].forEach((w,b)=>{w.lastChild.textContent=["here","left","right"][h[b]],w.setAttribute("aria-pressed",!!h[b])}),g(0)?d.msg(""):g(1)===g(2)?(f.querySelectorAll("button").forEach(w=>w.disabled=!0),d.win("Level. One basket each.")):d.msg(g(1)>g(2)?"The left basket is heavier.":"The right basket is heavier.")};l.forEach(([w],b)=>{let v=as("weight bag",Et(w),"here");v.setAttribute("aria-label",w),v.onclick=()=>{s(),h[b]=(h[b]+1)%3,y()},f.append(v)});let m=l.reduce((w,b)=>w+b[1],0)/2,p;for(let w=0;w<1<<l.length;w++)if(l.reduce((b,v,E)=>b+(w&1<<E?v[1]:0),0)===m){p=w;break}return y(),()=>{let w=l.findIndex((b,v)=>h[v]!==(p&1<<v?1:2));w>=0&&(h[w]=p&1<<w?1:2,y())}})},weigh(o,r){let l=o.sets[r],u="ABCDEF";return e(o.title,o.note,(d,c)=>{let h=wo(d),f=l.map(()=>0),g=de("div","weights"),y=de("div","answer"),m=[];d.append(g,y),y.append(de("span","","Load next:"));let p=Et("bag"),w=()=>{for(let[E,k]of[[1,h.left],[2,h.right]])k(l.map((S,C)=>[u[C],3,f[C]===E?p:0]).filter(S=>S[2]));let v=E=>l.reduce((k,S,C)=>k+(f[C]===E?S:0),0);h.tilt(v(2)-v(1)),[...g.children].forEach((E,k)=>{E.lastChild.textContent=`${u[k]}: ${["off","left","right"][f[k]]}`,E.setAttribute("aria-pressed",!!f[k])}),v(1)&&v(2)&&c.msg(v(1)===v(2)?"The same.":v(1)>v(2)?"The left side is heavier.":"The right side is heavier.")},b=(v,E)=>{let k=l.map((S,C)=>[S,C]).filter(([,S])=>!m.includes(S));if(l[v]!==Math.max(...k.map(S=>S[0])))return i(),Ds(E),c.msg("Something here is heavier. Try the scale.");s(),m.push(v),f[v]=0,E.disabled=!0,g.children[v].disabled=!0,w(),c.msg(""),m.length===l.length&&c.win("Loaded, and nothing squashed.")};return l.forEach((v,E)=>{let k=as("weight bag",p,"");k.onclick=()=>{s();let C=(f[E]+1)%3;f.forEach((x,M)=>{x===C&&C&&(f[M]=0)}),f[E]=C,w()},g.append(k);let S=de("button","pick small",u[E]);S.onclick=()=>b(E,S),y.append(S)}),w(),()=>{let v=l.map((E,k)=>[E,k]).filter(([,E])=>!m.includes(E)).sort((E,k)=>k[0]-E[0]);v.length&&b(v[0][1],y.querySelectorAll("button")[v[0][1]])}})},trips(o,r){let{cap:l,trips:u,w:d}=o.sets[r];return e(o.title,`${o.note} The bag holds ${l}.`,(c,h)=>{let f=d.map(()=>-1),g=0,y=de("div","plates"),m=de("div","weights");c.append(y,m);let p=E=>d.reduce((k,S,C)=>k+(f[C]===E?S:0),0),w=()=>{[...y.children].forEach((E,k)=>{E.setAttribute("aria-pressed",g===k);let S=E.querySelector(".food");S.textContent="",d.forEach((C,x)=>{if(f[x]===k){let M=de("i","bk",C);M.onclick=P=>{P.stopPropagation(),f[x]=-1,i(),w()},S.append(M)}}),E.firstChild.textContent=`Trip ${k+1}: ${p(k)} of ${l}`}),[...m.children].forEach((E,k)=>E.hidden=f[k]>=0),f.every(E=>E>=0)&&(y.querySelectorAll("button").forEach(E=>E.disabled=!0),h.win("Nobody's back hurts."))};for(let E=0;E<u;E++){let k=de("button","plate");k.append(de("b"),de("span","food")),k.onclick=()=>{g=E,s(),w()},y.append(k)}d.forEach((E,k)=>{let S=as("weight bag",Et("book"),String(E));S.setAttribute("aria-label",`Books weighing ${E}`),S.onclick=()=>{if(p(g)+E>l)return i(),Ds(S),h.msg("That makes the bag too heavy. Try another trip.");s(),f[k]=g,h.msg(""),w()},m.append(S)});let b=(E,k,S)=>{if(E===d.length)return S;for(let C=0;C<u;C++)if(k[C]+d[E]<=l){k[C]+=d[E];let x=b(E+1,k,[...S,C]);if(x)return x;k[C]-=d[E]}return null},v=b(0,Array(u).fill(0),[]);return w(),()=>{let E=f.findIndex((k,S)=>k>=0&&k!==v[S]);if(E>=0)f[E]=-1;else{let k=f.indexOf(-1);k>=0&&(f[k]=v[k],g=v[k])}w()}})},clues(o,r){let l=[3,4,6][r],u=Nv.slice(0,l),d=[["They wear green.",h=>h.g,"not in green"],["They walk with a stick.",h=>h.s,"not walking with a stick"],["They are not very tall.",h=>h.k,"too tall"]].slice(0,r+1),c=u.findIndex(h=>d.every(f=>f[1](h)));return e(o.title,o.note,(h,f)=>{let g=de("ol","cluel"),y=de("div","castr");h.append(g,y),d.forEach(p=>g.append(de("li","",p[0]))),t().speak?.(d.map(p=>p[0]).join(" "));let m=u.map((p,w)=>{let b=as("patch tall",Ba("cast"+w,p.look,.76));return b.setAttribute("aria-label",`Person ${w+1}`),b.onclick=()=>{if(w!==c)return i(),Ds(b),f.msg(`This one is ${d.find(v=>!v[1](p))[2]}.`);m.forEach(v=>v.disabled=!0),b.classList.add("got"),f.win("That is who dropped it.")},y.append(b),b});return()=>{let p=u.findIndex((w,b)=>b!==c&&!m[b].disabled);p>=0?(m[p].disabled=!0,f.msg(`Not this one: ${d.find(w=>!w[1](u[p]))[2]}.`)):m[c].click()}})},undo(o,r){let l=o.n[r],u=["#e0a43c","#c94f5d","#3f7fae","#7a5a8e","#d8bd8a","#2f8f86"],d=[20,100,62,145,2,122];return e(o.title,o.note,(c,h)=>{let f=de("div","knot");c.append(f),f.append(yn(Et("turtle"),"huge"));let g=l-1,y=Array.from({length:l},(p,w)=>{let b=de("button","ropeb");return b.style.transform=`translate(-50%,-50%) rotate(${d[w]}deg)`,b.style.background=`repeating-linear-gradient(100deg, ${u[w]} 0 10px, color-mix(in srgb, ${u[w]} 72%, #000) 10px 14px)`,b.setAttribute("aria-label",`Rope ${w+1}`),b.onclick=()=>m(w),f.append(b),b}),m=p=>{if(p!==g)return i(),h.msg("That one is still under another. Find the top one.");s(),y[p].remove(),g--,h.msg(""),g<0&&h.win("He is free.")};return()=>g>=0&&m(g)})},cross(o,r){let{who:l,cap:u}=Fv[r],d=l.map(c=>({id:c}));return e("Everybody over",`The boat takes ${u} at a time, and Captain Faris rows. Tap who goes, then tap Row.${r?" Some of them should not be left together.":" A child always stays with a grown-up."}`,(c,h)=>{let f=new Set(l),g=0,y=[],m=S=>tn[S]?Ba(S,tn[S]):Et(S),p=[de("div","shore"),de("div","boatr"),de("div","shore")],w=de("button","main","Row across"),b=de("div","sea");b.append(...p),c.append(b,w);let v={mother:"Mother",father:"Father",girl:"Little girl",boy:"Little boy",goat:"Goat",greens:"Basket of greens",cat:"Cat",cage:"Bird"},E=()=>{p.forEach(S=>S.textContent=""),b.dataset.side=g,l.forEach(S=>{let C=y.includes(S),x=f.has(S),M=as("rider",m(S));M.setAttribute("aria-label",v[S]),M.disabled=!C&&x!==(g===0),M.onclick=()=>{if(C)y=y.filter(P=>P!==S);else if(y.length<u)y.push(S);else return h.msg("The boat is full.");s(),h.msg(""),E()},p[C?1:x?0:2].append(M)}),w.textContent=g?y.length?"Row back":"Row back empty":"Row across",w.disabled=!g&&!y.length,f.size||(w.hidden=!0,b.querySelectorAll("button").forEach(S=>S.disabled=!0),h.win("Everybody is over, and nobody was left alone."))},k=()=>{let S=l.filter(x=>!y.includes(x)&&f.has(x)===(g===0)),C=Tf(S);if(C!==!0)return i(),h.msg(C);s(),y.forEach(x=>g?f.add(x):f.delete(x)),y=[],g=1-g,h.msg(""),E()};return w.onclick=k,E(),()=>{let S=Uv(d,u,Tf,{left:new Set(f),side:g});if(!S||!S.length)return;let C=S[0];if(y.length===C.length&&C.every(x=>y.includes(x)))return k();y=[...C],E(),h.msg(C.length?"Try these ones, then row.":"Row back empty.")}})},stream(o,r){return Qr(n).channels({...Hv[r],label:"Trees",title:"Turn the channels",note:"Tap a stone to turn it. Bring the stream to the trees.",done:"The water is running to the trees.",some:"groves have water"})},async search(o,r,l,u){let d=t(),c=["t","u","v","w","x"].slice(0,3+r),h=[1,3,2][r],f=["Only leaves.","A bird's nest. We leave that alone.","Somebody's lost button. Not today's problem.","A very surprised beetle."];await d.say("Zayd",["It went toward the big houses.","It went that way, I think. Or that way.","I heard it land in something."][r]);let g=0,y=0;for(c.forEach((m,p)=>{let[w,b]=l[m];d.add({id:"s"+p,x:w,z:b,name:"Something moved",act:"Look",y:1.2,mesh:rn("grass",1.5),solid:!1,use:async(v,E)=>{if(E.on=!1,p!==h)return d.say("Noor",f[y++%f.length]);E.mesh.visible=!1,g=1,d.carry(rn("cloth",.01)),d.kite(),d.chime(),d.burst(w,b,.8),await d.say("Noor","A red tail! There it is.")}})});!g;){let m=c.findIndex((w,b)=>d.get("s"+b).on);d.goal("Look for the red kite","s"+m);let p=y;if(await d.until(()=>g||y>p),d.dead())return!1}return c.forEach((m,p)=>d.remove("s"+p)),d.goal("Take the kite back to Zayd",u),d.back=0,await d.until(()=>d.back),d.carry(null),!0},async tracks(o,r,l,u){let d=t(),c=["t","u","v","w"].slice(0,2+r);await d.say("Hana","Her feet are small. Two toes, side by side.");let h=0;for(let m=0;m<c.length;m++){let[p,w]=l[c[m]];if(d.add({id:"tr"+m,x:p,z:w,name:"Footprints",act:"Look closely",y:.8,mesh:d.prints(),solid:!1,use:async(b,v)=>{if(m&&r)for(;await d.choose("Noor","Two trails. Which one is Biscuit's?",m%2?["Three thin lines, like a bird","Two toes, side by side"]:["Two toes, side by side","One long line, like a snake"])!==(m%2?1:0);)await d.say("Noor","Hana said two toes, side by side.");else await d.say("Noor","Two toes, side by side. She went this way.");v.on=!1,h=m+1}}),d.goal("Follow the little footprints","tr"+m),await d.until(()=>h>m),d.dead())return!1}let[f,g]=l.x,y=0;return d.add({id:"goat",x:f,z:g,name:"Biscuit",act:"Pick her up",y:1.2,mesh:rn("goat"),use:async(m,p)=>{d.chime(),d.remove("goat"),d.carry(rn("goat",.8)),y=1,await d.say("Noor","She was only looking at the flowers.")}}),d.goal("There she is!","goat"),await d.until(()=>y),d.dead()?!1:(c.forEach((m,p)=>d.remove("tr"+p)),d.goal("Carry Biscuit back to Hana",u),d.back=0,await d.until(()=>d.back),d.carry(null),!0)},async friend(){let o=t(),r=await o.choose("You","He is drawing in the dust with his shoe.",["Can I sit here too?","Why aren't you playing?"]);for(await o.say("Nabil",r?"They run too fast. My foot hurts.":"If you like. My foot hurts, and they are running.");await o.choose("Noor","Which game could everyone play?",["A race to the gate","Pebbles in a ring","Climbing the tree"])!==1;)await o.say("Nabil","You go. I'll watch."),await o.say("Noor","His foot hurts. Is there a game for sitting down?");return await o.choose("You","Everyone could sit in a circle and throw pebbles.",["We need one more player","Will you show us how?"]),await o.say("Nabil","I am actually very good at pebbles."),!0},async peace(){let o=t(),r=[["Aya","He grabbed my ball! He always does this!",["Omar is the bad one","You were not finished with it"],1,"I wasn't! I was still playing.","That makes her louder. Try saying how she feels."],["Omar","She never lets anyone have a turn!",["You wanted a turn too","You should not have grabbed it"],0,"I asked. Twice. Nobody heard me.","True, but he stops listening. Try saying how he feels."],["Noor","They are both looking at you now.",["Give the ball to me","Could you each say one kind thing?"],1,"","Then nobody plays. Is there another way?"]];for(let[l,u,d,c,h,f]of r){for(;await o.choose(l,u,d)!==c;)await o.say("Noor",f);h&&await o.say(l,h)}return await o.say("Omar","I should have waited. Sorry."),!0}}}var Vv=n=>{let e={};return{map:n.map((i,s)=>[...i].map((a,o)=>a==="@"||/[a-z]/.test(a)&&!"bfs".includes(a)?(e[a]=[o,s],i[o-1]===","||i[o+1]===","?",":"."):a).join("")),marks:e,start:e["@"]}},os=(...n)=>{let e=new Qe;return n.forEach(t=>e.add(t)),e},kf=(n,e,t)=>{let i=new Qe,s=Zn(Re[n].box());return s.position.set(-e,0,-t),i.add(s),i},If={ground:["#6f8f5c","#688856"],path:"#cbb07e",under:"#6a5240",rock:"#8a8290",leaf:"#4f8a50",trunk:"#6b4a30",wall:"#ead6ae",roof:"#2f8f86",water:"#4f9ec0",deep:"#2a5a7a",flower:["#f2c9d6","#ffe08a","#cfe0ff"],sky:["#101a44","#40508e"],fog:"#2c3866",amb:["#a8b8ea","#40364c",.95],moon:["#c0ccff",1],mist:"#2c3866",lampK:.45,stars:.8},Oa=(n,e,t)=>({...Vv(n),theme:{...If,...e},dress:t}),Cf=(n,e,t)=>{let i=os(H(0,.4,0,1.7,.8,.8,"#8a5f38"),H(0,.84,0,1.85,.08,.95,"#a8784a"));for(let s of[-.85,.85])i.add(H(s,.95,-.35,.09,1.9,.09,"#6b4a2c"));for(let s=0;s<6;s++){let a=H(-.83+s*.333,1.95,.02,.34,.07,1.25,s%2?n:e);a.rotation.x=.22,i.add(a)}return t.forEach((s,a)=>i.add(H(-.6+a*.4,.98,a%2*.2-.05,.28,.2,.28,s))),i},Wv=()=>os(H(0,.5,0,1.5,1,1.1,"#b5653a"),H(0,1.1,0,1.1,.3,.8,"#a0552e"),H(0,1.6,-.2,.36,.9,.36,"#8a4526"),H(0,.45,.56,.64,.56,.04,"#2c1a18"),H(0,.32,.59,.44,.28,.03,"#ff9a3c",1)),Rf=(n="#7a4f2c")=>os(H(0,.05,0,1.9,.3,.95,n),H(-1.02,.2,0,.3,.4,.66,"#8a5c34"),H(1.02,.2,0,.3,.4,.66,"#8a5c34"),H(0,.27,.46,1.9,.2,.1,"#a8784a"),H(0,.27,-.46,1.9,.2,.1,"#a8784a"),H(0,.24,0,.3,.08,.9,"#a8784a")),Gv=()=>{let n=Rf("#2f6f9a");n.add(H(0,1.2,0,.1,2.2,.1,"#6b4728"));for(let e=0;e<5;e++)n.add(H(.35-e*.02,.75+e*.32,.02,1.1-e*.2,.31,.05,"#fff3d8"));return n},qv=()=>{let n=new Qe;for(let e=0;e<6;e++)n.add(H(0,.3+e*.6,0,1.2-e*.1,.6,1.2-e*.1,e%2?"#c94f5d":"#fff3d8"));return n.add(H(0,3.95,0,.9,.14,.9,"#6b4728"),H(0,4.25,0,.5,.5,.5,"#ffe3a0",1),H(0,4.6,0,.8,.2,.8,"#2f8f86"),H(0,4.78,0,.4,.2,.4,"#2f8f86")),n},Yv=()=>os(H(0,.14,0,.26,.26,.26,"#c94f5d")),rl=[Oa(["  HHHH..HHHHH..HHHH..HHHH   ","  HHHH..HHHHH..HHHH..HHHH T "," ..cj.t..dk.....el...x.gm.. "," ,,,,,,,,,,,,,,,,,,,,,,,,,, "," ..v.,.f..,..y...,...f..,.. ","@,,,,,,,,,,,,,,,,,,,,,,,,,,q"," ..f.,...,..w...,....,..f.. "," ..hn....b.....ip....u...b. ","  .b...f.....f....b....f..  "],{wall:"#ecdcb8",roof:"#2f7fa0"},(n,e)=>{n.put(kf("spring",.5,.5),25,4),n.solid(25,4);let t=rn("well",1.3);n.put(t,e.y[0],e.y[1]),n.solid(e.y[0],e.y[1]),n.put(rn("cat"),7,2,0,.6),n.solid(7,2)}),Oa(["  HHHHH..KKKK..HHHHH..HHH   ","  HHHHH..KKKK..HHHHH..HHH   "," ...y.......z......r....... "," ..cj......,dk..,....el.... "," ,,,,,,,,,,,,,,,,,,,,,,,,,, ","@,,,,,,,,,,,,,,,,,,,,,,,,,,q"," ....,......,...,....,.f... "," ...gm...t...hn......ip..T. ","  ...f.........f.....f....  "],{ground:["#b49a76","#ac926e"],path:"#d8bd8c",wall:"#e8cfa0",roof:"#b5573f"},(n,e)=>{n.put(Wv(),e.y[0],e.y[1]-.1),n.put(Cf("#c94f5d","#fff3d8",["#e3b36a","#d09a52","#e3b36a","#d09a52"]),e.z[0],e.z[1]),n.put(Cf("#2f8f86","#fff3d8",["#e0a43c","#c8553d","#7aa850","#e0a43c"]),e.r[0],e.r[1]);for(let t of["y","z","r"])for(let i=-1;i<=1;i++)n.solid(e[t][0]+i,e[t][1])}),Oa([" T.T..T.T.T..T..T.T..T.T.T. "," ..T.....T......T....T..... "," ..cj...T..dk..~~.T.el...x. "," ....,......,..~~....,..... "," T..f.....t....~~..f....F.. ","@,,,,,,,,,,,,,==,,,,,,,,,,,q"," ....,..v...,..~~....,...F. "," .gm......u....~~hn....ip.. ","  .b..f..b..w..~~...f..b..  "],{ground:["#7f9c58","#789552"],leaf:"#6a9a48",path:"#c8ab74",roof:"#8a6a3a"},n=>{for(let[e,t]of[[6,3],[9,7],[21,4]])n.put(rn("goat"),e,t,0,e),n.solid(e,t);n.put(kf("goldtree",1,1),26,7.6)}),Oa([" HHH.HHHH.HHH..~~~~~~~~~~~~~"," HHH.HHHH.HHH..~~~~~~~~~~~~~"," ..cj....dk....==~~~~~~~~~~~"," ,,,,,,,,,,,,,,==~~~~~~~~~~~"," ...,....,...,..el..~~~~~~~ ","@,,,,,,,,,,,,,,,,,,,,,,,,,,q"," ...,......,....,.....,.... "," .gm..f....hn..s....s.ip..s ","  ..s....s..~~~~~~..~~~..   "],{ground:["#d8c290","#d0ba88"],path:"#e4cf9e",wall:"#f0e4cc",roof:"#2f6f9a",rock:"#a89a90"},n=>{n.put(Gv(),19.4,2.2,-.25,.3),n.put(Rf(),17.3,.6,-.25,1.2),n.put(qv(),24,1.4,-.3),n.put(rn("bird"),13,3,0,1),n.anim.push(e=>{})}),Oa(["    KKKKKKKKK   HHHH   T.T  ","  T.KKKKKKKKK..FHHHHF.T...  "," ....cj......y...dk...el... "," ,,,,,,,,,,,,,,,,,,,,,,,,,, "," .f..,......f...,....,..f.. ","@,,,,,,,,,,,,,,,,,,,,,,,,,,q"," ....,.....,.....,......,.. "," ...gm....hn..b....f..ip.T. ","   ..f....f......f.......   "],{ground:["#8fa86a","#88a164"],path:"#dcc594",wall:"#f2e6cc",roof:"#3f9a90"},(n,e)=>{let t=rn("bell",1.1),i=os(H(-.6,1,0,.14,2,.14,"#6b4728"),H(.6,1,0,.14,2,.14,"#6b4728"),H(0,2,0,1.5,.14,.2,"#6b4728"));t.position.y=.95,i.add(t),n.put(i,e.y[0],e.y[1]),n.solid(e.y[0],e.y[1]),[[14,6,"girl"],[15,6,"boy"],[14,7,"boy"],[16,7,"girl"]].forEach(([a,o,r],l)=>{n.put(Xt({...tn[r],robe:["#e6a24a","#3f7fae","#c94f5d","#5b8a6a"][l]}),a,o,0,l*1.6),n.solid(a,o)}),n.put(Yv(),15,6.6)})],Pf={zayd:{robe:"#c8773a",hat:"kufi",hatC:"#f2e6cc",skin:"#8a5a38",size:.7}},Ns={"water-for-grandmother":{...tn.gran},"the-lost-kite":Pf.zayd,"the-broken-bench":{robe:"#6d7a4a",hat:"kufi",hatC:"#e8d8b8",skin:"#7d4d2d",beard:"#3a2a20",belt:"#8a5f38"},"dates-at-the-well":{robe:"#2d5f8a",hat:"turban",hatC:"#f2e6cc",skin:"#8a5a38",beard:"#d8d4cc",staff:!0},"a-safe-path":{robe:"#a8648a",hat:"hijab",hatC:"#fbe3c0",skin:"#a56c42"},"the-thirsty-cat":()=>{let n=rn("cat",1.15),e=rn("bowl",.7);return e.position.set(.1,0,.62),n.add(e),n},"bread-before-sunset":{robe:"#c94f5d",hat:"hijab",hatC:"#fff3d8",skin:"#9c6640",belt:"#fff3d8",size:1.05},"the-missing-coin":()=>rn("coin",.9),"the-oven-door":{robe:"#f0e6d0",hat:"kufi",hatC:"#c94f5d",skin:"#a56c42",size:.86},"soup-for-everyone":{robe:"#c94f5d",hat:"hijab",hatC:"#fff3d8",skin:"#9c6640",belt:"#fff3d8",size:1.05},"after-the-market":{robe:"#6a5a3a",hat:"turban",hatC:"#d8c08a",skin:"#7d4d2d",beard:"#e6e2da"},"crumbs-for-the-birds":{robe:"#5b8a6a",hat:"hijab",hatC:"#f0d9a8",skin:"#c08a5e",size:.78},"the-heavy-basket":{robe:"#4a6aa0",hat:"turban",hatC:"#e8d8b8",skin:"#a87048",beard:"#5a4028"},"the-little-lost-goat":{robe:"#d0688a",hat:"hijab",hatC:"#f6ead0",skin:"#9c6640",size:.76},"mend-the-fence":{robe:"#7a5a8e",hat:"hijab",hatC:"#dfe8f4",skin:"#7d4d2d"},"half-for-the-neighbors":{robe:"#d08a3a",hat:"hijab",hatC:"#fff3d8",skin:"#c98f5f"},"let-the-stream-run":{robe:"#7d6a52",hat:"turban",hatC:"#efe6d2",skin:"#8a5a38",beard:"#eceae4",staff:!0,size:.94},"plant-a-tree":{robe:"#3f9a90",hat:"hijab",hatC:"#ffe08a",skin:"#a56c42",size:.62},"bags-for-a-traveler":{robe:"#5a6a8a",hat:"hijab",hatC:"#e6c27a",skin:"#6b4128",cloak:"#3a4a68"},"which-way-home":{...tn.boy,sad:!0},"patch-the-boat":{robe:"#2a3e5e",hat:"kufi",hatC:"#1e2c44",skin:"#8a5a38",beard:"#8a8580",belt:"#e0b45c"},"one-boat-two-families":()=>{let n=Xt(tn.mother),e=Xt(tn.girl),t=Xt(tn.father);return n.position.x=-.35,e.position.set(.05,0,.35),t.position.x=.45,os(n,e,t)},"clean-the-shore":{robe:"#2f8f86",hat:"hijab",hatC:"#fbe3c0",skin:"#a87048"},"the-stuck-turtle":()=>{let n=rn("turtle",1.1);for(let[e,t]of[[.4,"#e0a43c"],[2,"#c94f5d"],[1.2,"#d8bd8a"]]){let i=H(0,.5,0,1,.1,.12,t);i.rotation.y=e,n.add(i)}return n},"books-up-the-hill":{robe:"#2f5f7a",hat:"hijab",hatC:"#f1e8d6",skin:"#9c6640",belt:"#e0b45c"},"a-friend-on-the-wall":{...tn.boy,robe:"#6a7a9a",sad:!0},"the-quarrel":()=>{let n=Xt({...tn.girl,robe:"#c94f5d"}),e=Xt({...tn.boy,robe:"#3f7fae"});return n.position.x=-.3,e.position.x=.32,n.rotation.y=-.9,e.rotation.y=.9,os(n,e)},"enough-pencils":{...tn.girl,robe:"#8a7a3a",hatC:"#dfe8f4"},"after-the-rain":{robe:"#6d6a7a",hat:"kufi",hatC:"#e8d8b8",skin:"#6b4128",beard:"#4a4240"},"the-school-garden":{...tn.boy,robe:"#5f9a50"}},Lf=()=>os(...[[-.12,.2],[.12,.05],[-.12,-.15],[.12,-.3]].flatMap(([n,e])=>[H(n-.04,.05,e,.05,.03,.12,"#4a3a28"),H(n+.04,.05,e,.05,.03,.12,"#4a3a28")])),Df=()=>{let n=new Qe,e=Zn(Re.kite.box().slice(2));return e.scale.setScalar(.8),e.position.set(-.4,-1.5,-.4),n.add(e),n},Yc=Oa(["      KKKKKKKKKKK        ","   T..KKKKKKKKKKK..T     ","  ........................"," ....j...k....l...m......","  ..c..d..e..g..h..i....."," ......................  ","  ..n.....@.......p...   ","    ..f..........f..     "],{...If,ground:["#7f9a66","#789360"],wall:"#f2e6cc",roof:"#3f9a90",sky:["#0a1238","#3a3f86"],amb:["#b8b8ea","#4a3a50",.9],stars:1,lampK:.3},()=>{}),Xc=[["c",tn.gran,"Grandmother","You carried my water, and you didn't even spill it."],["d",Pf.zayd,"Zayd","You found my kite!"],["e",{robe:"#c94f5d",hat:"hijab",hatC:"#fff3d8",skin:"#9c6640",belt:"#fff3d8",size:1.05},"Khala Salma","You brought bread to every door. I still baked too much."],["g",{robe:"#d0688a",hat:"hijab",hatC:"#f6ead0",skin:"#9c6640",size:.76},"Hana","You brought Biscuit home. She ate your sleeve. Sorry."],["h",{robe:"#2a3e5e",hat:"kufi",hatC:"#1e2c44",skin:"#8a5a38",beard:"#8a8580",belt:"#e0b45c"},"Captain Faris","Dry feet. All year."],["i",{robe:"#2f5f7a",hat:"hijab",hatC:"#f1e8d6",skin:"#9c6640",belt:"#e0b45c"},"Ustadha Rania","Which one was the hardest? You don't have to answer."]];var Uf=2500,$c=16,ll=12,Zt=(n,e,t)=>n+40+(t+40)*81+(e+12)*6561,Ff=(()=>{let n=[];return e=>{if(!n[e]){let[,t]=Ps[e-1],i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");t(s,(u,d,c,h,f)=>{s.fillStyle=u,s.fillRect(d,c,h,f)},(u,d,c,h,f)=>{s.fillStyle=f,s.beginPath();for(let g=0;g<h*2;g++){let y=g*Math.PI/h-Math.PI/2,m=g%2?c*.46:c;s.lineTo(u+Math.cos(y)*m,d+Math.sin(y)*m)}s.fill()},(u,d,c,h)=>{s.fillStyle=h,s.beginPath(),s.arc(u,d,c,0,7),s.fill()});let l=new Sa(i);l.colorSpace=un,l.anisotropy=4,n[e]={t:l,url:i.toDataURL()}}return n[e]}})(),Zc=n=>Ff(n).url,Ot=(n,e)=>{let[t,i,s]=Re[n].size;return e%2?[s,i,t]:[t,i,s]},Xv=(n,e)=>Math.max(0,Math.ceil((Math.max(Math.abs(n+.5),Math.abs(e+.5))+.5-8)/2)),hl=class{constructor(e){this.r=e,this.scene=new Ki,this.cam=new Wt(36,1,.3,160),this.scene.fog=new _a("#f3dcae",34,105),this.hemi=new Ji("#fff3d6","#8f9a6a",1.75),this.sun=new ji("#ffdf9e",2.1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-.0015,this.sun.shadow.normalBias=.03;let t=this.sun.shadow.camera;t.left=t.bottom=-24,t.right=t.top=24,t.far=90,this.scene.add(this.hemi,this.sun,this.sun.target),this.pool=Array.from({length:3},()=>{let i=new Cs("#ffbe66",0,7,1.5);return this.scene.add(i),i}),this.mats={solid:new Mn({color:"#fff"}),glow:new Pn({color:"#fff",fog:!1}),glass:new Mn({color:"#fff",transparent:!0,opacity:.42,depthWrite:!1}),water:new Mn({color:"#fff",transparent:!0,opacity:.9,emissive:"#2a5a6a",emissiveIntensity:.2})},this.world=new Qe,this.ground=new Qe,this.scene.add(this.world,this.ground),this.chunks=new Map,this.dirty=new Set,this.pieces=new Map,this.uid=1,this.undo=[],this.focus=new D(0,0,1),this.want=this.focus.clone(),this.yaw=this.yawTo=.55,this.pitch=.72,this.dist=this.distTo=21,this.t=0,this.mode="build",this.half=8,this.flowers=0,this.raise=0}resize(e,t){this.w=e,this.h=t,this.cam.aspect=e/t,this.cam.fov=e/t<.8?48:36,this.cam.updateProjectionMatrix()}base(e,t){return-Xv(e,t)}inside(e,t){let i=this.half;return e>=-i&&e<i&&t>=-i&&t<i}load(e,t,i=0){for(let s of this.chunks.values())this.drop(s);this.chunks.clear(),this.pieces.clear(),this.solid=new Map,this.flat=new Map,this.undo=[],this.half=t,this.flowers=i,this.land();for(let[s,a,o,r,l,u]of e)Re[s]&&this.put({id:s,x:a,y:o,z:r,t:l||0,p:u||0});this.flush()}save(){return[...this.pieces.values()].map(e=>e.p?[e.id,e.x,e.y,e.z,e.t,e.p]:e.t?[e.id,e.x,e.y,e.z,e.t]:[e.id,e.x,e.y,e.z])}land(){this.ground.traverse(h=>h.isInstancedMesh&&h.dispose()),this.ground.clear();let e=[],t=this.half,i=(h,f)=>{let g=Math.sin(h*127.1+f*311.7)*43758.5;return g-Math.floor(g)},s=(h,f,g,y,m,p,w,b=.05)=>e.push([h,f,g,y,m,p,new Le(w).multiplyScalar(1+(i(h,g)-.5)*2*b)]);for(let h=-t;h<t;h++)for(let f=-t;f<t;f++){let g=this.base(h,f),y=i(h+3,f+7);s(h+.5,g-.7,f+.5,1,1.4,1,(h+f)%2?"#9dbb62":"#94b45c"),(h===-t||h===t-1||f===-t||f===t-1)&&(s(h+.5,g-1.42,f+.5,.99,1.1,.99,"#b08a5a",.1),y>.3&&s(h+.5,g-2.4,f+.5,.9,1.1,.9,"#97734a",.12),y>.62&&s(h+.5,g-3.3,f+.5,.7,1,.7,"#82613e",.12))}let a=this.base(0,t-1),o=t;for(let h=-3;h<3;h++)for(let f=0;f<3;f++)s(h+.5,a-.5,o+f+.5,1,1,1,Math.abs(h+.5)<1?"#e2cc9c":"#9dbb62"),s(h+.5,a-1.5,o+f+.5,.94,1,.94,"#a8814f",.1);this.inst(e,this.mats.solid,this.ground,!0);let r=this.gateM=Zn(Re.greatgate.box());r.position.set(-2,a,o+.9),this.ground.add(r),this.gate={x:0,y:a,z:o+1.4};for(let h=0;h<Math.min(18,this.flowers);h++){let f=Zn(Re.flowers.box().slice(2+h%5*2,4+h%5*2)),g=h%2?1:-1;f.position.set(g*(2.1+h%3*.24)-.5,a-.24,o+.3+Math.floor(h/6)*.8-.2),this.ground.add(f)}let l=[],u=(...h)=>l.push([...h.slice(0,6),new Le(h[6])]);for(let h=0;h<9;h++){let f=h*.7+.3,g=t+20+i(h,2)*18,y=Math.cos(f)*g,m=Math.sin(f)*g,p=-6+i(h,5)*7,w=4+i(h,9)*4;u(y,p,m,w,1.4,w*.8,"#a9bd74"),u(y,p-1.6,m,w*.7,2.2,w*.56,"#a5834f"),u(y,p+1.6,m,.5,2,.5,"#d9a93a"),u(y,p+3,m,2.6,1.4,2.6,"#86a95a"),u(y,p+4,m,1.6,.9,1.6,"#93b664"),h%3===0&&(u(y+w*.3,p+1.5,m+1,1.4,1.8,1.4,"#efe6d2"),u(y+w*.3,p+2.7,m+1,1.7,.7,1.2,"#f7efdf"),u(y+w*.3,p+2.7,m+1,1.2,.7,1.7,"#f7efdf"))}this.inst(l,this.mats.solid,this.ground,!1);let d=60,c=new Float32Array(d*3);for(let h=0;h<d;h++)c[h*3]=(i(h,1)-.5)*t*2.6,c[h*3+1]=.4+i(h,2)*6,c[h*3+2]=(i(h,3)-.5)*t*2.6;this.motes=new Ta(new an().setAttribute("position",new qt(c,3)),new As({color:"#fff2c4",size:.09,transparent:!0,opacity:.8,depthWrite:!1})),this.ground.add(this.motes)}inst(e,t,i,s,a=ol){if(!e.length)return null;let o=new Ma(a,t,e.length),r=new It;return r.rotation.order="YXZ",e.forEach((l,u)=>{r.position.set(l[0],l[1],l[2]),r.rotation.set(l[7]||0,l[8]||0,l[9]||0),r.scale.set(l[3],l[4],l[5]),r.updateMatrix(),o.setMatrixAt(u,r.matrix),o.setColorAt(u,l[6])}),o.castShadow=s,o.receiveShadow=!0,o.frustumCulled=!1,i.add(o),o}cells(e){let[t,i,s]=Ot(e.id,e.t),a=[];for(let o=0;o<i;o++)for(let r=0;r<s;r++)for(let l=0;l<t;l++)a.push([e.x+l,e.y+o,e.z+r]);return a}put(e){e.u=this.uid++,this.pieces.set(e.u,e);let t=Re[e.id].flat?this.flat:this.solid;for(let i of this.cells(e))t.set(Zt(...i),e);return this.mark(e),e}take(e){this.pieces.delete(e.u);let t=Re[e.id].flat?this.flat:this.solid;for(let i of this.cells(e))t.get(Zt(...i))===e&&t.delete(Zt(...i));this.mark(e)}mark(e){this.dirty.add(`${Math.floor(e.x/ll)},${Math.floor(e.z/ll)}`)}drop(e){for(let t of e)this.world.remove(t),t.dispose()}flush(){if(!this.dirty.size)return;let e={};for(let t of this.pieces.values()){let i=`${Math.floor(t.x/ll)},${Math.floor(t.z/ll)}`;this.dirty.has(i)&&(e[i]||=[]).push(t)}for(let t of this.dirty){this.chunks.has(t)&&this.drop(this.chunks.get(t));let i=[];e[t]&&this.build(e[t],i),i.length?this.chunks.set(t,i):this.chunks.delete(t)}this.dirty.clear(),this.lamps=[...this.pieces.values()].filter(t=>Re[t.id].light).map(t=>{let[i,s,a]=Ot(t.id,t.t);return new D(t.x+i/2,t.y+s*.75,t.z+a/2)})}build(e,t){let i={solid:[],glow:[],glass:[],water:[]};for(let a of e)this.boxes(a,i);let s=this.pieces.size>500?Wc:ol;for(let a in i){let o=this.mats[a];o||(o=this.mats[a]=new Mn({color:"#fff",map:Ff(+a.slice(1)).t}));let r=this.inst(i[a],o,this.world,a!=="glow"&&a!=="water"&&a!=="glass",a[0]==="p"?Wc:s);r&&t.push(r)}}boxes(e,t){let i=Re[e.id],[s,,a]=i.size,[o,,r]=Ot(e.id,e.t),l=-e.t*Math.PI/2,u=Math.cos(l),d=Math.sin(l);for(let[c,h,f,g,y,m,p,w]of i.box()){let b=Gc(w),v=c-s/2,E=f-a/2,k=e.p&&b.s,S=b.g?"glow":b.a?"glass":b.w?"water":k?"p"+e.p:"solid";(t[S]||=[]).push([e.x+o/2+v*u+E*d,e.y+h,e.z+r/2-v*d+E*u,g,y,m,k?new Le("#fff"):this.col(p),b.rx||0,(b.ry||0)+l,b.rz||0])}}col(e){return(this.cc||={})[e]||(this.cc[e]=new Le(e))}spot(e,t,i,s){let a=Re[e],[o,r,l]=Ot(e,t),u=i.x-Math.floor((o-1)/2),d=i.z-Math.floor((l-1)/2),c=this.half;u=Math.max(-c,Math.min(c-o,u)),d=Math.max(-c,Math.min(c-l,d));let h=i.y;for(let g=0;g<o;g++)for(let y=0;y<l;y++)h=Math.max(h,this.base(u+g,d+y));(a.duck||e==="floating")&&(h=Math.max(h,i.y));let f=g=>{for(let y=0;y<r;y++)for(let m=0;m<o;m++)for(let p=0;p<l;p++){let w=(a.flat?this.flat:this.solid).get(Zt(u+m,g+y,d+p));if(w&&w!==s&&!(a.flat&&Ot(w.id,w.t)[0]*Ot(w.id,w.t)[2]<=o*l))return!1;if(a.flat){let b=this.solid.get(Zt(u+m,g,d+p));if(b&&b!==s&&!Re[b.id].walk&&!Re[b.id].over&&!Re[b.id].small&&!Re[b.id].seat&&!Re[b.id].light)return!1}}return!0};for(;!f(h)&&h<$c;)h++;return h+r>$c?null:{x:u,y:h,z:d}}act(e,t,i=!0){t.forEach(s=>this.take(s)),e.forEach(s=>this.put(s)),i&&(this.undo.push({add:e,del:t}),this.undo.length>50&&this.undo.shift()),this.flush()}place(e,t,i,s,a){let o=this.spot(e,t,s);if(!o)return null;let r=[{id:e,...o,t,p:i}],l=new Set,u=d=>{if(Re[d.id].flat)for(let c of this.cells(d)){let h=this.flat.get(Zt(...c));h&&l.add(h)}};if(u(r[0]),a){let[d]=Ot(e,t),c={x:-o.x-d,y:o.y,z:o.z};if(c.x!==o.x){let h=(4-t)%4,f={id:e,...c,t:Ot(e,h)[0]===d?h:t,p:i};this.cells(f).some(g=>(Re[e].flat?this.flat:this.solid).get(Zt(...g))&&!Re[e].flat)||(u(f),r.push(f))}}return this.act(r,[...l]),r}back(){let e=this.undo.pop();return e?(e.add.forEach(t=>this.take(t)),e.del.forEach(t=>this.put(t)),this.flush(),!0):!1}ray(e,t){let i=this.rc||=new Ea;return i.setFromCamera(new ze(e/this.w*2-1,1-t/this.h*2),this.cam),i.ray}hit(e,t,i){let{origin:s,direction:a}=this.ray(e,t),o=this.half+.001,r=[-o,-8,-o],l=[o,$c+1,o],u=[s.x,s.y,s.z],d=[a.x,a.y,a.z].map(b=>Math.abs(b)<1e-9?1e-9:b),c=0,h=1e9,f=1;for(let b=0;b<3;b++){let v=(r[b]-u[b])/d[b],E=(l[b]-u[b])/d[b];v>E&&([v,E]=[E,v]),v>c&&(c=v,f=b),h=Math.min(h,E)}if(c>h)return null;let g=u.map((b,v)=>b+d[v]*(c+1e-4)),y=g.map(Math.floor),m=d.map(Math.sign),p=y.map((b,v)=>(b+(m[v]>0?1:0)-u[v])/d[v]),w=d.map(b=>Math.abs(1/b));for(let b=0;b<220;b++){let[v,E,k]=y;if(!this.inside(v,k)||E<-8){if(E<-8)return null}else{let C=this.solid.get(Zt(v,E,k));if(C&&C!==i){let M=[0,0,0];return M[f]=-m[f],{piece:C,cell:[v,E,k],x:v+M[0],y:Math.max(E+M[1],this.base(Math.max(-this.half,Math.min(this.half-1,v+M[0])),Math.max(-this.half,Math.min(this.half-1,k+M[2])))),z:k+M[2],top:M[1]>0}}if(E<this.base(v,k))return{piece:this.flat.get(Zt(v,E+1,k))||null,x:v,y:this.base(v,k),z:k,ground:1,top:!0};let x=this.flat.get(Zt(v,E,k));if(x&&x!==i&&this.base(v,k)<E){let M=u[1]+d[1]*p[1],P=p[1];if(m[1]<0&&P<=Math.min(p[0],p[2]))return{piece:x,x:v,y:E,z:k,top:!0,flat:1}}}let S=p[0]<p[1]?p[0]<p[2]?0:2:p[1]<p[2]?1:2;if(y[S]+=m[S],f=S,p[S]>h+1)return null;p[S]+=w[S]}return null}hold(e,t=0){if(this.ghost&&(this.scene.remove(this.ghost),this.ghost=null),!e)return;let[i,,s]=Re[e].size,a=new Qe,o=Zn(Re[e].box(),!0);o.position.set(-i/2,0,-s/2),a.add(o),a.visible=!1,a.rotation.y=-t*Math.PI/2,this.ghost=a,this.gid=e,this.gt=t,this.scene.add(a)}aim(e,t){if(!this.ghost)return null;let i=e&&this.spot(this.gid,this.gt,e,t);if(this.ghost.visible=!!i,i){let[s,,a]=Ot(this.gid,this.gt);this.ghost.position.set(i.x+s/2,i.y+.02,i.z+a/2)}return i}pick(e){if(this.box&&(this.scene.remove(this.box),this.box=null),this.sel=e||null,!e)return;let[t,i,s]=Ot(e.id,e.t),a=Re[e.id].flat?.2:i;this.box=new Vr(new Wr(new _n(t+.08,a+.08,s+.08)),new fo({color:"#b5402f"})),this.box.position.set(e.x+t/2,e.y+a/2,e.z+s/2),this.scene.add(this.box)}can(e,t,i){if(e===void 0)return null;let s=i>=this.half&&i<this.half+3&&e>=-1&&e<1;if(!s&&!this.inside(e,i))return null;let a=s?this.gate.y:this.base(e,i);if(t<a)return null;let o=this.solid.get(Zt(e,t,i)),r=this.solid.get(Zt(e,t+1,i)),l=c=>!c||Re[c.id].walk||Re[c.id].small||Re[c.id].id==="floating";if(o&&Re[o.id].over)return l(r)?.66:null;if(!l(o)||!l(r))return null;let u=this.solid.get(Zt(e,t-1,i));if(t!==a&&!(u&&!Re[u.id].walk)&&!(u&&u.id==="upper"&&t-u.y===2))return null;let d=this.flat.get(Zt(e,t,i));return d&&Re[d.id].water&&!Re[d.id].flow&&!(o&&Re[o.id].over)?null:0}route(e,t){let i=c=>Zt(c[0],c[1],c[2]),s=[Math.floor(e.x),Math.round(e.y),Math.floor(e.z)],a=[s],o=new Map([[i(s),null]]),r=s,l=1e9,u=0;for(;a.length&&u++<9e3;){let c=a.shift(),h=Math.hypot(c[0]-t.x,c[2]-t.z)+Math.abs(c[1]-t.y)*1.5;if(h<l&&(l=h,r=c),h<.1)break;for(let[f,g]of[[1,0],[-1,0],[0,1],[0,-1]])for(let y of[0,1,-1,-2]){let m=[c[0]+f,c[1]+y,c[2]+g];if(!o.has(i(m))&&this.can(...m)!==null){o.set(i(m),c),a.push(m);break}}}let d=[];for(let c=r;c;c=o.get(i(c)))d.unshift(c);return d.shift(),d}enter(){this.mode="walk",this.hero||(this.hero=Xt({robe:"#1f9e94",trim:"#e0b45c",hat:"hood",hatC:"#167a72",skin:"#a56c42",belt:"#7a5230",cloak:"#145f59"}),this.scene.add(this.hero)),this.hero.visible=!0,this.hero.userData.in||(this.hero.userData.in=1,this.home()),this.path=[],this.keep={d:this.distTo,p:this.pitch},this.distTo=10,this.pitch=.5}home(){this.hero.position.set(this.gate.x+0,this.gate.y,this.gate.z+.6),this.hero.position.x=.5,this.hero.position.z=this.half+1.5,this.hero.rotation.y=Math.PI,this.path=[]}leave(){this.mode="build",this.hero&&(this.hero.visible=!1),this.keep&&(this.distTo=this.keep.d,this.pitch=this.keep.p,this.keep=null),this.branch&&(this.branch.visible=!1)}go(e,t){let i=this.hit(e,t);i&&(this.path=this.route(this.hero.position,{x:Math.max(-this.half,Math.min(this.half-1,i.x)),y:i.y,z:i.z}))}walk(e,t){let i=this.hero,s=i.position,a=null,o=3.4*e;if(t.x||t.z){this.path=[];let c=this.yaw,h=t.x*Math.cos(c)+t.z*Math.sin(c),f=-t.x*Math.sin(c)+t.z*Math.cos(c),g=Math.hypot(h,f),y=s.x+h/g*o,m=s.z+f/g*o,p=Math.round(s.y);for(let[w,b]of[[y,m],[y,s.z],[s.x,m]]){let v=!1;for(let E of[0,1,-1,-2])if(this.can(Math.floor(w),p+E,Math.floor(b))!==null){s.x=w,s.z=b,this.stand=p+E,v=!0;break}if(v)break}a=[h,f]}else if(this.path.length){let c=this.path[0],h=c[0]+.5,f=c[2]+.5,g=Math.hypot(h-s.x,f-s.z);this.stand=c[1],g<=o?(s.x=h,s.z=f,this.path.shift()):(s.x+=(h-s.x)/g*o,s.z+=(f-s.z)/g*o),a=g>.01?[h-s.x,f-s.z]:null}let r=(this.stand??s.y)+(this.can(Math.floor(s.x),this.stand??Math.round(s.y),Math.floor(s.z))||0);if(s.y+=(r-s.y)*Math.min(1,e*10),a){let c=Math.atan2(a[0],a[1])-i.rotation.y;c=Math.atan2(Math.sin(c),Math.cos(c)),i.rotation.y+=c*Math.min(1,e*11)}yo(i,e,a?1:0),this.want.set(s.x,s.y+.6,s.z);let l=null,u=2.4;for(let c of this.trees()){let[h,,f]=Ot(c.id,c.t),g=Math.hypot(c.x+h/2-s.x,c.z+f/2-s.z);g<u&&(u=g,l=c)}this.branch||(this.branch=Zn([[.5,0,0,1,.07,.07,"#8a6038"],[.75,-.02,.1,.3,.14,.24,"#6fa058"],[.95,-.02,-.08,.28,.14,.24,"#5f9a50"],[.8,-.18,.06,.16,.18,.16,"#ee8a3a"],[1,-.18,-.04,.16,.18,.16,"#ee8a3a"]]),this.branch.userData.k=0,this.scene.add(this.branch));let d=this.branch;if(d.userData.k+=((l?1:0)-d.userData.k)*Math.min(1,e*2.6),d.visible=d.userData.k>.03,l){let[c,h,f]=Ot(l.id,l.t);d.position.set(l.x+c/2,l.y+h*.5,l.z+f/2),d.userData.a=Math.atan2(-(s.z-d.position.z),s.x-d.position.x)}d.rotation.set(0,d.userData.a||0,-.15-d.userData.k*.35,"YXZ"),d.scale.setScalar(.6+d.userData.k*.6)}trees(){return this.tn!==this.pieces.size&&(this.tn=this.pieces.size,this.tl=[...this.pieces.values()].filter(e=>Re[e.id].tree)),this.tl}pan(e,t){let i=this.dist*Math.tan(this.cam.fov*Math.PI/360)*2/this.h,s=Math.cos(this.yaw),a=Math.sin(this.yaw),o=t/Math.sin(this.pitch);this.want.x-=(e*s+o*a)*i,this.want.z-=(-e*a+o*s)*i;let r=this.half;this.want.x=Math.max(-r,Math.min(r,this.want.x)),this.want.z=Math.max(-r,Math.min(r+2,this.want.z))}zoom(e){this.distTo=Math.max(7,Math.min(16+this.half*2.4,this.distTo*e))}spin(e){this.yawTo+=e*Math.PI/2}tick(e,t={}){this.t+=e,this.mode==="walk"&&this.walk(e,t),this.show&&(this.yawTo+=e*.09,this.yaw=this.yawTo);let i=Math.min(1,e*5);this.yaw+=(this.yawTo-this.yaw)*i,this.dist+=(this.distTo-this.dist)*i,this.focus.lerp(this.want,i),this.flush();let s=this.focus,a=this.dist*(this.w/this.h<.8?1.12:1),o=this.pitch;this.cam.position.set(s.x+Math.sin(this.yaw)*Math.cos(o)*a,s.y+Math.sin(o)*a,s.z+Math.cos(this.yaw)*Math.cos(o)*a),this.cam.lookAt(s.x,s.y+.6-this.raise,s.z),this.sun.position.set(s.x-9,s.y+29,s.z+10),this.sun.target.position.copy(s);let r=(this.lamps||[]).slice().sort((l,u)=>l.distanceToSquared(s)-u.distanceToSquared(s));this.pool.forEach((l,u)=>{l.intensity=r[u]?5:0,r[u]&&l.position.copy(r[u])}),this.mats.water.emissiveIntensity=.18+Math.sin(this.t*2.2)*.1,this.motes.position.y=Math.sin(this.t*.4)*.5,this.motes.rotation.y=this.t*.01,this.r.render(this.scene,this.cam)}},oi=(n,e,t)=>{let[i,,s]=Ot(n.id,n.t),[a,,o]=Ot(e.id,e.t);return Math.max(0,Math.max(n.x-(e.x+a),e.x-(n.x+i))+1,Math.max(n.z-(e.z+o),e.z-(n.z+s))+1)<=t},Nf=(n,e=1)=>{let t=0,i=new Set(n);for(;i.size;){let s=[i.values().next().value];i.delete(s[0]);let a=0;for(;s.length;){let o=s.pop();a++;for(let r of i)oi(o,r,e)&&Math.abs(o.y-r.y)<=1&&(i.delete(r),s.push(r))}t=Math.max(t,a)}return t},En=(n,e)=>[...n.pieces.values()].filter(t=>Re[t.id][e]),So=(n,...e)=>[...n.pieces.values()].filter(t=>e.includes(t.id)),$v=["block","tallwall","tower","silver","gold","clearwall","window","shutter","roundwindow","lattice","pane","colorglass","lowwall","column","doorway"],Ha=[["A place to sit in the shade","A tree, with 2 steps, walls or seats close by",n=>En(n,"tree").some(e=>En(n,"seat").filter(t=>oi(e,t,2)).length>=2||So(n,"couch","cushions").some(t=>oi(e,t,2)))],["A door with two lanterns","A doorway or an arch, with a light on each side",n=>En(n,"door").some(e=>En(n,"light").filter(t=>oi(e,t,2)).length>=2)],["Water that goes somewhere","5 pieces of stream, joined together",n=>Nf(En(n,"flow"))>=5],["A room with a roof","4 walls, a doorway, and a roof on top",n=>En(n,"door").some(e=>So(n,...$v).filter(t=>t!==e&&oi(e,t,4)).length>=4&&En(n,"roof").some(t=>t.y>e.y&&oi(e,t,4)))],["A bridge for the ducks","A bridge, water, and ducks close together",n=>En(n,"span").some(e=>En(n,"water").some(t=>oi(e,t,1))&&So(n,"ducks").some(t=>oi(e,t,5)))],["A garden of ten flowers","10 flower beds",n=>So(n,"flowers").length>=10],["A window full of color","6 pieces of colored glass, joined together",n=>{let e=So(n,"colorglass");return e.length>=6&&e.some(t=>e.filter(i=>oi(t,i,3)&&Math.abs(t.y-i.y)<=3).length>=6)}],["A tower to see the stars","Something 10 blocks high, with a top on it",n=>En(n,"top").some(e=>e.y-n.base(e.x,e.z)>=9&&n.solid.get(Zt(e.x,e.y-1,e.z)))],["A courtyard in the middle","An open space with walls on 4 sides",n=>{let e=n.half,t=(i,s,a)=>{let o=n.solid.get(Zt(i,s,a));return o&&!Re[o.id].tree&&!Re[o.id].small};for(let i=-e;i<e;i++)for(let s=-e;s<e;s++){let a=n.base(i,s);if(!(t(i,a,s)||t(i,a+2,s))&&[[1,0],[-1,0],[0,1],[0,-1]].every(([o,r])=>{for(let l=1;l<12;l++)if(t(i+o*l,a,s+r*l))return l>1;return!1}))return!0}return!1}],["A path of light","12 glowing stones, joined together",n=>Nf(En(n,"glowpath"))>=12],["A place for guests","A carpet with 2 rows of cushions around it",n=>En(n,"rug").some(e=>En(n,"cushion").filter(t=>oi(e,t,2)).length>=2)],["Two sides the same","At least 8 pieces that match across the middle line",n=>[...n.pieces.values()].filter(t=>{let[i]=Ot(t.id,t.t);return t.x+i<=0}).filter(t=>{let[i]=Ot(t.id,t.t);return[...n.pieces.values()].some(s=>s.id===t.id&&s.y===t.y&&s.z===t.z&&s.x===-t.x-i)}).length>=4]];function Kc(){let n=[],e=(t,i,s,a=0,o=0,r=0)=>n.push([t,i,r,s,a,o]);for(let t=-3;t<3;t++)for(let i=-7;i<-3;i++)e("floor",t,i,0,t+i&1?4:0);for(let t of[-2,1])for(let i of[-7,-4])e("column",t,i);e("pearldome",-2,-7,0,0,3);for(let t of[-1,0])e("clearwall",t,-7);e("couch",-2,-6,0),e("carpet",-2,-5,1),e("cups",1,-5),e("flowers",2,-7),e("flowers",-3,-7),e("spring",5,-7);for(let t=-6;t<1;t++)e("stream",5,t);e("bend",5,1,2);for(let t=3;t>-5;t--)e("stream",t+1,1,1);e("grandpool",-8,0,0),e("bridge",0,0,0),e("ducks",-6,2),e("lily",-8,5),e("fountain",5,4),e("goldtree",-7,-7),e("goldtree",6,-5),e("shadetree",-8,-4),e("pomegranate",3,3),e("palm",7,2),e("palm",-5,6),e("lamppost",-2,5),e("lamppost",2,5);for(let t=2;t<8;t++)e("glowpath",0,t);for(let t=-3;t<0;t++)e("glowpath",0,t);for(let[t,i]of[[-4,3],[-3,3],[2,6],[3,6],[4,-4],[4,-3],[-4,-3],[6,0],[7,5]])e("flowers",t,i);return e("cat",1,4),e("birds",4,-7),e("cushions",2,-2,0),e("lote",-4,-5),n}var Bf=`# English => Arabic, for the whole game.
# A native reader has not checked these yet. Change the right side only.
# ---- front page, map, menus ----
Lighting the lantern => نُشعل الفانوس
The game, seen from above => اللعبة من الأعلى
Your bag => حقيبتك
Hint => تلميح
Noor can help. Tap "Hint". => نور تستطيع أن تساعد. اضغط «تلميح».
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
Which puzzles would you like? => أي ألغاز تريد؟
This can be changed later, in Grown-ups. => يمكن تغيير هذا لاحقًا من قسم الكبار.
Easy => سهلة
Medium => متوسطة
Tricky => صعبة
The Night of Lanterns => ليلة الفوانيس
Front page => الصفحة الأولى
Build with it => ابنِ بها
Stay here => ابقَ هنا
Ideas => أفكار
Village => القرية
More => المزيد
Home => البيت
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
Open it with a grown-up => افتحه مع شخص كبير
# ---- grown-ups ----
For grown-ups => للكبار
Path of Light, for grown-ups => درب النور، للكبار
In the Village, a child helps thirty people. Each good deed gives two building pieces for My Garden, and nothing is ever bought, lost or timed. The garden is inspired by what the Quran and the Prophet ﷺ told us about Jannah. The game never says that it is Jannah, or that deeds buy a place there. => في القرية يساعد الطفل ثلاثين شخصًا. كل عمل طيب يعطي قطعتين للبناء في «حديقتي»، ولا شيء يُشترى أو يضيع أو يُقاس بالوقت. الحديقة مستوحاة مما أخبرنا به القرآن والنبي ﷺ عن الجنة. لا تقول اللعبة أبدًا إنها الجنة، ولا إن الأعمال تشتري مكانًا فيها.
Puzzles => الألغاز
Path of Light is open => درب النور مفتوح
A night journey. After each of its ten chapters, Noor tells about one stage of the Day of Judgment. => رحلة ليلية. بعد كل فصل من فصولها العشرة، تحكي نور عن مرحلة من مراحل يوم القيامة.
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
Meanings are in our own plain words, with the source beside each one. Found a mistake? Please tell us. No account, no ads and nothing to buy. Everything stays on this device, so clearing the browser's data erases it. => المعاني بكلماتنا البسيطة، وبجانب كل منها مصدره. لم يراجع العربية قارئ متمكن بعد. إن وجدتم خطأ فأخبرونا. لا حساب ولا إعلانات ولا شيء للشراء. كل شيء يبقى على هذا الجهاز، ومسح بيانات المتصفح يمحوه.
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
In plain words. Found a mistake? Please tell us. The Village and My Garden never mention the Fire or punishment. => بكلمات بسيطة. إن وجدتم خطأ فأخبرونا. القرية والحديقة لا تذكران النار ولا العذاب.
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
One small thing for real life after each good deed, with the source behind it. Cut the cards out, or keep the page on the fridge. Found a mistake? Please tell us. => شيء صغير للحياة الحقيقية بعد كل عمل طيب، ومعه مصدره. قصّوا البطاقات أو علّقوا الصفحة على الثلاجة. إن وجدتم خطأ فأخبرونا.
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
# ---- what each thing is, and why it goes there ----
Thorny branch => غصن شائك
Thorns can scratch little legs. Move it away. => الشوك قد يخدش الأرجل الصغيرة. أبعده.
Flower => زهرة
A flower hurts nobody. Leave it growing. => الزهرة لا تؤذي أحدًا. اتركها تنمو.
Big rock => صخرة كبيرة
Somebody could trip on that rock in the dark. => قد يتعثر أحدهم بهذه الصخرة في الظلام.
Broken glass => زجاج مكسور
Broken glass is sharp. It could cut a foot. => الزجاج المكسور حاد، وقد يجرح القدم.
The cat is only resting. She is no danger to anyone. => القطة ترتاح فقط، ولا خطر منها على أحد.
Old nails => مسامير قديمة
Nails are sharp. Somebody could step on them. => المسامير حادة، وقد يدوس عليها أحد.
Grass => عشب
Grass is soft to walk on. Leave it. => العشب ناعم للمشي. اتركه.
Rope => حبل
A rope can catch somebody's foot. => قد تعلق قدم أحدهم بالحبل.
Loaf of bread => رغيف خبز
This bread is still good. Somebody is hungry. => هذا الخبز ما زال جيدًا، وهناك من هو جائع.
Orange peel => قشر برتقال
We do not eat the peel, but the goats will. => نحن لا نأكل القشر، لكن الماعز تأكله.
Wooden crate => صندوق خشبي
Nobody can eat a crate! It can carry something tomorrow. => لا أحد يأكل الصندوق! يمكن أن نحمل فيه شيئًا غدًا.
Apple => تفاحة
This apple is still good to eat. => هذه التفاحة ما زالت صالحة للأكل.
Leaves => أوراق شجر
Leaves are dinner for a goat. => أوراق الشجر عشاء للماعز.
Clay pot => قدر فخاري
The pot is not broken. Wash it and use it again. => القدر ليس مكسورًا. اغسله واستعمله من جديد.
Date => تمرة
The date is still sweet. Somebody can eat it. => التمرة ما زالت حلوة، ويمكن لأحد أن يأكلها.
Piece of cloth => قطعة قماش
Cloth can be washed and used again. => القماش يُغسل ويُستعمل من جديد.
Empty bottle => زجاجة فارغة
A bottle does not grow here. Somebody left it. => الزجاجة لا تنمو هنا. تركها أحدهم.
Shell => صدفة
A shell is somebody's little home. It belongs on the beach. => الصدفة بيت صغير لكائن ما. مكانها الشاطئ.
Old net => شبكة قديمة
Fish and turtles get caught in old nets. => الأسماك والسلاحف تعلق في الشباك القديمة.
Crab => سلطعون
The beach is the crab's home. Let him walk on. => الشاطئ بيت السلطعون. دعه يمشي.
Empty can => علبة فارغة
An empty can is litter, and its edge is sharp. => العلبة الفارغة نفايات، وحافتها حادة.
Seaweed => أعشاب بحرية
Seaweed comes from the sea. Small animals hide in it. => الأعشاب البحرية من البحر، وتختبئ فيها حيوانات صغيرة.
Somebody left this rope. An animal could get caught in it. => ترك أحدهم هذا الحبل، وقد يعلق فيه حيوان.
Pebbles => حصى
The pebbles were always here. => الحصى كانت هنا دائمًا.
There is no dough yet. Mix the flour and water first. => لا يوجد عجين بعد. اخلط الطحين والماء أولًا.
Push and fold the dough first. Then it can rest. => اعجن العجين أولًا، ثم يمكنه أن يرتاح.
Let the dough rise first, or the loaves will be flat. => دع العجين يختمر أولًا، وإلا كانت الأرغفة مسطحة.
The oven comes last. The bread is not ready for it yet. => الفرن في النهاية. الخبز ليس جاهزًا له بعد.
The little tree needs a hole first. => الشجرة الصغيرة تحتاج إلى حفرة أولًا.
Put the tree in before you fill the hole. => ضع الشجرة قبل أن تملأ الحفرة.
Water comes after the tree is in the ground. => الماء يأتي بعد أن تكون الشجرة في الأرض.
The fence comes last, when the tree is planted and watered. => السياج في النهاية، بعد زرع الشجرة وسقيها.
The awning is still dripping. The benches would get wet again. => المظلة ما زالت تقطر، وستبتل المقاعد من جديد.
Start higher up. More rain and leaves will still fall on the floor. => ابدأ من الأعلى. سيسقط على الأرض مزيد من المطر والأوراق.
Sweep first, or the mop only pushes the leaves around. => اكنس أولًا، وإلا فالممسحة ستدفع الأوراق فقط.
The bell comes last, when everything is clean. => الجرس في النهاية، عندما يصبح كل شيء نظيفًا.
Some birds have no crumb yet. => بعض الطيور ليس لها فتات بعد.
# ---- inside the activities ----
One house is still waiting. Tap a square to go back. => ما زال بيت واحد ينتظر. اضغط على مربع لتعود.
You missed one of the places. Tap a square to go back. => فاتك أحد الأماكن. اضغط على مربع لتعود.
The well comes first, then the palm tree. => البئر أولًا، ثم النخلة.
You found the way. => وجدت الطريق.
Everything has a place. => لكل شيء مكان.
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
Whenever he visited, he found food beside her. Where did this come from? he asked. From Allah, she said. Allah provides for whoever He wills. => كلما دخل عليها وجد عندها طعامًا. فسألها من أين جاءها. قالت: هو من عند الله إن الله يرزق من يشاء بغير حساب.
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
# ---- the ten chapters: stages and questions to talk about ----
The Horn => النفخ في الصور
If you had to leave tonight, whom would you want to say something kind to first? => لو كان عليك أن ترحل الليلة، فلمن تحب أن تقول كلمة طيبة أولًا؟
The Gathering => الحشر
Who could use a little shade from you this week? => من يحتاج منك إلى قليل من الظل هذا الأسبوع؟
The great intercession => الشفاعة العظمى
When did somebody speak up for you? => متى تكلّم أحد من أجلك؟
The books => الكتب
What is a mistake you were glad you put right? => ما الخطأ الذي أسعدك أنك أصلحته؟
The questions => السؤال
What was the best hour of your day, and what made it good? => ما أجمل ساعة في يومك، وما الذي جعلها جميلة؟
The Scales => الميزان
What small good thing did you see somebody do today? => أي خير صغير رأيت أحدًا يفعله اليوم؟
The Basin => الحوض
Who waits for you when you come home? => من ينتظرك حين تعود إلى البيت؟
As-Sirat, the bridge => الصراط، الجسر
What is a promise you are glad you kept? => ما الوعد الذي أسعدك أنك وفيت به؟
The last bridge => القنطرة، الجسر الأخير
Is there someone you would like to make peace with? => هل هناك من تحب أن تصالحه؟
The gates => الأبواب
Who do you want to walk in with? => مع من تحب أن تدخل؟
# ---- Path of Light: the ten chapters ----
Bread => خبز
Blanket => بطانية
Herbs => أعشاب
Gold chest => صندوق ذهب
Water, bread, something warm, something for a hurt. A road asks for small things. If you change your mind, tap the bag to put a thing back. => ماء، وخبز، وشيء دافئ، وشيء للجرح. الطريق يحتاج إلى أشياء صغيرة. إن غيّرت رأيك فاضغط على الحقيبة لتعيد شيئًا.
Put it back => أعِده إلى مكانه
Pack => احزم
The chest needs the whole bag => الصندوق يحتاج الحقيبة كلها
The bag is full. Tap something in it to put it back. => الحقيبة ممتلئة. اضغط على شيء فيها لتعيده.
Go in peace, my heart. I will follow by the caravan road. => اذهب بسلام يا قلبي. سألحق بك من طريق القوافل.
So it is tonight. Did you think you could leave without a hug? => إذن هي الليلة. هل ظننت أنك ستذهب من غير أن أضمّك؟
Grandmother is holding your hands. => الجدة تمسك يديك.
Forgive me for anything I did wrong => سامحيني على كل ما أخطأت فيه
Please make dua for me => ادعي لي من فضلك
Always. When the road is dark, do one good thing. Then do the next one. => دائمًا. حين يظلم الطريق، افعل خيرًا واحدًا. ثم افعل الذي بعده.
Bring me back a story! => أحضر لي معك حكاية!
You stepped on my kite yesterday. You laughed. => دست على طائرتي الورقية أمس. وضحكت.
Zayd is looking at the ground. => زيد ينظر إلى الأرض.
It was only a kite => كانت مجرد طائرة ورقية
I am sorry. I should not have laughed. => أنا آسف. ما كان يجب أن أضحك.
I made it with my father. => صنعتها مع أبي.
He made it with his father. => صنعها مع أبيه.
I am sorry, Zayd. Will you let me fix it? => أنا آسف يا زيد. هل تسمح لي أن أصلحها؟
The stick only came loose. Look, it flies! Go on, before the stars leave. => العصا انفكّت فقط. انظر، إنها تطير! هيا، قبل أن ترحل النجوم.
Safiya => صفية
I will look for you at the great bridge. => سأبحث عنك عند الجسر الكبير.
Peace be upon you. I must run ahead tonight, and this is too precious to run with. Will you keep it for me? => السلام عليك. عليّ أن أسرع الليلة، وهذا أثمن من أن أركض به. هل تحفظه لي؟
A small box, tied with string. It is heavier than it looks. => صندوق صغير مربوط بخيط. إنه أثقل مما يبدو.
I will keep it safe => سأحفظه لك
Where will I find you? => أين أجدك؟
At the great bridge, if Allah wills. You did not ask what is inside. I noticed that. => عند الجسر الكبير، إن شاء الله. لم تسأل عمّا في داخله. لاحظت ذلك.
Peace be upon you, traveler. I am Noor. The road home is long, and tonight it is dark. => السلام عليك أيها المسافر. أنا نور. طريق البيت طويل، وهو الليلة مظلم.
My light is small. It grows when somebody is kind. Tap the ground to walk, and tap whatever has a golden light above it. => ضوئي صغير. يكبر حين يكون أحد لطيفًا. اضغط على الأرض لتمشي، واضغط على ما فوقه ضوء ذهبي.
Pack four things for the road => احزم أربعة أشياء للطريق
Say goodbye to Grandmother => ودّع الجدة
Make things right with Zayd => أصلح الأمر مع زيد
Someone is waiting near the gate => هناك من ينتظر قرب البوابة
Fill the last place in the bag => املأ آخر مكان في الحقيبة
The chest fills the whole bag. There is no room for water. => الصندوق يملأ الحقيبة كلها. لا مكان للماء.
Leave the chest here => اترك الصندوق هنا
Take it anyway => خذه رغم ذلك
Then we will have to ask people for what we need. That is allowed too. => إذن سنطلب من الناس ما نحتاج إليه. وهذا مسموح أيضًا.
Wait! You forgot water! Take mine. => انتظر! نسيت الماء! خذ مائي.
Look. The mist by the gate is letting us through. => انظر. الضباب عند البوابة يفسح لنا الطريق.
The cloths are in the wagon. One cloth covers one step in every direction around its pole. => الأقمشة في العربة. كل قماش يغطي خطوة واحدة حول عموده من كل جهة.
Put a cloth between three people, not beside one. If a cloth covers only one, try another pole. => ضع القماش بين ثلاثة أشخاص، لا بجانب واحد. إذا غطّى القماش شخصًا واحدًا فقط، فجرّب عمودًا آخر.
Old woman => امرأة عجوز
Shepherd => راعٍ
Boy => صبي
Weaver => نسّاجة
Porter => حمّال
Girl => فتاة
Teacher => معلّم
Shade! May Allah shade you. => ظل! أظلّك الله.
I thought nobody had seen me. => ظننت أن لا أحد رآني.
It's like a tiny house! => كأنه بيت صغير جدًا!
My hands had stopped working from the heat. => توقفت يداي عن العمل من شدة الحر.
I can put my load down now. => الآن أستطيع أن أضع حملي.
Can I stay under here a while? => هل أبقى تحته قليلًا؟
I was alone over here. You came anyway. => كنت وحدي هنا. وجئت إليّ رغم ذلك.
Everyone has shade => الجميع في الظل
Wagon of cloth => عربة أقمشة
Take a cloth => خذ قماشًا
Your hands are full. Hang this one first. => يداك مشغولتان. علّق هذا أولًا.
The wagon is empty. Take a cloth back from a pole. => العربة فارغة. استعد قماشًا من أحد الأعمدة.
Pole => عمود
Hang the cloth => علّق القماش
This pole already has a cloth => على هذا العمود قماش من قبل
Take a cloth from the wagon first => خذ قماشًا من العربة أولًا
Take the cloth down => أنزل القماش
Is that water? I have not asked anyone. I did not want to trouble them. => أهذا ماء؟ لم أطلب من أحد. لم أرد أن أثقل على أحد.
You pour her half of yours. The bag feels lighter, and so do you. => تصبّ لها نصف مائك. صارت الحقيبة أخف، وصرت أنت أخف أيضًا.
The sun is standing right on my head. => الشمس فوق رأسي تمامًا.
I keep walking around my own shadow. => ما زلت أدور حول ظلي.
Is there any shade? Anywhere? => هل من ظل؟ في أي مكان؟
I can not go one step more. => لا أستطيع أن أخطو خطوة أخرى.
I will rest when I find a tree. There are no trees. => سأرتاح حين أجد شجرة. ولا أشجار هنا.
My feet are hot. => قدماي ساخنتان.
Look after the others first. => اعتنِ بالآخرين أولًا.
The White Plain. Nothing grows here, so there is nowhere to hide from the sun. => هذا السهل الأبيض. لا ينبت فيه شيء، فلا مكان نحتمي فيه من الشمس.
Seven travelers, and only three cloths. Nobody should be left out. => سبعة مسافرين وثلاثة أقمشة فقط. لا نريد أن ننسى أحدًا.
Take a cloth from the wagon => خذ قماشًا من العربة
Hang three cloths so that all seven have shade => علّق ثلاثة أقمشة ليصير السبعة كلهم في الظل
We will sleep now, and walk when it is cool. Go on. You gave us the whole afternoon. => سننام الآن، ونمشي حين يبرد الجو. اذهب أنت. لقد أعطيتنا العصر كله.
Mother with a child => أم معها طفل
She is burning with fever, and she is shivering. I asked once. He did not hear me. => حرارتها مرتفعة جدًا، وهي ترتجف. طلبت مرة واحدة. ولم يسمعني.
She has a fever, and it is getting worse. I asked once. He did not hear me. => بها حمّى، وتزداد سوءًا. طلبت مرة واحدة. ولم يسمعني.
You wrap your blanket around the little one. => تلفّ بطانيتك حول الصغيرة.
Old man => رجل عجوز
Me? Oh, it is nothing. I am used to standing. => أنا؟ لا، لا شيء. تعوّدت أن أقف.
He is holding a bag that smells of mint. => يحمل كيسًا رائحته نعناع.
What is in your bag? => ماذا في كيسك؟
I have time. Tell me. => عندي وقت. أخبرني.
They call me Luqman. I am a healer, and there is fever in the village on the other side. I do not like to shout, so I wait. => يسمونني لقمان. أنا طبيب بالأعشاب، وفي القرية على الجهة الأخرى حمّى. لا أحب أن أصرخ، فأنا أنتظر.
Layla => ليلى
I'm going to my aunt. Tomorrow is fine for me, really. I like the frogs. => أنا ذاهبة إلى خالتي. غدًا يناسبني حقًا. أنا أحب الضفادع.
Cloth merchant => تاجر أقمشة
Merchant => التاجر
Out of my way, child! I am next. My cloth sells for less every hour I stand here. => ابتعد عن طريقي يا ولد! أنا التالي. قماشي يرخص مع كل ساعة أقف فيها هنا.
He pushed past you. You are not hurt, only surprised. => دفعك ومرّ. لم تتأذَّ، لكنك تفاجأت.
Ferryman => صاحب العبّارة
I hear only shouting. If someone knows what these people need, let them tell me. => لا أسمع إلا الصراخ. من يعرف حاجة هؤلاء الناس فليخبرني.
Everybody talks at once. The loudest goes first. That is how it always is. => الكل يتكلم في وقت واحد. والأعلى صوتًا يذهب أولًا. هكذا الحال دائمًا.
You listened to them all? Good. I have two seats before dark. Who cannot wait? => استمعت إليهم جميعًا؟ أحسنت. عندي مقعدان قبل الظلام. من الذي لا يستطيع الانتظار؟
The merchant with the cloth => التاجر صاحب القماش
The mother with the sick child => الأم التي معها الطفلة المريضة
The girl going to her aunt => الفتاة الذاهبة إلى خالتها
She told you herself that tomorrow is fine. => قالت لك بنفسها إن غدًا يناسبها.
He loses a little money. Is that the worst thing here? => سيخسر بعض المال. هل هذا أسوأ شيء هنا؟
The child, of course. And the second seat? => الطفلة، بالتأكيد. ولمن المقعد الثاني؟
The merchant. He is the loudest. => للتاجر. هو الأعلى صوتًا.
Me => لي أنا
The old man. He is a healer, and he was too shy to say so. => للرجل العجوز. هو طبيب، واستحى أن يقول ذلك.
You? You may. But look at the old man's bag first. => لك؟ يمكنك. لكن انظر أولًا إلى كيس الرجل العجوز.
Loud is not the same as in need. => ارتفاع الصوت ليس دليلًا على الحاجة.
A healer, and he stood there all day! Come, grandfather. Come, sister. => طبيب، وقد وقف هناك طوال اليوم! تفضل يا جدي. تفضلي يا أختي.
That leaves no seat for you. => لم يبقَ لك مقعد.
I can wait => أستطيع أن أنتظر
Could I row? => هل يمكنني أن أجدّف؟
Ha! Then row. It is hard work. => ها! إذن جدّف. إنه عمل شاق.
Wait? No. Someone who speaks for others should not be left on the shore. Take the oar. => تنتظر؟ لا. من يتكلم من أجل غيره لا يُترك على الشاطئ. خذ المجداف.
The ferry. Look how many people are waiting, and how tired they are. => هذه العبّارة. انظر كم من الناس ينتظرون، وكم هم متعبون.
Listen to each of them. Some people never ask twice. => استمع إلى كل واحد منهم. بعض الناس لا يطلبون مرتين أبدًا.
Speak to the ferryman for them => تكلّم مع صاحب العبّارة من أجلهم
Crossing the river => عبور النهر
Come, sister, bring her here. She will be well, if Allah wills. You spoke for me when I did not. I will not forget it. => تعالي يا أختي، أحضريها إلى هنا. ستُشفى إن شاء الله. لقد تكلّمت من أجلي حين سكتّ أنا. لن أنسى ذلك.
Yasin => ياسين
Peace be upon you! My arm is broken, and my sister across the stream is waiting for news. I wrote with the wrong hand. It took all day. => السلام عليك! ذراعي مكسورة، وأختي على الجهة الأخرى من الجدول تنتظر خبرًا. كتبت باليد الأخرى، وأخذ ذلك مني اليوم كله.
Would you carry this letter to her? She has worried for weeks. => هل تحمل إليها هذه الرسالة؟ إنها قلقة منذ أسابيع.
He sees the wet page in your hand. => يرى الورقة المبتلة في يدك.
I let it fall in the water. I am sorry. => تركتها تقع في الماء. أنا آسف.
It was my fault. Can we write it again? => كان خطئي. هل نكتبها من جديد؟
All day it took me. => أخذت مني اليوم كله.
But you walked back to say so. Sit. Help me write it once more. I remember every line. => لكنك رجعت لتخبرني. اجلس. ساعدني كي أكتبها مرة أخرى. أتذكر كل سطر.
The house with the red roof, past the stones. => البيت ذو السقف الأحمر، بعد الحجارة.
Go, go! She is waiting. => اذهب، اذهب! إنها تنتظر.
Yasin's sister => أخت ياسين
Sister => الأخت
From Yasin! Let me see. The baby came on... on... and she is... I cannot read it. Is she well? Is she not well? => من ياسين! دعني أرى. المولودة جاءت يوم... يوم... وهي... لا أستطيع القراءة. هل هي بخير؟ أم ليست بخير؟
Her hands are shaking. => يداها ترتجفان.
The blot is my fault. I dropped it, and then I hid it. => بقعة الحبر خطئي. أوقعت الرسالة ثم أخفيت ذلك.
I should have told you. I will go back and make it right. => كان يجب أن أخبرك. سأرجع وأصلح الأمر.
Then please go quickly. Not knowing is worse than anything. => إذن اذهب بسرعة من فضلك. ألّا أعرف أصعب من أي شيء.
The baby came on Friday, and she is well! Amina! They named her Amina! => جاءت المولودة يوم الجمعة، وهي بخير! أمينة! سمّوها أمينة!
Yasin writes that you came back to tell him. That is a harder walk than any road. => كتب ياسين أنك رجعت لتخبره. تلك مشية أصعب من أي طريق.
I am packing already! => بدأت أحزم أغراضي!
Is there any word from my brother? => هل من خبر عن أخي؟
Somebody is standing at that door, looking at the road. I think he is looking for you. => هناك من يقف عند ذلك الباب وينظر إلى الطريق. أظن أنه يبحث عنك.
Talk to Yasin => تكلّم مع ياسين
Take the letter across the stream => احمل الرسالة إلى الجهة الأخرى من الجدول
Oh! It slipped. You caught it, but the water touched it first. The ink has run into one large blot. => آه! انزلقت. أمسكتها، لكن الماء لمسها قبلك. سال الحبر وصار بقعة كبيرة.
Nobody saw. => لم يرَ أحد.
Fold it, so she sees only the clean side => اطوِها حتى لا ترى إلا الجهة النظيفة
Go back and tell Yasin => ارجع وأخبر ياسين
Bring the letter to his sister => أوصل الرسالة إلى أخته
Go back to Yasin and tell him => ارجع إلى ياسين وأخبره
Bring her the new letter => أوصل إليها الرسالة الجديدة
Two letters. The second one is better. It has the truth in it. => رسالتان. والثانية أفضل. فيها الحقيقة.
Lamp of Life => مصباح العمر
Lamp of the Body => مصباح الجسد
Lamp of Knowledge => مصباح العلم
Lamp of Earning => مصباح الكسب
Lamp of Giving => مصباح العطاء
Two hours beside an old friend. He told you the same story twice, and you laughed twice. => ساعتان بجانب صديق قديم. حكى لك القصة نفسها مرتين، وضحكت مرتين.
Your arms ache from the water jars. It is a good ache. => ذراعاك تؤلمانك من جرار الماء. إنه ألم جميل.
Zayd's cousin can write his name now. He wrote it on everything. => ابن عم زيد يستطيع الآن أن يكتب اسمه. كتبه على كل شيء.
You carried stones for a wall, and the money in your hand is clean. => حملت حجارة لبناء جدار، والمال في يدك حلال.
You ate half, and gave half. You are not even hungry. => أكلت النصف وأعطيت النصف. ولست جائعًا أبدًا.
Light it => أشعله
Lamp keeper => حارس المصابيح
Five lamps. Every person has the same five. => خمسة مصابيح. لكل إنسان الخمسة نفسها.
Five lamps, and you have one day of oil. Eight hours, no more. => خمسة مصابيح، ومعك زيت يوم واحد. ثماني ساعات لا أكثر.
How you spend the day is what lights them. Choose well. The day does not come back to be spent again. => ما تفعله في يومك هو الذي يشعلها. أحسن الاختيار. اليوم لا يعود لنقضيه من جديد.
A crossroads with no light at all. Travelers get lost here. => مفترق طرق بلا أي ضوء. هنا يضيع المسافرون.
Talk to the lamp keeper => تكلّم مع حارس المصابيح
Eight hours, and not one wasted. Now take my flame and light them. => ثماني ساعات، ولم تضع منها ساعة. الآن خذ شعلتي وأشعلها.
Look at that. You can see every road from here. => انظر إلى هذا. من هنا ترى كل الطرق.
The weights are small and dark. Walk close to the walls and let your light find them. => الأثقال صغيرة وداكنة. امشِ قرب الجدران ودع ضوءك يجدها.
Umar the grocer => عمر البقّال
My weights! The cart hit my table and they rolled away in the dark. I cannot sell by guessing. That would be cheating. => أثقالي! صدمت العربة طاولتي فتدحرجت في الظلام. لا أستطيع أن أبيع بالتخمين. هذا غش.
You have them all! => وجدتها كلها!
All four! Will you help me weigh? The customers have waited long enough. => الأربعة كلها! هل تساعدني في الوزن؟ انتظر الزبائن بما يكفي.
Exactly level. One more. => متساوٍ تمامًا. واحدة أخرى.
Give a little more than you must. Nobody ever lost by it. => أعطِ أكثر قليلًا مما يجب عليك. لم يخسر أحد بهذا أبدًا.
Jabir the grain seller => جابر بائع الحبوب
Jabir => جابر
Grain! Full bags! All the same weight, on my word! => حبوب! أكياس ممتلئة! كلها بوزن واحد، وهذا وعدي!
I am filling every bag again. All of them. => أنا أملأ كل كيس من جديد. كلها.
Four bags, all the same. Weigh them if you like. => أربعة أكياس متساوية. زِنها إن أردت.
One bag is short, and he knew it. => أحد الأكياس ناقص، وهو يعرف ذلك.
Shout, so the whole market hears => اصرخ ليسمع السوق كله
Step close and tell him quietly => اقترب منه وأخبره بهدوء
People turn to look. Jabir goes red and folds his arms. Now he is only thinking about them. => التفت الناس. احمرّ وجه جابر وعقد ذراعيه. صار الآن لا يفكر إلا فيهم.
How would you want to be told? => كيف تحب أن يخبرك أحد؟
Quietly => بهدوء
By someone who wants good for me => من شخص يريد لي الخير
One of these is short. I think you want to put that right before someone buys it. => أحد هذه الأكياس ناقص. أظن أنك تريد أن تصلحه قبل أن يشتريه أحد.
My rent was short, and I made the bags short. I told myself nobody would notice. => نقص عليّ الإيجار، فأنقصت الأكياس. قلت لنفسي لن يلاحظ أحد.
Somebody always sees. Thank you for not saying it loudly. => هناك دائمًا من يرى. شكرًا لأنك لم تقلها بصوت عالٍ.
A night market. Smell the bread! But the grocer looks unhappy. => سوق ليلي. شمّ رائحة الخبز! لكن البقّال يبدو حزينًا.
Talk to Umar => تكلّم مع عمر
Bring the weights to Umar => أعد الأثقال إلى عمر
Before you go. People say the grain bags across the way feel light. I do not like to accuse anyone. Would you look? => قبل أن تذهب. يقول الناس إن أكياس الحبوب هناك خفيفة. لا أحب أن أتهم أحدًا. هل تنظر فيها؟
Look at the grain bags => انظر إلى أكياس الحبوب
Camel driver => صاحب الجمال
Cook => الطبّاخة
Drummer's mother => أم الطفل
The camels drink first. They worked hardest. => الجمال تشرب أولًا. هي أكثر من تعب.
Soup tonight! Soup for everyone! => عندنا حساء الليلة! حساء للجميع!
He has stopped crying. Listen to that quiet. => توقف عن البكاء. اسمع هذا الهدوء.
Two days without a drop. The channels are all turned wrong. => يومان من غير قطرة. القنوات كلها موجّهة خطأ.
I have lentils, salt and onions. And no water. => عندي عدس وملح وبصل. ولا ماء.
He is too thirsty to sleep. => إنه عطشان جدًا فلا يستطيع النوم.
Woman in the last tent => امرأة في آخر خيمة
The channel does not come this far. It never has. See to the others. => القناة لا تصل إلى هنا. لم تصل أبدًا. اهتم بالآخرين.
You carried it all this way? For me? => حملته كل هذه المسافة؟ من أجلي؟
I was sure I had been forgotten. May you never be thirsty, child. => كنت متأكدة أنهم نسوني. لا أعطشك الله أبدًا يا بني.
Sweet water. The sweetest. => ماء عذب. أعذب ماء.
Look at the channels => انظر إلى القنوات
Fill a waterskin => املأ قربة
A caravan, and it is far too quiet. They have run out of water. => قافلة، وهي هادئة أكثر من اللازم. نفد الماء عندهم.
There is a spring here, and old channels to carry it. Somebody has only to turn them. => هنا عين ماء، وقنوات قديمة تحمله. يكفي أن يديرها أحد.
Look at the spring => انظر إلى العين
Water! Three tents have water! => ماء! وصل الماء إلى ثلاث خيام!
Three. But I count four tents. => ثلاث. لكنني أعدّ أربع خيام.
Fill a waterskin for the last tent => املأ قربة لآخر خيمة
Carry it to the last tent => احملها إلى آخر خيمة
Hang the widest lantern first, somewhere near the middle, then fill the two ends. => علّق أوسع فانوس أولًا قرب الوسط، ثم املأ الطرفين.
Post named Trust => عمود اسمه الأمانة
The rope of Trust is tight. => حبل الأمانة مشدود.
One word is carved in it: Trust. Its rope is loose. Are you keeping something that belongs to someone? => محفور عليه كلمة واحدة: الأمانة. وحبله مرتخٍ. هل معك شيء هو لغيرك؟
One word is carved in it: Trust. Its rope is loose. => محفور عليه كلمة واحدة: الأمانة. وحبله مرتخٍ.
Post named Family => عمود اسمه الرحم
The rope of Family is tight. => حبل الرحم مشدود.
One word is carved in it: Family. Its rope is loose. Two people here are not looking at each other. => محفور عليه كلمة واحدة: الرحم. وحبله مرتخٍ. هنا شخصان لا ينظر أحدهما إلى الآخر.
I will walk behind you, if you don't mind. => سأمشي خلفك، إن لم يزعجك ذلك.
You came! I have been counting travelers all night. => جئت! وأنا أعدّ المسافرين طوال الليل.
The small box is still in your bag, still tied. => الصندوق الصغير ما زال في حقيبتك، وما زال مربوطًا.
Here it is, just as you gave it => ها هو، كما أعطيتني إياه
It was heavy. I nearly left it, but I promised. => كان ثقيلًا. كدت أتركه، لكنني وعدت.
And you did not leave it. => ومع ذلك لم تتركه.
The knot is the same. You never opened it. => العقدة كما هي. لم تفتحه أبدًا.
It holds letters from my mother. There is nothing else like it in the world. => فيه رسائل من أمي. ليس في الدنيا شيء مثلها.
Grandfather Saeed => الجد سعيد
Saeed => سعيد
Hold my arm, Tariq. No, I am holding yours. => أمسك ذراعي يا طارق. لا، بل أنا أمسك ذراعك.
My grandson has not spoken to me since the spring. I sold his horse. => حفيدي لم يكلمني منذ الربيع. بعت حصانه.
Tariq thinks you did not care. => يظن طارق أنك لم تهتم.
Why did you sell it? => لماذا بعته؟
He was ill. The medicine cost as much as a horse. I never told him. I did not want him to feel he owed me. => كان مريضًا. والدواء بثمن حصان. لم أخبره أبدًا. لم أرد أن يشعر أنه مدين لي.
He is over there. He will not hear it from me. => إنه هناك. لن يسمعها مني.
Tariq => طارق
He gave up his best horse. For me. => تخلّى عن أحسن حصان عنده. من أجلي.
He sold Barq without a word. My horse! If he loved me he would have asked. => باع «برق» من غير كلمة. حصاني! لو كان يحبني لسألني.
Tariq kicks a stone into the fog. => يركل طارق حجرًا في الضباب.
He sold Barq to buy your medicine => باع «برق» ليشتري دواءك
Ask him what the money was for => اسأله لماذا احتاج إلى المال
The medicine? When I had the fever? He never said. => الدواء؟ حين كانت بي الحمّى؟ لم يقل ذلك أبدًا.
Grandfather. I am sorry. I should have asked you. => جدي. أنا آسف. كان يجب أن أسألك.
And I should have told you. => وكان يجب أن أخبرك.
Runner => العدّاء
Potter => صانعة الفخار
Widow => الأرملة
Old soldier => الجندي العجوز
I can run it in ten breaths. If I could see it. => أعبره في عشرة أنفاس. لو كنت أراه.
I will walk slowly. Somebody has to be last. => سأمشي ببطء. لا بد أن يكون أحد هو الأخير.
Is there anything on the other side? => هل هناك شيء في الجهة الأخرى؟
I have crossed worse. My knees have not. => عبرت ما هو أصعب. لكن ركبتيّ لم تعبرا.
Safiya gave you a small box to keep, on the first night. It is still in your bag. => أعطتك صفية صندوقًا صغيرًا لتحفظه في الليلة الأولى. ما زال في حقيبتك.
The great bridge. The other side is home country. => هذا الجسر الكبير. وفي الجهة الأخرى بلدنا.
It hangs from two posts, and both ropes are loose. And it is so dark that nobody dares to step on it. => إنه معلّق بعمودين، والحبلان مرتخيان. والظلام شديد فلا يجرؤ أحد أن يخطو عليه.
There is only fog below, and a river somewhere. Nobody will fall. The bridge simply waits until it is ready. => ليس تحته إلا الضباب، ونهر في مكان ما. لن يسقط أحد. الجسر ينتظر فقط حتى يصير جاهزًا.
Read the two posts at the bridge => اقرأ ما على العمودين عند الجسر
Give Safiya her box => أعطِ صفية صندوقها
Bring Saeed and Tariq back together => أصلح بين سعيد وطارق
Both ropes are tight. Trust on one side, and family on the other. Now it needs light. => الحبلان مشدودان. الأمانة في جهة، والرحم في الجهة الأخرى. والآن يحتاج إلى ضوء.
Dark bridge => جسر مظلم
Hang the lanterns => علّق الفوانيس
Hang the lanterns on the bridge => علّق الفوانيس على الجسر
Cross the bridge => اعبر الجسر
The other side => الجهة الأخرى
Everyone => الجميع
It is light! We can go! => إنه مضيء! نستطيع أن نعبر!
Some ran, some walked, and the potter is still coming. Look back. Everyone is on their way. => ركض بعضهم، ومشى بعضهم، وصانعة الفخار ما زالت في الطريق. انظر خلفك. الجميع قادمون.
The pieces are lying in the grass, away from the path. Let your light touch them. => القطع في العشب بعيدًا عن الممر. دع ضوءك يلمسها.
Piece of a jar => قطعة من جرة
Salim => سالم
He tells the same joke every day. I missed it. => يحكي النكتة نفسها كل يوم. وقد اشتقت إليها.
Haris lent my jar to strangers, and it came back in pieces. My grandfather made that jar. => أعار حارث جرتي للغرباء، فعادت مكسّرة. جدي هو الذي صنع تلك الجرة.
What will you carry from Haris to Salim? => ماذا تحمل من حارث إلى سالم؟
He says it was only a jar => يقول إنها مجرد جرة
It hurt him that you called him a thief in front of everyone => آلمه أنك سمّيته سارقًا أمام الجميع
Only a jar! You see? You see how he is? => مجرد جرة! أرأيت؟ أرأيت كيف هو؟
That is true, but it is not the true thing. Try again. => هذا قيل فعلًا، لكنه ليس ما في القلب. حاول مرة أخرى.
I did call him that. I was so angry I did not hear myself. => سمّيته بذلك حقًا. كنت غاضبًا فلم أسمع نفسي.
I have nothing to say to him. => ليس عندي ما أقوله له.
Haris => حارث
Walk slowly, Salim. I am carrying the jar. => امشِ ببطء يا سالم. أنا أحمل الجرة.
Travelers were thirsty, so I lent them a jar. It broke. And he called me a thief, in front of my children. => كان المسافرون عطاشًا فأعرتهم جرة. فانكسرت. فسمّاني سارقًا أمام أولادي.
What will you carry from Salim to Haris? => ماذا تحمل من سالم إلى حارث؟
Salim is furious with you => سالم غاضب منك جدًا
It was the last thing he had from his grandfather => كانت آخر شيء عنده من جده
Good. I am furious with him too. => حسنًا. وأنا غاضب منه أيضًا.
Words can carry fire or water. Try again. => الكلمات قد تحمل نارًا أو ماء. حاول مرة أخرى.
His grandfather's? He never told me. I thought it came from the market. => من جده؟ لم يخبرني أبدًا. ظننتها من السوق.
Let him come to me first. => فليأتِ هو إليّ أولًا.
Peace go with you. => رافقتك السلامة.
You. From the ferry. I have been standing here hoping you would come this way. => أنت. من العبّارة. كنت واقفًا هنا أرجو أن تمر من هذا الطريق.
I pushed a child so I could sell cloth an hour sooner. I am ashamed of it. Will you forgive me? => دفعت طفلًا لأبيع قماشي قبل ساعة. أنا خجل من ذلك. هل تسامحني؟
He is waiting for your answer. => ينتظر جوابك.
I forgive you => سامحتك
It upset me. Thank you for saying it. => لقد أحزنني ذلك. شكرًا لأنك قلتها.
You are right to say so. I will wait as long as you need. => معك حق أن تقول ذلك. سأنتظر ما تحتاج إليه من الوقت.
You can take your time. When you are ready, it is lighter to put it down than to carry it. => خذ وقتك. وحين تكون مستعدًا، فإن وضع الحمل أخف من حمله.
May Allah raise you for it. I will let others go first from now on. => رفعك الله بها. من الآن سأدع غيري يذهب أولًا.
The city gate, at last. But look at those two. They came all this way together, and now each looks at a different wall. => بوابة المدينة أخيرًا. لكن انظر إلى هذين. قطعا الطريق كله معًا، والآن ينظر كل منهما إلى جدار مختلف.
I do not think that archway will feel like coming home while they stand like that. => لا أظن أننا سنشعر بالعودة إلى البيت عند ذلك القوس وهما واقفان هكذا.
Listen to Salim => استمع إلى سالم
Listen to Haris => استمع إلى حارث
Three pieces of the jar must be here in the grass. A mended thing helps people talk. => لا بد أن ثلاث قطع من الجرة هنا في العشب. الشيء المُصلَح يساعد الناس على الكلام.
Take the right words to Haris => احمل الكلمات المناسبة إلى حارث
Take the right words to Salim => احمل الكلمات المناسبة إلى سالم
They are standing face to face. The mended jar is in your hands. => يقفان وجهًا لوجه. والجرة المُصلَحة بين يديك.
Salim, would you like to tell him yourself? => سالم، هل تحب أن تخبره بنفسك؟
I called you a thief. You were giving water to thirsty people. Forgive me. => سمّيتك سارقًا. وأنت كنت تسقي أناسًا عطاشًا. سامحني.
I broke something you loved. Forgive me. => كسرت شيئًا تحبه. سامحني.
Someone from the ferry is waiting => ينتظرك شخص من العبّارة
Now the gate looks like a gate. => الآن تبدو البوابة بوابة.
Aunt => الخالة
Layla! Look how tall you are! => ليلى! انظري كم كبرتِ!
Luqman's wife => زوجة لقمان
You are late for supper by eleven days. Come here. => تأخرت عن العشاء أحد عشر يومًا. تعال هنا.
Safiya's brothers => إخوة صفية
You carried mother's letters all this way? Come in, come in! => حملت رسائل أمنا كل هذه المسافة؟ ادخل، ادخل!
Tariq's mother => أم طارق
Tariq! Your grandfather is inside already, telling everyone what you did for him. => طارق! جدك في الداخل يحكي للجميع ما فعلته من أجله.
My aunt hangs a blue cloth beside her door. => خالتي تعلّق قماشًا أزرق بجانب بابها.
Luqman => لقمان
My wife planted a palm tree by our step. It must be tall now. => غرست زوجتي نخلة عند عتبتنا. لا بد أنها طويلة الآن.
My brothers have a white cat. It sits outside, always. => عند إخوتي قطة بيضاء. تجلس في الخارج دائمًا.
Our house is the one with all the pots. My mother makes them. => بيتنا هو الذي عنده كل الجرار. أمي تصنعها.
We are home. => وصلنا إلى البيت.
Stay and eat. There is plenty. => ابقَ وكُل معنا. عندنا الكثير.
We have been listening for the gate all night. => نصغي إلى صوت البوابة طوال الليل.
We are inside the walls. Do you hear that? Every door is open, and everyone is looking for somebody. => نحن داخل الأسوار. هل تسمع؟ كل باب مفتوح، وكل واحد يبحث عن أحد.
Our friends from the road do not know the way in the dark. Ask what they remember about home. => أصدقاؤنا من الطريق لا يعرفون الدرب في الظلام. اسألهم عمّا يتذكرونه من بيوتهم.
Everyone is home. Except one. => الجميع في بيوتهم. إلا واحدًا.
Look up. => انظر إلى الأعلى.
Go to her => اذهب إليها
There you are. I came by the caravan road, and I have been at this gate since midnight. => ها أنت. جئت من طريق القوافل، وأنا عند هذه البوابة منذ منتصف الليل.
Look at that lantern! It was no bigger than a spark when you left. => انظر إلى ذلك الفانوس! لم يكن أكبر من شرارة حين رحلت.
She is holding both your hands. => تمسك يديك كلتيهما.
I did one good thing, and then the next one => فعلت خيرًا واحدًا، ثم الذي بعده
I was not alone => لم أكن وحدي
Come. Everybody is waiting for you. => تعال. الجميع ينتظرونك.
Peace be upon you, my dear sister. => السلام عليك يا أختي العزيزة.
The baby came on Friday, and she is well. => جاءت المولودة يوم الجمعة، وهي بخير.
We have named her Amina. => سمّيناها أمينة.
Please come to us before the rain. => تعالي إلينا من فضلك قبل المطر.
Bring nothing but yourself. Your brother, Yasin. => لا تحضري إلا نفسك. أخوك ياسين.
Write the letter again => اكتب الرسالة من جديد
Tap the lines in the order Yasin would write them. Tap a line on the page to take it back. => اضغط على السطور بالترتيب الذي يكتبه ياسين. اضغط على سطر في الورقة لتستعيده.
That is it, word for word. => هكذا تمامًا، كلمة كلمة.
Yasin reads it and smiles. Not quite in that order. => يقرؤها ياسين ويبتسم. ليست بهذا الترتيب تمامًا.
Sit with an old friend who is lonely => اجلس مع صديق قديم يشعر بالوحدة
Sleep until noon => نم حتى الظهر
Carry water for a widow => احمل الماء لأرملة
Argue about who is strongest => جادل في من هو الأقوى
Teach a child three letters => علّم طفلًا ثلاثة حروف
Do an honest job => اعمل عملًا أمينًا
Show off at the fountain => تباهَ عند النافورة
Share your meal => شارك طعامك
Life => العمر
Body => الجسد
Knowledge => العلم
Earning => الكسب
Giving => العطاء
One day, eight hours => يوم واحد، ثماني ساعات
Choose what to do so that all five lamps have oil. => اختر ما تفعله ليكون في المصابيح الخمسة كلها زيت.
Five lamps, eight hours, and nothing wasted. => خمسة مصابيح وثماني ساعات، ولم يضع شيء.
There are not enough hours left. Let something go first. => لم تبقَ ساعات كافية. اترك شيئًا أولًا.
A bag of dates => كيس تمر
A sack of flour => كيس طحين
Weigh it fairly => زِن بالعدل
Level. Exactly fair. => متساوٍ. بالعدل تمامًا.
The goods are still heavier. => البضاعة ما زالت أثقل.
Now the weights are too heavy. => الآن صارت الأثقال أثقل من اللازم.
Which bag is short? => أي كيس ناقص؟
Tap a bag to move it: left pan, right pan, off. Compare them, then name the short one. => اضغط على كيس لتنقله: الكفة اليسرى، ثم اليمنى، ثم خارج الميزان. قارن بينها، ثم اختر الناقص.
The short one is => الكيس الناقص هو
Level. => متوازن.
The right side is lighter. => الجهة اليمنى أخف.
The left side is lighter. => الجهة اليسرى أخف.
Bag C. A whole handful is missing. => الكيس ج. تنقصه حفنة كاملة.
Look at A against C. Then try A against B. => انظر إلى أ مقابل ج. ثم جرّب أ مقابل ب.
Tent => خيمة
Tap a stone to turn it. Bring water from the spring to all three tents. => اضغط على الحجر لتديره. أوصل الماء من العين إلى الخيام الثلاث.
The water is running to every tent. => الماء يجري إلى كل خيمة.
Wide => واسع
Middle => متوسط
Small => صغير
Light the whole bridge => أضئ الجسر كله
Choose a lantern, then tap a hook. Every plank needs light. => اختر فانوسًا، ثم اضغط على خطّاف. كل لوح يحتاج إلى ضوء.
From one end to the other. No dark plank left. => من أوله إلى آخره. لم يبقَ لوح مظلم.
# ---- Path of Light: what Noor tells at the campfire. Plain words, not the text of the verses or hadith. ----
The Horn is blown, and at once they are hurrying from their graves to their Lord. => المعنى: حين يُنفخ في الصور يخرج الناس من قبورهم مسرعين إلى ربهم.
You packed in a hurry, and you still stopped to say goodbye. That was wise. => حزمت أغراضك على عجل، ومع ذلك توقفت لتودّع. كان ذلك من الحكمة.
One day this whole world will come to its end. Nobody knows when. People asked the Prophet ﷺ, and he was told to say: only my Lord knows. => سيأتي يوم تنتهي فيه هذه الدنيا كلها. لا أحد يعرف متى. سأل الناس النبي ﷺ، فأُمر أن يقول: علمها عند ربي.
It will come suddenly. Two people will be holding a cloth between them to buy and sell, and they will not finish folding it. => ستأتي فجأة. يكون الرجلان قد نشرا ثوبًا بينهما للبيع، فلا يتمّان البيع ولا يطويانه.
An angel already holds the Horn to his lips, listening for the order. When the companions felt afraid, the Prophet ﷺ gave them words: Allah is enough for us, and He is the best to rely on. => هناك ملَك قد وضع الصور على فمه، يستمع متى يُؤمر بالنفخ. ولما خاف الصحابة علّمهم النبي ﷺ أن يقولوا: حسبنا الله ونعم الوكيل.
The Horn is blown once. Everyone in the heavens and on the earth falls, except whoever Allah wills. => يُنفخ في الصور مرة، فيُصعق من في السماوات ومن في الأرض، إلا من شاء الله.
The sky splits and turns the color of a rose. The stars fall. The mountains drift apart like fluffed wool, until the earth is flat and bare. => تنشقّ السماء ويصير لونها كالوردة. وتتناثر النجوم. وتتفرق الجبال كالصوف المنفوش، حتى تصير الأرض مستوية خالية.
Allah holds the earth and folds up the heavens, and says: I am the King. Where are the kings of the earth? => يقبض الله الأرض ويطوي السماوات، ثم يقول: أنا الملك، أين ملوك الأرض؟
Then rain comes down, and people grow again the way plants grow. The Horn is blown a second time, and everyone is standing. => ثم ينزل مطر، فينبت الناس من جديد كما ينبت النبات. ثم يُنفخ في الصور مرة أخرى، فإذا الجميع قيام.
The One who made you once can make you again. That is not hard for Him. => الذي خلقك أول مرة قادر على أن يعيدك. وذلك عليه هيّن.
The greatest terror does not sadden them. The angels meet them: This is your day, the one you were promised. => المعنى: لا يحزن الصالحون من أكبر فزع، وتستقبلهم الملائكة وتبشّرهم بيومهم الموعود.
You gave seven tired people shade. Listen to why that number matters. => أعطيت سبعة مسافرين متعبين ظلًا. اسمع لماذا هذا العدد مهم.
On that day everyone who ever lived will be gathered on one wide, pale land, smooth as a loaf of bread, with nothing on it to hide behind. => في ذلك اليوم يُجمع كل من عاش على أرض واحدة واسعة بيضاء، ملساء كقرص الخبز، ليس فيها شيء يختبئ أحد وراءه.
They come as they were first made, barefoot and with nothing. Aisha asked if people would not stare at each other. The Prophet ﷺ said it would be far too serious for that. => يأتون كما خُلقوا أول مرة، حفاة لا يملكون شيئًا. سألت عائشة: ألا ينظر بعضهم إلى بعض؟ فأخبرها النبي ﷺ أن الأمر أشد من ذلك.
The first to be given clothes will be Ibrahim. => وأول من يُكسى إبراهيم عليه السلام.
Every voice is hushed. You would hear only the whisper of footsteps. => تخشع كل الأصوات، فلا تسمع إلا همسًا.
The sun is brought close, and people stand in their own sweat. For some it reaches the knees, for some the waist, for some the mouth. => وتُدنى الشمس، ويقف الناس في عرقهم. فمنهم من يبلغ ركبتيه، ومنهم من يبلغ وسطه، ومنهم من يبلغ فمه.
People run from their own brother, mother and father, because each has enough to think about. => يفرّ المرء من أخيه وأمه وأبيه، لأن لكل واحد ما يشغله.
The angels stand in rows upon rows. The Fire is brought into view, held by seventy thousand reins. => وتقف الملائكة صفًا صفًا. ويُؤتى بجهنم، لها سبعون ألف زمام.
But there is shade. Allah will shade seven: a fair leader. Someone young who grew up worshipping Him. Someone whose heart is tied to the mosque. => لكن هناك ظل. سبعة يظلهم الله: إمام عادل، وشاب نشأ في عبادة ربه، ورجل قلبه معلّق في المساجد،
Two who love each other for Allah. Someone invited to do wrong who says, I fear Allah. Someone who gives so secretly that the left hand does not know. And someone who remembers Allah alone, and cries. => واثنان تحابّا في الله، ومن دُعي إلى الحرام فقال: إني أخاف الله، ومن تصدّق سرًا حتى لا تعلم شماله ما تنفق يمينه، ومن ذكر الله وحده ففاضت عيناه.
To the people who believed, the angels say: this is your day. Nobody will be wronged today. => وتقول الملائكة لمن آمنوا: هذا يومكم. ولا يُظلم أحد اليوم.
Rise from sleep to pray in part of the night, an extra gift for you. It may be that your Lord will raise you to a praised station. => المعنى، والخطاب للنبي ﷺ: صلِّ في جزء من الليل زيادة لك، ولعل ربك يعطيك المقام المحمود.
You listened to people nobody was listening to, and you spoke for them. There is a word for speaking for someone. It is intercession. => استمعت إلى أناس لا يستمع إليهم أحد، وتكلّمت من أجلهم. هناك كلمة لهذا: الشفاعة.
On that day people will wait so long that they look for someone to speak to Allah for them. => في ذلك اليوم يطول انتظار الناس، حتى يبحثوا عمّن يكلّم الله من أجلهم.
They go to Adam. He says, go to Nuh. Nuh says, go to Ibrahim. Ibrahim sends them to Musa, and Musa sends them to Isa. => يذهبون إلى آدم، فيقول: اذهبوا إلى نوح. ويقول نوح: اذهبوا إلى إبراهيم. ويرسلهم إبراهيم إلى موسى، ويرسلهم موسى إلى عيسى.
Isa says, go to Muhammad ﷺ. And he says yes. => ويقول عيسى: اذهبوا إلى محمد ﷺ. فيقول هو: أنا لها.
He bows down before Allah, and praises Him with words that Allah teaches him in that moment. => فيسجد لربه، ويحمده بكلمات يعلّمه الله إياها في تلك اللحظة.
Then it is said: Muhammad, raise your head. Ask, and you will be given. Speak for them, and it will be accepted. And he says: my people, my Lord. My people. => ثم يُقال: يا محمد، ارفع رأسك، سل تُعطه، واشفع تُشفّع. فيقول: أمتي يا رب، أمتي يا رب.
Every prophet had one prayer that was sure to be answered. The others used theirs in this world. He ﷺ saved his for that day, for us. => لكل نبي دعوة مستجابة. استعملها الأنبياء في الدنيا، وادّخر هو ﷺ دعوته لذلك اليوم، من أجلنا.
Nobody speaks for anyone unless Allah allows it. The angels will speak for people, and the prophets, and the believers. The Quran will speak for those who kept it close. => لا يشفع أحد إلا بإذن الله. تشفع الملائكة والأنبياء والمؤمنون. ويشفع القرآن لمن كان قريبًا منه.
Even people who had fallen into the Fire will be brought out, if there was a speck of faith in the heart. => وحتى من وقعوا في النار يُخرج منهم من كان في قلبه مثقال ذرة من إيمان.
Abu Hurairah asked who would be happiest with this gift. The Prophet ﷺ said: whoever says La ilaha illallah and means it with the whole heart. => سأل أبو هريرة: من أسعد الناس بهذه الشفاعة؟ فأخبره النبي ﷺ أنه من قال لا إله إلا الله خالصًا من قلبه.
As for the one given his book in his right hand, he says: Here! Read my book! => المعنى: من أُعطي كتابه بيمينه يفرح، ويدعو الناس ليقرؤوا كتابه.
You could have hidden that blot. You told her, and you wrote the page again. Now listen to this. => كان يمكنك أن تخفي بقعة الحبر. لكنك أخبرتها، وكتبت الصفحة من جديد. والآن اسمع هذا.
Two noble angels write down what each of us does. If you mean to do something good and cannot, it is still written as good. If you do it, it is written ten times, and up to seven hundred times. => ملكان كريمان يكتبان ما يفعله كل واحد منا. من همّ بحسنة ولم يعملها كُتبت له حسنة. فإن عملها كُتبت عشر حسنات، إلى سبعمئة ضعف.
If you think of doing wrong and stop yourself, that is written as good too. => ومن همّ بسيئة ثم تركها كُتبت له حسنة أيضًا.
On that day the books are opened. Each person is told: read your own book. Nothing small or large is missing from it. => في ذلك اليوم تُفتح الكتب. ويُقال لكل إنسان: اقرأ كتابك. لا يترك شيئًا صغيرًا ولا كبيرًا.
Some are given their book in the right hand. They are so happy that they call out to everyone: here, read my book! => منهم من يُعطى كتابه بيمينه، فيفرح وينادي الجميع: اقرؤوا كتابي!
Some are given it in the left hand, or behind the back, and wish they had never seen it. => ومنهم من يُعطاه بشماله، أو من وراء ظهره، فيتمنى لو أنه لم يره.
If someone argues, his mouth is closed, and his hands and feet tell what they did. => فإن جادل أحدهم خُتم على فمه، وتكلّمت يداه ورجلاه بما فعل.
But listen to how Allah treats the one who believes. He brings him close and covers him, so nobody else can hear. He asks: do you remember this mistake? And this one? => لكن اسمع كيف يعامل الله المؤمن. يدنيه منه ويستره، فلا يسمع أحد غيره. ويسأله: أتعرف ذنب كذا؟ أتعرف ذنب كذا؟
Yes, my Lord, he says, and he thinks he is lost. Allah says: I hid these for you in the world, and today I forgive them. => فيقرّ بها، ويظن أنه هلك. فيقول الله: سترتها عليك في الدنيا، وأنا أغفرها لك اليوم.
Another man is shown his small mistakes, and told that every one has been changed into a good deed. My Lord, he says, I did other things, and I don't see them here! When the Prophet ﷺ told this, he laughed until his teeth showed. => ورجل آخر تُعرض عليه صغار ذنوبه، ويُقال له إن له مكان كل سيئة حسنة. فيقول: رب قد عملت أشياء لا أراها ها هنا! ولما حكى النبي ﷺ ذلك ضحك حتى بدت نواجذه.
Whoever covers someone's fault, Allah will cover his on that day. => من ستر على أحد ستر الله عليه في ذلك اليوم.
Then on that day you will surely be asked about every comfort. => المعنى: في ذلك اليوم سيُسأل الناس عن كل نعمة تمتعوا بها.
Eight hours, and you lit all five lamps. Those five were not chosen by chance. => ثماني ساعات، وأضأت المصابيح الخمسة كلها. لم تُختر هذه الخمسة صدفة.
The Prophet ﷺ said that nobody's feet will move on that day until they are asked. What did you do with your life? What did you do with your body, while it was strong? => أخبرنا النبي ﷺ أن قدمي العبد لا تزولان في ذلك اليوم حتى يُسأل: ماذا فعلت بعمرك؟ وماذا فعلت بجسدك وهو قوي؟
What did you do with what you knew? And your money: how did you earn it, and where did you spend it? => وماذا عملت بعلمك؟ ومالك: من أين كسبته، وفيم أنفقته؟
Of all our deeds, the first to be looked at is prayer. If something is missing from it, Allah says: see if My servant prayed extra. And the gap is filled. => وأول ما يُنظر فيه من أعمالنا الصلاة. فإن نقص منها شيء قال الله: انظروا هل لعبدي من تطوّع. فيُكمل به النقص.
We will be asked about comforts too. Once the Prophet ﷺ was hungry, and a friend gave him dates and cool water. He said: you will be asked about this. => وسنُسأل عن النعم أيضًا. جاع النبي ﷺ يومًا، فأعطاه صديق تمرًا وماء باردًا. فأخبرهم أنهم سيُسألون عن هذا النعيم.
Allah will speak to each of us, with nobody in between. => وسيكلّم الله كل واحد منا، ليس بينه وبينه ترجمان.
He will say: I was sick, and you did not visit Me. The person will say: how could I visit You, when You are the Lord of the worlds? And Allah will say: My servant was sick. If you had visited him, you would have found Me with him. => يقول: مرضت فلم تعدني. فيقول: يا رب، كيف أعودك وأنت رب العالمين؟ فيقول: أما علمت أن عبدي فلانًا مرض فلم تعده؟ أما علمت أنك لو عدته لوجدتني عنده؟
Even the sheep with no horns will be given its rights from the sheep that butted it. => حتى الشاة التي بلا قرون يُؤخذ لها حقها من الشاة التي نطحتها.
Some will come with prayers and fasts, but they insulted this one and took from that one. Their good deeds are given away to the people they hurt, until nothing is left. => ويأتي بعض الناس بصلاة وصيام، وقد شتم هذا وأخذ مال هذا. فتُعطى حسناته لمن آذاهم حتى لا يبقى له شيء.
The first to be judged are three who fought, taught and gave only so that people would praise them. They are thrown into the Fire. => وأول من يُقضى عليهم ثلاثة: قاتل وعلّم وأنفق كل منهم ليمدحه الناس فقط. فيُلقون في النار.
So give what you can, even half a date. And if you do not have that, give a kind word. The Prophet ﷺ said that even this protects you. => فأعطِ ما تستطيع ولو نصف تمرة. فإن لم تجد فكلمة طيبة. أخبرنا النبي ﷺ أن هذا أيضًا يقي من النار.
Whoever does a speck's weight of good will see it. => المعنى: من عمل خيرًا، ولو بوزن ذرة صغيرة، فسيراه.
You found the bag that was short. A cheating scale can fool a market. It cannot fool the One who made the market. => وجدت الكيس الناقص. الميزان الغشاش قد يخدع سوقًا، ولا يخدع من خلق السوق.
The Quran says: woe to those who give less than they should. Do they not think they will be raised, for a mighty day? => يقول القرآن: ويل للمطففين. وهم الذين ينقصون الناس حقهم. ألا يظنون أنهم مبعوثون ليوم عظيم؟
On that day Allah sets up Scales that are perfectly fair. Nobody is wronged by anything, not even by the weight of a mustard seed. Allah brings it out and counts it. => في ذلك اليوم يضع الله الموازين القسط. فلا تُظلم نفس شيئًا، ولو كان مثقال حبة من خردل. يأتي الله بها ويحسبها.
Whose scale is heavy with good will live in happiness. => فمن ثقلت موازينه فهو في عيشة راضية.
Whose scale is light has lost, and his home is the Fire. => ومن خفّت موازينه فقد خسر، ومأواه النار.
A big, important man may come and not weigh as much as a mosquito's wing. => وقد يأتي الرجل العظيم السمين فلا يزن عند الله جناح بعوضة.
Do you know the heaviest thing on it? The Prophet ﷺ said: nothing is heavier than good character. => هل تعرف ما أثقل شيء فيه؟ أخبرنا النبي ﷺ أنه لا شيء أثقل من حسن الخلق.
Alhamdulillah fills the Scales. And there are two small phrases, light on the tongue and heavy there, that the Most Merciful loves: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim. => والحمد لله تملأ الميزان. وكلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم.
One man will see ninety-nine scrolls of his mistakes, each as long as the eye can see. Then one small card is brought. It says: La ilaha illallah, Muhammad is His servant and messenger. => ويرى رجل تسعة وتسعين سجلًا من ذنوبه، كل سجل مدّ البصر. ثم تُخرج بطاقة صغيرة، فيها: لا إله إلا الله، وأن محمدًا عبده ورسوله.
What can one card do against all this, he asks. He is told: you will not be wronged. And the card outweighs every scroll. => فيقول: يا رب، ما هذه البطاقة مع هذه السجلات؟ فيُقال له: إنك لا تُظلم. فترجح البطاقة على السجلات كلها.
We have given you al-Kawthar, the great abundance. => المعنى: أعطى الله النبي ﷺ الخير الكثير، ومنه نهر الكوثر.
You brought the water to everyone, even the last tent. Now I will tell you about water that ends all thirst. => أوصلت الماء إلى الجميع، حتى آخر خيمة. الآن أحكي لك عن ماء لا عطش بعده.
The Prophet ﷺ has a great Basin on that day. It takes a month to walk across. => للنبي ﷺ في ذلك اليوم حوض عظيم. مسيرته شهر.
Its water is whiter than milk and sweeter than honey, and it smells better than musk. Its cups are more than the stars on a clear night. => ماؤه أبيض من اللبن، وأحلى من العسل، ورائحته أطيب من المسك. وأكوابه أكثر من نجوم السماء في ليلة صافية.
Two streams pour into it from Paradise. Whoever drinks from it will never be thirsty again. => يصبّ فيه ميزابان من الجنة. من شرب منه لم يظمأ بعده أبدًا.
He said: I will be there before you. He will be waiting. => وأخبرنا أنه يسبقنا إلى الحوض. سيكون في انتظارنا.
His friends asked how he would know people he had never met. He said: your faces, hands and feet will shine from the water of wudu. => سأله أصحابه كيف يعرف أناسًا لم يلقهم. فأخبرهم أن وجوههم وأيديهم وأقدامهم تضيء من أثر الوضوء.
Some will come near and be turned away. He will call for them, and be told: you do not know what they changed after you. => ويقترب بعضهم فيُردّون. فيناديهم، فيُقال له: إنك لا تدري ما أحدثوا بعدك.
In Paradise there is a river given to him, called al-Kawthar. Its banks are tents of hollow pearl, and its mud is musk. => وفي الجنة نهر أعطاه الله له، اسمه الكوثر. على جانبيه قباب اللؤلؤ المجوّف، وطينه المسك.
To people who were treated unfairly he said: be patient until you meet me at the Basin. => وأوصى من يُظلمون أن يصبروا حتى يلقوه على الحوض.
On the day you see the believing men and women, their light running ahead of them and on their right: Good news for you today: gardens with rivers flowing beneath them, where you will stay forever. That is the great success. => المعنى: يوم ترى نور المؤمنين والمؤمنات يسير أمامهم وعن يمينهم، ويُبشَّرون بجنات يبقون فيها إلى الأبد. وهذا هو الفوز العظيم.
Everyone is across. Sit. There is another bridge we are told about. => عبر الجميع. اجلس. هناك جسر آخر أُخبرنا عنه.
It is called As-Sirat. Before it there is darkness. On the other side is Jannah. => اسمه الصراط. قبله ظلمة. وفي الجهة الأخرى الجنة.
It is laid over the Fire, and everyone must pass that way. => يُضرب فوق جهنم، ولا بد أن يمرّ عليه الجميع.
It is slippery, and along its sides are hooks, like the thorns of the sa'dan plant. Only Allah knows how large they are. => إنه زلق، وعلى جانبيه خطاطيف كشوك السعدان، لا يعلم قدر عظمها إلا الله.
The Quran says the light of the believers will run ahead of them and on their right. They will say: our Lord, make our light complete, and forgive us. => ويخبرنا القرآن أن نور المؤمنين يسعى أمامهم وعن أيمانهم، ويقولون: ربنا أتمم لنا نورنا واغفر لنا.
Those who only pretended to believe will call out: wait for us, let us share your light. And a wall is set between them, with a door. Inside it is mercy. => وينادي المنافقون: انظرونا نقتبس من نوركم، أي انتظرونا. فيُضرب بينهم سور له باب، باطنه فيه الرحمة.
Two things are sent to stand on either side of the bridge: trust, and family. That is why we keep promises. That is why we call our grandmothers. => وتُرسل الأمانة والرحم، فتقومان على جانبي الصراط. لذلك نحفظ الوعد. ولذلك نصل جداتنا.
The Prophet ﷺ crosses first, with his people. Then he stands there asking for us: my Lord, save, save. => يعبر النبي ﷺ أولًا مع أمته. ثم يقف يدعو لنا: رب سلّم سلّم.
Some cross like the blink of an eye. Some like lightning, some like the wind, some like birds and fast horses, some running, some walking. The last is dragged across. => منهم من يمرّ كطرف العين، ومنهم كالبرق، وكالريح، وكالطير، وكأجود الخيل، ومنهم من يركض، ومنهم من يمشي. وآخرهم يُسحب سحبًا.
Some arrive safe. Some arrive scratched. And some fall. => فناجٍ سالم. وناجٍ مخدوش. ومنهم من يسقط.
Those who are safe do not forget them. They plead: our Lord, our brothers! They prayed with us and fasted with us. And Allah says: go, and bring out anyone with faith in the heart, even the weight of a speck. => والناجون لا ينسونهم. يناشدون ربهم من أجل إخوانهم الذين كانوا يصلون معهم ويصومون معهم. فيأذن الله لهم أن يُخرجوا كل من في قلبه إيمان، ولو مثقال ذرة.
They are put in the River of Life, and they grow again like seeds beside a stream. The very last one to leave the Fire is given as much as this world, and ten times more. => فيُلقون في نهر الحياة، فينبتون كما تنبت الحبة بجانب السيل. وآخر من يخرج من النار يُعطى مثل الدنيا وعشرة أمثالها.
Allah wrote: My mercy overcomes My anger. He kept ninety-nine parts of mercy for that day. => كتب الله: إن رحمتي تغلب غضبي. وأخّر تسعًا وتسعين رحمة لذلك اليوم.
So we gather light while we can. And we ask Allah to carry us, because nobody crosses without His mercy. => فنحن نجمع النور ما دمنا نستطيع. ونسأل الله أن يبلّغنا، فلا أحد يعبر إلا برحمته.
We take away any bitterness that was in their hearts. They are brothers, on couches, facing each other. => المعنى: أزال الله كل حقد من قلوبهم، فهم إخوة يجلسون وجهًا لوجه.
Two friends walked in together who would not walk side by side this morning. That is what this last story is about. => دخل معًا صديقان لم يرضيا هذا الصباح أن يمشيا جنبًا إلى جنب. وعن هذا هي هذه الحكاية.
When the believers have crossed the great bridge, they are not taken straight in. They are stopped at one more bridge, between the Fire and the Garden. => إذا عبر المؤمنون الجسر الكبير، لم يدخلوا مباشرة. يُحبسون على قنطرة أخرى بين الجنة والنار.
There, every wrong between them is settled. They give each other back what was owed, until nobody owes anybody. => وهناك تُسوّى كل مظلمة كانت بينهم. يردّ بعضهم إلى بعض ما عليه، حتى لا يبقى لأحد عند أحد شيء.
Only when they are clean of all of it are they let into Paradise. Nobody carries a grudge through that gate. => فإذا نُقّوا من ذلك كله أُذن لهم بدخول الجنة. لا يدخل أحد من ذلك الباب وفي قلبه حقد.
And the Prophet ﷺ said that each of them will find the way to their home in Paradise better than they knew the way to their home here. => وأخبرنا النبي ﷺ أن أحدهم أعرف ببيته في الجنة منه ببيته الذي كان في الدنيا.
He told us not to wait. If you have wronged someone, ask them today, before a day comes when there is no money to pay with, only good deeds. => وأوصانا ألّا ننتظر. إن كنت ظلمت أحدًا فاستسمحه اليوم، قبل يوم لا مال فيه يُدفع، بل الحسنات.
Every Monday and Thursday Allah forgives the people who believe in Him. But two who are angry with each other are left until they make peace. => في كل اثنين وخميس يغفر الله للمؤمنين به. لكن المتخاصمَين يُتركان حتى يصطلحا.
He said that putting things right between people is higher than fasting, prayer and charity. Scholars explain that he meant the extra ones. And he said that nobody forgives without Allah raising their honor. => وأخبرنا أن إصلاح ذات البين أفضل من درجة الصيام والصلاة والصدقة. ويقول العلماء إن المقصود النوافل. وأخبرنا أن من عفا زاده الله عزًا.
There are people who will stand on the Heights, between the two places, looking at the Garden and hoping. To them it is said: enter Paradise. No fear for you now, and no sadness. => وهناك رجال على الأعراف، بين المكانين، ينظرون إلى الجنة ويطمعون. فيُقال لهم: ادخلوا الجنة، لا خوف عليكم ولا أنتم تحزنون.
O soul at peace, return to your Lord, pleased and pleasing to Him. Come in among My servants. Come into My Garden. => المعنى: يُقال للنفس المطمئنة: عودي إلى ربك راضية وهو راضٍ عنك، وادخلي مع عباده إلى جنته.
The sun is up, and you are home. This is the last campfire, so I saved the best for it. => أشرقت الشمس، وأنت في بيتك. هذه آخر نار نجلس عندها، فادّخرت لها أجمل ما عندي.
Paradise is brought near. It has eight gates. The Prophet ﷺ is the first to knock, and the keeper says: I was told not to open for anyone before you. => تُقرَّب الجنة. ولها ثمانية أبواب. والنبي ﷺ أول من يطرق، فيقول الخازن: بك أُمرت، لا أفتح لأحد قبلك.
His people came last in this world, and they go in first. The first group shine like the full moon. Seventy thousand of them walk in side by side, all at once. => جاءت أمته آخرًا في الدنيا، وتدخل أولًا. أول مجموعة وجوههم كالقمر ليلة البدر. سبعون ألفًا يدخلون جنبًا إلى جنب، دفعة واحدة.
The poor go in before the rich, by half a day of that time. It is five hundred years. => ويدخل الفقراء قبل الأغنياء بنصف يوم من ذلك الوقت. وهو خمسمئة سنة.
The gates are already open, and the angels say: peace be upon you. You did well. Come in, and stay forever. => الأبواب مفتوحة، والملائكة تقول: سلام عليكم طبتم، فادخلوها خالدين.
Parents, husbands, wives and children who were good come in together. Angels greet them from every gate: peace, because you were patient. => ويدخل الآباء والأزواج والأولاد الصالحون معًا. وتسلّم عليهم الملائكة من كل باب: سلام عليكم بما صبرتم.
There are no quarrels there. Their hearts are like one heart. They rest in the shade with the people they love. => لا خصام هناك. قلوبهم على قلب واحد. ويرتاحون في الظل مع من يحبون.
A voice calls: you will be well and never sick. You will live and never die. You will be young and never grow old. => وينادي منادٍ: إن لكم أن تصحّوا فلا تسقموا أبدًا، وإن لكم أن تحيوا فلا تموتوا أبدًا، وإن لكم أن تشبّوا فلا تهرموا أبدًا.
Then death itself is brought, in the shape of a ram, and it is ended. No more death, for anyone. => ثم يُؤتى بالموت كهيئة كبش، فيُذبح. فلا موت بعد ذلك لأحد.
And to the people of the Fire it is said as well: no more death. That is their sorrow. => ويُقال ذلك لأهل النار أيضًا: لا موت. فذلك حزنهم.
Allah asks: are you pleased? They say: how could we not be? He says: I will give you something better. I am pleased with you, and I will never be angry with you again. => ويسألهم الله: هل رضيتم؟ فيقولون: وما لنا لا نرضى؟ فيقول: ألا أعطيكم أفضل من ذلك؟ أُحلّ عليكم رضواني، فلا أسخط عليكم بعده أبدًا.
Then the veil is lifted, and they see their Lord, as clearly as you see the full moon. Nothing they were given is dearer to them than that. => ثم يُكشف الحجاب، فيرون ربهم واضحًا كما ترى القمر ليلة البدر. ولم يُعطوا شيئًا أحب إليهم من ذلك.
No eye has seen what is waiting there. So keep your lantern lit. Assalamu alaikum, traveler. => لم ترَ عين ما ينتظر هناك. فأبقِ فانوسك مضيئًا. السلام عليك أيها المسافر.
# ---- Path of Light: every account. Plain words, not the text of the verses or hadith. The source is beside each one in the game. ----
Only Allah knows when the Hour is. The Prophet ﷺ was told to say so. => لا يعلم متى الساعة إلا الله. وقد أُمر النبي ﷺ أن يقول ذلك.
It comes suddenly. Two people with a cloth between them will not finish their sale. Someone will lift food to his mouth and not eat it. => تأتي فجأة. يكون الرجلان قد نشرا ثوبًا بينهما فلا يتمّان البيع. ويرفع أحدهم اللقمة إلى فمه فلا يأكلها.
Ten great signs come before it: the smoke, the Dajjal, the beast, the sun rising from the west, the return of Isa son of Maryam, Gog and Magog, three great landslides in the east, the west and Arabia, and a fire from Yemen that drives people to their gathering place. => تسبقها عشر علامات كبرى: الدخان، والدجال، والدابة، وطلوع الشمس من مغربها، ونزول عيسى ابن مريم، ويأجوج ومأجوج، وثلاثة خسوف: بالمشرق وبالمغرب وبجزيرة العرب، ونار تخرج من اليمن تطرد الناس إلى محشرهم.
When the sun rises from the west everyone will believe, but belief that begins only then will not help. => إذا طلعت الشمس من مغربها آمن الناس كلهم، لكن من لم يؤمن إلا حينئذ لا ينفعه إيمانه.
The last Hour will come on a Friday. => تقوم الساعة في يوم جمعة.
The Horn is a thing that is blown into. => الصور قرن يُنفخ فيه.
The angel of the Horn has it at his lips, listening for the order. The Prophet ﷺ taught us to say: Allah is enough for us, and He is the best to rely on. (Al-Albani graded this sound, Zubair Ali Zai weak.) => صاحب الصور قد وضعه على فمه، يستمع متى يُؤمر. وعلّمنا النبي ﷺ أن نقول: حسبنا الله ونعم الوكيل. (صححه الألباني، وضعّفه زبير علي زئي.)
At the first blast, everyone in the heavens and on the earth falls, except whoever Allah wills. => عند النفخة الأولى يُصعق من في السماوات ومن في الأرض، إلا من شاء الله.
People will be in the middle of an argument. They will have no time to leave a message or go home. => تأخذهم وهم يتجادلون، فلا يستطيعون أن يوصوا، ولا أن يرجعوا إلى أهلهم.
Between the two blasts is forty. Abu Hurairah would not say if it was days, months or years. => بين النفختين أربعون. ولم يقل أبو هريرة أهي أيام أم شهور أم سنوات.
The sky splits and turns rose-red. The stars fall and scatter. The sun is wrapped up, and the sun and moon are joined. => تنشقّ السماء وتصير حمراء كالوردة. وتتساقط النجوم وتتناثر. وتُكوَّر الشمس، ويُجمع الشمس والقمر.
The mountains are moved, become like fluffed wool, and vanish until the land is level. The seas burst out. => تُسيَّر الجبال وتصير كالصوف المنفوش، ثم تزول حتى تستوي الأرض. وتتفجر البحار.
The earth shakes with its last earthquake, throws out what is inside it, and tells its news, because its Lord told it to. => تُزلزل الأرض زلزالها الأخير، وتُخرج ما في داخلها، وتحدّث بأخبارها لأن ربها أمرها بذلك.
This earth is changed for another earth, and the heavens too. => تُبدَّل هذه الأرض بأرض أخرى، وكذلك السماوات.
Allah holds the earth and rolls up the heavens and says: I am the King. Where are the kings of the earth? => يقبض الله الأرض ويطوي السماوات، ثم يقول: أنا الملك، أين ملوك الأرض؟
Allah sends water from the sky, and bodies grow again. Everything of a person had turned to dust except one small bone at the base of the back, and from it they are made again. => ينزل الله من السماء ماء، فتنبت الأجساد من جديد. كل شيء من الإنسان يبلى إلا عظمًا صغيرًا في أسفل الظهر، ومنه يُركَّب الخلق مرة أخرى.
At the second blast, all at once, everyone is standing and looking. => عند النفخة الثانية، فجأة، يقوم الجميع وينظرون.
The Prophet ﷺ will be the first to wake, and will find Musa holding the side of the Throne. => يكون النبي ﷺ أول من يفيق، فيجد موسى ممسكًا بجانب العرش.
A smoke covers the people. A creature comes out of the earth and speaks to them. => يغشى الناس دخان. وتخرج دابة من الأرض تكلّمهم.
You think the mountains are solid, but they will drift past like clouds. => ترى الجبال فتظنها ثابتة، وهي تمرّ كما يمرّ السحاب.
Someone asked: who can give life to bones that have crumbled? Say: the One who made them the first time. => سأل أحدهم: من يحيي العظام وقد بليت؟ والجواب: يحييها الذي خلقها أول مرة.
The earth opens for Muhammad ﷺ before anyone else. (Al-Albani graded this sound, Zubair Ali Zai weak.) => محمد ﷺ أول من تنشقّ عنه الأرض. (صححه الألباني، وضعّفه زبير علي زئي.)
The Quran gives that day many names: the Day of Decision, the Day of Gathering, the Day of Meeting, the Day of Regret, the Striking Calamity. => يسمّي القرآن ذلك اليوم أسماء كثيرة: يوم الفصل، ويوم الجمع، ويوم التلاق، ويوم الحسرة، والقارعة.
People come out of their graves and hurry toward the caller, like locusts spreading. => يخرج الناس من قبورهم ويسرعون إلى الداعي، كأنهم جراد منتشر.
They ask: who woke us from our sleeping place? The answer comes: this is what the Most Merciful promised. => يسألون: من بعثنا من مرقدنا؟ ويأتي الجواب: هذا ما وعد الرحمن.
They are gathered barefoot and unclothed, as they were first created. It will be too serious for anyone to look at another. => يُحشرون حفاة عراة كما خُلقوا أول مرة. والأمر أشد من أن ينظر أحد إلى أحد.
The first to be clothed is Ibrahim. => أول من يُكسى إبراهيم عليه السلام.
The land is reddish-white like a loaf of fine bread, with no landmarks. => الأرض بيضاء تميل إلى الحمرة كقرصة الخبز النقي، ليس فيها علامة لأحد.
Every voice is hushed before the Most Merciful. Only a whisper is heard. => تخشع الأصوات للرحمن، فلا يُسمع إلا همس.
The day is as long as fifty thousand years. => طول ذلك اليوم خمسون ألف سنة.
The sun is brought within a mile. People sweat as much as their deeds deserve: some to the knees, some to the waist, some to the mouth. => تُدنى الشمس حتى تكون قدر ميل. ويعرق الناس على قدر أعمالهم: منهم إلى ركبتيه، ومنهم إلى وسطه، ومنهم إلى فمه.
A person runs from his brother, his mother, his father, his wife and his children. => يفرّ المرء من أخيه وأمه وأبيه وزوجته وأولاده.
That day turns the hair of children white, and a nursing mother forgets her baby. => يوم يجعل الأطفال شيبًا، وتذهل فيه المرضعة عن رضيعها.
Every soul comes with one who drives it and one who bears witness. => تأتي كل نفس معها من يسوقها ومن يشهد عليها.
The angels stand rank upon rank. Eight carry the Throne. => تقف الملائكة صفًا صفًا. ويحمل العرش ثمانية.
The Fire is brought into view with seventy thousand reins, and seventy thousand angels hold each rein. => يُؤتى بجهنم لها سبعون ألف زمام، ومع كل زمام سبعون ألف ملَك.
Some are gathered on their faces. The One who made them walk on two feet is able to do that. => يُحشر بعضهم على وجوههم. والذي أمشاهم على رجلين قادر على ذلك.
People are gathered in three ways: some hoping and fearing, some riding two, three or ten to a camel, and the rest driven by a fire that stays with them. => يُحشر الناس على ثلاث طرائق: راغبين راهبين، واثنان وثلاثة وعشرة على بعير، وتحشر بقيتهم نار تلازمهم.
Whose is the kingdom today? It is Allah's, the One. No injustice today. => لمن الملك اليوم؟ لله الواحد القهار. لا ظلم اليوم.
Allah gives shade to seven: a fair ruler, a youth who grew up in worship, one whose heart is attached to the mosque, two who love each other for Allah, one who refuses temptation out of fear of Allah, one who gives in secret, and one who remembers Allah alone and weeps. => سبعة يظلهم الله: إمام عادل، وشاب نشأ في عبادة ربه، ورجل قلبه معلّق في المساجد، واثنان تحابّا في الله، ومن دُعي إلى الحرام فامتنع خوفًا من الله، ومن تصدّق سرًا، ومن ذكر الله وحده ففاضت عيناه.
Allah asks: where are those who loved each other for My glory? Today I shade them. => يقول الله: أين المتحابون بجلالي؟ اليوم أظلهم في ظلي.
Whoever gives more time to someone who cannot pay a debt, or lets it go, is given that shade. => من أمهل من لا يقدر على سداد دينه، أو أسقطه عنه، كان له ذلك الظل.
Surah Al-Baqarah and Surah Al Imran come like two clouds or two flocks of birds, pleading for those who recited them. => تأتي سورة البقرة وسورة آل عمران كأنهما غمامتان أو جماعتان من الطير، تدافعان عن أصحابهما.
Those who kept back the share of the poor are punished with that very gold and silver. => من منع زكاة ماله عُذّب بذلك الذهب والفضة.
Some faces are bright, laughing at good news. Others are covered in dust. => وجوه مشرقة ضاحكة مستبشرة. ووجوه أخرى عليها غبار.
The whole world will feel as if it had lasted one hour, or one evening, or one morning. => يشعر الناس كأن الدنيا كلها كانت ساعة، أو عشية، أو ضحى.
Nobody is left behind. Everyone is brought before their Lord in rows. => لا يُترك أحد. يُعرض الجميع على ربهم صفًا.
Each person comes alone, just as they were first created, with everything they owned left behind. => يأتي كل إنسان وحده كما خُلق أول مرة، وقد ترك وراءه كل ما كان يملك.
All people, the first and the last, are on one level place. Everyone can hear the caller, and one look can take them all in. => يُجمع الناس كلهم، الأولون والآخرون، في أرض واحدة مستوية. يسمعهم الداعي، ويبلغهم البصر.
People become three groups: those of the right, those of the left, and those who raced ahead. They are the ones brought near. => يكون الناس ثلاث جماعات: أصحاب اليمين، وأصحاب الشمال، والسابقون. وهم المقرّبون.
A pilgrim fell and died at Arafat. The Prophet ﷺ said he will be raised saying labbayk. => وقع حاجّ عن راحلته بعرفة فمات. فأخبر النبي ﷺ أنه يُبعث يوم القيامة ملبّيًا.
Someone wounded in Allah's cause comes with a wound the color of blood and the scent of musk. => من جُرح في سبيل الله يأتي وجرحه لونه لون الدم، وريحه ريح المسك.
Every human, jinn or creature that hears the call to prayer will be a witness for the one who called it. => كل إنس أو جنّ أو شيء يسمع صوت المؤذّن يشهد له يوم القيامة.
Those who are fair, in ruling and with their families, sit on pulpits of light. => المقسطون الذين يعدلون في حكمهم وأهليهم على منابر من نور.
The proud are gathered as small as specks, with shame covering them from every side. => يُحشر المتكبرون صغارًا أمثال الذرّ، يغشاهم الذل من كل مكان.
Whoever turned away from Allah's reminder is raised blind, and asks: my Lord, why, when I used to see? => من أعرض عن ذكر الله يُحشر أعمى، فيسأل ربه لماذا وقد كان بصيرًا.
Everyone who betrayed a trust has a flag that shows what they did. => لكل غادر لواء يُعرف به غدره.
What people greedily held back is hung around their necks. Whoever took land that was not theirs wears it, down through seven earths. => يُطوَّق البخلاء بما بخلوا به. ومن أخذ أرضًا ليست له طُوّقها من سبع أرضين.
Whoever stole from what belonged to everybody comes carrying it: a sheep bleating, a horse neighing, a camel grunting. => من سرق من المال العام جاء يحمله: شاة تثغو، أو فرسًا يحمحم، أو بعيرًا له رغاء.
Someone who kept begging from people comes with no flesh on his face. => من لا يزال يسأل الناس يأتي وليس في وجهه قطعة لحم.
No friend asks after a friend. The guilty would give up everyone on earth to be saved. => لا يسأل صديق عن صديقه. ويتمنى المجرم لو يفتدي بكل من في الأرض لينجو.
The wrongdoer bites his hands and says: I wish I had followed the Messenger. I wish I had not taken that one for a friend. => يعضّ الظالم على يديه، ويتمنى لو أنه اتبع الرسول ولم يتخذ فلانًا صديقًا.
Those who were followed turn away from those who followed them. => يتبرأ المتبوعون من الذين اتبعوهم.
Shaytan says: Allah's promise to you was true. I made you a promise, and I broke it. I only called you, and you answered. Blame yourselves. => يعترف الشيطان لمن أطاعوه أن وعد الله كان حقًا، وأنه وعدهم فأخلفهم. ما فعل إلا أن دعاهم فاستجابوا له، فليلوموا أنفسهم.
The greatest terror does not sadden the good. The angels meet them and say: this is your day. => الصالحون لا يحزنهم الفزع الأكبر. تستقبلهم الملائكة وتقول: هذا يومكم.
People wait so long that they look for someone to ask their Lord to relieve them. => يطول انتظار الناس حتى يبحثوا عمّن يشفع لهم إلى ربهم ليريحهم.
They go to Adam, then Nuh, Ibrahim, Musa and Isa. Each sends them on to the next. => يذهبون إلى آدم، ثم نوح، ثم إبراهيم، ثم موسى، ثم عيسى. وكل واحد يرسلهم إلى الذي بعده.
Isa sends them to Muhammad ﷺ. He bows down and praises Allah with words Allah gives him then. => ويرسلهم عيسى إلى محمد ﷺ. فيسجد ويحمد الله بمحامد يلهمه الله إياها حينئذ.
He is told: raise your head. Ask, and you will be given. Intercede, and it will be accepted. He says: my people, my Lord. => فيُقال له: ارفع رأسك، سل تُعطه، واشفع تُشفّع. فيقول: أمتي يا رب.
This is the Praised Station. => هذا هو المقام المحمود.
He ﷺ is the first to intercede, and the first whose intercession is accepted. => هو ﷺ أول شافع وأول مشفَّع.
Every prophet had one prayer sure to be answered. He ﷺ kept his for his people on that day. => لكل نبي دعوة مستجابة. وادّخر هو ﷺ دعوته شفاعة لأمته في ذلك اليوم.
He was given a choice: half of his people in Paradise, or intercession. He chose intercession, for everyone who dies without worshipping anything beside Allah. => خُيّر بين أن يدخل نصف أمته الجنة وبين الشفاعة، فاختار الشفاعة. وهي لمن مات لا يشرك بالله شيئًا.
The happiest with it is whoever says La ilaha illallah sincerely from the heart. => أسعد الناس بها من قال لا إله إلا الله خالصًا من قلبه.
It is also for those of his people who did major sins. => وهي أيضًا لأصحاب الكبائر من أمته.
Nobody intercedes except by Allah's permission. => لا يشفع أحد إلا بإذن الله.
The Quran comes as an intercessor for those who recited it. => يأتي القرآن شفيعًا لأصحابه الذين قرؤوه.
The angels, the prophets and the believers intercede. => تشفع الملائكة والأنبياء والمؤمنون.
Whoever said La ilaha illallah with the weight of a barley grain of good in the heart is brought out of the Fire. Then the weight of a wheat grain. Then the weight of a speck. => يُخرج من النار من قال لا إله إلا الله وفي قلبه من الخير وزن شعيرة. ثم وزن برّة. ثم وزن ذرة.
Then Allah says that by His might He will bring out everyone who said La ilaha illallah. => ثم يقول الله إنه بعزته سيُخرج منها من قال لا إله إلا الله.
Last of all, the Most Merciful brings out people who had never done any good. => وفي آخر الأمر يُخرج أرحم الراحمين منها قومًا لم يعملوا خيرًا قط.
The banner of praise is in his hand ﷺ. Adam and every other prophet stand under it, and he says: this is no boast. (Al-Albani graded this sound, Zubair Ali Zai weak.) => بيده ﷺ لواء الحمد. وآدم ومن بعده من الأنبياء تحت لوائه، ويقول: ولا فخر. (صححه الألباني، وضعّفه زبير علي زئي.)
Whoever hears the call to prayer, and then asks Allah to raise Muhammad ﷺ to the Praised Station, will have his intercession. => من سمع الأذان ثم سأل الله أن يبعث محمدًا ﷺ المقام المحمود، حلّت له شفاعته.
Those who did wrong and never turned back will have no close friend and nobody to speak for them. => الظالمون الذين لم يتوبوا ليس لهم صديق قريب ولا شفيع.
Noble angels write down everything we do and say. => ملائكة كرام يكتبون كل ما نفعله ونقوله.
A good deed you intend is written as one. Done, it is written as ten, and up to seven hundred times and more. A wrong you give up is written as a good deed. Done, it is written as one. => من همّ بحسنة كُتبت له حسنة. فإن عملها كُتبت عشرًا، إلى سبعمئة ضعف وأكثر. ومن همّ بسيئة فتركها كُتبت له حسنة. فإن عملها كُتبت سيئة واحدة.
Each person's book is brought out, wide open: read your book. => يُخرج لكل إنسان كتابه مفتوحًا، ويُقال له: اقرأ كتابك.
It leaves out nothing, small or great. Everyone finds what they did in front of them. => لا يترك صغيرة ولا كبيرة. ويجد كل واحد ما عمله أمامه.
Every nation is kneeling, and is called to its book. => كل أمة جاثية على ركبها، تُدعى إلى كتابها.
Those given their book in the right hand say: here, read my book. Their account is easy, and they go back to their people happy. => من أُعطي كتابه بيمينه يقول: اقرؤوا كتابي. وحسابه يسير، ويرجع إلى أهله مسرورًا.
Those given it in the left hand, or behind the back, wish they had never been given it. => ومن أُعطيه بشماله أو من وراء ظهره يتمنى لو أنه لم يُعطه.
The record of the good is in Illiyyun. The record of the wicked is in Sijjin. => كتاب الأبرار في عليين. وكتاب الفجار في سجّين.
The easy account means only being shown your deeds. Whoever is questioned closely about them is ruined. => الحساب اليسير هو أن تُعرض الأعمال فقط. أما من نُوقش الحساب فقد هلك.
Allah brings a believer close, covers him, and says: I hid these sins for you in the world, and I forgive them today. => يدني الله المؤمن ويستره ويقول: سترتها عليك في الدنيا، وأنا أغفرها لك اليوم.
A man is shown his small sins and told each is replaced by a good deed. He says: my Lord, I did things I do not see here. => تُعرض على رجل صغار ذنوبه، ويُقال له إن له مكان كل سيئة حسنة. فيقول: رب قد عملت أشياء لا أراها ها هنا.
Whoever repents, believes and does good, Allah changes their bad deeds into good ones. => من تاب وآمن وعمل صالحًا بدّل الله سيئاته حسنات.
If someone denies, his mouth is sealed, and his hands, feet and skin speak. => إذا أنكر أحدهم خُتم على فمه، وشهدت يداه ورجلاه وجلده.
The earth shines with the light of its Lord. The book is laid open, and the prophets and the witnesses are brought. => تشرق الأرض بنور ربها. ويُوضع الكتاب، ويُجاء بالنبيين والشهداء.
Every people is called with its record. Nobody is wronged by even as much as a thread. => يُدعى كل قوم بكتابهم. ولا يُظلم أحد ولو بقدر خيط رفيع.
Every secret is tested on that day. => في ذلك اليوم تُختبر السرائر وتُكشف.
Nobody carries the load of another. Each person sees what they worked for, and is repaid in full. => لا يحمل أحد ذنب غيره. ويرى كل إنسان ما سعى إليه، ويُجزى عليه الجزاء الأوفى.
Whoever covers the fault of a Muslim, Allah covers his on the Day of Resurrection. => من ستر مسلمًا ستره الله يوم القيامة.
Nobody's feet move until they are asked about their life, their knowledge, their wealth and how they earned and spent it, and their body. (Al-Albani graded this sound, Zubair Ali Zai weak.) => لا تزول قدما العبد حتى يُسأل عن عمره، وعن علمه، وعن ماله من أين اكتسبه وفيم أنفقه، وعن جسمه. (صححه الألباني، وضعّفه زبير علي زئي.)
The first deed looked at is prayer. If something is missing, it is completed from extra prayers. => أول ما يُحاسب به العبد الصلاة. فإن نقص منها شيء أُكمل من تطوّعه.
The first matter judged between people is the shedding of blood. => أول ما يُقضى فيه بين الناس في الدماء.
Hearing, sight and the heart will all be asked about. => السمع والبصر والقلب، كلها يُسأل عنها الإنسان.
We will be asked about every comfort, even dates and cool water. => سنُسأل عن كل نعيم، حتى التمر والماء البارد.
Allah will speak to each person with no translator between them. => يكلّم الله كل واحد ليس بينه وبينه ترجمان.
Protect yourself from the Fire, even with half a date in charity. If you have none, with a good word. => اتقوا النار ولو بشق تمرة. فمن لم يجد فبكلمة طيبة.
Allah will say: I was sick and you did not visit Me. I was hungry and you did not feed Me. I was thirsty and you did not give Me a drink. It was His servant who was sick, hungry and thirsty. => يقول الله: مرضت فلم تعدني، واستطعمتك فلم تطعمني، واستسقيتك فلم تسقني. والذي مرض وجاع وعطش هو عبده.
The truly bankrupt person comes with prayer, fasting and charity, but hurt so many people that his good deeds are given to them. When these run out, their sins are put on him. => المفلس حقًا من يأتي بصلاة وصيام وزكاة، وقد آذى كثيرًا من الناس، فيُعطون من حسناته. فإن انتهت أُخذ من ذنوبهم فوُضعت عليه.
Every right is given back, even to the hornless sheep from the horned one. => تُردّ الحقوق كلها إلى أهلها، حتى يُؤخذ للشاة التي بلا قرون من الشاة ذات القرون.
The messengers are asked too. Nuh's people deny that he warned them, and the people of Muhammad ﷺ bear witness for him. => ويُسأل المرسلون أيضًا. ينكر قوم نوح أنه أنذرهم، فتشهد له أمة محمد ﷺ.
The first judged are a fighter, a scholar and a rich giver who did it all to be praised. They are thrown into the Fire. => أول من يُقضى عليهم مقاتل وعالم وغني متصدّق، فعلوا ذلك كله ليُمدحوا. فيُلقون في النار.
Whoever eases someone's hardship, Allah eases one of theirs on that day. => من فرّج عن مسلم كربة، فرّج الله عنه كربة من كربات ذلك اليوم.
Doing wrong to others will be darkness on the Day of Resurrection. => الظلم ظلمات يوم القيامة.
A witness is brought from every people, and Muhammad ﷺ is brought as a witness. => يُؤتى من كل أمة بشهيد، ويُؤتى بمحمد ﷺ شهيدًا.
Allah gathers the messengers and asks how people answered them. They say: we have no knowledge. You know everything unseen. => يجمع الله الرسل فيسألهم كيف أجابهم الناس. فيقولون: لا علم لنا، إنك أنت علام الغيوب.
Allah asks Isa: did you tell people to worship you and your mother? He says: glory to You! I told them only what You commanded me: worship Allah, my Lord and your Lord. => يسأل الله عيسى إن كان دعا الناس إلى عبادته وعبادة أمه. فيسبّح ربه، ويقول إنه ما قال لهم إلا ما أمره به: أن اعبدوا الله ربي وربكم.
Allah says: this is the day when truthful people are helped by their truth. => يقول الله: هذا يوم ينفع الصادقين صدقهم.
Allah will not look at a person who kept spare water from a traveler, one who gave his promise to a ruler only for gain, or one who swore a false oath to sell his goods. => لا ينظر الله إلى رجل منع ابن السبيل ماء زائدًا عنه، ورجل بايع إمامًا من أجل الدنيا فقط، ورجل حلف كاذبًا ليبيع سلعته.
Someone who refused to believe is asked: if you had the whole earth in gold, would you give it to be free? Yes, he says. He is told: you were asked for something easier than that. => يُسأل الكافر: لو كان لك ملء الأرض ذهبًا، أكنت تفتدي به؟ فيقول: نعم. فيُقال له: قد كنت سُئلت ما هو أيسر من ذلك.
Seventy thousand enter Paradise with no account at all, and with every thousand of them seventy thousand more. => يدخل الجنة سبعون ألفًا بلا حساب، ومع كل ألف منهم سبعون ألفًا.
Allah sets up fair Scales. Nobody is wronged, not even by the weight of a mustard seed. => يضع الله الموازين القسط. فلا تُظلم نفس شيئًا، ولو كان مثقال حبة من خردل.
Those whose scales are heavy are the successful, in a pleasant life. => من ثقلت موازينهم فهم المفلحون، في عيشة راضية.
Those whose scales are light have lost themselves. Their home is the Fire. => من خفّت موازينهم خسروا أنفسهم. ومأواهم النار.
Nothing is heavier on the Scales than good character. => ما من شيء أثقل في الميزان من حسن الخلق.
Two phrases are light on the tongue, heavy on the Scales and loved by the Most Merciful: SubhanAllahi wa bihamdihi, SubhanAllahil-Azim. => كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم.
Alhamdulillah fills the Scales. => الحمد لله تملأ الميزان.
A card with the testimony of faith outweighs ninety-nine scrolls of sins. => بطاقة فيها الشهادة ترجح على تسعة وتسعين سجلًا من الذنوب.
A huge man may not weigh a mosquito's wing before Allah. => قد يأتي الرجل العظيم السمين فلا يزن عند الله جناح بعوضة.
Whoever does a speck's weight of good will see it, and whoever does a speck's weight of wrong will see it. => من عمل مثقال ذرة من خير رآه، ومن عمل مثقال ذرة من شر رآه.
A good deed is multiplied. A bad deed is repaid only with one like it. => الحسنة تُضاعف. والسيئة لا يُجزى صاحبها إلا مثلها.
The balance is in Allah's hand. He lowers and raises. => الميزان بيد الله. يخفض ويرفع.
Woe to those who cheat in measuring. Do they not think they will be raised for a mighty day? => ويل للمطففين. وهم الذين ينقصون الكيل والوزن. ألا يظنون أنهم مبعوثون ليوم عظيم؟
Charity as small as one date, if it was earned honestly, Allah accepts and makes it grow until it is like a mountain. => من تصدّق بقدر تمرة من كسب طيب، قبلها الله وربّاها له حتى تكون مثل الجبل.
People come forward in separate groups to be shown what they did. => يخرج الناس جماعات متفرقة ليروا أعمالهم.
The deeds of those who did not expect to meet Allah become like scattered dust. => أعمال الذين لا يرجون لقاء الله تصير كالغبار المنثور.
Anas asked the Prophet ﷺ where to find him on that day. He said: look for me first at the bridge, then at the Scales, then at the Basin. => سأل أنس النبي ﷺ أين يجده في ذلك اليوم. فأخبره أن يطلبه أولًا على الصراط، ثم عند الميزان، ثم عند الحوض.
The Basin takes a month to cross. Its water is whiter than milk, its smell better than musk, its cups like the stars. Whoever drinks is never thirsty again. => الحوض مسيرة شهر. ماؤه أبيض من اللبن، وريحه أطيب من المسك، وكيزانه كنجوم السماء. من شرب منه فلا يظمأ أبدًا.
Its water is sweeter than honey, and two spouts from Paradise pour into it. => ماؤه أحلى من العسل، ويصبّ فيه ميزابان من الجنة.
It is as wide as from Aila to Sana in Yemen. => عرضه كما بين أيلة وصنعاء من اليمن.
He ﷺ goes there ahead of us. => يسبقنا هو ﷺ إلى الحوض.
He will know his people by their shining faces, hands and feet, from wudu. => يعرف أمته بوجوههم وأيديهم وأقدامهم المضيئة من أثر الوضوء.
Some who had known him are turned away, because of what they changed after him. => يُردّ عنه ناس كان يعرفهم، بسبب ما أحدثوا بعده.
Al-Kawthar is a river given to him, with tents of hollow pearl on both banks and mud of musk. => الكوثر نهر أُعطيه، حافتاه قباب اللؤلؤ المجوّف، وطينه المسك.
He ﷺ said: my pulpit is on my Basin. => أخبرنا هو ﷺ أن منبره على حوضه.
Every prophet has a basin, and he ﷺ hopes his will have the most visitors. (Al-Albani graded this sound, Zubair Ali Zai weak.) => لكل نبي حوض، ويرجو هو ﷺ أن يكون أكثرهم واردة. (صححه الألباني، وضعّفه زبير علي زئي.)
Be patient until you meet me at the Basin. => أوصى النبي ﷺ: اصبروا حتى تلقوني، وموعدكم الحوض.
The bridge is laid over the Fire. => يُضرب الصراط على جهنم.
Every one of you will come to it. Then Allah saves those who were mindful of Him, and leaves the wrongdoers there on their knees. => كلكم سيرد عليها. ثم ينجّي الله المتقين، ويترك الظالمين فيها جاثين على ركبهم.
People are in darkness beside the bridge when the earth is changed. => يكون الناس في الظلمة دون الجسر حين تُبدَّل الأرض.
The light of believing men and women runs ahead of them and on their right. They pray: our Lord, make our light complete. => يسعى نور المؤمنين والمؤمنات أمامهم وعن أيمانهم. ويدعون: ربنا أتمم لنا نورنا.
The hypocrites ask to borrow their light. A wall with a door is set between them, with mercy inside and punishment outside. => يطلب المنافقون أن يأخذوا من نورهم. فيُضرب بينهم سور له باب، باطنه فيه الرحمة، وظاهره من قِبله العذاب.
It is slippery, with clamps and hooks like the thorns of sa'dan, which catch people according to their deeds. => إنه زلق، وعليه خطاطيف وكلاليب كشوك السعدان، تخطف الناس بأعمالهم.
Abu Sa'id said he had been told it is thinner than a hair and sharper than a sword. => قال أبو سعيد إنه بلغه أن الجسر أدق من الشعرة وأحدّ من السيف.
Muhammad ﷺ and his people are the first to cross. => محمد ﷺ وأمته أول من يعبر.
Nobody speaks then but the messengers. They say: O Allah, save, save. => ولا يتكلم يومئذ إلا الرسل، ودعاؤهم: اللهم سلّم سلّم.
Trust and family ties are sent to stand on the two sides of the path. => تُرسل الأمانة والرحم فتقومان على جانبي الصراط.
People cross like the blink of an eye, like lightning, wind, birds, fast horses, running, walking, crawling, each by their deeds. => يعبر الناس كطرف العين، وكالبرق، وكالريح، وكالطير، وكأجود الخيل، ومنهم من يركض ومن يمشي ومن يزحف، كلٌّ بعمله.
Some are saved unharmed, some are saved after being scratched, and some fall into the Fire. The last to cross is dragged. => فناجٍ مسلَّم، وناجٍ مخدوش، ومن يسقط في نار جهنم. وآخر من يعبر يُسحب سحبًا.
Those who are safe plead for their brothers who prayed, fasted and did good with them. They are told to bring out whoever has a dinar's weight of faith, then half, then a speck. => يناشد الناجون من أجل إخوانهم الذين كانوا يصلون ويصومون ويعملون معهم. فيُؤذن لهم أن يخرجوا من في قلبه مثقال دينار من إيمان، ثم نصف دينار، ثم ذرة.
The Fire is not allowed to touch the marks of prostration, and the angels know people by them. => حرّم الله على النار أن تأكل أثر السجود، وبه تعرفهم الملائكة.
Those brought out are put in the River of Life and grow like seeds beside a stream. => يُلقى من يخرجون في نهر الحياة، فينبتون كما تنبت الحبة بجانب السيل.
The last person out of the Fire is given what equals the world and ten times more. => آخر من يخرج من النار يُعطى مثل الدنيا وعشرة أمثالها.
The Fire has seven gates. Its fuel is people and stones. Nineteen angels are set over it. => لجهنم سبعة أبواب. ووقودها الناس والحجارة. وعليها تسعة عشر من الملائكة.
The fire we know is one part of seventy of its heat. => نارنا هذه جزء من سبعين جزءًا من نار جهنم.
Its lightest punishment is an ember under the arch of the foot that makes the brain boil. => أهون أهلها عذابًا رجل توضع تحت قدميه جمرة يغلي منها دماغه.
Those promised good by Allah are kept far from it, and do not hear its sound. => الذين سبقت لهم من الله الحسنى مُبعَدون عنها، ولا يسمعون صوتها.
Whoever asks for Paradise three times, Paradise says: O Allah, let him in. Whoever asks three times to be saved from the Fire, the Fire says: O Allah, save him. => من سأل الله الجنة ثلاث مرات قالت الجنة: اللهم أدخله الجنة. ومن استجار من النار ثلاث مرات قالت النار: اللهم أجره من النار.
Those who walk to the mosque in the dark are promised complete light. => بُشّر المشّاؤون في الظلام إلى المساجد بالنور التام يوم القيامة.
Allah wrote: My mercy overcomes My anger. => كتب الله: إن رحمتي تغلب غضبي.
Allah made mercy a hundred parts. One part is all the love in this world. Ninety-nine He kept for the Day of Resurrection. => جعل الله الرحمة مئة جزء. جزء واحد منها هو كل ما في الدنيا من تراحم. وأخّر تسعة وتسعين ليوم القيامة.
Before the bridge a caller says: let everyone follow what they used to worship. Those who worshipped the sun follow the sun. This people stays, and waits for its Lord. => قبل الجسر ينادي منادٍ: تتبع كل أمة ما كانت تعبد. فمن كان يعبد الشمس تبع الشمس. وتبقى هذه الأمة تنتظر ربها.
On the day the Quran calls the day the Shin is uncovered, every believing man and woman bows down to Allah. Those who prayed only to be seen try to bow, and their backs stay stiff. => في اليوم الذي يقول القرآن فيه «يوم يُكشف عن ساق»، يسجد لله كل مؤمن ومؤمنة. ومن كان يسجد رياء يحاول أن يسجد، فيبقى ظهره مستقيمًا لا ينحني.
Among the first people to cross are the poor who left their homes for Allah. => من أول الناس عبورًا فقراء المهاجرين.
The Fire does not touch an eye that wept from awe of Allah, or an eye that stayed awake on guard for His sake. => عينان لا تمسّهما النار: عين بكت من خشية الله، وعين باتت تحرس في سبيل الله.
A mother who lost young children, even two, is shielded from the Fire by them. => الأم التي مات لها أولاد صغار، ولو اثنان، كانوا لها حجابًا من النار.
Do not lose hope in Allah's mercy. He forgives all sins. => لا تقنطوا من رحمة الله. إن الله يغفر الذنوب جميعًا.
After crossing, the believers are stopped at a bridge between Paradise and the Fire. They settle the wrongs between them, and are let in when they are cleansed. => بعد العبور يُحبس المؤمنون على قنطرة بين الجنة والنار. فيُقتصّ لبعضهم من بعض، حتى إذا نُقّوا أُذن لهم بالدخول.
Each one knows their home in Paradise better than their home in this world. => كل واحد منهم أعرف ببيته في الجنة منه ببيته في الدنيا.
Allah removes all bitterness from their hearts. => ينزع الله كل حقد من قلوبهم.
Ask forgiveness today from anyone you wronged, before a day with no money, when good deeds are taken to repay it. => استسمح اليوم من ظلمته، قبل يوم لا مال فيه، بل تُؤخذ فيه الحسنات.
Deeds are shown on Mondays and Thursdays, and people are forgiven, except two who hold a grudge. They are left until they make peace. => تُعرض الأعمال كل اثنين وخميس، فيُغفر للناس، إلا متخاصمَين. يُتركان حتى يصطلحا.
Mending things between people is higher than fasting, prayer and charity. (Al-Albani graded this sound, Zubair Ali Zai weak.) => إصلاح ذات البين أفضل من درجة الصيام والصلاة والصدقة. (صححه الألباني، وضعّفه زبير علي زئي.)
Whoever forgives, Allah raises in honor. => من عفا زاده الله عزًا.
A dua from the Quran: our Lord, forgive us and our brothers who believed before us, and leave no bitterness in our hearts. => دعاء من القرآن: ربنا اغفر لنا ولإخواننا الذين سبقونا بالإيمان ولا تجعل في قلوبنا غلًا للذين آمنوا.
The people of the Heights stand between the two, greet the people of Paradise and long to enter. They are told: enter Paradise, with no fear and no sadness. => أصحاب الأعراف بين الاثنين، يسلّمون على أهل الجنة ويطمعون أن يدخلوها. فيُقال لهم: ادخلوا الجنة لا خوف عليكم ولا أنتم تحزنون.
Close friends will be enemies that day, except those who were mindful of Allah. => يصير الأصدقاء في ذلك اليوم أعداء، إلا المتقين.
Paradise is brought near to those who were mindful of Allah. => تُقرَّب الجنة للمتقين.
The Prophet ﷺ is the first to knock. The keeper was ordered to open for nobody before him. => النبي ﷺ أول من يقرع بابها. وقد أُمر الخازن ألّا يفتح لأحد قبله.
It has eight gates. One, Ar-Rayyan, is for those who fasted. => لها ثمانية أبواب. واحد منها اسمه الريّان، يدخله الصائمون.
The gates are open when they arrive. The keepers say: peace be upon you, you have done well, enter and stay forever. => الأبواب مفتوحة حين يصلون. ويقول خزنتها: سلام عليكم طبتم فادخلوها خالدين.
The last community is the first to go in. => آخر الأمم هي أول من يدخل.
The first group have faces like the full moon. The next are like the brightest star. => أول جماعة وجوههم كالقمر ليلة البدر. والتي بعدها كأشد كوكب إضاءة.
Seventy thousand, or seven hundred thousand, enter together, the first and last at the same moment. => يدخل سبعون ألفًا، أو سبعمئة ألف، معًا، لا يدخل أولهم حتى يدخل آخرهم.
The poor enter five hundred years before the rich, which is half a day. => يدخل الفقراء قبل الأغنياء بخمسمئة سنة، وهي نصف يوم.
He ﷺ hoped that his people would be half of all the people of Paradise. => رجا هو ﷺ أن تكون أمته نصف أهل الجنة.
They enter with the good among their parents, spouses and children. Angels greet them from every gate. => يدخلونها ومن صلح من آبائهم وأزواجهم وأولادهم. وتسلّم عليهم الملائكة من كل باب.
Children who followed in faith are joined with their parents, and nobody loses any of their reward. => الأولاد الذين اتبعوا آباءهم بإيمان يُلحقون بهم، ولا ينقص من أجر أحد شيء.
They and their spouses rest in the shade on couches. It is said: enter Paradise, you and your spouses, full of joy. => هم وأزواجهم في ظلال على الأرائك. ويُقال: ادخلوا الجنة أنتم وأزواجكم تُحبَرون، أي مسرورين.
Spouses there are made pure. => ولهم فيها أزواج مطهرة.
The Quran also speaks of the Hur, companions of Paradise, compared to pearls kept safe. => ويذكر القرآن أيضًا الحور العين، ويشبّههن باللؤلؤ المكنون.
There are no quarrels and no hatred. Their hearts are like one heart. => لا اختلاف بينهم ولا تباغض. قلوبهم قلب واحد.
They are told: you will be healthy and never sick, live and never die, stay young and never grow old, be happy and never be in need. => يُقال لهم إنهم يصحّون فلا يمرضون، ويحيون فلا يموتون، ويشبّون فلا يهرمون، وينعمون فلا يبأسون أبدًا.
They thank Allah who took all sadness away from them. => يحمدون الله الذي أذهب عنهم كل حزن.
Death is brought in the shape of a ram and ended. The people of Paradise are happier than ever. => يُؤتى بالموت كهيئة كبش فيُذبح. فيزداد أهل الجنة فرحًا إلى فرحهم.
For the people of the Fire there is also no more death, and it adds to their sorrow. => وأهل النار أيضًا لا موت لهم، فيزدادون حزنًا إلى حزنهم.
Those who refused to believe are driven to the Fire in groups. Its keepers ask: did no messengers come to you? => يُساق الذين كفروا إلى النار جماعات. فيسألهم خزنتها: ألم يأتكم رسل منكم؟
Allah says: I give you My pleasure, and I will never be angry with you again. => يقول الله: أُحلّ عليكم رضواني فلا أسخط عليكم بعده أبدًا.
They see their Lord as clearly as the full moon. Nothing is dearer to them. => يرون ربهم واضحًا كالقمر ليلة البدر. ولا شيء أحب إليهم من ذلك.
Allah said to Paradise: you are My mercy. => قال الله للجنة: أنت رحمتي.
No eye has seen it, no ear has heard it, no heart has imagined it. => فيها ما لا عين رأت، ولا أذن سمعت، ولا خطر على قلب بشر.
It has a hundred ranks. The highest is Al-Firdaws, where its rivers begin. Ask Allah for it by name. => فيها مئة درجة. أعلاها الفردوس، ومنه تتفجر أنهارها. فإذا سألتم الله فاسألوه الفردوس.
Nobody enters by deeds alone, only by Allah's mercy. => لا يدخل أحدًا عملُه الجنة، إنما هي رحمة الله.
There is a gate for those who prayed, a gate for those who strove, a gate for those who gave, and Ar-Rayyan for those who fasted. Abu Bakr asked if anyone would be called from all of them. The Prophet ﷺ said: yes, and I hope you will be one of them. => للمصلين باب، وللمجاهدين باب، وللمتصدقين باب، وللصائمين باب الريّان. وسأل أبو بكر هل يُدعى أحد من تلك الأبواب كلها. فقال النبي ﷺ: نعم، وأرجو أن تكون منهم.
A man had nothing ready for that day except love for Allah and His Messenger. The Prophet ﷺ told him: you will be with those you love. => رجل لم يُعدّ لذلك اليوم شيئًا إلا حب الله ورسوله. فأخبره النبي ﷺ أنه مع من أحب.
Whoever looks after an orphan is as near to the Prophet ﷺ in Paradise as two fingers of one hand. => كافل اليتيم قريب من النبي ﷺ في الجنة كقرب إصبعين من يد واحدة.
Whoever raises two girls well until they are grown comes on that day side by side with him ﷺ. => من ربّى بنتين حتى تكبرا جاء يوم القيامة هو والنبي ﷺ متجاورين.
The one who kept the Quran close is told: recite, and rise. Your place is at the last verse you recite. => يُقال لصاحب القرآن: اقرأ وارتقِ. فإن منزلتك عند آخر آية تقرؤها.
It is as wide as the heavens and the earth. => عرضها كعرض السماء والأرض.
The people of Paradise call across: we found our Lord's promise true. Did you find it true? They say: yes. The people of the Fire call back: pour some water on us. => ينادي أهل الجنة: قد وجدنا ما وعدنا ربنا حقًا، فهل وجدتم ما وعد ربكم حقًا؟ فيقولون: نعم. وينادي أهل النار: أفيضوا علينا من الماء.
The person who had the easiest life is dipped once in the Fire and remembers no comfort. The person who had the hardest life is dipped once in Paradise and remembers no hardship. => يُغمس أنعم أهل الدنيا في النار غمسة واحدة فلا يذكر نعيمًا قط. ويُغمس أشد الناس بؤسًا في الجنة غمسة واحدة فلا يذكر شدة قط.
O soul at peace, return to your Lord, pleased and pleasing. Enter My Garden. => يُنادى على النفس المطمئنة أن ترجع إلى ربها راضية مرضية، وأن تدخل جنته.
# ---- the road itself ----
Read every account => اقرأ كل ما ورد
This worries me => هذا يقلقني
Two chapters is a good walk for one day. The road will wait. => فصلان مشوار جيد ليوم واحد. الدرب سينتظر.
Open the gate => افتح البوابة
Your light is wider now => صار ضوؤك أوسع
You are home => وصلت إلى البيت
One more road: Before the Bridge => درب آخر: قبل الجسر
A serious 3D story about one day, the bridge, the Fire and Jannah. It can feel heavy, so it is for adults only. => قصة جادة ثلاثية الأبعاد عن يوم واحد، والصراط، والنار، والجنة. قد تكون ثقيلة على القلب، لذلك هي للكبار فقط. القصة بالإنجليزية فقط الآن.
Go to Before the Bridge => اذهب إلى «قبل الجسر»
Ready => جاهز
Dark => مظلم
Campfire => نار صغيرة
Sit by the fire => اجلس عند النار
Rest at the campfire => استرح عند النار
Every account => كل ما ورد
In plain words, with where each one comes from. Found a mistake? Please tell us. => المعاني بكلمات بسيطة، وليست نص الآيات والأحاديث، ومعها مصدر كل منها. إن وجدتم خطأ فأخبرونا.
The hardest accounts, about the Fire and punishment, are left out. A grown-up can turn them on. Found a mistake? Please tell us. => حُذف أصعب ما ورد عن النار والعذاب، ويستطيع شخص كبير أن يظهره. المعاني بكلمات بسيطة، وليست نص الآيات والأحاديث. إن وجدتم خطأ فأخبرونا.
Allah's mercy is bigger than any mistake. He said: do not lose hope in the mercy of Allah. He forgives all sins. => رحمة الله أكبر من أي خطأ. قال تعالى: لا تقنطوا من رحمة الله إن الله يغفر الذنوب جميعًا.
Is there a grown-up you would like to talk to? You can stop here. The road will wait for you. => هل هناك شخص كبير تحب أن تتكلم معه؟ يمكنك أن تتوقف هنا. الدرب سينتظرك.
The road ends at a garden gate. It is the garden you have been building. => ينتهي الدرب عند بوابة حديقة. إنها الحديقة التي كنت تبنيها.
dates => تمر
flour => طحين
hung => معلّق
`;var Jc=new Map;for(let n of Bf.split(`
`)){if(!n||n[0]==="#")continue;let e=n.indexOf(" => ");e>0&&Jc.set(n.slice(0,e),n.slice(e+4))}var ln={on:!1,miss:new Set};var Kv=n=>n==1?"قطعة واحدة":n==2?"قطعتان":n>=3&&n<=10?`${n} قطع`:`${n} قطعة`,Qv={Quran:"القرآن",Bukhari:"البخاري",Muslim:"مسلم",Tirmidhi:"الترمذي","Abu Dawud":"أبو داود","Ibn Majah":"ابن ماجه"},Jv={A:"أ",B:"ب",C:"ج",D:"د",E:"هـ",F:"و"},Qc="(Khadijah|Fatimah|Maryam|Asiyah)",jv=[[/^(\d+) pieces?$/,n=>Kv(n),1],[/^(\d+ pieces?) in (.+)$/,(n,e)=>`${n} في ${e}`],[/^(\d+) of 30 good deeds$/,n=>`${n} من 30 عملًا طيبًا`],[/^(\d+) of 10 chapters$/,n=>`${n} من 10 فصول`],[/^(\d+) of 6 lanterns lit$/,n=>`${n} من 6 فوانيس مضاءة`],[/^(Quran|Bukhari|Muslim|Tirmidhi|Abu Dawud|Ibn Majah) ([\d:–-]+)$/,(n,e)=>`${Qv[n]} ⁦${e}⁩`,1],[/^([A-F])$/,n=>Jv[n],1],[/^Opens when (.+) is lit$/,n=>`يُفتح بعد إضاءة ${n}`],[/^Moving: (.+)$/,n=>`ننقل: ${n}`],[/^Pattern: (.+)$/,n=>`النقش: ${n}`],[/^(.+)! You made it\.$/,n=>`${n}! لقد صنعته.`],[/^Here is a new pattern for you: (.+)\.$/,n=>`هذا نقش جديد لك: ${n}.`],[/^(.+): from the road, in (.+)$/,(n,e)=>`${n}: من الدرب، في فصل «${e}»`],[/^(.+): from (.+), in (.+)$/,(n,e,t)=>`${n}: من «${e}»، في ${t}`],[/^I think (.+) could use some help\. Look for the golden light\.$/,n=>`أظن أن أحدًا بحاجة إلى مساعدة: ${n}. ابحث عن الضوء الذهبي.`],[/^Look for the golden light above (.+)\.$/,n=>`ابحث عن الضوء الذهبي فوق: ${n}.`],[/^Look! Every lantern in (.+) is shining\.$/,n=>`انظر! كل الفوانيس تضيء الآن في ${n}.`],[/^Time to move! (.+)$/,n=>`وقت الحركة! ${n}`],[/^Welcome back\. Did you get to try it\? (.+)$/,n=>`أهلًا بعودتك. هل جرّبتها؟ ${n}`],[/^Here is something to take home\. (.+)$/,n=>`هذا شيء تأخذه معك إلى البيت. ${n}`],[new RegExp(`^Would you like to hear about ${Qc}, (.+)\\?$`),(n,e)=>`هل تحب أن تسمع عن ${n}، ${e}؟`],[new RegExp(`^${Qc}, ([^.]+)\\.\\s*(.*)$`),(n,e,t)=>`${n}، ${e}.${t?" "+t:""}`],[new RegExp(`^${Qc}, ([^.?]+)$`),(n,e)=>`${n}، ${e}`],[/^(.+) \(Al-Albani graded this good, Zubair Ali Zai weak\.\)$/,n=>`${n} (حسّنه الألباني، وضعّفه زبير علي زئي.)`],[/^(.+) Ours is a little one\. The real one is more beautiful than anything we can build\.$/,n=>`${n} قطعتنا صغيرة، وما في الجنة أجمل من كل ما نستطيع أن نبنيه.`],[/^(\d+) houses are still waiting\. Tap a square to go back\.$/,n=>n==2?"ما زال بيتان ينتظران. اضغط على مربع لتعود.":`ما زالت ${n} بيوت تنتظر. اضغط على مربع لتعود.`,1],[/^(\d+) each, and one to spare\.$/,n=>`${n} لكل واحد، وواحد زائد.`],[/^(\d+) each\. The same for everyone\.$/,n=>`${n} لكل واحد. بالتساوي للجميع.`],[/^Hole for a (.+)$/,n=>`ثقب: ${n}`],[/^Board ([A-F])$/,n=>`لوح ${n}`],[/^Give (half|one quarter|three quarters)\.$/,n=>`أعطِ ${n}.`],[/^(.+) The bag holds (\d+)\.$/,(n,e)=>`${n} الحقيبة تتسع لـ ${e}.`],[/^Trip (\d+): (\d+) of (\d+)$/,(n,e,t)=>`الرحلة ${n}: ${e} من ${t}`],[/^Books weighing (\d+)$/,n=>`كتب وزنها ${n}`],[/^The pattern starts again after every (\d+) boards\. The first \d+ are marked\.$/,n=>`يتكرر النقش بعد كل ${n==2?"لوحين":`${n} ألواح`}. المجموعة الأولى محددة.`,1],[/^This one is (.+)\.$/,n=>`هذا ${n}.`],[/^Not this one: (.+)\.$/,n=>`ليس هذا: ${n}.`],[/^Person (\d+)$/,n=>`شخص ${n}`],[/^Rope (\d+)$/,n=>`حبل ${n}`],[/^The boat takes (\d) at a time, and Captain Faris rows\. Tap who goes, then tap Row\. (.+)$/,(n,e)=>`القارب يتسع لـ ${n} في كل مرة، والقبطان فارس يجدّف. اضغط على من يذهب، ثم على زر التجديف. ${e}`],[/^(\d+) of (\d+) (?:groves|tents) have water\.$/,(n,e)=>`وصل الماء إلى ${n} من ${e}.`],[/^To talk about together: (.+)$/,n=>`لنتكلم عنه معًا: ${n}`],[/^(.+) To talk about together: (.+)$/,(n,e)=>`${n} لنتكلم عنه معًا: ${e}`],[/^Walk on: (.+)$/,n=>`واصل السير: ${n}`],[/^(\d+)\. (.+)$/,(n,e)=>`${n}. ${e}`],[/^(\d) of 7 have shade$/,n=>`${n} من 7 في الظل`],[/^Listen to everyone who is waiting \((\d) of 4\)$/,n=>`استمع إلى كل من ينتظر (${n} من 4)`],[/^Light the five lamps \((\d) of 5\)$/,n=>`أشعل المصابيح الخمسة (${n} من 5)`],[/^Weight of (\d+)$/,n=>`ثقل وزنه ${n}`],[/^Four weights\. You have (\d)\.$/,n=>`أربعة أثقال. معك ${n}.`],[/^Find the lost weights \((\d) of 4\)$/,n=>`ابحث عن الأثقال الضائعة (${n} من 4)`],[/^Find the pieces of the jar \((\d) of 3\)$/,n=>`ابحث عن قطع الجرة (${n} من 3)`],[/^(.+) is looking to you\. Find the door\.$/,n=>`${n} بانتظارك. ابحث عن الباب.`],[/^(.+)\? Not one of ours, but what a dear face\. Keep looking\.$/,n=>`${n}؟ ليس من أهل بيتنا، لكن ما ألطف هذا الوجه. واصل البحث.`],[/^Find (.+)'s door$/,n=>`ابحث عن باب ${n}`],[/^Bring everyone home \((\d) of 4\)$/,n=>`أوصل الجميع إلى بيوتهم (${n} من 4)`],[/^Next comes: (.+)$/,n=>`السطر التالي: ${n}`],[/^(\d+) hours? left\. (\d) of 5 lamps have oil\.$/,(n,e)=>`الساعات الباقية: ${n}. وفي ${e} من 5 مصابيح زيت.`],[/^(\d+) h$/,n=>`${n} س`],[/^(A bag of dates|A sack of flour) is on the left\. Put weights on the right until the beam is level\.$/,n=>`${n} في الكفة اليسرى. ضع أثقالًا في اليمنى حتى يتوازن الميزان.`],[/^Bag ([A-F]) is a full bag\. Weigh them against each other\.$/,n=>`الكيس ${n} كامل. قارن وزن الأكياس بعضها ببعض.`],[/^Hook (\d+)$/,n=>`خطّاف ${n}`],[/^(\d+) planks$/,n=>`${n} ألواح`],[/^(\d+) dark planks? left\.$/,n=>`الألواح المظلمة الباقية: ${n}.`],[/^Channel, row (\d+), column (\d+)$/,(n,e)=>`قناة، صف ${n}، عمود ${e}`],[/^(.+), row (\d+), column (\d+)$/,(n,e,t)=>`${n}، صف ${e}، عمود ${t}`]];function Ht(n){if(!ln.on||!n||!/[A-Za-z]/.test(n))return n;let e=n.trim(),t=Ao(e);return t==null?(/^(JannahCraft|English)$/.test(e)||ln.miss.add(e),n):n.replace(e,()=>t)}function Ao(n){if(Jc.has(n))return Jc.get(n);if(!/[A-Za-z]/.test(n))return n;for(let[i,s,a]of jv){let o=n.match(i);if(!o)continue;let r=o.slice(1).map(l=>a||!l?l:Ao(l));if(r.every(l=>l!=null))return s(...r)}let e=n.indexOf(": ");if(e>0){let i=Ao(n.slice(0,e)),s=Ao(n.slice(e+2));if(i!=null&&s!=null)return`${i}: ${s}`}let t=n.match(/[^.?!]+[.?!]+/g);if(t?.length>1&&t.join("").length===n.length){let i=t.map(s=>Ao(s.trim()));if(i.every(s=>s!=null))return i.join(" ")}return null}var Eo=new WeakMap,Hf=["aria-label","title","placeholder"],zf=n=>!n||n.closest?.("[data-en],script,style"),jc=n=>{if(zf(n.parentElement))return;let e=n.data;if(!/[A-Za-z]/.test(e))return;let t=Ht(e);t!==e&&(Eo.set(n,[e,t]),n.data=t)},ed=n=>{if(!zf(n))for(let e of Hf){let t=n.getAttribute(e);if(!t||!/[A-Za-z]/.test(t))continue;let i=Ht(t);if(i!==t){let s=Eo.get(n)||{};s[e]=[t,i],Eo.set(n,s),n.setAttribute(e,i)}}},td=(n,e,t)=>{if(n.nodeType===3)return e(n);if(n.nodeType!==1)return;t(n);let i=document.createTreeWalker(n,5);for(;i.nextNode();)i.currentNode.nodeType===3?e(i.currentNode):t(i.currentNode)},Us,Of;function Vf(n){Us=n,Of=new MutationObserver(e=>{if(ln.on)for(let t of e)t.type==="characterData"?jc(t.target):t.type==="attributes"?ed(t.target):t.addedNodes.forEach(i=>td(i,jc,ed))}),Of.observe(Us,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:Hf})}function Wf(n){ln.on===n&&Us.dir||(ln.on&&!n&&td(Us,e=>{let t=Eo.get(e);t&&e.data===t[1]&&(e.data=t[0])},e=>{let t=Eo.get(e);if(t)for(let i in t)e.getAttribute(i)===t[i][1]&&e.setAttribute(i,t[i][0])}),ln.on=n,Us.dir=n?"rtl":"ltr",Us.lang=n?"ar":"en",n&&td(Us,jc,ed))}var Gf=n=>{let e=2166136261;for(let t of n.trim())e=Math.imul(e^t.codePointAt(0),16777619)>>>0;return e.toString(16).padStart(8,"0")};var nd={title:{wind:.1,water:.05,birds:7},well:{wind:.13,water:.1,birds:8,cat:26},baker:{wind:.09,oven:1,birds:11},orchard:{wind:.12,water:.16,birds:6,goats:9},harbor:{wind:.15,waves:.3,gulls:8,creak:13},school:{wind:.17,birds:5,bell:38},garden:{wind:.08,birds:6},night:{wind:.09,crickets:1},road:{wind:.16}},cl=class{constructor(e,t){let i=this.c=e,s=this.out=i.createGain();s.gain.value=1,s.connect(i.destination),this.bed={},this.at={},this.t=0,this.mix=nd.title,this.rich=0;let a=(l,u,d,c,h,f)=>{let g=i.createBufferSource(),y=i.createBiquadFilter(),m=i.createGain();if(g.buffer=t[l==="water"?1:0],g.loop=!0,y.type=u,y.frequency.value=d,y.Q.value=c,m.gain.value=0,g.connect(y).connect(m).connect(s),g.start(0,Math.random()*2),h){let p=i.createOscillator(),w=i.createGain();p.frequency.value=h,w.gain.value=f,p.connect(w).connect(y.frequency),p.start()}this.bed[l]=m};a("wind","lowpass",420,.7,.09,170),a("water","bandpass",1500,.6,.31,420),a("waves","lowpass",520,.4,.11,330);let o=i.createOscillator(),r=i.createGain();o.frequency.value=.13,r.gain.value=.11,this.swell=r,o.connect(r),o.start(),this.white=t[1]}place(e){this.mix=nd[e]||nd.title,this.at={},this.rich=this.mix.water||0;for(let t in this.bed)this.level(t,this.mix[t]||0);try{this.swell.disconnect(),this.mix.waves&&this.swell.connect(this.bed.waves.gain)}catch{}}level(e,t,i=1.2){this.bed[e].gain.setTargetAtTime(t,this.c.currentTime,i)}water(e){let t=Math.min(.24,e?.045+e*.007:0);t!==this.rich&&(this.rich=t,this.level("water",t))}duck(e){this.out.gain.setTargetAtTime(e?.3:1,this.c.currentTime,.15)}note(e,t,i,s,a=0,o="sine",r=0,l=0){let u=this.c,d=u.createOscillator(),c=u.createGain(),h=u.createStereoPanner?.(),f=u.currentTime+a;if(d.type=o,d.frequency.setValueAtTime(e,f),d.frequency.exponentialRampToValueAtTime(t,f+i),l){let g=u.createOscillator(),y=u.createGain();g.frequency.value=l,y.gain.value=s*.6,g.connect(y).connect(c.gain),g.start(f),g.stop(f+i)}c.gain.setValueAtTime(1e-4,f),c.gain.linearRampToValueAtTime(s,f+Math.min(.03,i/3)),c.gain.exponentialRampToValueAtTime(1e-4,f+i),d.connect(c),h?(h.pan.value=r,c.connect(h).connect(this.out)):c.connect(this.out),d.start(f),d.stop(f+i+.02)}puff(e,t,i,s=0,a=0){let o=this.c,r=o.createBufferSource(),l=o.createBiquadFilter(),u=o.createGain(),d=o.currentTime+s;r.buffer=this.white,l.type="bandpass",l.frequency.value=e,l.Q.value=1.4,u.gain.setValueAtTime(i,d),u.gain.exponentialRampToValueAtTime(1e-4,d+t),r.connect(l).connect(u).connect(this.out),r.start(d,Math.random()*2,t+.05)}tick(e){this.t+=e;let t=this.mix,i=Math.random,s=i()*1.6-.8,a=(o,r)=>r?this.at[o]===void 0?(this.at[o]=this.t+1+i()*r*.6,!1):this.t<this.at[o]?!1:(this.at[o]=this.t+r*(.55+i()*.9),!0):!1;if(a("birds",t.birds)){let o=2300+i()*1500,r=2+(i()*4|0),l=i()>.5;for(let u=0;u<r;u++)this.note(o*(1+i()*.12),o*(l?1.28:.8),.07+i()*.06,.016,u*(.11+i()*.05),"sine",s)}if(a("gulls",t.gulls))for(let o=0;o<2+(i()*2|0);o++)this.note(1080+i()*120,700,.34,.016,o*.42,"triangle",s,17),this.note(2160,1420,.3,.004,o*.42,"sine",s);if(a("goats",t.goats)){let o=820+i()*260;for(let r=0;r<2+(i()*3|0);r++)this.note(o,o*.995,.35,.013,r*.23,"sine",s),this.note(o*2.71,o*2.7,.16,.005,r*.23,"sine",s);i()>.55&&this.note(430,360,.5,.012,1.2,"triangle",s,13)}if(a("cat",t.cat)&&(this.note(560,760,.2,.012,0,"triangle",s),this.note(760,480,.34,.012,.19,"triangle",s)),a("creak",t.creak)&&(this.note(150,190,.5,.012,0,"triangle",s,21),this.note(185,140,.6,.01,.6,"triangle",s,19)),a("bell",t.bell))for(let[o,r,l]of[[1,.014,2.6],[2.76,.005,1.2],[5.4,.002,.6]])this.note(660*o,659*o,l,r,0,"sine",.5);if(t.oven&&i()<e*5&&this.puff(900+i()*2400,.03+i()*.05,.02+i()*.035),t.crickets&&a("cr",1.1))for(let o=0;o<3;o++)this.note(4300,4280,.045,.005,o*.07,"sine",s);this.rich>.05&&i()<e*(1+this.rich*14)&&this.note(420+i()*500,900+i()*700,.06+i()*.05,.006+this.rich*.03,0,"sine",s)}};function qf(n){return[0,1].map(e=>{let t=n.sampleRate*3,i=n.createBuffer(1,t,n.sampleRate),s=i.getChannelData(0),a=0,o=0;for(let l=0;l<t;l++){let u=Math.random()*2-1;e?(o=.82*o+.18*u,s[l]=o*1.6):(a=(a+u*.02)/1.02,s[l]=a*3)}let r=4e3;for(let l=0;l<r;l++)s[l]=s[l]*(l/r)+s[t-r+l]*(1-l/r);return i})}var R=n=>document.querySelector(n),ae=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),i},za="jannahcraft-1",eb=matchMedia("(prefers-reduced-motion: reduce)").matches,tp=()=>eb||Z.still;Vf(R("#game"));var Io=()=>({v:2,band:null,deeds:[],pats:[],seen:[],stories:[],take:null,last:null,flowers:0,rounds:0,night:!1,g:0,gardens:[0,1,2].map(n=>({n:Ua[n],p:[]})),done:[],light:3.6,flags:{},bag:[],mode:"",road:!1,voice:!1,sound:!0,open:!1,lang:/^ar/i.test(navigator.language||"")?"ar":"en",left:!1,still:!1}),Z=Io(),Yf=n=>n?.v===2&&Array.isArray(n.deeds)&&Array.isArray(n.gardens)&&n.gardens.length===3,tb=n=>{if(Yf(n))return Z={...Io(),...n};for(let e of["","b","c"])try{let t=JSON.parse(localStorage.getItem(za+e));if(Yf(t))return Z={...Io(),...t}}catch{}try{let e=JSON.parse(localStorage.getItem("path-of-light-1"));e?.v===1&&(Z={...Io(),done:e.done||[],light:e.light||3.6,flags:e.flags||{},bag:e.bag||[],mode:e.mode||"",road:!!e.mode,voice:!!e.voice,sound:e.sound!==!1})}catch{}},Xf=0,St=()=>{try{let n=Date.now();if(n-Xf>24e4){let e=localStorage.getItem(za),t=localStorage.getItem(za+"b");t&&localStorage.setItem(za+"c",t),e&&localStorage.setItem(za+"b",e),Xf=n}localStorage.setItem(za,JSON.stringify(Z))}catch{}},rd=n=>`${n} piece${n===1?"":"s"}`,ld=n=>{try{window.NoorBridge?.completeQuest(n)}catch{}},fe={ctx:null,around:null,spot:"title",start(){if(!(this.ctx||!Z.sound))try{let n=this.ctx=new(window.AudioContext||webkitAudioContext);this.around=new cl(n,qf(n)),this.around.place(this.spot)}catch{}},place(n){this.spot=n;try{this.around?.place(n)}catch{}},mute(){this.ctx&&(Z.sound&&!ls&&!document.hidden?this.ctx.resume():this.ctx.suspend())},tone(n,e=1.2,t=.08,i=0,s="sine"){if(!this.ctx||!Z.sound)return;let a=this.ctx,o=a.createOscillator(),r=a.createGain(),l=a.currentTime+i;o.type=s,o.frequency.value=n,r.gain.setValueAtTime(0,l),r.gain.linearRampToValueAtTime(t,l+.012),r.gain.exponentialRampToValueAtTime(1e-4,l+e),o.connect(r).connect(a.destination),o.start(l),o.stop(l+e)},chime(){[523,659,784,1047].forEach((n,e)=>{this.tone(n,1.8,.06,e*.11),this.tone(n*2.76,.6,.012,e*.11)})},tap(){this.tone(330,.14,.05,0,"triangle")},step(){this.tone(90+Math.random()*30,.07,.05,0,"triangle")},soft(){this.tone(220,.35,.05),this.tone(196,.5,.04,.1)}},np=new Set,Ro=new Audio;/^http/.test(location.protocol)&&!window.claude&&fetch("voices/index.json").then(n=>n.json()).then(n=>n.forEach(e=>np.add(e))).catch(()=>{});var nb=n=>{let e=()=>{let t=n.shift();if(!t)return fe.around?.duck(!1);Ro.src=`voices/${t}.mp3`,Ro.play().catch(()=>fe.around?.duck(!1))};Ro.onended=e,fe.around?.duck(!0),e()},pl=n=>{li();let e=[].concat(n).map(Ht),t=e.map(Gf);if(t.every(l=>np.has(l)))return nb(t);let i=window.speechSynthesis;if(!i)return;let s=e.join(" "),a=/[\u0621-\u064a]/.test(s),o=new SpeechSynthesisUtterance(s.replace(/ﷺ/g,a?"صلى الله عليه وسلم":"peace be upon him")),r=i.getVoices().find(l=>(a?/^ar/i:/^en[-_](US|GB)/i).test(l.lang));o.lang=a?"ar-SA":"en-US",r&&(o.voice=r),o.rate=.92,o.onstart=()=>fe.around?.duck(!0),o.onend=o.onerror=()=>fe.around?.duck(!1),i.speak(o)},hi=n=>{Z.voice&&pl(n)},li=()=>{window.speechSynthesis?.cancel(),Ro.onended=null,Ro.pause(),fe.around?.duck(!1)},Pi=(n,e)=>{let t=Ht(e);return n.dataset.put="",n.__t=e,n.textContent="",t.split("ﷺ").forEach((i,s)=>{if(s){let a=ae("span","saw","ﷺ");a.setAttribute("aria-label",ln.on?"صلى الله عليه وسلم":"peace be upon him"),n.append(a)}n.append(i)}),n},ds=()=>{let n=Z.lang==="ar";ln.on===n&&R("#game").dir||(Wf(n),document.querySelectorAll("[data-put]").forEach(e=>{e.__t&&!e.closest("[data-en]")&&Pi(e,e.__t)}))},sd=()=>{let n=R("#game").classList;n.toggle("lefty",!!Z.left),n.toggle("still",tp())},Te=new Kr(R("#view")),X=null,cn="world",ee=null,ri=0,ls=!1,Un=null,hn=[],Os={},id=0,ft=0,fl=[],ip=0,hd=(n,e)=>{let t=ri;setTimeout(()=>{n(e),setTimeout(()=>{t===ri&&(ft=Math.max(0,ft-1))},0)},30)},Lt=(n,e)=>new Promise(t=>{ft++;let i=R("#talk");i.hidden=!1,R("#who").textContent=n,R("#who").hidden=!n,Pi(R("#line"),e),R("#picks").textContent="",R("#more").hidden=!1,hi(e),i.onclick=()=>{fe.tap(),li(),i.onclick=null,i.hidden=!0,hd(t)},R("#more").focus({preventScroll:!0})}),cd=(n,e,t)=>new Promise(i=>{ft++;let s=R("#talk");s.hidden=!1,s.onclick=null,R("#who").textContent=n,R("#who").hidden=!n,Pi(R("#line"),e),R("#more").hidden=!0,hi(e);let a=R("#picks");a.textContent="",t.forEach((o,r)=>{let l=ae("button","pick",o);l.onclick=u=>{u.stopPropagation(),fe.tap(),li(),s.hidden=!0,hd(i,r)},a.append(l)})}),Fn=n=>{let e=R("#toast");e.textContent=n,e.hidden=!1,clearTimeout(Fn.t),Fn.t=setTimeout(()=>e.hidden=!0,2600)},ib=["#bag","#talk","#panel","#title","#tell","#menu","#gate","#road","#map","#garden","#reward","#levels","#cards","#gmenu","#snap","#hud"],No=n=>{li(),ft=0,fl=[],hn=[],Un=null,Os={};for(let e of ib)R(e).hidden=!0;document.body.className=n,X&&(X.show=!1,X.hold(null),X.pick(null),X.raise=0)},Ya=(n,e,t)=>{let i=document.documentElement.style;i.setProperty("--sky1",n),i.setProperty("--sky2",e),R("#stars").style.opacity=t},Uo=n=>{try{window.NoorBridge?.busy(n)}catch{}};function dd(n,e,t,i){Uo(!0);let s=++ri,a=jt[e],o=new Map,r=()=>s!==ri;cn="world",No("play"),R("#hud").hidden=!1,fe.place(t==="The Night of Lanterns"?"night":rl.includes(n)?["well","baker","orchard","harbor","school"][rl.indexOf(n)]:"road"),Te.radius=i,Te.build(n.map,n.theme),Te.zoom=1,Te.shift=0,Ya(...n.theme.sky,n.theme.stars??1);let l=Xt({robe:"#1f9e94",trim:"#e0b45c",hat:"hood",hatC:"#167a72",skin:"#a56c42",belt:"#7a5230",cloak:"#145f59"}),u=Is(.8);u.position.set(0,-.86,.05),l.userData.R.add(u),l.userData.hold=!0,Te.put(l,n.start[0],n.start[1]),Te.hero=l,Te.follow=l.position,Te.snap();let d=hf();return Te.put(d,n.start[0]-1,n.start[1]),R("#chap").textContent=t,R("#goal").textContent="",ee={S:Z,W:Te,ents:o,i:e,st:a,flags:Z.flags,hero:l,noor:d,done:!1,say:Lt,choose:cd,toast:Fn,panel:Qr(()=>ee),speak:hi,tap:()=>fe.tap(),prints:Lf,kite:()=>{ee.carry(Df())},chime:()=>fe.chime(),soft:()=>fe.soft(),burst:(c,h,f=1)=>Te.burst(c,f,h),hints:n.hints||{},noorSays:c=>Lt("Noor",c),goal(c,h){R("#goal").textContent=c,ee.want=h,ee.next=!1,ip=performance.now()},add(c){let h={r:1.05,on:!0,y:1.75,...c};return h.mesh&&Te.put(h.mesh,h.x,h.z,h.my||0,h.ry||0),h.solid!==!1&&h.mesh&&Te.solid(Math.round(h.x),Math.round(h.z)),o.set(h.id,h),h},folk(c,h,f,g,y,m,p="Talk"){let w=Xt(y);return w.rotation.y=y.ry??0,ee.add({id:c,x:f,z:g,mesh:w,name:h,act:p,use:m,folk:!0})},get:c=>o.get(c),off(c){let h=o.get(c);h&&(h.on=!1)},on(c){let h=o.get(c);h&&(h.on=!0)},remove(c){let h=o.get(c);h&&(h.on=!1,h.gone=!0,Te.root.remove(h.mesh),Te.solid(Math.round(h.x),Math.round(h.z),!0))},move:(c,h,f,g=2.6)=>new Promise(y=>{let m=o.get(c);m.solidCell!==!1&&Te.solid(Math.round(m.x),Math.round(m.z),!0);let p=Te.path(m,{x:h,z:f});m.route=p.cells.length?p.cells:[{x:h,z:f}],m.speed=g,m.arrived=()=>{m.x=Math.round(m.mesh.position.x),m.z=Math.round(m.mesh.position.z),m.ghost||Te.solid(m.x,m.z),y()}}),face(c,h,f){let g=o.get(c).mesh;g.rotation.y=Math.atan2(h-g.position.x,f-g.position.z)},carry(c){ee.held&&l.remove(ee.held),ee.held=c||null,l.userData.lift=!!c,c&&(c.position.set(0,1.45,.1),c.rotation.y=0,l.add(c))},brighter(c=.55){Te.radius=Math.min(13,Te.radius+c*.44),fe.chime(),Te.burst(l.position.x,1.2,l.position.z,20)},until:c=>new Promise(h=>fl.push({f:c,ok:h})),wait:c=>new Promise(h=>setTimeout(h,c)),dead:r,near:c=>{let h=o.get(c);return!!h&&Math.hypot(h.x-l.position.x,h.z-l.position.z)<2.2},busyNow:()=>ft>0,acting:0,async scene(c){hn=[],Un=null;let h=ri;ft++,await c(),setTimeout(()=>{h===ri&&(ft=Math.max(0,ft-1))},0)},hold:()=>{ft++},free:(c,h)=>hd(c,h),light(c){Te.clearMist(c)},place(c,h){l.position.set(c,0,h),hn=[],Un=null}},r}function ad(n){ds();let e=jt[n],t=es[e.id],i=dd(t,n,e.title,Math.max(3.6,Z.light||0));(async()=>{try{if(await t.play(ee),i())return;let[a,o]=t.fire,r=ee.fire||Te.campfire(a,o),l=!1;if(ee.add({id:"fire",x:a,z:o,name:"Campfire",act:"Sit by the fire",mesh:null,use:async()=>{l=!0},y:1.3}),ee.goal("Rest at the campfire","fire"),r.userData.set(!1),await ee.until(()=>l),i())return;ee.off("fire"),r.userData.set(!0),fe.chime(),await sb(n,i)}catch(a){if(!i())throw console.error(a),a}})()}var hs=n=>Math.hypot(n.x-ee.hero.position.x,n.z-ee.hero.position.z);async function Fo(n){if(ft||ee.acting||!n?.on||!n.use)return;hn=[],Un=null,n.busy=!0;let e=ee;e.acting++,ee.hero.rotation.y=Math.atan2(n.x-ee.hero.position.x,n.z-ee.hero.position.z),n.folk&&n.mesh&&!n.stay&&(n.mesh.rotation.y=Math.atan2(ee.hero.position.x-n.x,ee.hero.position.z-n.z)),fe.tap();try{await n.use(e,n)}finally{n.busy=!1,e.acting--,ip=performance.now()}}var ud=()=>{let n=null,e=1.65;for(let t of ee.ents.values())if(t.on&&!t.gone&&t.use){let i=hs(t)-(t.r-1.05);i<e&&(e=i,n=t)}return n};function sp(n){let e=Te.path(ee.hero.position,n,n.r);Un=n,hn=e.cells,!hn.length&&hs(n)<=n.r+.65?Fo(n):e.dist>n.r+.75&&(Un=null,Fn("The way is not open yet"))}async function sb(n,e){let t=jt[n],i=!1;if(ft++,R("#hud").hidden=!0,Te.zoom=.62,Te.shift=1.4,Te.follow={x:es[t.id].fire[0],z:es[t.id].fire[1]+.2},ee.noor.userData.at={x:es[t.id].fire[0]+1.15,z:es[t.id].fire[1]+.15,y:.85},Te.th={...Te.th,lampK:Math.min(.3,Te.th.lampK??1)},ee.carry(null),hn=[],Un=null,ee.hero.position.set(es[t.id].fire[0]-1.05,-.14,es[t.id].fire[1]+.2),ee.hero.rotation.y=1.35,Z.done.includes(t.id)||(Z.done.push(t.id),Z.light=Math.max(Z.light,+Te.radius.toFixed(2)),St(),ld(t.id),i=!0),Z.mode!=="play"&&await ml(t,e),!e()){if(i){let s=await lp([nl[t.id]],"A keepsake from the road","It is waiting in My Garden.");if(e())return;if(s)return ci(nl[t.id])}ft=0,n===jt.length-1?lb():Oo(n+1,!0)}}function ml(n,e){return new Promise(t=>{let i=R("#tell"),s=n.tell.filter(g=>Z.mode==="full"||!g[1]),a=n.verse?-1:0,o=!R("#hud").hidden;R("#hud").hidden=!0,i.hidden=!1,R("#tellStage").textContent=n.stage;let r=R("#ayah"),l=R("#mean"),u=R("#tellLine"),d=R("#dots");d.textContent="";for(let g=0;g<=s.length;g++)d.append(ae("i"));n.verse||d.lastChild.remove(),R("#tellAll").hidden=R("#tellWorry").hidden=!n.verse,n.dua&&(R("#ayah").textContent=n.dua.ar);let c=()=>{[...d.children].forEach((y,m)=>y.className=m<=(n.verse?a+1:a)?"on":"");let g=a<0;if(r.hidden=l.hidden=!g,u.hidden=g,n.dua&&(r.hidden=!1),R("#tellBack").disabled=a<=(n.verse?-1:0),g){r.textContent=rf[n.id].join(" ۝ "),Pi(l,n.verse.say);let y=Ra("Q"+n.verse.ref)[0],m=ae("a","ref",y.t);m.href=y.u,m.target="_blank",m.rel="noopener",l.append(" ",m),hi(n.verse.say)}else Pi(u,s[a][0]),hi(s[a][0]);R("#tellNext").textContent=a===s.length-1?"Finish":"Next"};R("#tellNext").onclick=()=>{fe.tap(),a<s.length-1?(a++,c()):f()},R("#tellBack").onclick=()=>{fe.tap(),a>(n.verse?-1:0)&&(a--,c())},R("#tellSkip").onclick=()=>f(),R("#tellAll").onclick=()=>fd(n),R("#tellWorry").onclick=async()=>{li(),await Lt("Noor","Allah's mercy is bigger than any mistake. He said: do not lose hope in the mercy of Allah. He forgives all sins."),await Lt("Noor","Is there a grown-up you would like to talk to? You can stop here. The road will wait for you."),R("#tellNext").focus({preventScroll:!0})},R("#tellVoice").onclick=()=>{Z.voice=!Z.voice,St(),h(),Z.voice?c():li()};let h=()=>{R("#tellVoice").textContent=Z.voice?"Stop reading aloud":"Read aloud"};h(),c(),R("#tellNext").focus({preventScroll:!0});let f=()=>{li(),i.hidden=!0,o&&!e()&&(R("#hud").hidden=!1),e()||t()}})}function fd(n){let e=R("#book"),t=R("#bookList");e.hidden=!1,t.textContent="",R("#bookTitle").textContent=n?n.stage:"Every account",R("#bookNote").textContent=Z.mode==="full"?"In plain words, with where each one comes from. Found a mistake? Please tell us.":"The hardest accounts, about the Fire and punishment, are left out. A grown-up can turn them on. Found a mistake? Please tell us.";for(let i of n?[n]:jt){n||t.append(ae("h3","",`${i.n}. ${i.stage}`));let s=ae("ul");for(let a of i.all){if(a[2]&&Z.mode!=="full")continue;let o=ae("li");o.append(Pi(ae("p"),a[0]));let r=ae("p","refs");Ra(a[1]).forEach(l=>{let u=ae("a","ref",l.t);u.href=l.u,u.target="_blank",u.rel="noopener",r.append(u," ")}),o.append(r),s.append(o)}t.append(s)}R("#bookBox").scrollTop=0,R("#bookClose").focus({preventScroll:!0})}R("#bookClose").onclick=()=>R("#book").hidden=!0;var Ri=n=>Z.deeds.includes(n),Ga=n=>ns.filter(e=>e.place===n),qa=n=>Ga(n).filter(e=>Ri(e.id)).length,cs=n=>qa(n)===6,ab=n=>Z.open||n===0||cs(n-1)||qa(n)>0,ap=()=>8+2*$t.filter((n,e)=>cs(e)).length,op=()=>new Set([...bf,...ns.filter(n=>Ri(n.id)).flatMap(n=>n.gives),...Z.done.map(n=>nl[n])]),dl=(n,e,t)=>{let i=o=>[1,3,5].map(r=>parseInt(o.slice(r,r+2),16)),s=i(n),a=i(e);return`rgb(${s.map((o,r)=>Math.round(o+(a[r]-o)*t)).join()})`};function $f(n,e){let t=qa(n)/6;Te.hemi.intensity=.8+t*.75,Te.moon.intensity=.85+t*.6,Te.moon.color.set(dl("#b8c6ff","#ffd9a0",t)),Te.hemi.color.set(dl("#9fb0ea","#ffe4c0",t)),Ya(dl("#0f1840","#3a4688",t),dl("#38478a","#f0a873",t),.9-t*.6)}function Lo(n){ds();let e=rl[n],t=$t[n],i=dd(e,0,t.name,7.5);ee.village=n;let s=e.marks,a=Ef(()=>ee);e.dress(Te,s),$f(n);let o={};Ga(n).forEach((d,c)=>{let[h,f]=s["jklmnp"[c]];o[d.id]=Te.lampPost(h,f,Ri(d.id));let g=Ns[d.id],[y,m]=s[d.at],p=typeof g=="function"?g():Xt(g);(g.sad||typeof g!="function"&&!Ri(d.id)&&c%2)&&(p.userData.sad=!Ri(d.id));let w=ee.add({id:d.id,x:y,z:m,mesh:p,name:d.who,act:d.act,folk:typeof g!="function",r:typeof g=="function"?1.25:1.05,y:typeof g=="function"?1.15:1.75,use:()=>l(d)});typeof g=="function"&&(w.stay=!0),Ri(d.id)&&(w.quiet=!0,w.act="Say salam")}),ee.add({id:"gate",x:s.q[0],z:s.q[1],name:"My Garden",act:"Go in",y:2.2,mesh:ob(),solid:!1,r:1.3,use:async()=>ci()});let r=()=>{let d=Ga(n).filter(c=>!Ri(c.id)).map(c=>ee.get(c.id)).sort((c,h)=>hs(c)-hs(h))[0];ee.goal(d?"Somebody needs a hand. Look for a golden light.":"Every lantern is lit",d?.id??null),ee.next=!!d},l=async d=>{let c=ee.get(d.id);if(ee.quest){if(ee.quest===d.id&&ee.back===0){ee.back=1;return}return ee.say("Noor","One thing at a time. Let's finish this one first.")}if(Ri(d.id)){if(await ee.choose(d.by||(d.who==="A coin on the ground"?"Noor":d.who),"Assalamu alaikum! Would you like to help again?",["Yes","Just saying salam"]))return}else await ee.noorSays(d.see),await ee.say(d.by||d.who,d.ask);let[h,f]=d.run,g=Z.band??1;if(["search","tracks","friend","peace"].includes(h)){ee.quest=d.id,setTimeout(async()=>{let y=await a[h](f,g,s,d.id);i()||!y||(ee.quest=null,ee.back=void 0,await u(d))},0);return}await a[h](f,g),i()||setTimeout(()=>u(d),0)},u=async d=>{let c=!Ri(d.id),h=ee.get(d.id);if(ee.goal("",null),h.mesh.userData.sad=!1,h.folk&&(h.mesh.userData.lift=!0),o[d.id].userData.set(!0),fe.chime(),ee.burst(h.x,h.z,1.4),h.quiet=!0,h.act="Say salam",c&&(Z.deeds.push(d.id),Z.last=d.id,Z.rounds++,St(),ld(d.id),$f(n)),await ee.scene(async()=>{await ee.say(d.by||(d.id==="the-missing-coin"?"Neighbor":d.who),d.thanks),h.folk&&(h.mesh.userData.lift=!1),await ee.noorSays(d.feel)}),i())return;if(!c)return r();let f=await lp(d.gives,"Two new pieces",d.name);if(!i()){if(cs(n)){await rb(n,i);return}if(f)return ci(d.gives[0]);Z.rounds%2===0&&await ee.noorSays(`Time to move! ${Hc[Z.rounds/2%Hc.length|0]}`),i()||r()}};r(),(async()=>Z.seen.includes("v"+n)||(Z.seen.push("v"+n),St(),n===0?(await ee.noorSays("Assalamu alaikum. That means: peace be upon you. I'm Noor."),await ee.noorSays("Our lanterns went dim. People got busy, and stopped noticing each other."),await ee.noorSays("A lantern lights when somebody is helped. Who can you see?")):await ee.noorSays(["","Can you smell the bread? This is Baker's Square.","The Orchard. Mind the goats.","The Harbor. Listen to the gulls.","Hilltop School. You can see every lantern you lit from here."][n])))()}var ob=()=>{let n=new Qe;for(let e of[-.8,.8])n.add(H(0,.9,e,.4,1.8,.4,"#f1e8d6"),H(0,1.86,e,.5,.14,.5,"#e0b45c"));return n.add(H(0,2.02,0,.36,.24,2.2,"#f1e8d6"),H(0,2.18,0,.46,.1,2.4,"#2f8f86"),H(0,.95,0,.05,1.8,1.2,"#ffe9b8",1)),n};async function rb(n,e){let t=$t[n];if(ld(t.quest),fe.chime(),await ee.noorSays(`Look! Every lantern in ${t.name} is shining.`),await ee.noorSays("And your garden has grown wider. There is more room to build."),!e()){if(t.story&&!Z.stories.includes(t.story)){let i=Na[t.story],s=await ee.choose("Noor",`Would you like to hear about ${i.title}, ${i.sub}?`,["Yes, please","Later"]);if(e()||!s&&(await rp(t.story,e),e()))return}if(n===4&&!Z.night)return pd();Bo(n+1)}}var rp=(n,e=()=>!1)=>{let t=Na[n];return Z.stories.includes(n)||(Z.stories.push(n),St()),ml({id:n,stage:`${t.title}, ${t.sub}`,tell:t.tell.map(i=>[i])},e)};async function pd(){ds();let n=dd(Yc,0,"The Night of Lanterns",8),e=Yc.marks;for(let t of"jklmnp")Te.lampPost(...e[t],!0);Xc.forEach(([t,i,s])=>ee.folk(t,s,...e[t],i,null).quiet=!0),ee.goal("",null),Te.zoom=.9,Te.follow={x:12,z:4},await ee.scene(async()=>{await ee.noorSays("The whole village has walked up the hill tonight.");for(let[t,,i,s]of Xc){let a=ee.get(t);if(a.mesh.userData.lift=!0,ee.burst(a.x,a.z,1.4),await ee.say(i,s),a.mesh.userData.lift=!1,n())return}await ee.noorSays("Do you remember Asiyah? She lived in a palace, and this is what she asked for.")}),!n()&&(await ml({id:"dua",stage:"Asiyah's dua",dua:_o,tell:[[_o.say]]},n),!n()&&(Z.night=!0,St(),ci(null,!0)))}function lp(n,e,t){return new Promise(i=>{let s=R("#rewardBody");s.textContent="",R("#rewardHead").textContent=e,R("#rewardSub").textContent=t;let a=ae("div","gifts");n.forEach(l=>{let u=ae("figure"),d=ae("img");d.src=ss(l),d.alt="",u.append(d,ae("figcaption","",Re[l].n)),a.append(u)}),s.append(a);let o=n.filter(l=>Nn[l]);o.forEach(l=>{let u=ae("div","jcard");u.append(ae("b","",Re[l].n),Pi(ae("p"),Nn[l][0]));let d=ae("p","refs");Ra(Nn[l][1]).forEach(c=>d.append(ae("span","ref",c.t)," ")),u.append(d),s.append(u)}),hi(o.length?o.map(l=>Nn[l][0]):n.map(l=>Re[l].n+".")),ft++,R("#reward").hidden=!1,R("#rewardBox").scrollTop=0;let r=l=>{li(),fe.tap(),R("#reward").hidden=!0,ft=Math.max(0,ft-1),i(l)};R("#rewardBuild").onclick=()=>r(!0),R("#rewardStay").onclick=()=>r(!1),R("#rewardBuild").focus({preventScroll:!0})})}function Bo(n=0){Uo(!1),ds(),No("menu"),fe.place("title"),ri++,cn="world",ee=null,Ya("#101a44","#5a5a9a",1),R("#map").hidden=!1;let e=R("#places");e.textContent="",$t.forEach((t,i)=>{let s=ab(i),a=ae("button",`stop big${cs(i)?" done":""}${i===n?" next":""}`);a.disabled=!s;let o=ae("img");o.src=Ba("p"+i,[Ns["dates-at-the-well"],Ns["bread-before-sunset"],Ns["the-little-lost-goat"],Ns["patch-the-boat"],Ns["books-up-the-hill"]][i]),o.alt="";let r=ae("span","lamps6");for(let l=0;l<6;l++)r.append(ae("i",l<qa(i)?"on":""));r.setAttribute("aria-label",`${qa(i)} of 6 lanterns lit`),a.append(o,ae("span","name",t.name),ae("span","sub",s?t.about:`Opens when ${$t[i-1].name} is lit`),r),a.onclick=()=>{fe.start(),fe.tap(),Lo(i)},e.append(a)}),R("#mapNight").hidden=!Z.night,R("#mapNight").onclick=()=>pd(),R("#mapHome").onclick=()=>Li(),R("#mapGarden").onclick=()=>ci(),R("#mapBox").scrollTop=0}function Oo(n,e){Uo(!1),ds(),No("menu"),fe.place("road"),ri++,cn="world",ee=null,Ya("#0a1030","#1d2a5c",1),R("#road").hidden=!1;let t=R("#stops");t.textContent="",R("#roadHead").textContent=e?"Your light is wider now":"Path of Light",R("#ask").hidden=!e,e&&(R("#ask").textContent=`To talk about together: ${jt[n-1].ask}`),R("#break").hidden=!(e&&n%2===0),jt.forEach((a,o)=>{let r=Z.done.includes(a.id),l=Z.open||r||o===0||Z.done.includes(jt[o-1].id),u=ae("button",`stop${r?" done":""}${o===n?" next":""}`);u.disabled=!l,u.append(ae("span","num",a.n),ae("span","name",a.title),ae("span","sub",r?a.stage:l?"Ready":"Dark")),u.onclick=()=>{fe.start(),fe.tap(),ad(o)},t.append(u)});let i=jt[n],s=R("#roadGo");s.hidden=!i,i&&(s.textContent=`Walk on: ${i.title}`,s.onclick=()=>{fe.start(),fe.tap(),ad(n)}),R("#roadGarden").hidden=!!i,R("#roadGarden").onclick=()=>ci("table"),R("#onward").hidden=!!i,R("#onwardGo").onclick=()=>{fe.tap(),St(),window.NoorBridge?.openGame("before-the-bridge")}}function lb(){Oo(-1,!1),R("#roadHead").textContent="You are home",R("#ask").hidden=!1,R("#ask").textContent=`The road ends at a garden gate. It is the garden you have been building. To talk about together: ${jt[9].ask}`}var hb=()=>{if(fe.start(),fe.tap(),!Z.road)return Do(()=>db());let n=jt.findIndex(e=>!Z.done.includes(e.id));Oo(n)};function Li(n){Uo(!1),ds(),sd(),No("menu"),fe.place("title"),ri++,ee=null,cn="garden",Ya("#8fc3dc","#f7dca6",0),R("#title").hidden=!1;let e=Z.gardens[Z.g].p;X.resize(Te.w,Te.h),X.load(e.length>40?e:Kc(),e.length>40?ap():8,Z.flowers),X.leave(),X.gateM.visible=!1,X.show=!tp(),X.yaw=X.yawTo=-.25,X.pitch=.5,X.want.set(0,1,0),X.focus.copy(X.want);{let i=8,s=0,a=0;if(e.length>40){let o=e.map(f=>f[1]),r=e.map(f=>f[3]),l=f=>[Math.min(...f),Math.max(...f)+1],[u,d]=l(o),[c,h]=l(r);i=Math.max(6,(d-u)/2,(h-c)/2),s=(u+d)/2,a=(c+h)/2}X.want.set(s,1,a),X.focus.copy(X.want),X.dist=X.distTo=i*2.9}X.raise=Te.w/Te.h<.8?3.4:0;let t=[["#goVillage",Et("well"),()=>Z.band===null?od(()=>Lo(0)):$t.some((i,s)=>qa(s))?Bo(Math.max(0,$t.findIndex((i,s)=>!cs(s)))):Lo(0)],["#goGarden",ss("pearldome"),()=>Z.band===null?od(()=>ci()):ci()],["#goRoad",ss("lantern"),hb]];for(let[i,s,a]of t){let o=R(i);o.querySelector("img").src=s,o.onclick=()=>{fe.start(),fe.tap(),a()}}R("#goRoad small").textContent=Z.road?`${Z.done.length} of 10 chapters`:"Open it with a grown-up",R("#goVillage small").textContent=Z.deeds.length?`${Z.deeds.length} of 30 good deeds`:"Help somebody, and light a lantern",R("#goGarden small").textContent=e.length?`${rd(e.length)} in ${Z.gardens[Z.g].n}`:"Build anything you like",R("#goBook").onclick=()=>pb(),R("#goToday").hidden=!Z.last,R("#goToday").onclick=cb,R("#grown").onclick=()=>Do(()=>cp());{let i=R("#goLang");i.textContent=Z.lang==="ar"?"English":"العربية",i.lang=Z.lang==="ar"?"en":"ar",i.onclick=()=>{fe.tap(),li(),Z.lang=Z.lang==="ar"?"en":"ar",St(),Li()}}if(n===!0&&Z.take){let i=ns.find(s=>s.id===Z.take);Z.take=null,St(),i&&setTimeout(async()=>{await cd("Noor",`Welcome back. Did you get to try it? ${i.home}`,["Yes, I did","Not yet"])?await Lt("Noor","That's all right. There is always somebody to help."):(Z.flowers++,St(),await Lt("Noor","Alhamdulillah. That means: all praise is for Allah."),await Lt("Noor","A small flower has opened beside your garden gate."))},400)}}async function cb(){let n=ns.find(e=>e.id===Z.last);Z.take=n.id,Z.last=null,St(),R("#goToday").hidden=!0,await Lt("Noor",`Here is something to take home. ${n.home}`),await Lt("Noor","Everything you built is safe. Assalamu alaikum.")}function od(n){R("#levels").hidden=!1,document.querySelectorAll("#levels [data-band]").forEach(e=>{let t=+e.dataset.band;e.querySelector(".lamps").replaceChildren(...Array.from({length:t+1},()=>{let i=ae("img");return i.alt="",i.src=ss("lantern"),i})),e.onclick=()=>{fe.start(),fe.tap(),Z.band=t,t||(Z.voice=!0),St(),R("#levels").hidden=!0,n()}})}function Do(n){let e=12+Math.floor(Math.random()*7),t=6+Math.floor(Math.random()*3),i=R("#gate");i.hidden=!1,R("#gateQ").textContent=`${e} × ${t} = ?`;let s=R("#gateIn");s.value="",R("#gateMsg").textContent="",s.focus({preventScroll:!0});let a=()=>{+s.value===e*t?(i.hidden=!0,n()):(R("#gateMsg").textContent="Not quite. Please ask a grown-up.",s.select())};R("#gateGo").onclick=a,s.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),a())},R("#gateBack").onclick=()=>i.hidden=!0}var hp=()=>{document.querySelectorAll("[name=mode]").forEach(n=>{n.checked=n.value===(Z.mode||"full"),n.onchange=()=>{Z.mode=n.value,St()}}),document.querySelectorAll("[name=band]").forEach(n=>{n.checked=+n.value===Z.band,n.onchange=()=>{Z.band=+n.value,St()}}),document.querySelectorAll("[name=lang]").forEach(n=>{n.checked=n.value===Z.lang,n.onchange=()=>{Z.lang=n.value,St(),ds()}});for(let[n,e,t]of[["#setVoice","voice"],["#setSound","sound",()=>(Z.sound&&fe.start(),fe.mute())],["#setOpen","open"],["#setRoad","road"],["#setLeft","left",sd],["#setStill","still",sd]]){let i=R(n);i.checked=Z[e],i.onchange=()=>{Z[e]=i.checked,e==="road"&&!Z.mode&&(Z.mode="full"),St(),t?.()}}};function db(){let n=R("#menu");n.hidden=!1,R("#menuBox").classList.add("roadOnly"),R("#menuHead").textContent="Path of Light, for grown-ups",Z.mode||(Z.mode="full"),hp(),R("#menuBox").scrollTop=0,R("#seeAll").onclick=()=>fd(null),R("#reset").hidden=!0;let e=R("#menuClose");e.textContent="Open the road",e.onclick=()=>{Z.road=!0,St(),n.hidden=!0,Oo(Math.max(0,jt.findIndex(t=>!Z.done.includes(t.id))))},R("#menuBack").hidden=!1,R("#menuBack").onclick=()=>n.hidden=!0}function cp(){let n=R("#menu");n.hidden=!1,R("#menuBox").classList.remove("roadOnly"),R("#menuHead").textContent="For grown-ups",R("#menuBox").scrollTop=0,hp(),R("#menuBack").hidden=!0,R("#seeAll").onclick=()=>fd(null),R("#seeSrc").onclick=ub,R("#seeHome").onclick=fb,R("#seePrint").onclick=bb;let e=R("#reset");e.hidden=!1,e.textContent="Clear everything and start again";let t=0;e.onclick=()=>{if(!t++)return e.textContent="Tap again to erase every garden and all progress";let s=Z;Z={...Io(),voice:s.voice,sound:s.sound},St(),n.hidden=!0,Li()};let i=R("#menuClose");i.textContent="Done",i.onclick=()=>{St(),n.hidden=!0,R("#title").hidden||Li()}}var gl=(n,e,t)=>{let i=R("#bookList");R("#book").hidden=!1,i.textContent="",R("#bookTitle").textContent=n,R("#bookNote").textContent=e,t(i),R("#bookBox").scrollTop=0,R("#bookClose").focus({preventScroll:!0})},Fs=(n,e,t,i,s)=>{let a=ae("li");if(i){let o=ae("img","lipic");o.src=i,o.alt="",a.append(o)}if(a.append(Pi(ae("p"),e)),t){let o=ae("p","refs");Ra(t).forEach(r=>{let l=ae(s?"span":"a","ref",r.t);s||(l.href=r.u,l.target="_blank",l.rel="noopener"),o.append(l," ")}),a.append(o)}return n.append(a),a};function ub(){gl("Where the words come from","In plain words. Found a mistake? Please tell us. The Village and My Garden never mention the Fire or punishment.",n=>{let e=ae("ul");n.append(ae("h3","","Behind the good deeds"),e),xf.forEach(([t,i])=>Fs(e,t,i)),e=ae("ul"),n.append(ae("h3","","The Jannah cards"),e),Object.entries(Nn).forEach(([t,i])=>Fs(e,`${Re[t].n}: ${i[0]}${t==="clearwall"?" (Al-Albani graded this good, Zubair Ali Zai weak.)":""}`,i[1])),e=ae("ul"),n.append(ae("h3","","The four stories"),e),Object.values(Na).forEach(t=>Fs(e,`${t.title}, ${t.sub}.${t.also?` ${t.also}`:""}`,t.refs)),Fs(e,`The dua at the Night of Lanterns: ${_o.say}`,_o.ref)})}function fb(){gl("Take it home","One small thing for real life after each good deed. The game never counts these, and never asks for proof.",n=>$t.forEach((e,t)=>{let i=ae("ul");n.append(ae("h3","",e.name),i),Ga(t).forEach(s=>Fs(i,`${s.name}: ${s.home}`))}))}function pb(){let n=op(),e=Object.keys(Nn).filter(t=>n.has(t));gl("My card book",e.length||$t.some((t,i)=>t.story&&cs(i))?"Things we were told about Jannah, and stories Noor has told you.":"Your cards will collect here when you earn a piece the Quran or the Prophet ﷺ told us about.",t=>{Pi(R("#bookNote"),R("#bookNote").textContent);let i=$t.filter((s,a)=>s.story&&(cs(a)||Z.stories.includes(s.story))).map(s=>s.story);if(i.length){t.append(ae("h3","","Stories"));let s=ae("div","row");i.forEach(a=>{let o=ae("button","quiet",Na[a].title);o.onclick=()=>{R("#book").hidden=!0;let r=R("#title").hidden;R("#title").hidden=!0,rp(a).then(()=>{r||(R("#title").hidden=!1)})},s.append(o)}),t.append(s)}if(e.length){let s=ae("ul");t.append(ae("h3","","Jannah cards"),s),e.forEach(a=>Fs(s,Nn[a][0],Nn[a][1],ss(a),!0))}})}R("#home").onclick=()=>ee?.village!==void 0?Bo(ee.village):Li();R("#roadHome").onclick=()=>Li();R("#hudGrown").onclick=()=>Do(()=>cp());R("#hint").onclick=()=>{if(!ee||ft)return;let n=ee.want&&ee.ents.get(ee.want);if(ee.village!==void 0&&(!ee.want||ee.next)){let e=[...ee.ents.values()].filter(t=>t.on&&!t.quiet&&t.id!=="gate").sort((t,i)=>hs(t)-hs(i))[0];return e?(ee.want=e.id,Lt("Noor",`I think ${e.name==="A coin on the ground"?"something is on the ground":/^(A |Two |Stuck|Thirsty)/.test(e.name)?e.name.toLowerCase().replace(/^(stuck|thirsty)/,"the $1")+" could use some help":e.name+" could use some help"}. Look for the golden light.`)):Lt("Noor","Everyone here is smiling. The gate to your garden is at the end of the lane.")}Lt("Noor",ee.hints[ee.want]||(n?.name?`Look for the golden light above ${/^(the|your|a) /i.test(n.name)?n.name.toLowerCase():n.name}.`:R("#goal").textContent+"."))};var xt=null,rs=0,Bs=0,ko=0,Wa=!1;var Yt=null,Zf=0,Di=()=>{clearTimeout(Di.t),Di.t=setTimeout(()=>{Z.gardens[Z.g].p=X.save(),St()},350)};function ci(n,e){Uo(!0);let t=Z.gardens[Z.g];if(ds(),No("garden"),fe.place("garden"),ri++,ee=null,cn="garden",Ya("#9fd0e2","#f8dfa8",0),R("#garden").hidden=!1,X.resize(Te.w,Te.h),X.load(t.p,ap(),Z.flowers),X.leave(),X.hero&&(X.hero.userData.in=0),X.yaw=X.yawTo=.35,X.pitch=.74,X.want.set(0,0,1),X.focus.copy(X.want),X.dist=30,X.distTo=19,xt=null,Yt=null,rs=0,Wa=!1,n&&(ko=Re[n].fam),zt(),n&&di(n),e){R("#garden").classList.add("quietui"),X.show=!0,X.distTo=X.half*2.2,setTimeout(async()=>{await Lt("Noor","What you built is beautiful."),await Lt("Noor","What you did was better."),R("#garden").classList.remove("quietui"),X.show=!1},2600);return}Z.seen.includes("g")?Fn("Salam. Your garden is just as you left it."):(Z.seen.push("g"),St(),setTimeout(async()=>{await Lt("Noor","Salam. This is your garden. You can build anything here."),await Lt("Noor","Tap a piece below. Then tap the grass. Nothing you make can break.")},500))}var dp=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${{undo:'<path d="M9 7L4 12l5 5M4 12h10a6 6 0 0 1 0 12"/>',spin:'<path d="M4 12a8 8 0 1 1 3 6.2M4 20v-5h5"/>',near:'<path d="M12 5v14M5 12h14"/>',far:'<path d="M5 12h14"/>',walk:'<circle cx="12" cy="5" r="2.4"/><path d="M12 8v7l-3.5 6M12 15l3.5 6M7.5 12l4.5-3 4 3.5"/>',build:'<path d="M4 20h16v-6H4zM7 14V8h10v6M10 8V4h4v4"/>',cards:'<path d="M5 4h11v16H5zM16 7l4 1.5-3 11"/>',more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',home:'<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',people:'<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.4"/><path d="M3 20c0-5 2-7 5-7s5 2 5 7M14 14c3-1 6 1 6 6"/>',turn:'<path d="M20 12a8 8 0 1 0-3 6.2M20 20v-5h-5"/>',off:'<path d="M6 6l12 12M18 6L6 18"/>',move:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',again:'<path d="M8 8h12v12H8zM4 16V4h12"/>',paint:'<path d="M4 4h16v6H4zM12 10v4M10 14h4v6h-4z"/>',mirror:'<path d="M12 3v18M9 7L3 17h6zM15 7l6 10h-6z"/>'}[n]}</svg>`;document.querySelectorAll("[data-icon]").forEach(n=>{let e=n.textContent;n.innerHTML=dp(n.dataset.icon),n.append(ae("span","",e))});var di=(n,e=0,t=0)=>{xt=n,rs=e,t!==void 0&&(Bs=t),X.pick(null),X.hold(n,e),zt(),n&&hi(Re[n].n)};function zt(){let n=op(),e=R("#fams"),t=R("#tray"),i=X.mode==="walk";if(R("#gname").textContent=Z.gardens[Z.g].n,R("#gcount").textContent=X.pieces.size?rd(X.pieces.size):"Tap a piece, then tap the grass",R("#gWalk").innerHTML=dp(i?"build":"walk"),R("#gWalk").append(ae("span","",i?"Build":"Walk")),R("#dock").hidden=i,R("#gUndo").disabled=!X.undo.length,R("#gUndo").hidden=i,e.children.length!==Oc.length){e.textContent="";let d=["block","lantern","roundarch","smalldome","fountain","fruittree","tent"];Oc.forEach((c,h)=>{let f=ae("button","fam"),g=ae("img");g.src=ss(d[h]),g.alt="",f.append(g),f.setAttribute("aria-label",c),f.title=c,f.onclick=()=>{fe.tap(),ko=h,t.scrollLeft=0,zt()},e.append(f)})}[...e.children].forEach((d,c)=>{d.setAttribute("aria-pressed",c===ko),d.hidden=c===6&&!Z.road});let s=tl.filter(d=>d.fam===ko),a=ko+":"+s.filter(d=>n.has(d.id)).length;t.dataset.k!==a&&(t.dataset.k=a,t.textContent="",s.sort((d,c)=>n.has(c.id)-n.has(d.id)).forEach(d=>{let c=n.has(d.id),h=ae("button",c?"tile":"tile shut"),f=ae("img");f.src=ss(d.id),f.alt="",f.draggable=!1,h.append(f,ae("span","",c?d.n:d.road?"From the road":$t[ns.find(g=>g.gives.includes(d.id)).place].name)),h.dataset.id=d.id,c?(h.onclick=()=>{if(h.dragged)return h.dragged=0;fe.tap(),xt===d.id?di(null):di(d.id,0,Bs)},h.onpointerdown=g=>gb(g,d.id,h)):h.onclick=()=>{let g=ns.find(y=>y.gives.includes(d.id));Fn(d.road?`${d.n}: from the road, in ${jt.find(y=>y.id===d.road).title}`:`${d.n}: from ${g.name}, in ${$t[g.place].name}`)},t.append(h)})),[...t.children].forEach(d=>d.setAttribute("aria-pressed",xt===d.dataset.id));let o=X.sel;R("#held").hidden=!xt||i,R("#picked").hidden=!o||i||!!xt,R("#heldName").textContent=xt?Yt?`Moving: ${Re[xt].n}`:Re[xt].n:"",R("#pickedName").textContent=o?Re[o.id].n:"",R("#gMirror").hidden=Z.band!==2||!xt,R("#gMirror").setAttribute("aria-pressed",Wa);let r=d=>d&&Z.pats.length&&Re[d].box().some(c=>c[7]==="s"||c[7]?.s),l=R("#pats"),u=xt?Bs:o?.p||0;if(l.hidden=i||!r(xt||o?.id),!l.hidden){l.textContent="";for(let d of[0,...Z.pats]){let c=ae("button","swatch");d&&(c.style.backgroundImage=`url(${Zc(d)})`),c.setAttribute("aria-label",d?Ps[d-1][0]:"Plain"),c.title=d?Ps[d-1][0]:"Plain",c.setAttribute("aria-pressed",u===d),c.onclick=()=>{if(fe.tap(),xt)Bs=d,zt();else{let h=X.sel,f={id:h.id,x:h.x,y:h.y,z:h.z,t:h.t,p:d};X.act([f],[h]),X.pick(f),Di(),zt()}},l.append(c)}}}var Kf=n=>{let e=Re[n].fam;Re[n].water?(fe.tone(520,.2,.05),fe.tone(390,.3,.04,.07)):e===5?fe.tone(300,.16,.05,0,"triangle"):e===1?fe.tone(880,.4,.04):fe.tone(170+Math.random()*30,.1,.09,0,"triangle")};function up(n,e){let t=X.hit(n,e,Yt);if(!t)return!1;if(Yt){let a=X.spot(xt,rs,t,Yt);if(!a)return!1;let o={id:xt,...a,t:rs,p:Yt.p};return X.act([o],[Yt]),Yt=null,Kf(xt),di(null),X.pick(o),Di(),zt(),!0}let i=X.pieces.size;return i>=Uf?(Lt("Noor","This garden is full, and it is lovely. Shall we start another one?"),!1):X.place(xt,rs,Bs,t,Wa)?(Kf(xt),Di(),zt(),i<2300&&X.pieces.size>=2300&&Lt("Noor","Your garden is nearly full. You can start another one from the three dots."),clearTimeout(Zf),Zf=setTimeout(mb,700),!0):(Fn("It is as high as it can go"),!1)}function mb(){if(cn!=="garden"||R("#garden").hidden||ft)return;let n=Ha.findIndex(([,,e],t)=>!Z.pats.includes(t+1)&&e(X));n>=0&&fp(n)}async function fp(n,e){Z.pats.push(n+1),St(),fe.chime(),await Lt("Noor",e?"I can see it now. That counts.":`${Ha[n][0]}! You made it.`),await Lt("Noor",`Here is a new pattern for you: ${Ps[n][0]}.`),zt()}function gb(n,e,t){let i=n.clientX,s=n.clientY,a=0,o=l=>{let u=R("#view").getBoundingClientRect();!a&&s-l.clientY>26&&Math.abs(l.clientY-s)>Math.abs(l.clientX-i)*.8&&(a=1,t.dragged=1,R("#tray").classList.add("drag"),xt!==e&&di(e,0,Bs)),a&&(l.preventDefault(),X.aim(X.hit(l.clientX-u.left,l.clientY-u.top-(l.pointerType==="touch"?34:0))))},r=l=>{if(removeEventListener("pointermove",o),removeEventListener("pointerup",r),removeEventListener("pointercancel",r),R("#tray").classList.remove("drag"),a){let u=R("#view").getBoundingClientRect();l.type==="pointerup"&&l.clientY<R("#dock").getBoundingClientRect().top&&up(l.clientX-u.left,l.clientY-u.top-(l.pointerType==="touch"?34:0)),setTimeout(()=>t.dragged=0,60)}};addEventListener("pointermove",o,{passive:!1}),addEventListener("pointerup",r),addEventListener("pointercancel",r)}{let n=R("#view"),e=new Map,t=null,i=null,s=o=>{let r=n.getBoundingClientRect();return[o.clientX-r.left,o.clientY-r.top]};n.addEventListener("pointerdown",o=>{cn!=="garden"||R("#garden").hidden||ft||ls||(fe.start(),n.setPointerCapture?.(o.pointerId),e.set(o.pointerId,s(o)),t=e.size===1?{p:s(o),last:s(o),far:0}:null,i=null)}),n.addEventListener("pointermove",o=>{if(cn!=="garden"||R("#garden").hidden)return;let r=s(o);if(!e.has(o.pointerId)){xt&&o.pointerType==="mouse"&&X.aim(X.hit(...r,Yt),Yt);return}if(e.set(o.pointerId,r),e.size===2){let[d,c]=[...e.values()],h=Math.hypot(d[0]-c[0],d[1]-c[1]),f=Math.atan2(c[1]-d[1],c[0]-d[0]);if(i){X.zoom(i.d/h);let g=f-i.r;g=Math.atan2(Math.sin(g),Math.cos(g)),X.yawTo+=g,X.yaw+=g}i={d:h,r:f};return}if(!t)return;let l=r[0]-t.last[0],u=r[1]-t.last[1];t.last=r,t.far=Math.max(t.far,Math.hypot(r[0]-t.p[0],r[1]-t.p[1])),t.far>9?X.mode==="walk"?(X.yawTo-=l*.006,X.yaw=X.yawTo):o.shiftKey||o.buttons===2?(X.yawTo-=l*.008,X.yaw=X.yawTo,X.pitch=Math.max(.25,Math.min(1.35,X.pitch+u*.005))):X.pan(l,u):xt&&o.pointerType==="mouse"&&X.aim(X.hit(...r,Yt),Yt)});let a=o=>{if(!e.delete(o.pointerId)||!t||t.far>9||o.type!=="pointerup")return;let r=t.p;if(t=null,X.mode==="walk")return X.go(...r);if(xt){up(...r);return}let l=X.hit(...r);X.pick(l?.piece||null),l?.piece&&(fe.tap(),hi(Re[l.piece.id].n)),zt()};n.addEventListener("pointerup",a),n.addEventListener("pointercancel",a),n.addEventListener("contextmenu",o=>cn==="garden"&&o.preventDefault()),n.addEventListener("wheel",o=>{cn==="garden"&&!R("#garden").hidden&&(o.preventDefault(),X.zoom(o.deltaY>0?1.1:.91))},{passive:!1})}var pp=()=>{if(fe.tap(),xt){rs=(rs+1)%4;let n=X.ghost,e=n?.visible,t=n?.position.clone();X.hold(xt,rs),e&&(X.ghost.visible=!0,X.ghost.position.copy(t))}else if(X.sel){let n=X.sel,e=(n.t+1)%4,t=X.spot(n.id,e,{x:n.x+Math.floor((Ot(n.id,e)[0]-1)/2),y:n.y,z:n.z+Math.floor((Ot(n.id,e)[2]-1)/2)},n);if(t){let i={id:n.id,...t,t:e,p:n.p};X.act([i],[n]),X.pick(i),Di(),zt()}}},mp=()=>{X.sel&&(fe.soft(),X.act([],[X.sel]),X.pick(null),Di(),zt())},gp=()=>{X.pick(null),Yt&&(Yt=null,di(null)),X.back()&&(fe.soft(),Di()),zt()},yp=()=>{fe.tap(),Yt=null,di(null)};R("#hTurn").onclick=R("#pTurn").onclick=pp;R("#pOff").onclick=mp;R("#gUndo").onclick=gp;R("#hAway").onclick=yp;R("#pMove").onclick=()=>{let n=X.sel;n&&(Yt=n,di(n.id,n.t,Bs),Fn("Tap where it should go"))};R("#pAgain").onclick=()=>{let n=X.sel;n&&di(n.id,n.t,n.p)};R("#gMirror").onclick=()=>{Wa=!Wa,fe.tap(),zt(),Wa&&Fn("Everything you place is matched on the other side")};R("#gSpin").onclick=()=>{fe.tap(),X.spin(1)};R("#gNear").onclick=()=>X.zoom(.8);R("#gFar").onclick=()=>X.zoom(1.25);R("#gVillage").onclick=()=>{fe.tap(),Z.band===null?od(()=>Lo(0)):Bo(Math.max(0,$t.findIndex((n,e)=>!cs(e))))};R("#gHome").onclick=()=>{fe.tap(),Li()};R("#gWalk").onclick=()=>{fe.start(),fe.tap(),X.mode==="walk"?X.leave():(Yt=null,di(null),X.enter(),Fn("Tap where you want to walk")),zt()};function yb(n,e){if(R("#garden").hidden||ft)return!1;let t=X.mode==="walk";if(e==="z"&&(n.ctrlKey||n.metaKey))return gp(),!0;if(n.ctrlKey||n.metaKey)return!1;if(e==="q"||e==="e")return X.spin(e==="q"?1:-1),!0;if(e==="+"||e==="=")return X.zoom(.85),!0;if(e==="-")return X.zoom(1.18),!0;if(t)return!1;if(e==="r")return pp(),!0;if(e==="Delete"||e==="Backspace")return mp(),!0;if(e==="Escape")return yp(),X.pick(null),zt(),!0;let i={ArrowUp:[0,40],ArrowDown:[0,-40],ArrowLeft:[40,0],ArrowRight:[-40,0]}[e];return i&&!n.target.closest("button")?(X.pan(...i),!0):!1}R("#gCards").onclick=()=>{fe.tap();let n=R("#cardList");n.textContent="",Ha.forEach(([e,t],i)=>{let s=Z.pats.includes(i+1),a=ae("div",`bcard${s?" done":""}`),o=ae("i","swatch");s&&(o.style.backgroundImage=`url(${Zc(i+1)})`);let r=ae("div");if(r.append(ae("b","",e),ae("p","",s?`Pattern: ${Ps[i][0]}`:t)),a.append(o,r),!s){let l=ae("button","quiet","I made it");l.onclick=async()=>{let u=Ha[i][2](X);if(R("#cards").hidden=!0,!u){if(X.pieces.size<3)return Lt("Noor","Show me! Put a few pieces down first.");await cd("Noor","Show me. What did you make?",["It's right there","It's a different kind"])}fp(i,!u)},a.append(l)}n.append(a)}),R("#cards").hidden=!1};R("#cardsClose").onclick=()=>R("#cards").hidden=!0;R("#gMore").onclick=()=>{fe.tap();let n=R("#gslots"),e=()=>{n.textContent="",Z.gardens.forEach((t,i)=>{let s=ae("button",`stop${i===Z.g?" next":""}`);s.append(ae("span","num",i+1),ae("span","name",t.n),ae("span","sub",t.p.length?rd(t.p.length):"Empty")),s.onclick=()=>{Z.gardens[Z.g].p=X.save(),Z.g=i,St(),ci()},n.append(s)})};Z.gardens[Z.g].p=X.save(),e(),R("#gmenu").hidden=!1,R("#gRename").onclick=()=>{let t=Z.gardens.map(a=>a.n),i=Ua.filter(a=>!t.includes(a)),s=Ua.indexOf(Z.gardens[Z.g].n);Z.gardens[Z.g].n=Ua.slice(s).concat(Ua).find(a=>i.includes(a)),St(),e(),zt()},R("#gClear").onclick=()=>Do(()=>{R("#gmenu").hidden=!0,X.act([],[...X.pieces.values()]),X.pick(null),Di(),zt(),Fn("The garden is empty. Undo brings it back.")}),R("#gSnap").onclick=()=>Do(()=>{R("#gmenu").hidden=!0,wb()}),R("#gPhoto").onclick=()=>{R("#gmenu").hidden=!0,R("#garden").classList.add("quietui"),X.hold(null),X.pick(null),xt=null,R("#unhide").hidden=!1}};R("#gmenuClose").onclick=()=>R("#gmenu").hidden=!0;R("#unhide").onclick=()=>{R("#unhide").hidden=!0,R("#garden").classList.remove("quietui"),zt()};var Qf=window.claude?.use&&Promise.resolve(window.claude.use("downloads")).catch(()=>null);async function wp(n,e){if(Qf){let i=await Qf;if(!i)return!1;try{return await i.save({filename:n,data:e}),!0}catch(s){return s?.code==="declined"?null:!1}}let t=ae("a");return t.href=URL.createObjectURL(e),t.download=n,document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),!0}function wb(){X.hold(null),X.pick(null),xt=null,Yt=null,zt();let n=Te.r,e=Te.w,t=Te.h,i=n.getPixelRatio();n.setPixelRatio(Math.min(3,Math.max(i,1800/Math.max(e,t)))),n.setSize(e,t,!1),X.tick(0);let s=R("#view"),a=document.createElement("canvas"),o=a.getContext("2d"),r=s.width/e;a.width=s.width,a.height=s.height;let l=o.createLinearGradient(0,0,0,a.height);l.addColorStop(0,"#9fd0e2"),l.addColorStop(1,"#f8dfa8"),o.fillStyle=l,o.fillRect(0,0,a.width,a.height),o.drawImage(s,0,0),n.setPixelRatio(i),n.setSize(e,t,!1),X.tick(0);let u=Ht(Z.gardens[Z.g].n),d=26*r;o.font=`700 ${d}px "Baloo Bhaijaan 2",sans-serif`,o.direction=ln.on?"rtl":"ltr";let c=o.measureText(u).width;o.fillStyle="#fbf2dce6",o.beginPath();let h=(a.width-c)/2-d,f=a.height-d*2.6;o.roundRect?o.roundRect(h,f,c+d*2,d*1.8,d*.7):o.rect(h,f,c+d*2,d*1.8),o.fill(),o.fillStyle="#2a2147",o.textAlign="center",o.textBaseline="middle",o.fillText(u,a.width/2,f+d*.98),fe.tone(1200,.05,.04,0,"triangle");let g=R("#snapPic");g.src=a.toDataURL("image/jpeg",.92),g.alt=Ht(Z.gardens[Z.g].n),R("#snapMsg").textContent="",R("#snap").hidden=!1,R("#snapSave").hidden=!1,R("#snapSave").focus({preventScroll:!0}),R("#snapSave").onclick=()=>a.toBlob(async y=>{let m=await wp("my-garden.jpg",y);m===!1&&(R("#snapSave").hidden=!0),m!==null&&(R("#snapMsg").textContent=m?"The picture is saved":"It could not be saved here. Press and hold the picture instead.")},"image/jpeg",.92),R("#snapClose").onclick=()=>{R("#snap").hidden=!0,g.removeAttribute("src")}}var vp=(n,e)=>`${n}{font:15px/1.4 "Alegreya Sans","Baloo Bhaijaan 2","Amiri Quran","Segoe UI",Tahoma,sans-serif;color:#251c3d;background:#fff}${e}h1{font-size:26px;margin:0 0 4px}${e}h2{font-size:19px;margin:18px 0 8px;color:#0f6e69;break-after:avoid}${e}p{margin:0}${e}.lead{max-width:44em;font-weight:400;font-size:15px;text-shadow:none}${e}.cardsp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}${e}.cardp{border:1.5px dashed #a08a5c;border-radius:10px;padding:9px 11px;break-inside:avoid}${e}.cardp b{display:block;font-size:16px}${e}.cardp p{font-size:16px;margin:3px 0 5px}${e}.cardp small{color:#5d5470;font-size:12.5px;display:block}`;function vb(){let n=ae("div"),e=s=>Ra(s).map(a=>Ht(a.t)).join(ln.on?"، ":", "),t=["B2989","T1956","B2518","Q76:8-9","B652 T1956","B2363"];n.append(ae("h1","",Ht("JannahCraft: take it home cards and sources")),ae("p","lead",Ht("One small thing for real life after each good deed, with the source behind it. Cut the cards out, or keep the page on the fridge. Found a mistake? Please tell us.")));let i=(s,a)=>{let o=ae("div","cardsp");n.append(ae("h2","",Ht(s)),o),a.forEach(([r,l,u])=>{let d=ae("div","cardp");d.append(ae("b","",r),ae("p","",l)),u.forEach(c=>d.append(ae("small","",c))),o.append(d)})};return $t.forEach((s,a)=>i(s.name,Ga(a).map((o,r)=>[Ht(o.name),Ht(o.home),[`${Ht(o.learns)}. ${Ht(o.skill)}.`,e(o.id==="plant-a-tree"?"B2320":t[r])]]))),i("The Jannah cards",Object.entries(Nn).map(([s,a])=>[Ht(Re[s].n),Ht(a[0]),[e(a[1])]])),i("The four stories",Object.values(Na).map(s=>[Ht(s.title),Ht(s.sub),[e(s.refs)]])),n}function bb(){let n=vb(),e=R("#printed");e&&e.remove(),e=ae("div"),e.id="printed",e.dir=ln.on?"rtl":"ltr",e.append(n),document.body.append(e),gl("Take it home","One small thing for real life after each good deed. The game never counts these, and never asks for proof.",t=>{let i=ae("div","row"),s=ae("button","main","Print"),a=ae("button","quiet","Save as a page"),o=ae("p","note");o.setAttribute("role","status"),s.onclick=()=>{try{window.print()}catch{}},a.onclick=async()=>{let r=`<!doctype html><html lang="${ln.on?"ar":"en"}" dir="${ln.on?"rtl":"ltr"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>JannahCraft</title><style>${vp("body","")}body{margin:24px}@media(max-width:640px){.cardsp{grid-template-columns:1fr}}@page{margin:13mm}</style><body>${n.innerHTML}</body></html>`,l=await wp("jannahcraft-cards.html",new Blob([r],{type:"text/html"}));l!==null&&(o.textContent=l?"The page is saved":"It could not be saved here.")},i.append(s,a),t.append(i,o),$t.forEach((r,l)=>{let u=ae("ul");t.append(ae("h3","",r.name),u),Ga(l).forEach(d=>Fs(u,`${d.name}: ${d.home}`))})})}document.head.append(ae("style","",`#printed{display:none}@media print{html,body{height:auto!important;overflow:visible!important;background:#fff!important}#game{display:none!important}${vp("#printed","#printed ")}#printed{display:block}}@page{margin:13mm}`));var Po=0,Jf=-1,Co=()=>{let n=X.uid+":"+X.pieces.size;return Co.k!==n&&(Co.k=n,Co.n=[...X.pieces.values()].filter(e=>Re[e.id].water).length),Co.n};for(let n of["pointerdown","keydown"])addEventListener(n,()=>{Po=performance.now(),document.querySelectorAll(".offer").forEach(e=>e.classList.remove("offer"))},!0);function xb(){let n=[1e4,2e4][Z.band??2];if(!n||Jf===Po||ls||cn!=="world"||ee?.village===void 0||performance.now()-Po<n)return;let e=R("#panelHelp");if(!R("#panel").hidden&&!e.hidden){e.classList.add("offer");let t="Stuck? Noor can show you a step.";R("#panelMsg").textContent||(R("#panelMsg").textContent=t),hi(t)}else if(!ft&&!ee.acting&&!hn.length&&!R("#hud").hidden&&R("#gate").hidden&&R("#menu").hidden)R("#hint").classList.add("offer"),Fn('Noor can help. Tap "Hint".'),hi('Noor can help. Tap "Hint".');else return;Jf=Po}R("#game").addEventListener("click",n=>{if(n.target.closest("button,a,input,label,#talk,#view,#pins,#printed"))return;let e=n.target.closest("p,h1,h2,h3,li,b,figcaption,legend,small,span"),t=e?.textContent.trim();t&&e.id!=="gateQ"&&pl(t)});R("#hear").onclick=n=>{n.stopPropagation(),pl([R("#line").__t,...[...document.querySelectorAll("#picks button")].map(e=>e.textContent+".")])};R("#panelHear").onclick=()=>pl([R("#panelTitle").textContent+".",R("#panelNote").textContent,R("#panelMsg").textContent].filter(Boolean));document.addEventListener("visibilitychange",()=>fe.mute());R("#view").addEventListener("pointerdown",n=>{if(cn!=="world"||!ee||ft||ee.acting||ls)return;fe.start();let e=R("#view").getBoundingClientRect(),t=n.clientX-e.left,i=n.clientY-e.top,s=null,a=46;for(let r of ee.ents.values())if(r.on&&!r.gone)for(let l of[.5,r.y*.6]){let u=Te.project(r.x,l,r.z),d=Math.hypot(u.x-t,u.y-i);d<a&&(a=d,s=r)}if(s)return sp(s);let o=Te.pick(t,i);o&&(Un=null,hn=Te.path(ee.hero.position,{x:Math.round(o.x),z:Math.round(o.z)}).cells,Te.mark={x:Math.round(o.x),z:Math.round(o.z),t:1})});var Va={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};addEventListener("keydown",n=>{if(/INPUT|TEXTAREA/.test(n.target.tagName))return;let e=n.key.length===1?n.key.toLowerCase():n.key;if(cn==="garden"){if(yb(n,e))return n.preventDefault();Va[e]&&X.mode==="walk"&&(Os[e]=1,n.preventDefault());return}if(Va[e]&&ee&&!ft&&(Os[e]=1,n.preventDefault()),(e==="e"||e==="Enter"||e===" ")&&ee&&!ft&&!R("#hud").hidden&&!n.target.closest("button,a")){n.preventDefault();let t=ud();t&&Fo(t)}e==="Escape"&&(R("#book").hidden=!0,R("#gate").hidden=!0)});addEventListener("keyup",n=>{delete Os[n.key.length===1?n.key.toLowerCase():n.key]});addEventListener("blur",()=>Os={});R("#act").onclick=()=>{let n=ud();n&&Fo(n)};var ul=new Map;function bp(n){if(fe.around?.tick(n),xb(),cn==="garden"){fe.around&&!R("#garden").hidden&&fe.around.water(Co());let e=0,t=0;for(let i in Os)e+=Va[i]?.[0]||0,t+=Va[i]?.[1]||0;X.tick(n,{x:e,z:t});return}if(ee){let e=ee.hero,t=e.position,i=null;if(!ft&&!ls){let f=0,g=0;for(let m in Os)f+=Va[m]?.[0]||0,g+=Va[m]?.[1]||0;let y=3.7*n;if(f||g){hn=[],Un=null;let m=Math.hypot(f,g),p=t.x+f/m*y,w=t.z+g/m*y,b=(v,E)=>[-.22,.22].every(k=>[-.22,.22].every(S=>Te.free(Math.round(v+k),Math.round(E+S))));b(p,t.z)&&(t.x=p),b(t.x,w)&&(t.z=w),i=[f,g]}else if(hn.length){let m=hn[0],p=Math.hypot(m.x-t.x,m.z-t.z);if(p<=y?(t.x=m.x,t.z=m.z,hn.shift()):(t.x+=(m.x-t.x)/p*y,t.z+=(m.z-t.z)/p*y),i=p>.001?[m.x-t.x,m.z-t.z]:null,!hn.length&&Un){let w=Un;Un=null,hs(w)<=w.r+.75&&Fo(w)}}}if(i&&(i[0]||i[1])){let f=Math.atan2(i[0],i[1])-e.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),e.rotation.y+=f*Math.min(1,n*12),id+=n,id>.3&&(id=0,fe.step())}yo(e,n,i?1:0);let s=ee.noor,a=s.userData.at||{x:t.x-.75,z:t.z-.35,y:1.35},o=Te.t,r=Math.min(1,n*3);s.position.x+=(a.x-s.position.x)*r,s.position.z+=(a.z-s.position.z)*r,s.position.y=a.y+Math.sin(o*2.1)*.1,s.userData.wings.forEach((f,g)=>f.rotation.z=(g?-1:1)*(Math.sin(o*13)*.35-.1));for(let f of ee.ents.values())if(f.folk&&!f.gone){let g=0;if(f.route){let y=f.route[0],m=f.mesh.position,p=Math.hypot(y.x-m.x,y.z-m.z),w=f.speed*n;g=1,p<=w?(m.x=y.x,m.z=y.z,f.route.shift(),f.route.length||(f.route=null,f.arrived?.())):(m.x+=(y.x-m.x)/p*w,m.z+=(y.z-m.z)/p*w,f.mesh.rotation.y=Math.atan2(y.x-m.x,y.z-m.z))}yo(f.mesh,n,g)}fl=fl.filter(f=>!ft&&!ee.acting&&f.f()?(f.ok(),!1):!0);let l=!ft&&!ee.acting&&!ls&&ud(),u=R("#act");if(u.hidden=!l,l){let f=`${l.act}${l.name?`: ${l.name}`:""}`;u._s!==f&&(u._s=f,u.textContent=f)}let d=R("#pins"),c=!R("#hud").hidden&&!ft,h=new Set;if(c)for(let f of ee.ents.values()){if(!f.on||f.gone||f.quiet)continue;let g=hs(f),y=f.id===ee.want;if(g>Te.radiusNow+1.2&&!y)continue;let m=Te.project(f.x,f.y,f.z),p=0;if(y){let b=Math.max(86,Math.min(Te.w-86,m.x)),v=Math.max(128,Math.min(Te.h-96,m.y));(b!==m.x||v!==m.y)&&(p=Math.atan2(m.y-v,m.x-b)||.001,m.x=b,m.y=v)}else if(!m.on)continue;let w=ul.get(f.id);w||(w=ae("div","pin"),w._s=f.name||"",w.append(ae("i"),ae("s"),ae("b","",w._s)),d.append(w),ul.set(f.id,w)),w.className=`pin${y?" want":""}${g<3||y?" near":""}${p?" far":""}${m.y<190?" under":""}`,p&&(w.children[1].style.transform=`rotate(${p}rad)`),w.style.transform=`translate(${m.x}px,${m.y}px)`,w._s!==(f.name||"")&&(w._s=f.name||"",w.lastChild.textContent=w._s),h.add(f.id)}for(let[f,g]of ul)h.has(f)||(g.remove(),ul.delete(f))}Te.tick(n)}var jf=0,xp=n=>{let e=Math.min(.05,(n-jf)/1e3||.016);jf=n,requestAnimationFrame(xp),ls||bp(e)},md=()=>{let n=R("#game").getBoundingClientRect();Te.resize(Math.max(1,n.width),Math.max(1,n.height)),X?.resize(Math.max(1,n.width),Math.max(1,n.height))};new ResizeObserver(md).observe(R("#game"));md();{let n=R("#stars"),e=n.getContext("2d");n.width=1400,n.height=700;for(let t=0;t<260;t++){e.globalAlpha=.25+Math.random()*.75,e.fillStyle=Math.random()>.8?"#ffe2a8":"#fff";let i=Math.random()**3*1.7+.5;e.beginPath(),e.arc(Math.random()*1400,Math.random()**1.5*700,i,0,7),e.fill()}}try{window.NoorBridge?.onMessage((n,e)=>{n==="pause"&&(ls=!!e,R("#rest").hidden=!e,e&&(li(),St()),fe.mute())})}catch{}X=new hl(Te.r);md();var ep=n=>{tb(n?.S),Po=performance.now(),Li(!0),requestAnimationFrame(xp),R("#boot").remove()};try{window.claude?.hot?.snapshot(()=>({S:Z}))}catch{}window.claude?.hot?.ready?window.claude.hot.ready(ep):ep(window.claude?.hot?.data);window.__pol={get G(){return ee},get S(){return Z},set S(n){Z=n},W:Te,get garden(){return X},BUILDS:Ha,sample:Kc,view:()=>cn,village:Lo,openGarden:ci,title:Li,road:Oo,DEEDS:ns,PLACES:$t,PIECES:tl,act:n=>Fo(ee.ents.get(n)),go:n=>sp(ee.ents.get(n)),get busyWalk(){return hn.length>0},level:ad,I:ln,A:fe,night:pd,map:Bo,tell:n=>ml(jt[n],()=>!1),step:bp,get busy(){return ft}};})();
