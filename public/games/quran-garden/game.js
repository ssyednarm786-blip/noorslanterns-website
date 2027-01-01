(()=>{var Lf=0,qc=1,Df=2;var jh=0,Qh=1,Uf=2,$n=3,bi=0,Ae=1,$e=2,Mi=0,Ps=1,ua=2,Yc=3,Zc=4,nc=5,$i=100,Nf=101,Ff=102,kf=103,Of=104,Bf=200,ic=201,zf=202,Hf=203,Vo=204,yr=205,Vf=206,Gf=207,Wf=208,Xf=209,qf=210,Yf=211,Zf=212,$f=213,Jf=214,Go=0,Wo=1,Xo=2,Ns=3,qo=4,Yo=5,Zo=6,$o=7,sc=0,Kf=1,jf=2,An=0,Qf=1,td=2,ed=3,nd=4,rc=5,id=6,sd=7;var tu=300,Fs=301,ks=302,Jo=303,Ko=304,Pa=306,Os=1e3,ji=1001,jo=1002,fn=1003,rd=1004;var kr=1005;var Fe=1006,co=1007;var Nn=1008;var Qn=1009,eu=1010,nu=1011,_r=1012,ac=1013,ti=1014,Fn=1015,is=1016,oc=1017,lc=1018,Bs=1020,iu=35902,su=1021,ru=1022,Je=1023,au=1024,ou=1025,Ls=1026,zs=1027,cc=1028,hc=1029,lu=1030,uc=1031;var fc=1033,aa=33776,oa=33777,la=33778,ca=33779,Qo=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,rl=37496,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,vl=37820,yl=37821,ha=36492,_l=36494,Ml=36495,cu=36283,bl=36284,wl=36285,Sl=36286;var fa=2300,El=2301,ho=2302,$c=2400,Jc=2401,Kc=2402;var ad=3200,od=3201;var dc=0,ld=1,_i="",vn="srgb",Zs="srgb-linear",La="linear",de="srgb";var ms=7680;var jc=519,cd=512,hd=513,ud=514,hu=515,fd=516,dd=517,pd=518,md=519,Qc=35044,ss=35048;var th="300 es",Kn=2e3,da=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,Tl=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function gd(i,t){return(i%t+t)%t}function fo(i,t,e){return(1-e)*i+e*t}function lr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],u=s[6],y=s[1],_=s[4],x=s[7],w=s[2],S=s[5],T=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*m+a*_+l*S,r[6]=o*u+a*x+l*T,r[1]=c*v+h*y+d*w,r[4]=c*m+h*_+d*S,r[7]=c*u+h*x+d*T,r[2]=f*v+p*y+g*w,r[5]=f*m+p*_+g*S,r[8]=f*u+p*x+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(po.makeScale(t,e)),this}rotate(t){return this.premultiply(po.makeRotation(-t)),this}translate(t,e){return this.premultiply(po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},po=new qt;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=pa("canvas");return i.style.display="block",i}var eh={};function gr(i){i in eh||(eh[i]=!0,console.warn(i))}function vd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _d(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var re={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===de&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===de&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?La:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[Zs]:{primaries:nh,whitePoint:sh,transfer:La,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:nh,whitePoint:sh,transfer:de,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});var gs,Al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gs===void 0&&(gs=pa("canvas")),gs.width=t.width,gs.height=t.height;let n=gs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=gs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Md=0,ma=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mo(s[o].image)):r.push(mo(s[o]))}else r=mo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,dn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ji,s=ji,r=Fe,o=Nn,a=Je,l=Qn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Sr(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Os:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Os:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=tu;dn.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(p+1)/2,w=(u+1)/2,S=(h+f)/4,T=(d+v)/4,P=(g+m)/4;return _>x&&_>w?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=T/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=P/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ma(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hs=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var be=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==f||c!==p||h!==g){let m=1-a,u=l*f+c*p+h*g+d*v,y=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let w=Math.sqrt(_),S=Math.atan2(w,u*y);m=Math.sin(m*S)/w,a=Math.sin(a*S)/w}let x=a*y;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,d=d*m+v*x,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*d+l*p-c*f,t[e+1]=l*g+h*f+c*d-a*p,t[e+2]=c*g+h*p+a*f-l*d,t[e+3]=h*g-a*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d+f*p*g;break;case"YZX":this._x=f*h*d+c*p*g,this._y=c*p*d+f*h*g,this._z=c*h*g-f*p*d,this._w=c*h*d-f*p*g;break;case"XZY":this._x=f*h*d-c*p*g,this._y=c*p*d-f*h*g,this._z=c*h*g+f*p*d,this._w=c*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},go=new F,oh=new be,ei=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),Br.subVectors(this.max,cr),xs.subVectors(t.a,cr),vs.subVectors(t.b,cr),ys.subVectors(t.c,cr),pi.subVectors(vs,xs),mi.subVectors(ys,vs),Vi.subVectors(xs,ys);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Vi.z,Vi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Vi.z,0,-Vi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Vi.y,Vi.x,0];return!xo(e,xs,vs,ys,Br)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,xs,vs,ys,Br))?!1:(zr.crossVectors(pi,mi),e=[zr.x,zr.y,zr.z],xo(e,xs,vs,ys,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wn=[new F,new F,new F,new F,new F,new F,new F,new F],Sn=new F,Or=new ei,xs=new F,vs=new F,ys=new F,pi=new F,mi=new F,Vi=new F,cr=new F,Br=new F,zr=new F,Gi=new F;function xo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gi.fromArray(i,r);let a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=t.dot(Gi),c=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var wd=new ei,hr=new F,vo=new F,ni=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(vo)),this.expandByPoint(hr.copy(t.center).sub(vo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xn=new F,yo=new F,Hr=new F,gi=new F,_o=new F,Vr=new F,Mo=new F,ga=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yo.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(yo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=gi.dot(this.direction),l=-gi.dot(Hr),c=gi.lengthSq(),h=Math.abs(1-o*o),d,f,p,g;if(h>0)if(d=o*l-a,f=o*a-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let v=1/h;d*=v,f*=v,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yo).addScaledVector(Hr,f),p}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){_o.subVectors(e,t),Vr.subVectors(n,t),Mo.crossVectors(_o,Vr);let o=this.direction.dot(Mo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let l=a*this.direction.dot(Vr.crossVectors(gi,Vr));if(l<0)return null;let c=a*this.direction.dot(_o.cross(gi));if(c<0||l+c>o)return null;let h=-a*gi.dot(Mo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,p,g,v,m)}set(t,e,n,s,r,o,a,l,c,h,d,f,p,g,v,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=v,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,g=c*h,v=c*d;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,g=c*h,v=c*d;e[0]=f-v*a,e[4]=-o*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*d,e[8]=g*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=f-v*d}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=o*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sd,t,Ed)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),xi.crossVectors(n,hn),xi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),xi.crossVectors(n,hn)),xi.normalize(),Gr.crossVectors(hn,xi),s[0]=xi.x,s[4]=Gr.x,s[8]=hn.x,s[1]=xi.y,s[5]=Gr.y,s[9]=hn.y,s[2]=xi.z,s[6]=Gr.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],u=n[14],y=n[3],_=n[7],x=n[11],w=n[15],S=s[0],T=s[4],P=s[8],b=s[12],M=s[1],C=s[5],D=s[9],R=s[13],L=s[2],N=s[6],z=s[10],$=s[14],O=s[3],st=s[7],nt=s[11],Mt=s[15];return r[0]=o*S+a*M+l*L+c*O,r[4]=o*T+a*C+l*N+c*st,r[8]=o*P+a*D+l*z+c*nt,r[12]=o*b+a*R+l*$+c*Mt,r[1]=h*S+d*M+f*L+p*O,r[5]=h*T+d*C+f*N+p*st,r[9]=h*P+d*D+f*z+p*nt,r[13]=h*b+d*R+f*$+p*Mt,r[2]=g*S+v*M+m*L+u*O,r[6]=g*T+v*C+m*N+u*st,r[10]=g*P+v*D+m*z+u*nt,r[14]=g*b+v*R+m*$+u*Mt,r[3]=y*S+_*M+x*L+w*O,r[7]=y*T+_*C+x*N+w*st,r[11]=y*P+_*D+x*z+w*nt,r[15]=y*b+_*R+x*$+w*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],u=t[15];return g*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*p-n*l*p)+v*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],u=t[15],y=d*m*c-v*f*c+v*l*p-a*m*p-d*l*u+a*f*u,_=g*f*c-h*m*c-g*l*p+o*m*p+h*l*u-o*f*u,x=h*v*c-g*d*c+g*a*p-o*v*p-h*a*u+o*d*u,w=g*d*l-h*v*l-g*a*f+o*v*f+h*a*m-o*d*m,S=e*y+n*_+s*x+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(v*f*r-d*m*r-v*s*p+n*m*p+d*s*u-n*f*u)*T,t[2]=(a*m*r-v*l*r+v*s*c-n*m*c-a*s*u+n*l*u)*T,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*p-n*l*p)*T,t[4]=_*T,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*u+e*f*u)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*u-e*l*u)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*T,t[8]=x*T,t[9]=(g*d*r-h*v*r-g*n*p+e*v*p+h*n*u-e*d*u)*T,t[10]=(o*v*r-g*a*r+g*n*c-e*v*c-o*n*u+e*a*u)*T,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*p-e*a*p)*T,t[12]=w*T,t[13]=(h*v*s-g*d*s+g*n*f-e*v*f-h*n*m+e*d*m)*T,t[14]=(g*a*s-o*v*s-g*n*l+e*v*l+o*n*m-e*a*m)*T,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,p=r*h,g=r*d,v=o*h,m=o*d,u=a*d,y=l*c,_=l*h,x=l*d,w=n.x,S=n.y,T=n.z;return s[0]=(1-(v+u))*w,s[1]=(p+x)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(p-x)*S,s[5]=(1-(f+u))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+_)*T,s[9]=(m-y)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),a=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let c=1/r,h=1/o,d=1/a;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,e.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Kn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(a===Kn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===da)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Kn){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*c,p=(n+s)*h,g,v;if(a===Kn)g=(o+r)*d,v=-2*d;else if(a===da)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new F,En=new Yt,Sd=new F(0,0,0),Ed=new F(1,1,1),xi=new F,Gr=new F,hn=new F,lh=new Yt,ch=new be,ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-an(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ke.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Td=0,hh=new F,Ms=new be,qn=new Yt,Wr=new F,ur=new F,Ad=new F,Cd=new be,uh=new F(1,0,0),fh=new F(0,1,0),dh=new F(0,0,1),ph={type:"added"},Rd={type:"removed"},bs={type:"childadded",child:null},bo={type:"childremoved",child:null},Qe=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new ke,n=new be,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new qt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(fh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(fh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(ur,Wr,this.up):qn.lookAt(Wr,ur,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(qn),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),bs.child=t,this.dispatchEvent(bs),bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),bo.child=t,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),bs.child=t,this.dispatchEvent(bs),bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,t,Ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Qe.DEFAULT_UP=new F(0,1,0);Qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new F,Yn=new F,wo=new F,Zn=new F,ws=new F,Ss=new F,mh=new F,So=new F,Eo=new F,To=new F,Ao=new ae,Co=new ae,Ro=new ae,Ji=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Yn.subVectors(n,e),wo.subVectors(t,e);let o=Tn.dot(Tn),a=Tn.dot(Yn),l=Tn.dot(wo),c=Yn.dot(Yn),h=Yn.dot(wo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(o,Zn.y),l.addScaledVector(a,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ao.setScalar(0),Co.setScalar(0),Ro.setScalar(0),Ao.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Ro.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ao,r.x),o.addScaledVector(Co,r.y),o.addScaledVector(Ro,r.z),o}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Yn.subVectors(t,e),Tn.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Tn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Ss.subVectors(r,n),So.subVectors(t,n);let l=ws.dot(So),c=Ss.dot(So);if(l<=0&&c<=0)return e.copy(n);Eo.subVectors(t,s);let h=ws.dot(Eo),d=Ss.dot(Eo);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ws,o);To.subVectors(t,r);let p=ws.dot(To),g=Ss.dot(To);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ss,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return mh.subVectors(r,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(mh,a);let u=1/(m+v+f);return o=v*u,a=f*u,e.copy(n).addScaledVector(ws,o).addScaledVector(Ss,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=gd(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Io(o,r,t+1/3),this.g=Io(o,r,t),this.b=Io(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return re.fromWorkingColorSpace(Ve.copy(this),t),Math.round(an(Ve.r*255,0,255))*65536+Math.round(an(Ve.g*255,0,255))*256+Math.round(an(Ve.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=vn){re.fromWorkingColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(Xr);let n=fo(vi.h,Xr.h,e),s=fo(vi.s,Xr.s,e),r=fo(vi.l,Xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new xt;xt.NAMES=fu;var Id=0,Si=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Sr(),this.name="",this.blending=Ps,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=yr,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==yr&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qi=class extends Si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new F,qr=new jt,Te=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=lr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=lr(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=lr(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=lr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=lr(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qc&&(t.usage=this.usage),t}};var xa=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var va=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pd=0,xn=new Yt,Po=new Qe,Es=new F,un=new ei,fr=new ei,Le=new F,Oe=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?va:xa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Po.lookAt(t),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ye(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fr.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(un.min,fr.min),un.expandByPoint(Le),Le.addVectors(un.max,fr.max),un.expandByPoint(Le)):(un.expandByPoint(fr.min),un.expandByPoint(fr.max))}un.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),Le.add(Es)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new F,l[P]=new F;let c=new F,h=new F,d=new F,f=new jt,p=new jt,g=new jt,v=new F,m=new F;function u(P,b,M){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),d.sub(c),p.sub(f),g.sub(f);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[P].add(v),a[b].add(v),a[M].add(v),l[P].add(m),l[b].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,b=y.length;P<b;++P){let M=y[P],C=M.start,D=M.count;for(let R=C,L=C+D;R<L;R+=3)u(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let _=new F,x=new F,w=new F,S=new F;function T(P){w.fromBufferAttribute(s,P),S.copy(w);let b=a[P];_.copy(b),_.sub(w.multiplyScalar(w.dot(b))).normalize(),x.crossVectors(S,b);let C=x.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,C)}for(let P=0,b=y.length;P<b;++P){let M=y[P],C=M.start,D=M.count;for(let R=C,L=C+D;R<L;R+=3)T(t.getX(R+0)),T(t.getX(R+1)),T(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let u=0;u<h;u++)f[g++]=c[p++]}return new Te(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gh=new Yt,Wi=new ga,Yr=new ni,xh=new F,Zr=new F,$r=new F,Jr=new F,Lo=new F,Kr=new F,vh=new F,jr=new F,pe=class extends Qe{constructor(t=new Oe,e=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Lo.fromBufferAttribute(d,t),o?Kr.addScaledVector(Lo,h):Kr.addScaledVector(Lo.sub(e),h))}e.add(Kr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(Yr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(Yr,xh)===null||Wi.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,w=_;x<w;x+=3){let S=a.getX(x),T=a.getX(x+1),P=a.getX(x+2);s=Qr(this,u,t,n,c,h,d,S,T,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);s=Qr(this,o,t,n,c,h,d,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],u=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,w=_;x<w;x+=3){let S=x,T=x+1,P=x+2;s=Qr(this,u,t,n,c,h,d,S,T,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,u=v;m<u;m+=3){let y=m,_=m+1,x=m+2;s=Qr(this,o,t,n,c,h,d,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ld(i,t,e,n,s,r,o,a){let l;if(t.side===Ae?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;jr.copy(a),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Zr),i.getVertexPosition(l,$r),i.getVertexPosition(c,Jr);let h=Ld(i,t,e,n,Zr,$r,Jr,vh);if(h){let d=new F;Ji.getBarycoord(vh,Zr,$r,Jr,d),s&&(h.uv=Ji.getInterpolatedAttribute(s,a,l,c,d,new jt)),r&&(h.uv1=Ji.getInterpolatedAttribute(r,a,l,c,d,new jt)),o&&(h.normal=Ji.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Ji.getNormal(Zr,$r,Jr,f.normal),h.face=f,h.barycoord=d}return h}var ii=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function g(v,m,u,y,_,x,w,S,T,P,b){let M=x/T,C=w/P,D=x/2,R=w/2,L=S/2,N=T+1,z=P+1,$=0,O=0,st=new F;for(let nt=0;nt<z;nt++){let Mt=nt*C-R;for(let Ft=0;Ft<N;Ft++){let te=Ft*M-D;st[v]=te*y,st[m]=Mt*_,st[u]=L,c.push(st.x,st.y,st.z),st[v]=0,st[m]=0,st[u]=S>0?1:-1,h.push(st.x,st.y,st.z),d.push(Ft/T),d.push(1-nt/P),$+=1}}for(let nt=0;nt<P;nt++)for(let Mt=0;Mt<T;Mt++){let Ft=f+Mt+N*nt,te=f+Mt+N*(nt+1),K=f+(Mt+1)+N*(nt+1),at=f+(Mt+1)+N*nt;l.push(Ft,te,at),l.push(te,K,at),O+=6}a.addGroup(p,O,b),p+=O,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=Vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Dd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Ud={clone:Vs,merge:Ze},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Fd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gs=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yi=new F,yh=new jt,_h=new jt,Ge=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,yh,_h),e.subVectors(_h,yh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ts=-90,As=1,Il=class extends Qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(Ts,As,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Ts,As,t,e);r.layers=this.layers,this.add(r);let o=new Ge(Ts,As,t,e);o.layers=this.layers,this.add(o);let a=new Ge(Ts,As,t,e);a.layers=this.layers,this.add(a);let l=new Ge(Ts,As,t,e);l.layers=this.layers,this.add(l);let c=new Ge(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ya=class extends dn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Fs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pl=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:Mi});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===Nn&&(e.minFilter=Fe),new Il(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Do=new F,kd=new F,Od=new qt,Jn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Do.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Do),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(Do).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new ni,ta=new F,br=class{constructor(t=new Jn,e=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],u=s[12],y=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-u).normalize(),n[1].setComponents(l+r,f+c,m+p,x+u).normalize(),n[2].setComponents(l+o,f+h,m+g,x+y).normalize(),n[3].setComponents(l-o,f-h,m-g,x-y).normalize(),n[4].setComponents(l-a,f-d,m-v,x-_).normalize(),e===Kn)n[5].setComponents(l+a,f+d,m+v,x+_).normalize();else if(e===da)n[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ei=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,p=[],g=[],v=[],m=[];for(let u=0;u<h;u++){let y=u*f-o;for(let _=0;_<c;_++){let x=_*d-r;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<a;y++){let _=y+c*u,x=y+c*(u+1),w=y+1+c*(u+1),S=y+1+c*u;p.push(_,x,S),p.push(x,w,S)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kp=`PhysicalMaterial material;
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
#endif`,Op=`struct PhysicalMaterial {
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
}`,Bp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,f0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:zd,alphahash_pars_fragment:Hd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:$d,begin_vertex:Jd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:xp,envmap_fragment:vp,envmap_common_pars_fragment:yp,envmap_pars_fragment:_p,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:bp,fog_vertex:wp,fog_pars_vertex:Sp,fog_fragment:Ep,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Cp,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Pp,lights_toon_fragment:Dp,lights_toon_pars_fragment:Up,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:kp,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:zp,lights_fragment_end:Hp,logdepthbuf_fragment:Vp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:$p,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:fm,opaque_fragment:dm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:vm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:bm,shadowmap_vertex:wm,shadowmask_pars_fragment:Sm,skinbase_vertex:Em,skinning_pars_vertex:Tm,skinning_vertex:Am,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Im,tonemapping_fragment:Pm,tonemapping_pars_fragment:Lm,transmission_fragment:Dm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Fm,uv_vertex:km,worldpos_vertex:Om,background_vert:Bm,background_frag:zm,backgroundCube_vert:Hm,backgroundCube_frag:Vm,cube_vert:Gm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:$m,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:jm,meshbasic_vert:Qm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:f0,points_vert:d0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:v0},ht={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Un={basic:{uniforms:Ze([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ze([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new xt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ze([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ze([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ze([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new xt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ze([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ze([ht.points,ht.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ze([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ze([ht.common,ht.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ze([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ze([ht.sprite,ht.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ze([ht.common,ht.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ze([ht.lights,ht.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Un.physical={uniforms:Ze([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var ea={r:0,b:0,g:0},qi=new ke,y0=new Yt;function _0(i,t,e,n,s,r,o){let a=new xt(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,x=g(y);x===null?u(a,l):x&&x.isColor&&(u(x,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let x=g(_);x&&(x.isCubeTexture||x.mapping===Pa)?(h===void 0&&(h=new pe(new ii(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:Vs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(_.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y0.makeRotationFromEuler(qi)),h.material.toneMapped=re.getTransfer(x.colorSpace)!==de,(d!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new pe(new Ei(2,2),new De({name:"BackgroundMaterial",uniforms:Vs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=re.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function u(y,_){y.getRGB(ea,du(i)),n.buffers.color.setClear(ea.r,ea.g,ea.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,u(a,l)},render:v,addToRenderList:m}}function M0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,C,D,R,L){let N=!1,z=d(R,D,C);r!==z&&(r=z,c(r.object)),N=p(M,R,D,L),N&&g(M,R,D,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(M,C,D,R),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,C,D){let R=D.wireframe===!0,L=n[M.id];L===void 0&&(L={},n[M.id]=L);let N=L[C.id];N===void 0&&(N={},L[C.id]=N);let z=N[R];return z===void 0&&(z=f(l()),N[R]=z),z}function f(M){let C=[],D=[],R=[];for(let L=0;L<e;L++)C[L]=0,D[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:R,object:M,attributes:{},index:null}}function p(M,C,D,R){let L=r.attributes,N=C.attributes,z=0,$=D.getAttributes();for(let O in $)if($[O].location>=0){let nt=L[O],Mt=N[O];if(Mt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Mt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Mt=M.instanceColor)),nt===void 0||nt.attribute!==Mt||Mt&&nt.data!==Mt.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function g(M,C,D,R){let L={},N=C.attributes,z=0,$=D.getAttributes();for(let O in $)if($[O].location>=0){let nt=N[O];nt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));let Mt={};Mt.attribute=nt,nt&&nt.data&&(Mt.data=nt.data),L[O]=Mt,z++}r.attributes=L,r.attributesNum=z,r.index=R}function v(){let M=r.newAttributes;for(let C=0,D=M.length;C<D;C++)M[C]=0}function m(M){u(M,0)}function u(M,C){let D=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;D[M]=1,R[M]===0&&(i.enableVertexAttribArray(M),R[M]=1),L[M]!==C&&(i.vertexAttribDivisor(M,C),L[M]=C)}function y(){let M=r.newAttributes,C=r.enabledAttributes;for(let D=0,R=C.length;D<R;D++)C[D]!==M[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function _(M,C,D,R,L,N,z){z===!0?i.vertexAttribIPointer(M,C,D,L,N):i.vertexAttribPointer(M,C,D,R,L,N)}function x(M,C,D,R){v();let L=R.attributes,N=D.getAttributes(),z=C.defaultAttributeValues;for(let $ in N){let O=N[$];if(O.location>=0){let st=L[$];if(st===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let nt=st.normalized,Mt=st.itemSize,Ft=t.get(st);if(Ft===void 0)continue;let te=Ft.buffer,K=Ft.type,at=Ft.bytesPerElement,W=K===i.INT||K===i.UNSIGNED_INT||st.gpuType===ac;if(st.isInterleavedBufferAttribute){let q=st.data,Z=q.stride,it=st.offset;if(q.isInstancedInterleavedBuffer){for(let ct=0;ct<O.locationSize;ct++)u(O.location+ct,q.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ct=0;ct<O.locationSize;ct++)m(O.location+ct);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ct=0;ct<O.locationSize;ct++)_(O.location+ct,Mt/O.locationSize,K,nt,Z*at,(it+Mt/O.locationSize*ct)*at,W)}else{if(st.isInstancedBufferAttribute){for(let q=0;q<O.locationSize;q++)u(O.location+q,st.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let q=0;q<O.locationSize;q++)m(O.location+q);i.bindBuffer(i.ARRAY_BUFFER,te);for(let q=0;q<O.locationSize;q++)_(O.location+q,Mt/O.locationSize,K,nt,Mt*at,Mt/O.locationSize*q*at,W)}}else if(z!==void 0){let nt=z[$];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(O.location,nt);break;case 3:i.vertexAttrib3fv(O.location,nt);break;case 4:i.vertexAttrib4fv(O.location,nt);break;default:i.vertexAttrib1fv(O.location,nt)}}}}y()}function w(){P();for(let M in n){let C=n[M];for(let D in C){let R=C[D];for(let L in R)h(R[L].object),delete R[L];delete C[D]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let D in C){let R=C[D];for(let L in R)h(R[L].object),delete R[L];delete C[D]}delete n[M.id]}function T(M){for(let C in n){let D=n[C];if(D[M.id]===void 0)continue;let R=D[M.id];for(let L in R)h(R[L].object),delete R[L];delete D[M.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function b0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function w0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Je&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Fn&&!P)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function S0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Jn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,x=u.clippingState||null;l.value=x,x=h(g,f,_,p);for(let w=0;w!==_;++w)x[w]=e[w];u.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let u=p+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<u)&&(m=new Float32Array(u));for(let _=0,x=p;_!==v;++_,x+=4)o.copy(d[_]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function E0(i){let t=new WeakMap;function e(o,a){return a===Jo?o.mapping=Fs:a===Ko&&(o.mapping=ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jo||a===Ko)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _a=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Is=4,Mh=[.125,.215,.35,.446,.526,.582],Ki=20,Uo=new _a,bh=new xt,No=null,Fo=0,ko=0,Oo=!1,Zi=(1+Math.sqrt(5))/2,Cs=1/Zi,wh=[new F(-Zi,Cs,0),new F(Zi,Cs,0),new F(-Cs,0,Zi),new F(Cs,0,Zi),new F(0,Zi,-Cs),new F(0,Zi,Cs),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Ws=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){No=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(No,Fo,ko),this._renderer.xr.enabled=Oo,t.scissorTest=!1,na(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===ks?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),No=this._renderer.getRenderTarget(),Fo=this._renderer.getActiveCubeFace(),ko=this._renderer.getActiveMipmapLevel(),Oo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:is,format:Je,colorSpace:Zs,depthBuffer:!1},s=Sh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T0(r)),this._blurMaterial=A0(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Uo)}_sceneToCubeUV(t,e,n,s){let a=new Ge(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(bh),h.toneMapping=An,h.autoClear=!1;let p=new Qi({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),g=new pe(new ii,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(bh),v=!0);for(let u=0;u<6;u++){let y=u%3;y===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):y===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let _=this._cubeSize;na(s,y*_,u>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Fs||t.mapping===ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;na(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Uo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wh[(s-r-1)%wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new pe(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ki-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let u=[],y=0;for(let T=0;T<Ki;++T){let P=T/v,b=Math.exp(-P*P/2);u.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<u.length;T++)u[T]=u[T]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[s],w=3*x*(s>_-Is?s-_+Is:0),S=4*(this._cubeSize-x);na(e,w,S,3*x,2*x),l.setRenderTarget(e),l.render(d,Uo)}};function T0(i){let t=[],e=[],n=[],s=i,r=i-Is+1+Mh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Is?l=Mh[o-i+Is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,u=1,y=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(u*g*p);for(let S=0;S<p;S++){let T=S%3*2/3-1,P=S>2?0:-1,b=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(b,v*g*S),_.set(f,m*g*S);let M=[S,S,S,S,S,S];x.set(M,u*g*S)}let w=new Oe;w.setAttribute("position",new Te(y,v)),w.setAttribute("uv",new Te(_,m)),w.setAttribute("faceIndex",new Te(x,u)),t.push(w),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sh(i,t,e){let n=new je(i,t,e);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function na(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function A0(i,t,e){let n=new Float32Array(Ki),s=new F(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Eh(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Th(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function pc(){return`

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
	`}function C0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Jo||l===Ko,h=l===Fs||l===ks;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ws(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ws(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function R0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,u=v.length;m<u;m++)t.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let v=p[g];for(let m=0,u=v.length;m<u;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let _=0,x=y.length;_<x;_+=3){let w=y[_+0],S=y[_+1],T=y[_+2];f.push(w,S,S,T,T,w)}}else if(g!==void 0){let y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let w=_+0,S=_+1,T=_+2;f.push(w,S,S,T,T,w)}}else return;let m=new(uu(f)?va:xa)(f,1);m.version=v;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function P0(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],v[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let u=0;for(let y=0;y<g;y++)u+=p[y]*v[y];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function L0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function D0(i,t,e){let n=new WeakMap,s=new ae;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*w*4*d),T=new Hs(S,x,w,d);T.type=Fn,T.needsUpdate=!0;let P=_*4;for(let M=0;M<d;M++){let C=m[M],D=u[M],R=y[M],L=x*w*4*M;for(let N=0;N<C.count;N++){let z=N*P;p===!0&&(s.fromBufferAttribute(C,N),S[L+z+0]=s.x,S[L+z+1]=s.y,S[L+z+2]=s.z,S[L+z+3]=0),g===!0&&(s.fromBufferAttribute(D,N),S[L+z+4]=s.x,S[L+z+5]=s.y,S[L+z+6]=s.z,S[L+z+7]=0),v===!0&&(s.fromBufferAttribute(R,N),S[L+z+8]=s.x,S[L+z+9]=s.y,S[L+z+10]=s.z,S[L+z+11]=R.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new jt(x,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function U0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Xs=class extends dn{constructor(t,e,n,s,r,o,a,l,c,h=Ls){if(h!==Ls&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=ti),n===void 0&&h===zs&&(n=Bs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fn,this.minFilter=l!==void 0?l:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mu=new dn,Ah=new Xs(1,1),gu=new Hs,xu=new Rl,vu=new ya,Ch=[],Rh=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Da(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function N0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function B0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Re(e,n)}}function z0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),Re(e,n)}}function H0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),Re(e,n)}}function V0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function G0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function W0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function X0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function q0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function J0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ah.compareFunction=hu,r=Ah):r=mu,e.setTexture2D(t||r,s)}function K0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xu,s)}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||vu,s)}function Q0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gu,s)}function tg(i){switch(i){case 5126:return N0;case 35664:return F0;case 35665:return k0;case 35666:return O0;case 35674:return B0;case 35675:return z0;case 35676:return H0;case 5124:case 35670:return V0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return q0;case 36294:return Y0;case 36295:return Z0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}function eg(i,t){i.uniform1fv(this.addr,t)}function ng(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function ig(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function sg(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function rg(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ag(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function og(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lg(i,t){i.uniform1iv(this.addr,t)}function cg(i,t){i.uniform2iv(this.addr,t)}function hg(i,t){i.uniform3iv(this.addr,t)}function ug(i,t){i.uniform4iv(this.addr,t)}function fg(i,t){i.uniform1uiv(this.addr,t)}function dg(i,t){i.uniform2uiv(this.addr,t)}function pg(i,t){i.uniform3uiv(this.addr,t)}function mg(i,t){i.uniform4uiv(this.addr,t)}function gg(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mu,r[o])}function xg(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xu,r[o])}function vg(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vu,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=Da(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gu,r[o])}function _g(i){switch(i){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return fg;case 36294:return dg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return vg;case 36289:case 36303:case 36311:case 36292:return yg}}var Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=tg(e.type)}},Dl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_g(e.type)}},Ul=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bo=/(\w+)(\])?(\[|\.)?/g;function Dh(i,t){i.seq.push(t),i.map[t.id]=t}function Mg(i,t,e){let n=i.name,s=n.length;for(Bo.lastIndex=0;;){let r=Bo.exec(n),o=Bo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dh(e,c===void 0?new Ll(a,i,t):new Dl(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Ul(a),Dh(e,d)),e=d}}}var Us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Mg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Uh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var bg=37297,wg=0;function Sg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Nh=new qt;function Eg(i){re._getMatrix(Nh,re.workingColorSpace,i);let t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case La:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sg(i.getShaderSource(t),o)}else return s}function Tg(i,t){let e=Eg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ag(i,t){let e;switch(t){case Qf:e="Linear";break;case td:e="Reinhard";break;case ed:e="Cineon";break;case nd:e="ACESFilmic";break;case id:e="AgX";break;case sd:e="Neutral";break;case rc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ia=new F;function Cg(){re.getLuminanceCoefficients(ia);let i=ia.x.toFixed(4),t=ia.y.toFixed(4),e=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function Ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xr(i){return i!==""}function kh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(Lg,Ug)}var Dg=new Map;function Ug(i,t){let e=Gt[t];if(e===void 0){let n=Dg.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Nl(e)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(Ng,Fg)}function Fg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function kg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function Og(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case ks:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ks&&(t="ENVMAP_MODE_REFRACTION"),t}function zg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sc:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case jf:t="ENVMAP_BLENDING_ADD";break}return t}function Hg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=kg(e),c=Og(e),h=Bg(e),d=zg(e),f=Hg(e),p=Rg(e),g=Ig(r),v=s.createProgram(),m,u,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xr).join(`
`),u.length>0&&(u+=`
`)):(m=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),u=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?Gt.tonemapping_pars_fragment:"",e.toneMapping!==An?Ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Tg("linearToOutputTexel",e.outputColorSpace),Cg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=Nl(o),o=kh(o,e),o=Oh(o,e),a=Nl(a),a=kh(a,e),a=Oh(a,e),o=Bh(o),a=Bh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=y+m+o,x=y+u+a,w=Uh(s,s.VERTEX_SHADER,_),S=Uh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,w),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(v).trim(),R=s.getShaderInfoLog(w).trim(),L=s.getShaderInfoLog(S).trim(),N=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,S);else{let $=Fh(s,w,"vertex"),O=Fh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+$+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(R===""||L==="")&&(z=!1);z&&(C.diagnostics={runnable:N,programLog:D,vertexShader:{log:R,prefix:m},fragmentShader:{log:L,prefix:u}})}s.deleteShader(w),s.deleteShader(S),P=new Us(s,v),b=Pg(s,v)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,bg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=S,this}var Gg=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kl(t),e.set(t,n)),n}},kl=class{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}};function Wg(i,t,e,n,s,r,o){let a=new Mr,l=new Fl,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,D,R){let L=D.fog,N=R.geometry,z=b.isMeshStandardMaterial?D.environment:null,$=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),O=$&&$.mapping===Pa?$.image.height:null,st=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Mt=nt!==void 0?nt.length:0,Ft=0;N.morphAttributes.position!==void 0&&(Ft=1),N.morphAttributes.normal!==void 0&&(Ft=2),N.morphAttributes.color!==void 0&&(Ft=3);let te,K,at,W;if(st){let fe=Un[st];te=fe.vertexShader,K=fe.fragmentShader}else te=b.vertexShader,K=b.fragmentShader,l.update(b),at=l.getVertexShaderID(b),W=l.getFragmentShaderID(b);let q=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),it=R.isInstancedMesh===!0,ct=R.isBatchedMesh===!0,Ht=!!b.map,Ut=!!b.matcap,Wt=!!$,U=!!b.aoMap,me=!!b.lightMap,Xt=!!b.bumpMap,zt=!!b.normalMap,vt=!!b.displacementMap,Zt=!!b.emissiveMap,Ct=!!b.metalnessMap,I=!!b.roughnessMap,E=b.anisotropy>0,G=b.clearcoat>0,tt=b.dispersion>0,rt=b.iridescence>0,Q=b.sheen>0,St=b.transmission>0,ut=E&&!!b.anisotropyMap,yt=G&&!!b.clearcoatMap,ie=G&&!!b.clearcoatNormalMap,ot=G&&!!b.clearcoatRoughnessMap,_t=rt&&!!b.iridescenceMap,Dt=rt&&!!b.iridescenceThicknessMap,Ot=Q&&!!b.sheenColorMap,bt=Q&&!!b.sheenRoughnessMap,ee=!!b.specularMap,kt=!!b.specularColorMap,se=!!b.specularIntensityMap,k=St&&!!b.transmissionMap,ft=St&&!!b.thicknessMap,J=!!b.gradientMap,et=!!b.alphaMap,gt=b.alphaTest>0,pt=!!b.alphaHash,$t=!!b.extensions,Me=An;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Me=i.toneMapping);let ze={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:K,defines:b.defines,customVertexShaderID:at,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:ct,batchingColor:ct&&R._colorsTexture!==null,instancing:it,instancingColor:it&&R.instanceColor!==null,instancingMorph:it&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Zs,alphaToCoverage:!!b.alphaToCoverage,map:Ht,matcap:Ut,envMap:Wt,envMapMode:Wt&&$.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:me,bumpMap:Xt,normalMap:zt,displacementMap:f&&vt,emissiveMap:Zt,normalMapObjectSpace:zt&&b.normalMapType===ld,normalMapTangentSpace:zt&&b.normalMapType===dc,metalnessMap:Ct,roughnessMap:I,anisotropy:E,anisotropyMap:ut,clearcoat:G,clearcoatMap:yt,clearcoatNormalMap:ie,clearcoatRoughnessMap:ot,dispersion:tt,iridescence:rt,iridescenceMap:_t,iridescenceThicknessMap:Dt,sheen:Q,sheenColorMap:Ot,sheenRoughnessMap:bt,specularMap:ee,specularColorMap:kt,specularIntensityMap:se,transmission:St,transmissionMap:k,thicknessMap:ft,gradientMap:J,opaque:b.transparent===!1&&b.blending===Ps&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:gt,alphaHash:pt,combine:b.combine,mapUv:Ht&&v(b.map.channel),aoMapUv:U&&v(b.aoMap.channel),lightMapUv:me&&v(b.lightMap.channel),bumpMapUv:Xt&&v(b.bumpMap.channel),normalMapUv:zt&&v(b.normalMap.channel),displacementMapUv:vt&&v(b.displacementMap.channel),emissiveMapUv:Zt&&v(b.emissiveMap.channel),metalnessMapUv:Ct&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:ut&&v(b.anisotropyMap.channel),clearcoatMapUv:yt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ie&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:kt&&v(b.specularColorMap.channel),specularIntensityMapUv:se&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:ft&&v(b.thicknessMap.channel),alphaMapUv:et&&v(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(zt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Ht||et),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Z,skinning:R.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Ft,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Ht&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:Zt&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===$e,flipSided:b.side===Ae,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$t&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&b.extensions.multiDraw===!0||ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function u(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],C;if(M){let D=Un[M];C=Ud.clone(D.uniforms)}else C=b.uniforms;return C}function w(b,M){let C;for(let D=0,R=h.length;D<R;D++){let L=h[D];if(L.cacheKey===M){C=L,++C.usedTimes;break}}return C===void 0&&(C=new Vg(i,M,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:P}}function Xg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,g,v,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=v,u.group=m),t++,u}function a(d,f,p,g,v,m){let u=o(d,f,p,g,v,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(d,f,p,g,v,m){let u=o(d,f,p,g,v,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||qg),n.length>1&&n.sort(f||Hh),s.length>1&&s.sort(f||Hh)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Yg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Vh,i.set(n,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new xt};break;case"SpotLight":e={position:new F,direction:new F,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Jg=0;function Kg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function jg(i){let t=new Zg,e=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new Yt,o=new Yt;function a(c){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,u=0,y=0,_=0,x=0,w=0,S=0,T=0;c.sort(Kg);for(let b=0,M=c.length;b<M;b++){let C=c[b],D=C.color,R=C.intensity,L=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*R,d+=D.g*R,f+=D.b*R;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],R);T++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let $=C.shadow,O=e.get(C);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=C.shadow.matrix,y++}n.directional[p]=z,p++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(D).multiplyScalar(R),z.distance=L,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[v]=z;let $=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,$.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=$.matrix,C.castShadow){let O=e.get(C);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=N,x++}v++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(D).multiplyScalar(R),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=z,m++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let $=C.shadow,O=e.get(C);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,O.shadowCameraNear=$.camera.near,O.shadowCameraFar=$.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=z,g++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(R),z.groundColor.copy(C.groundColor).multiplyScalar(R),n.hemi[u]=z,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==x||P.numSpotMaps!==w||P.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=x,P.numSpotMaps=w,P.numLightProbes=T,n.version=Jg++)}function l(c,h){let d=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let _=c[u];if(_.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(_.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Gh(i){let t=new jg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Qg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Gh(i),t.set(s,[a])):r>=o.length?(a=new Gh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ol=class extends Si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends Si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function nx(i,t,e){let n=new br,s=new jt,r=new jt,o=new ae,a=new Ol({depthPacking:od}),l=new Bl,c={},h=e.maxTextureSize,d={[bi]:Ae,[Ae]:bi,[$e]:$e},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let u=this.type;this.render=function(S,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let R=u!==$n&&this.type===$n,L=u===$n&&this.type!==$n;for(let N=0,z=S.length;N<z;N++){let $=S[N],O=$.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let st=O.getFrameExtents();if(s.multiply(st),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,O.mapSize.y=r.y)),O.map===null||R===!0||L===!0){let Mt=this.type!==$n?{minFilter:fn,magFilter:fn}:{};O.map!==null&&O.map.dispose(),O.map=new je(s.x,s.y,Mt),O.map.texture.name=$.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let nt=O.getViewportCount();for(let Mt=0;Mt<nt;Mt++){let Ft=O.getViewport(Mt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),D.viewport(o),O.updateMatrices($,Mt),n=O.getFrustum(),x(T,P,O.camera,$,this.type)}O.isPointLightShadow!==!0&&this.type===$n&&y(O,P),O.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,C)};function y(S,T){let P=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new je(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,P,p,v,null)}function _(S,T,P,b){let M=null,C=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=M.uuid,R=T.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let N=L[R];N===void 0&&(N=M.clone(),L[R]=N,T.addEventListener("dispose",w)),M=N}if(M.visible=T.visible,M.wireframe=T.wireframe,b===$n?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:d[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=P}return M}function x(S,T,P,b,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===$n)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let R=t.update(S),L=S.material;if(Array.isArray(L)){let N=R.groups;for(let z=0,$=N.length;z<$;z++){let O=N[z],st=L[O.materialIndex];if(st&&st.visible){let nt=_(S,st,b,M);S.onBeforeShadow(i,S,T,P,R,nt,O),i.renderBufferDirect(P,null,R,nt,S,O),S.onAfterShadow(i,S,T,P,R,nt,O)}}}else if(L.visible){let N=_(S,L,b,M);S.onBeforeShadow(i,S,T,P,R,N,null),i.renderBufferDirect(P,null,R,N,S,null),S.onAfterShadow(i,S,T,P,R,N,null)}}let D=S.children;for(let R=0,L=D.length;R<L;R++)x(D[R],T,P,b,M)}function w(S){S.target.removeEventListener("dispose",w);for(let P in c){let b=c[P],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var ix={[Go]:Wo,[Xo]:Zo,[qo]:$o,[Ns]:Yo,[Wo]:Go,[Zo]:Xo,[$o]:qo,[Yo]:Ns};function sx(i,t){function e(){let k=!1,ft=new ae,J=null,et=new ae(0,0,0,0);return{setMask:function(gt){J!==gt&&!k&&(i.colorMask(gt,gt,gt,gt),J=gt)},setLocked:function(gt){k=gt},setClear:function(gt,pt,$t,Me,ze){ze===!0&&(gt*=Me,pt*=Me,$t*=Me),ft.set(gt,pt,$t,Me),et.equals(ft)===!1&&(i.clearColor(gt,pt,$t,Me),et.copy(ft))},reset:function(){k=!1,J=null,et.set(-1,0,0,0)}}}function n(){let k=!1,ft=!1,J=null,et=null,gt=null;return{setReversed:function(pt){if(ft!==pt){let $t=t.get("EXT_clip_control");ft?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Me=gt;gt=null,this.setClear(Me)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?q(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(pt){J!==pt&&!k&&(i.depthMask(pt),J=pt)},setFunc:function(pt){if(ft&&(pt=ix[pt]),et!==pt){switch(pt){case Go:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case $o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=pt}},setLocked:function(pt){k=pt},setClear:function(pt){gt!==pt&&(ft&&(pt=1-pt),i.clearDepth(pt),gt=pt)},reset:function(){k=!1,J=null,et=null,gt=null,ft=!1}}}function s(){let k=!1,ft=null,J=null,et=null,gt=null,pt=null,$t=null,Me=null,ze=null;return{setTest:function(fe){k||(fe?q(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(fe){ft!==fe&&!k&&(i.stencilMask(fe),ft=fe)},setFunc:function(fe,bn,Vn){(J!==fe||et!==bn||gt!==Vn)&&(i.stencilFunc(fe,bn,Vn),J=fe,et=bn,gt=Vn)},setOp:function(fe,bn,Vn){(pt!==fe||$t!==bn||Me!==Vn)&&(i.stencilOp(fe,bn,Vn),pt=fe,$t=bn,Me=Vn)},setLocked:function(fe){k=fe},setClear:function(fe){ze!==fe&&(i.clearStencil(fe),ze=fe)},reset:function(){k=!1,ft=null,J=null,et=null,gt=null,pt=null,$t=null,Me=null,ze=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,y=null,_=null,x=null,w=null,S=null,T=new xt(0,0,0),P=0,b=!1,M=null,C=null,D=null,R=null,L=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=$>=1):O.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=$>=2);let st=null,nt={},Mt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),te=new ae().fromArray(Mt),K=new ae().fromArray(Ft);function at(k,ft,J,et){let gt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(k,pt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<J;$t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ft+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return pt}let W={};W[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Ns),Xt(!1),zt(qc),q(i.CULL_FACE),U(Mi);function q(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Z(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function it(k,ft){return d[k]!==ft?(i.bindFramebuffer(k,ft),d[k]=ft,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function ct(k,ft){let J=p,et=!1;if(k){J=f.get(ft),J===void 0&&(J=[],f.set(ft,J));let gt=k.textures;if(J.length!==gt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,$t=gt.length;pt<$t;pt++)J[pt]=i.COLOR_ATTACHMENT0+pt;J.length=gt.length,et=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,et=!0);et&&i.drawBuffers(J)}function Ht(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Ut={[$i]:i.FUNC_ADD,[Nf]:i.FUNC_SUBTRACT,[Ff]:i.FUNC_REVERSE_SUBTRACT};Ut[kf]=i.MIN,Ut[Of]=i.MAX;let Wt={[Bf]:i.ZERO,[ic]:i.ONE,[zf]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[qf]:i.SRC_ALPHA_SATURATE,[Wf]:i.DST_COLOR,[Vf]:i.DST_ALPHA,[Hf]:i.ONE_MINUS_SRC_COLOR,[yr]:i.ONE_MINUS_SRC_ALPHA,[Xf]:i.ONE_MINUS_DST_COLOR,[Gf]:i.ONE_MINUS_DST_ALPHA,[Yf]:i.CONSTANT_COLOR,[Zf]:i.ONE_MINUS_CONSTANT_COLOR,[$f]:i.CONSTANT_ALPHA,[Jf]:i.ONE_MINUS_CONSTANT_ALPHA};function U(k,ft,J,et,gt,pt,$t,Me,ze,fe){if(k===Mi){v===!0&&(Z(i.BLEND),v=!1);return}if(v===!1&&(q(i.BLEND),v=!0),k!==nc){if(k!==m||fe!==b){if((u!==$i||x!==$i)&&(i.blendEquation(i.FUNC_ADD),u=$i,x=$i),fe)switch(k){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ua:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,_=null,w=null,S=null,T.set(0,0,0),P=0,m=k,b=fe}return}gt=gt||ft,pt=pt||J,$t=$t||et,(ft!==u||gt!==x)&&(i.blendEquationSeparate(Ut[ft],Ut[gt]),u=ft,x=gt),(J!==y||et!==_||pt!==w||$t!==S)&&(i.blendFuncSeparate(Wt[J],Wt[et],Wt[pt],Wt[$t]),y=J,_=et,w=pt,S=$t),(Me.equals(T)===!1||ze!==P)&&(i.blendColor(Me.r,Me.g,Me.b,ze),T.copy(Me),P=ze),m=k,b=!1}function me(k,ft){k.side===$e?Z(i.CULL_FACE):q(i.CULL_FACE);let J=k.side===Ae;ft&&(J=!J),Xt(J),k.blending===Ps&&k.transparent===!1?U(Mi):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let et=k.stencilWrite;a.setTest(et),et&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Zt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function zt(k){k!==Lf?(q(i.CULL_FACE),k!==C&&(k===qc?i.cullFace(i.BACK):k===Df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),C=k}function vt(k){k!==D&&(z&&i.lineWidth(k),D=k)}function Zt(k,ft,J){k?(q(i.POLYGON_OFFSET_FILL),(R!==ft||L!==J)&&(i.polygonOffset(ft,J),R=ft,L=J)):Z(i.POLYGON_OFFSET_FILL)}function Ct(k){k?q(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function I(k){k===void 0&&(k=i.TEXTURE0+N-1),st!==k&&(i.activeTexture(k),st=k)}function E(k,ft,J){J===void 0&&(st===null?J=i.TEXTURE0+N-1:J=st);let et=nt[J];et===void 0&&(et={type:void 0,texture:void 0},nt[J]=et),(et.type!==k||et.texture!==ft)&&(st!==J&&(i.activeTexture(J),st=J),i.bindTexture(k,ft||W[k]),et.type=k,et.texture=ft)}function G(){let k=nt[st];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(k){te.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function bt(k){K.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),K.copy(k))}function ee(k,ft){let J=c.get(ft);J===void 0&&(J=new WeakMap,c.set(ft,J));let et=J.get(k);et===void 0&&(et=i.getUniformBlockIndex(ft,k.name),J.set(k,et))}function kt(k,ft){let et=c.get(ft).get(k);l.get(ft)!==et&&(i.uniformBlockBinding(ft,et,k.__bindingPointIndex),l.set(ft,et))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,nt={},d={},f=new WeakMap,p=[],g=null,v=!1,m=null,u=null,y=null,_=null,x=null,w=null,S=null,T=new xt(0,0,0),P=0,b=!1,M=null,C=null,D=null,R=null,L=null,te.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:Z,bindFramebuffer:it,drawBuffers:ct,useProgram:Ht,setBlending:U,setMaterial:me,setFlipSided:Xt,setCullFace:zt,setLineWidth:vt,setPolygonOffset:Zt,setScissorTest:Ct,activeTexture:I,bindTexture:E,unbindTexture:G,compressedTexImage2D:tt,compressedTexImage3D:rt,texImage2D:_t,texImage3D:Dt,updateUBOMapping:ee,uniformBlockBinding:kt,texStorage2D:ie,texStorage3D:ot,texSubImage2D:Q,texSubImage3D:St,compressedTexSubImage2D:ut,compressedTexSubImage3D:yt,scissor:Ot,viewport:bt,reset:se}}function Wh(i,t,e,n){let s=rx(n);switch(e){case su:return i*t;case au:return i*t;case ou:return i*t*2;case cc:return i*t/s.components*s.byteLength;case hc:return i*t/s.components*s.byteLength;case lu:return i*t*2/s.components*s.byteLength;case uc:return i*t*2/s.components*s.byteLength;case ru:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case fc:return i*t*4/s.components*s.byteLength;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:case nl:return Math.max(i,16)*Math.max(t,8)/4;case Qo:case el:return Math.max(i,8)*Math.max(t,8)/2;case il:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ha:case _l:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cu:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wl:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rx(i){switch(i){case Qn:case eu:return{byteLength:1,components:1};case _r:case nu:case is:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case ti:case ac:case Fn:return{byteLength:4,components:1};case iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ax(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return p?new OffscreenCanvas(I,E):pa("canvas")}function v(I,E,G){let tt=1,rt=Ct(I);if((rt.width>G||rt.height>G)&&(tt=G/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Q=Math.floor(tt*rt.width),St=Math.floor(tt*rt.height);d===void 0&&(d=g(Q,St));let ut=E?g(Q,St):d;return ut.width=Q,ut.height=St,ut.getContext("2d").drawImage(I,0,0,Q,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+St+")."),ut}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function m(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,E,G,tt,rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=E;if(E===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),E===i.RGBA){let St=rt?La:re.getTransfer(tt);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=St===de?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(I,E){let G;return I?E===null||E===ti||E===Bs?G=i.DEPTH24_STENCIL8:E===Fn?G=i.DEPTH32F_STENCIL8:E===_r&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ti||E===Bs?G=i.DEPTH_COMPONENT24:E===Fn?G=i.DEPTH_COMPONENT32F:E===_r&&(G=i.DEPTH_COMPONENT16),G}function w(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==fn&&I.minFilter!==Fe?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),P(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),M(E)}function P(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,tt=f.get(G);if(tt){let rt=tt[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(I),Object.keys(tt).length===0&&f.delete(G)}n.remove(I)}function b(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,tt=f.get(G);delete tt[E.__cacheKey],o.memory.textures--}function M(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let rt=0;rt<E.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)i.deleteFramebuffer(E.__webglFramebuffer[tt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=I.textures;for(let tt=0,rt=G.length;tt<rt;tt++){let Q=n.get(G[tt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(G[tt])}n.remove(I)}let C=0;function D(){C=0}function R(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function L(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function N(I,E){let G=n.get(I);if(I.isVideoTexture&&vt(I),I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){let tt=I.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,I,E);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function z(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function $(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){K(G,I,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function O(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){at(G,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let st={[Os]:i.REPEAT,[ji]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},nt={[fn]:i.NEAREST,[rd]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Nn]:i.LINEAR_MIPMAP_LINEAR},Mt={[cd]:i.NEVER,[md]:i.ALWAYS,[hd]:i.LESS,[hu]:i.LEQUAL,[ud]:i.EQUAL,[pd]:i.GEQUAL,[fd]:i.GREATER,[dd]:i.NOTEQUAL};function Ft(I,E){if(E.type===Fn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Fe||E.magFilter===co||E.magFilter===kr||E.magFilter===Nn||E.minFilter===Fe||E.minFilter===co||E.minFilter===kr||E.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,st[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,st[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,st[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,nt[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,nt[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Mt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===fn||E.minFilter!==kr&&E.minFilter!==Nn||E.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function te(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let tt=E.source,rt=f.get(tt);rt===void 0&&(rt={},f.set(tt,rt));let Q=L(E);if(Q!==I.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[Q].usedTimes++;let St=rt[I.__cacheKey];St!==void 0&&(rt[I.__cacheKey].usedTimes--,St.usedTimes===0&&b(E)),I.__cacheKey=Q,I.__webglTexture=rt[Q].texture}return G}function K(I,E,G){let tt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=i.TEXTURE_3D);let rt=te(I,E),Q=E.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+G);let St=n.get(Q);if(Q.version!==St.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);let ut=re.getPrimaries(re.workingColorSpace),yt=E.colorSpace===_i?null:re.getPrimaries(E.colorSpace),ie=E.colorSpace===_i||ut===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ot=v(E.image,!1,s.maxTextureSize);ot=Zt(E,ot);let _t=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),Ot=_(E.internalFormat,_t,Dt,E.colorSpace,E.isVideoTexture);Ft(tt,E);let bt,ee=E.mipmaps,kt=E.isVideoTexture!==!0,se=St.__version===void 0||rt===!0,k=Q.dataReady,ft=w(E,ot);if(E.isDepthTexture)Ot=x(E.format===zs,E.type),se&&(kt?e.texStorage2D(i.TEXTURE_2D,1,Ot,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Ot,ot.width,ot.height,0,_t,Dt,null));else if(E.isDataTexture)if(ee.length>0){kt&&se&&e.texStorage2D(i.TEXTURE_2D,ft,Ot,ee[0].width,ee[0].height);for(let J=0,et=ee.length;J<et;J++)bt=ee[J],kt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,bt.width,bt.height,_t,Dt,bt.data):e.texImage2D(i.TEXTURE_2D,J,Ot,bt.width,bt.height,0,_t,Dt,bt.data);E.generateMipmaps=!1}else kt?(se&&e.texStorage2D(i.TEXTURE_2D,ft,Ot,ot.width,ot.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,_t,Dt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,ot.width,ot.height,0,_t,Dt,ot.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){kt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Ot,ee[0].width,ee[0].height,ot.depth);for(let J=0,et=ee.length;J<et;J++)if(bt=ee[J],E.format!==Je)if(_t!==null)if(kt){if(k)if(E.layerUpdates.size>0){let gt=Wh(bt.width,bt.height,E.format,E.type);for(let pt of E.layerUpdates){let $t=bt.data.subarray(pt*gt/bt.data.BYTES_PER_ELEMENT,(pt+1)*gt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,pt,bt.width,bt.height,1,_t,$t)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,bt.width,bt.height,ot.depth,_t,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Ot,bt.width,bt.height,ot.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,bt.width,bt.height,ot.depth,_t,Dt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Ot,bt.width,bt.height,ot.depth,0,_t,Dt,bt.data)}else{kt&&se&&e.texStorage2D(i.TEXTURE_2D,ft,Ot,ee[0].width,ee[0].height);for(let J=0,et=ee.length;J<et;J++)bt=ee[J],E.format!==Je?_t!==null?kt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,bt.width,bt.height,_t,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Ot,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,bt.width,bt.height,_t,Dt,bt.data):e.texImage2D(i.TEXTURE_2D,J,Ot,bt.width,bt.height,0,_t,Dt,bt.data)}else if(E.isDataArrayTexture)if(kt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Ot,ot.width,ot.height,ot.depth),k)if(E.layerUpdates.size>0){let J=Wh(ot.width,ot.height,E.format,E.type);for(let et of E.layerUpdates){let gt=ot.data.subarray(et*J/ot.data.BYTES_PER_ELEMENT,(et+1)*J/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,_t,Dt,gt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,_t,Dt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,ot.width,ot.height,ot.depth,0,_t,Dt,ot.data);else if(E.isData3DTexture)kt?(se&&e.texStorage3D(i.TEXTURE_3D,ft,Ot,ot.width,ot.height,ot.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,_t,Dt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,ot.width,ot.height,ot.depth,0,_t,Dt,ot.data);else if(E.isFramebufferTexture){if(se)if(kt)e.texStorage2D(i.TEXTURE_2D,ft,Ot,ot.width,ot.height);else{let J=ot.width,et=ot.height;for(let gt=0;gt<ft;gt++)e.texImage2D(i.TEXTURE_2D,gt,Ot,J,et,0,_t,Dt,null),J>>=1,et>>=1}}else if(ee.length>0){if(kt&&se){let J=Ct(ee[0]);e.texStorage2D(i.TEXTURE_2D,ft,Ot,J.width,J.height)}for(let J=0,et=ee.length;J<et;J++)bt=ee[J],kt?k&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,_t,Dt,bt):e.texImage2D(i.TEXTURE_2D,J,Ot,_t,Dt,bt);E.generateMipmaps=!1}else if(kt){if(se){let J=Ct(ot);e.texStorage2D(i.TEXTURE_2D,ft,Ot,J.width,J.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Dt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Ot,_t,Dt,ot);m(E)&&u(tt),St.__version=Q.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function at(I,E,G){if(E.image.length!==6)return;let tt=te(I,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let Q=n.get(rt);if(rt.version!==Q.__version||tt===!0){e.activeTexture(i.TEXTURE0+G);let St=re.getPrimaries(re.workingColorSpace),ut=E.colorSpace===_i?null:re.getPrimaries(E.colorSpace),yt=E.colorSpace===_i||St===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ie=E.isCompressedTexture||E.image[0].isCompressedTexture,ot=E.image[0]&&E.image[0].isDataTexture,_t=[];for(let et=0;et<6;et++)!ie&&!ot?_t[et]=v(E.image[et],!0,s.maxCubemapSize):_t[et]=ot?E.image[et].image:E.image[et],_t[et]=Zt(E,_t[et]);let Dt=_t[0],Ot=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),ee=_(E.internalFormat,Ot,bt,E.colorSpace),kt=E.isVideoTexture!==!0,se=Q.__version===void 0||tt===!0,k=rt.dataReady,ft=w(E,Dt);Ft(i.TEXTURE_CUBE_MAP,E);let J;if(ie){kt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ee,Dt.width,Dt.height);for(let et=0;et<6;et++){J=_t[et].mipmaps;for(let gt=0;gt<J.length;gt++){let pt=J[gt];E.format!==Je?Ot!==null?kt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,pt.width,pt.height,Ot,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,ee,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,pt.width,pt.height,Ot,bt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,ee,pt.width,pt.height,0,Ot,bt,pt.data)}}}else{if(J=E.mipmaps,kt&&se){J.length>0&&ft++;let et=Ct(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,ee,et.width,et.height)}for(let et=0;et<6;et++)if(ot){kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,_t[et].width,_t[et].height,Ot,bt,_t[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,_t[et].width,_t[et].height,0,Ot,bt,_t[et].data);for(let gt=0;gt<J.length;gt++){let $t=J[gt].image[et].image;kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,$t.width,$t.height,Ot,bt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,ee,$t.width,$t.height,0,Ot,bt,$t.data)}}else{kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot,bt,_t[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Ot,bt,_t[et]);for(let gt=0;gt<J.length;gt++){let pt=J[gt];kt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,Ot,bt,pt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,ee,Ot,bt,pt.image[et])}}}m(E)&&u(i.TEXTURE_CUBE_MAP),Q.__version=rt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function W(I,E,G,tt,rt,Q){let St=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),yt=_(G.internalFormat,St,ut,G.colorSpace),ie=n.get(E),ot=n.get(G);if(ot.__renderTarget=E,!ie.__hasExternalTextures){let _t=Math.max(1,E.width>>Q),Dt=Math.max(1,E.height>>Q);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,yt,_t,Dt,E.depth,0,St,ut,null):e.texImage2D(rt,Q,yt,_t,Dt,0,St,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),zt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,rt,ot.__webglTexture,0,Xt(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,rt,ot.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let tt=E.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,Q=x(E.stencilBuffer,rt),St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Xt(E);zt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Q,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let tt=E.textures;for(let rt=0;rt<tt.length;rt++){let Q=tt[rt],St=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),yt=_(Q.internalFormat,St,ut,Q.colorSpace),ie=Xt(E);G&&zt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,yt,E.width,E.height):zt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(E.depthTexture);tt.__renderTarget=E,(!tt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),N(E.depthTexture,0);let rt=tt.__webglTexture,Q=Xt(E);if(E.depthTexture.format===Ls)zt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===zs)zt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function it(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=tt}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Z(E.__webglFramebuffer,I)}else if(G){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=i.createRenderbuffer(),q(E.__webglDepthbuffer[tt],I,!1);else{let rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),q(E.__webglDepthbuffer,I,!1);else{let tt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(I,E,G){let tt=n.get(I);E!==void 0&&W(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&it(I)}function Ht(I){let E=I.texture,G=n.get(I),tt=n.get(E);I.addEventListener("dispose",T);let rt=I.textures,Q=I.isWebGLCubeRenderTarget===!0,St=rt.length>1;if(St||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=E.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let yt=0;yt<E.mipmaps.length;yt++)G.__webglFramebuffer[ut][yt]=i.createFramebuffer()}else G.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)G.__webglFramebuffer[ut]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(St)for(let ut=0,yt=rt.length;ut<yt;ut++){let ie=n.get(rt[ut]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&zt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<rt.length;ut++){let yt=rt[ut];G.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);let ie=r.convert(yt.format,yt.colorSpace),ot=r.convert(yt.type),_t=_(yt.internalFormat,ie,ot,yt.colorSpace,I.isXRRenderTarget===!0),Dt=Xt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,_t,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),q(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)W(G.__webglFramebuffer[ut][yt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,yt);else W(G.__webglFramebuffer[ut],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(E)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ut=0,yt=rt.length;ut<yt;ut++){let ie=rt[ut],ot=n.get(ie);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Ft(i.TEXTURE_2D,ie),W(G.__webglFramebuffer,I,ie,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(ie)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ut=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,tt.__webglTexture),Ft(ut,E),E.mipmaps&&E.mipmaps.length>0)for(let yt=0;yt<E.mipmaps.length;yt++)W(G.__webglFramebuffer[yt],I,E,i.COLOR_ATTACHMENT0,ut,yt);else W(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,ut,0);m(E)&&u(ut),e.unbindTexture()}I.depthBuffer&&it(I)}function Ut(I){let E=I.textures;for(let G=0,tt=E.length;G<tt;G++){let rt=E[G];if(m(rt)){let Q=y(I),St=n.get(rt).__webglTexture;e.bindTexture(Q,St),u(Q),e.unbindTexture()}}}let Wt=[],U=[];function me(I){if(I.samples>0){if(zt(I)===!1){let E=I.textures,G=I.width,tt=I.height,rt=i.COLOR_BUFFER_BIT,Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),ut=E.length>1;if(ut)for(let yt=0;yt<E.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let yt=0;yt<E.length;yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let ie=n.get(E[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,G,tt,0,0,G,tt,rt,i.NEAREST),l===!0&&(Wt.length=0,U.length=0,Wt.push(i.COLOR_ATTACHMENT0+yt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Wt.push(Q),U.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let yt=0;yt<E.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,St.__webglColorRenderbuffer[yt]);let ie=n.get(E[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,ie,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Xt(I){return Math.min(s.maxSamples,I.samples)}function zt(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function vt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Zt(I,E){let G=I.colorSpace,tt=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Zs&&G!==_i&&(re.getTransfer(G)===de?(tt!==Je||rt!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),E}function Ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=D,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=$,this.setTextureCube=O,this.rebindTextures=ct,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=W,this.useMultisampledRTT=zt}function ox(i,t){function e(n,s=_i){let r,o=re.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.BYTE;if(n===nu)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===is)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===Je)return i.RGBA;if(n===au)return i.LUMINANCE;if(n===ou)return i.LUMINANCE_ALPHA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===cc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===lu)return i.RG;if(n===uc)return i.RG_INTEGER;if(n===fc)return i.RGBA_INTEGER;if(n===aa||n===oa||n===la||n===ca)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ha||n===_l||n===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ha)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===bl||n===wl||n===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zl=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ke=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),u=this._getHandJoint(c,v);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:cx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,g=null,v=new Hl,m=e.getContextAttributes(),u=null,y=null,_=[],x=[],w=new jt,S=null,T=new Ge;T.viewport=new ae;let P=new Ge;P.viewport=new ae;let b=[T,P],M=new zl,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let at=_[K];return at===void 0&&(at=new vr,_[K]=at),at.getTargetRaySpace()},this.getControllerGrip=function(K){let at=_[K];return at===void 0&&(at=new vr,_[K]=at),at.getGripSpace()},this.getHand=function(K){let at=_[K];return at===void 0&&(at=new vr,_[K]=at),at.getHandSpace()};function R(K){let at=x.indexOf(K.inputSource);if(at===-1)return;let W=_[at];W!==void 0&&(W.update(K.inputSource,K.frame,c||o),W.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",N);for(let K=0;K<_.length;K++){let at=x[K];at!==null&&(x[K]=null,_[K].disconnect(at))}C=null,D=null,v.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,y=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",L),s.addEventListener("inputsourceschange",N),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let at={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new je(p.framebufferWidth,p.framebufferHeight,{format:Je,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,W=null,q=null;m.depth&&(q=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?zs:Ls,W=m.stencil?Bs:ti);let Z={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new je(f.textureWidth,f.textureHeight,{format:Je,type:Qn,depthTexture:new Xs(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(K){for(let at=0;at<K.removed.length;at++){let W=K.removed[at],q=x.indexOf(W);q>=0&&(x[q]=null,_[q].disconnect(W))}for(let at=0;at<K.added.length;at++){let W=K.added[at],q=x.indexOf(W);if(q===-1){for(let it=0;it<_.length;it++)if(it>=x.length){x.push(W),q=it;break}else if(x[it]===null){x[it]=W,q=it;break}if(q===-1)break}let Z=_[q];Z&&Z.connect(W)}}let z=new F,$=new F;function O(K,at,W){z.setFromMatrixPosition(at.matrixWorld),$.setFromMatrixPosition(W.matrixWorld);let q=z.distanceTo($),Z=at.projectionMatrix.elements,it=W.projectionMatrix.elements,ct=Z[14]/(Z[10]-1),Ht=Z[14]/(Z[10]+1),Ut=(Z[9]+1)/Z[5],Wt=(Z[9]-1)/Z[5],U=(Z[8]-1)/Z[0],me=(it[8]+1)/it[0],Xt=ct*U,zt=ct*me,vt=q/(-U+me),Zt=vt*-U;if(at.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Zt),K.translateZ(vt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Z[10]===-1)K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let Ct=ct+vt,I=Ht+vt,E=Xt-Zt,G=zt+(q-Zt),tt=Ut*Ht/I*Ct,rt=Wt*Ht/I*Ct;K.projectionMatrix.makePerspective(E,G,tt,rt,Ct,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function st(K,at){at===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(at.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let at=K.near,W=K.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(W=v.depthFar)),M.near=P.near=T.near=at,M.far=P.far=T.far=W,(C!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,D=M.far),T.layers.mask=K.layers.mask|2,P.layers.mask=K.layers.mask|4,M.layers.mask=T.layers.mask|P.layers.mask;let q=K.parent,Z=M.cameras;st(M,q);for(let it=0;it<Z.length;it++)st(Z[it],q);Z.length===2?O(M,T,P):M.projectionMatrix.copy(T.projectionMatrix),nt(K,M,q)};function nt(K,at,W){W===null?K.matrix.copy(at.matrixWorld):(K.matrix.copy(W.matrixWorld),K.matrix.invert(),K.matrix.multiply(at.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Tl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let Mt=null;function Ft(K,at){if(h=at.getViewerPose(c||o),g=at,h!==null){let W=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let q=!1;W.length!==M.cameras.length&&(M.cameras.length=0,q=!0);for(let it=0;it<W.length;it++){let ct=W[it],Ht=null;if(p!==null)Ht=p.getViewport(ct);else{let Wt=d.getViewSubImage(f,ct);Ht=Wt.viewport,it===0&&(t.setRenderTargetTextures(y,Wt.colorTexture,f.ignoreDepthValues?void 0:Wt.depthStencilTexture),t.setRenderTarget(y))}let Ut=b[it];Ut===void 0&&(Ut=new Ge,Ut.layers.enable(it),Ut.viewport=new ae,b[it]=Ut),Ut.matrix.fromArray(ct.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(ct.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),it===0&&(M.matrix.copy(Ut.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),q===!0&&M.cameras.push(Ut)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")){let it=d.getDepthInformation(W[0]);it&&it.isValid&&it.texture&&v.init(t,it,s.renderState)}}for(let W=0;W<_.length;W++){let q=x[W],Z=_[W];q!==null&&Z!==void 0&&Z.update(q,at,c||o)}Mt&&Mt(K,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}let te=new pu;te.setAnimationLoop(Ft),this.setAnimationLoop=function(K){Mt=K},this.dispose=function(){}}},Yi=new ke,ux=new Yt;function fx(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,du(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,y,_,x){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),g(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),v(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,y,_):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ae&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ae&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let y=t.get(u),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,Yi.copy(x),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(Yi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,y,_){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*y,m.scale.value=_*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,y){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ae&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function v(m,u){let y=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let w=_.program;n.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let _=d();y.__bindingPointIndex=_;let x=i.createBuffer(),w=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],x=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,T=x.length;S<T;S++){let P=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,M=P.length;b<M;b++){let C=P[b];if(p(C,S,b,w)===!0){let D=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],L=0;for(let N=0;N<R.length;N++){let z=R[N],$=v(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+L,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,x,w){let S=y.value,T=_+"_"+x;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let P=w[T];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return w[T]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function g(y){let _=y.uniforms,x=0,w=16;for(let T=0,P=_.length;T<P;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,C=b.length;M<C;M++){let D=b[M],R=Array.isArray(D.value)?D.value:[D.value];for(let L=0,N=R.length;L<N;L++){let z=R[L],$=v(z),O=x%w,st=O%$.boundary,nt=O+st;x+=st,nt!==0&&w-nt<$.storage&&(x+=w-nt),D.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=$.storage}}}let S=x%w;return S>0&&(x+=w-S),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Ma=class{constructor(t={}){let{canvas:e=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,u=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=An,this.toneMappingExposure=1;let x=this,w=!1,S=0,T=0,P=null,b=-1,M=null,C=new ae,D=new ae,R=null,L=new xt(0),N=0,z=e.width,$=e.height,O=1,st=null,nt=null,Mt=new ae(0,0,z,$),Ft=new ae(0,0,z,$),te=!1,K=new br,at=!1,W=!1,q=new Yt,Z=new Yt,it=new F,ct=new ae,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function Wt(){return P===null?O:1}let U=n;function me(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let B="webgl2";if(U=me(B,A),U===null)throw me(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Xt,zt,vt,Zt,Ct,I,E,G,tt,rt,Q,St,ut,yt,ie,ot,_t,Dt,Ot,bt,ee,kt,se,k;function ft(){Xt=new R0(U),Xt.init(),kt=new ox(U,Xt),zt=new w0(U,Xt,t,kt),vt=new sx(U,Xt),zt.reverseDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),Zt=new L0(U),Ct=new Xg,I=new ax(U,Xt,vt,Ct,zt,kt,Zt),E=new E0(x),G=new C0(x),tt=new Bd(U),se=new M0(U,tt),rt=new I0(U,tt,Zt,se),Q=new U0(U,rt,tt,Zt),Ot=new D0(U,zt,I),ot=new S0(Ct),St=new Wg(x,E,G,Xt,zt,se,ot),ut=new fx(x,Ct),yt=new Yg,ie=new Qg(Xt),Dt=new _0(x,E,G,vt,Q,p,l),_t=new nx(x,Q,zt),k=new dx(U,Zt,zt,vt),bt=new b0(U,Xt,Zt),ee=new P0(U,Xt,Zt),Zt.programs=St.programs,x.capabilities=zt,x.extensions=Xt,x.properties=Ct,x.renderLists=yt,x.shadowMap=_t,x.state=vt,x.info=Zt}ft();let J=new Vl(x,U);this.xr=J,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(z,$,!1))},this.getSize=function(A){return A.set(z,$)},this.setSize=function(A,B,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,$=B,e.width=Math.floor(A*O),e.height=Math.floor(B*O),X===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(z*O,$*O).floor()},this.setDrawingBufferSize=function(A,B,X){z=A,$=B,O=X,e.width=Math.floor(A*X),e.height=Math.floor(B*X),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(Mt)},this.setViewport=function(A,B,X,Y){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,B,X,Y),vt.viewport(C.copy(Mt).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(Ft)},this.setScissor=function(A,B,X,Y){A.isVector4?Ft.set(A.x,A.y,A.z,A.w):Ft.set(A,B,X,Y),vt.scissor(D.copy(Ft).multiplyScalar(O).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){vt.setScissorTest(te=A)},this.setOpaqueSort=function(A){st=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(A=!0,B=!0,X=!0){let Y=0;if(A){let H=!1;if(P!==null){let lt=P.texture.format;H=lt===fc||lt===uc||lt===hc}if(H){let lt=P.texture.type,mt=lt===Qn||lt===ti||lt===_r||lt===Bs||lt===oc||lt===lc,Et=Dt.getClearColor(),Tt=Dt.getClearAlpha(),Vt=Et.r,Jt=Et.g,At=Et.b;mt?(g[0]=Vt,g[1]=Jt,g[2]=At,g[3]=Tt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Vt,v[1]=Jt,v[2]=At,v[3]=Tt,U.clearBufferiv(U.COLOR,0,v))}else Y|=U.COLOR_BUFFER_BIT}B&&(Y|=U.DEPTH_BUFFER_BIT),X&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),yt.dispose(),ie.dispose(),Ct.dispose(),E.dispose(),G.dispose(),Q.dispose(),se.dispose(),k.dispose(),St.dispose(),J.dispose(),J.removeEventListener("sessionstart",Oc),J.removeEventListener("sessionend",Bc),Hi.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let A=Zt.autoReset,B=_t.enabled,X=_t.autoUpdate,Y=_t.needsUpdate,H=_t.type;ft(),Zt.autoReset=A,_t.enabled=B,_t.autoUpdate=X,_t.needsUpdate=Y,_t.type=H}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $t(A){let B=A.target;B.removeEventListener("dispose",$t),Me(B)}function Me(A){ze(A),Ct.remove(A)}function ze(A){let B=Ct.get(A).programs;B!==void 0&&(B.forEach(function(X){St.releaseProgram(X)}),A.isShaderMaterial&&St.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,X,Y,H,lt){B===null&&(B=Ht);let mt=H.isMesh&&H.matrixWorld.determinant()<0,Et=Rf(A,B,X,Y,H);vt.setMaterial(Y,mt);let Tt=X.index,Vt=1;if(Y.wireframe===!0){if(Tt=rt.getWireframeAttribute(X),Tt===void 0)return;Vt=2}let Jt=X.drawRange,At=X.attributes.position,oe=Jt.start*Vt,ge=(Jt.start+Jt.count)*Vt;lt!==null&&(oe=Math.max(oe,lt.start*Vt),ge=Math.min(ge,(lt.start+lt.count)*Vt)),Tt!==null?(oe=Math.max(oe,0),ge=Math.min(ge,Tt.count)):At!=null&&(oe=Math.max(oe,0),ge=Math.min(ge,At.count));let xe=ge-oe;if(xe<0||xe===1/0)return;se.setup(H,Y,Et,X,Tt);let sn,ce=bt;if(Tt!==null&&(sn=tt.get(Tt),ce=ee,ce.setIndex(sn)),H.isMesh)Y.wireframe===!0?(vt.setLineWidth(Y.wireframeLinewidth*Wt()),ce.setMode(U.LINES)):ce.setMode(U.TRIANGLES);else if(H.isLine){let It=Y.linewidth;It===void 0&&(It=1),vt.setLineWidth(It*Wt()),H.isLineSegments?ce.setMode(U.LINES):H.isLineLoop?ce.setMode(U.LINE_LOOP):ce.setMode(U.LINE_STRIP)}else H.isPoints?ce.setMode(U.POINTS):H.isSprite&&ce.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)ce.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let It=H._multiDrawStarts,Gn=H._multiDrawCounts,he=H._multiDrawCount,wn=Tt?tt.get(Tt).bytesPerElement:1,ps=Ct.get(Y).currentProgram.getUniforms();for(let cn=0;cn<he;cn++)ps.setValue(U,"_gl_DrawID",cn),ce.render(It[cn]/wn,Gn[cn])}else if(H.isInstancedMesh)ce.renderInstances(oe,xe,H.count);else if(X.isInstancedBufferGeometry){let It=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Gn=Math.min(X.instanceCount,It);ce.renderInstances(oe,xe,Gn)}else ce.render(oe,xe)};function fe(A,B,X){A.transparent===!0&&A.side===$e&&A.forceSinglePass===!1?(A.side=Ae,A.needsUpdate=!0,Fr(A,B,X),A.side=bi,A.needsUpdate=!0,Fr(A,B,X),A.side=$e):Fr(A,B,X)}this.compile=function(A,B,X=null){X===null&&(X=A),u=ie.get(X),u.init(B),_.push(u),X.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(u.pushLight(H),H.castShadow&&u.pushShadow(H))}),u.setupLights();let Y=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let lt=H.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){let Et=lt[mt];fe(Et,X,H),Y.add(Et)}else fe(lt,X,H),Y.add(lt)}),_.pop(),u=null,Y},this.compileAsync=function(A,B,X=null){let Y=this.compile(A,B,X);return new Promise(H=>{function lt(){if(Y.forEach(function(mt){Ct.get(mt).currentProgram.isReady()&&Y.delete(mt)}),Y.size===0){H(A);return}setTimeout(lt,10)}Xt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let bn=null;function Vn(A){bn&&bn(A)}function Oc(){Hi.stop()}function Bc(){Hi.start()}let Hi=new pu;Hi.setAnimationLoop(Vn),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(A){bn=A,J.setAnimationLoop(A),A===null?Hi.stop():Hi.start()},J.addEventListener("sessionstart",Oc),J.addEventListener("sessionend",Bc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,B,P),u=ie.get(A,_.length),u.init(B),_.push(u),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),K.setFromProjectionMatrix(Z),W=this.localClippingEnabled,at=ot.init(this.clippingPlanes,W),m=yt.get(A,y.length),m.init(),y.push(m),J.enabled===!0&&J.isPresenting===!0){let lt=x.xr.getDepthSensingMesh();lt!==null&&lo(lt,B,-1/0,x.sortObjects)}lo(A,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(st,nt),Ut=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ut&&Dt.addToRenderList(m,A),this.info.render.frame++,at===!0&&ot.beginShadows();let X=u.state.shadowsArray;_t.render(X,A,B),at===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,H=m.transmissive;if(u.setupLights(),B.isArrayCamera){let lt=B.cameras;if(H.length>0)for(let mt=0,Et=lt.length;mt<Et;mt++){let Tt=lt[mt];Hc(Y,H,A,Tt)}Ut&&Dt.render(A);for(let mt=0,Et=lt.length;mt<Et;mt++){let Tt=lt[mt];zc(m,A,Tt,Tt.viewport)}}else H.length>0&&Hc(Y,H,A,B),Ut&&Dt.render(A),zc(m,A,B);P!==null&&(I.updateMultisampleRenderTarget(P),I.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(x,A,B),se.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(u=_[_.length-1],at===!0&&ot.setGlobalState(x.clippingPlanes,u.state.camera)):u=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function lo(A,B,X,Y){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)u.pushLight(A),A.castShadow&&u.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){Y&&ct.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Z);let mt=Q.update(A),Et=A.material;Et.visible&&m.push(A,mt,Et,X,ct.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){let mt=Q.update(A),Et=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ct.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),ct.copy(mt.boundingSphere.center)),ct.applyMatrix4(A.matrixWorld).applyMatrix4(Z)),Array.isArray(Et)){let Tt=mt.groups;for(let Vt=0,Jt=Tt.length;Vt<Jt;Vt++){let At=Tt[Vt],oe=Et[At.materialIndex];oe&&oe.visible&&m.push(A,mt,oe,X,ct.z,At)}}else Et.visible&&m.push(A,mt,Et,X,ct.z,null)}}let lt=A.children;for(let mt=0,Et=lt.length;mt<Et;mt++)lo(lt[mt],B,X,Y)}function zc(A,B,X,Y){let H=A.opaque,lt=A.transmissive,mt=A.transparent;u.setupLightsView(X),at===!0&&ot.setGlobalState(x.clippingPlanes,X),Y&&vt.viewport(C.copy(Y)),H.length>0&&Nr(H,B,X),lt.length>0&&Nr(lt,B,X),mt.length>0&&Nr(mt,B,X),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Hc(A,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Y.id]===void 0&&(u.state.transmissionRenderTarget[Y.id]=new je(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?is:Qn,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));let lt=u.state.transmissionRenderTarget[Y.id],mt=Y.viewport||C;lt.setSize(mt.z,mt.w);let Et=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(L),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),Ut&&Dt.render(X);let Tt=x.toneMapping;x.toneMapping=An;let Vt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),u.setupLightsView(Y),at===!0&&ot.setGlobalState(x.clippingPlanes,Y),Nr(A,X,Y),I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let At=0,oe=B.length;At<oe;At++){let ge=B[At],xe=ge.object,sn=ge.geometry,ce=ge.material,It=ge.group;if(ce.side===$e&&xe.layers.test(Y.layers)){let Gn=ce.side;ce.side=Ae,ce.needsUpdate=!0,Vc(xe,X,Y,sn,ce,It),ce.side=Gn,ce.needsUpdate=!0,Jt=!0}}Jt===!0&&(I.updateMultisampleRenderTarget(lt),I.updateRenderTargetMipmap(lt))}x.setRenderTarget(Et),x.setClearColor(L,N),Vt!==void 0&&(Y.viewport=Vt),x.toneMapping=Tt}function Nr(A,B,X){let Y=B.isScene===!0?B.overrideMaterial:null;for(let H=0,lt=A.length;H<lt;H++){let mt=A[H],Et=mt.object,Tt=mt.geometry,Vt=Y===null?mt.material:Y,Jt=mt.group;Et.layers.test(X.layers)&&Vc(Et,B,X,Tt,Vt,Jt)}}function Vc(A,B,X,Y,H,lt){A.onBeforeRender(x,B,X,Y,H,lt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(x,B,X,Y,A,lt),H.transparent===!0&&H.side===$e&&H.forceSinglePass===!1?(H.side=Ae,H.needsUpdate=!0,x.renderBufferDirect(X,B,Y,H,A,lt),H.side=bi,H.needsUpdate=!0,x.renderBufferDirect(X,B,Y,H,A,lt),H.side=$e):x.renderBufferDirect(X,B,Y,H,A,lt),A.onAfterRender(x,B,X,Y,H,lt)}function Fr(A,B,X){B.isScene!==!0&&(B=Ht);let Y=Ct.get(A),H=u.state.lights,lt=u.state.shadowsArray,mt=H.state.version,Et=St.getParameters(A,H.state,lt,B,X),Tt=St.getProgramCacheKey(Et),Vt=Y.programs;Y.environment=A.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(A.isMeshStandardMaterial?G:E).get(A.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",$t),Vt=new Map,Y.programs=Vt);let Jt=Vt.get(Tt);if(Jt!==void 0){if(Y.currentProgram===Jt&&Y.lightsStateVersion===mt)return Wc(A,Et),Jt}else Et.uniforms=St.getUniforms(A),A.onBeforeCompile(Et,x),Jt=St.acquireProgram(Et,Tt),Vt.set(Tt,Jt),Y.uniforms=Et.uniforms;let At=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(At.clippingPlanes=ot.uniform),Wc(A,Et),Y.needsLights=Pf(A),Y.lightsStateVersion=mt,Y.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.lightProbe.value=H.state.probe,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.directionalShadowMap.value=H.state.directionalShadowMap,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotShadowMap.value=H.state.spotShadowMap,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMap.value=H.state.pointShadowMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=Jt,Y.uniformsList=null,Jt}function Gc(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Us.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Wc(A,B){let X=Ct.get(A);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Rf(A,B,X,Y,H){B.isScene!==!0&&(B=Ht),I.resetTextureUnits();let lt=B.fog,mt=Y.isMeshStandardMaterial?B.environment:null,Et=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Zs,Tt=(Y.isMeshStandardMaterial?G:E).get(Y.envMap||mt),Vt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Jt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),At=!!X.morphAttributes.position,oe=!!X.morphAttributes.normal,ge=!!X.morphAttributes.color,xe=An;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xe=x.toneMapping);let sn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ce=sn!==void 0?sn.length:0,It=Ct.get(Y),Gn=u.state.lights;if(at===!0&&(W===!0||A!==M)){let gn=A===M&&Y.id===b;ot.setState(Y,A,gn)}let he=!1;Y.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Gn.state.version||It.outputColorSpace!==Et||H.isBatchedMesh&&It.batching===!1||!H.isBatchedMesh&&It.batching===!0||H.isBatchedMesh&&It.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&It.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&It.instancing===!1||!H.isInstancedMesh&&It.instancing===!0||H.isSkinnedMesh&&It.skinning===!1||!H.isSkinnedMesh&&It.skinning===!0||H.isInstancedMesh&&It.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&It.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&It.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&It.instancingMorph===!1&&H.morphTexture!==null||It.envMap!==Tt||Y.fog===!0&&It.fog!==lt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==ot.numPlanes||It.numIntersection!==ot.numIntersection)||It.vertexAlphas!==Vt||It.vertexTangents!==Jt||It.morphTargets!==At||It.morphNormals!==oe||It.morphColors!==ge||It.toneMapping!==xe||It.morphTargetsCount!==ce)&&(he=!0):(he=!0,It.__version=Y.version);let wn=It.currentProgram;he===!0&&(wn=Fr(Y,B,H));let ps=!1,cn=!1,ar=!1,ve=wn.getUniforms(),Dn=It.uniforms;if(vt.useProgram(wn.program)&&(ps=!0,cn=!0,ar=!0),Y.id!==b&&(b=Y.id,cn=!0),ps||M!==A){vt.buffers.depth.getReversed()?(q.copy(A.projectionMatrix),yd(q),_d(q),ve.setValue(U,"projectionMatrix",q)):ve.setValue(U,"projectionMatrix",A.projectionMatrix),ve.setValue(U,"viewMatrix",A.matrixWorldInverse);let fi=ve.map.cameraPosition;fi!==void 0&&fi.setValue(U,it.setFromMatrixPosition(A.matrixWorld)),zt.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ve.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,cn=!0,ar=!0)}if(H.isSkinnedMesh){ve.setOptional(U,H,"bindMatrix"),ve.setOptional(U,H,"bindMatrixInverse");let gn=H.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),ve.setValue(U,"boneTexture",gn.boneTexture,I))}H.isBatchedMesh&&(ve.setOptional(U,H,"batchingTexture"),ve.setValue(U,"batchingTexture",H._matricesTexture,I),ve.setOptional(U,H,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",H._indirectTexture,I),ve.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",H._colorsTexture,I));let or=X.morphAttributes;if((or.position!==void 0||or.normal!==void 0||or.color!==void 0)&&Ot.update(H,X,wn),(cn||It.receiveShadow!==H.receiveShadow)&&(It.receiveShadow=H.receiveShadow,ve.setValue(U,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Dn.envMap.value=Tt,Dn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Dn.envMapIntensity.value=B.environmentIntensity),cn&&(ve.setValue(U,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&If(Dn,ar),lt&&Y.fog===!0&&ut.refreshFogUniforms(Dn,lt),ut.refreshMaterialUniforms(Dn,Y,O,$,u.state.transmissionRenderTarget[A.id]),Us.upload(U,Gc(It),Dn,I)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Us.upload(U,Gc(It),Dn,I),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ve.setValue(U,"center",H.center),ve.setValue(U,"modelViewMatrix",H.modelViewMatrix),ve.setValue(U,"normalMatrix",H.normalMatrix),ve.setValue(U,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let gn=Y.uniformsGroups;for(let fi=0,di=gn.length;fi<di;fi++){let Xc=gn[fi];k.update(Xc,wn),k.bind(Xc,wn)}}return wn}function If(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Pf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,B,X){Ct.get(A.texture).__webglTexture=B,Ct.get(A.depthTexture).__webglTexture=X;let Y=Ct.get(A);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){let X=Ct.get(A);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,X=0){P=A,S=B,T=X;let Y=!0,H=null,lt=!1,mt=!1;if(A){let Tt=Ct.get(A);if(Tt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)I.setupRenderTarget(A);else if(Tt.__hasExternalTextures)I.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let At=A.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&Ct.has(At)&&(A.width!==At.image.width||A.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(A)}}let Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(mt=!0);let Jt=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[B])?H=Jt[B][X]:H=Jt[B],lt=!0):A.samples>0&&I.useMultisampledRTT(A)===!1?H=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?H=Jt[X]:H=Jt,C.copy(A.viewport),D.copy(A.scissor),R=A.scissorTest}else C.copy(Mt).multiplyScalar(O).floor(),D.copy(Ft).multiplyScalar(O).floor(),R=te;if(vt.bindFramebuffer(U.FRAMEBUFFER,H)&&Y&&vt.drawBuffers(A,H),vt.viewport(C),vt.scissor(D),vt.setScissorTest(R),lt){let Tt=Ct.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Tt.__webglTexture,X)}else if(mt){let Tt=Ct.get(A.texture),Vt=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.__webglTexture,X||0,Vt)}b=-1},this.readRenderTargetPixels=function(A,B,X,Y,H,lt,mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){vt.bindFramebuffer(U.FRAMEBUFFER,Et);try{let Tt=A.texture,Vt=Tt.format,Jt=Tt.type;if(!zt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Y&&X>=0&&X<=A.height-H&&U.readPixels(B,X,Y,H,kt.convert(Vt),kt.convert(Jt),lt)}finally{let Tt=P!==null?Ct.get(P).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(A,B,X,Y,H,lt,mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){let Tt=A.texture,Vt=Tt.format,Jt=Tt.type;if(!zt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-Y&&X>=0&&X<=A.height-H){vt.bindFramebuffer(U.FRAMEBUFFER,Et);let At=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.bufferData(U.PIXEL_PACK_BUFFER,lt.byteLength,U.STREAM_READ),U.readPixels(B,X,Y,H,kt.convert(Vt),kt.convert(Jt),0);let oe=P!==null?Ct.get(P).__webglFramebuffer:null;vt.bindFramebuffer(U.FRAMEBUFFER,oe);let ge=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await vd(U,ge,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,lt),U.deleteBuffer(At),U.deleteSync(ge),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,X=0){A.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);let Y=Math.pow(2,-X),H=Math.floor(A.image.width*Y),lt=Math.floor(A.image.height*Y),mt=B!==null?B.x:0,Et=B!==null?B.y:0;I.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,mt,Et,H,lt),vt.unbindTexture()},this.copyTextureToTexture=function(A,B,X=null,Y=null,H=0){A.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,A=arguments[1],B=arguments[2],H=arguments[3]||0,X=null);let lt,mt,Et,Tt,Vt,Jt,At,oe,ge,xe=A.isCompressedTexture?A.mipmaps[H]:A.image;X!==null?(lt=X.max.x-X.min.x,mt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,Tt=X.min.x,Vt=X.min.y,Jt=X.isBox3?X.min.z:0):(lt=xe.width,mt=xe.height,Et=xe.depth||1,Tt=0,Vt=0,Jt=0),Y!==null?(At=Y.x,oe=Y.y,ge=Y.z):(At=0,oe=0,ge=0);let sn=kt.convert(B.format),ce=kt.convert(B.type),It;B.isData3DTexture?(I.setTexture3D(B,0),It=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(I.setTexture2DArray(B,0),It=U.TEXTURE_2D_ARRAY):(I.setTexture2D(B,0),It=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let Gn=U.getParameter(U.UNPACK_ROW_LENGTH),he=U.getParameter(U.UNPACK_IMAGE_HEIGHT),wn=U.getParameter(U.UNPACK_SKIP_PIXELS),ps=U.getParameter(U.UNPACK_SKIP_ROWS),cn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Tt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let ar=A.isDataArrayTexture||A.isData3DTexture,ve=B.isDataArrayTexture||B.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){let Dn=Ct.get(A),or=Ct.get(B),gn=Ct.get(Dn.__renderTarget),fi=Ct.get(or.__renderTarget);vt.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let di=0;di<Et;di++)ar&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,H,Jt+di),A.isDepthTexture?(ve&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(B).__webglTexture,H,ge+di),U.blitFramebuffer(Tt,Vt,lt,mt,At,oe,lt,mt,U.DEPTH_BUFFER_BIT,U.NEAREST)):ve?U.copyTexSubImage3D(It,H,At,oe,ge+di,Tt,Vt,lt,mt):U.copyTexSubImage2D(It,H,At,oe,ge+di,Tt,Vt,lt,mt);vt.bindFramebuffer(U.READ_FRAMEBUFFER,null),vt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ve?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(It,H,At,oe,ge,lt,mt,Et,sn,ce,xe.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(It,H,At,oe,ge,lt,mt,Et,sn,xe.data):U.texSubImage3D(It,H,At,oe,ge,lt,mt,Et,sn,ce,xe):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,At,oe,lt,mt,sn,ce,xe.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,At,oe,xe.width,xe.height,sn,xe.data):U.texSubImage2D(U.TEXTURE_2D,H,At,oe,lt,mt,sn,ce,xe);U.pixelStorei(U.UNPACK_ROW_LENGTH,Gn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,he),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ps),U.pixelStorei(U.UNPACK_SKIP_IMAGES,cn),H===0&&B.generateMipmaps&&U.generateMipmap(It),vt.unbindTexture()},this.copyTextureToTexture3D=function(A,B,X=null,Y=null,H=0){return A.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,A=arguments[2],B=arguments[3],H=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,X,Y,H)},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&I.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?I.setTextureCube(A,0):A.isData3DTexture?I.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?I.setTexture2DArray(A,0):I.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){S=0,T=0,P=null,vt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ts=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qs=class extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=fn,h=fn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new Yt,Xh=new Yt,sa=[],qh=new ei,px=new Yt,dr=new pe,pr=new ni,Ti=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,px)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),qh.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),pr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pr.copy(this.boundingSphere),pr.applyMatrix4(n),t.ray.intersectsSphere(pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),Xh.multiplyMatrices(n,Rs),dr.matrixWorld=Xh,dr.raycast(t,sa);for(let o=0,a=sa.length;o<a;o++){let l=sa[o];l.instanceId=r,l.object=this,e.push(l)}sa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qs(new Float32Array(s*this.count),s,this.count,cc,Fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ai=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,f=new F,p=[],g=[],v=[],m=[];for(let u=0;u<=n;u++){let y=[],_=u/n,x=0;u===0&&o===0?x=.5/e:u===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let S=w/e;d.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(S+x,1-_),y.push(c++)}h.push(y)}for(let u=0;u<n;u++)for(let y=0;y<e;y++){let _=h[u][y+1],x=h[u][y],w=h[u+1][y],S=h[u+1][y+1];(u!==0||o>0)&&p.push(_,x,S),(u!==n-1||l<Math.PI)&&p.push(x,w,S)}this.setIndex(p),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wa=class extends Si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sa=class extends Si{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ra(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,a=2*e-n;break;case Kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:o=t,l=2*n-e;break;case Kc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,u=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let w=0;w!==a;++w)r[w]=u*o[h+w]+y*o[c+w]+_*o[l+w]+x*o[d+w];return r}},Wl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Xl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&mx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let v=e[d+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=El;var es=class extends Rn{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=fa;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Rn{};ql.prototype.ValueTypeName="color";var Yl=class extends Rn{};Yl.prototype.ValueTypeName="number";var Zl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)be.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ea=class extends Rn{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Rn{constructor(t,e,n){super(t,e,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=fa;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends Rn{};$l.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},gx=new Jl,Kl=class{constructor(t){this.manager=t!==void 0?t:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends Qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ta=class extends wr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zo=new Yt,Yh=new F,Zh=new F,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),zo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $h=new Yt,mr=new F,Ho=new F,jl=class extends Aa{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new jt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(t.matrixWorld),n.position.copy(mr),Ho.copy(n.position),Ho.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ho),n.updateMatrixWorld(),s.makeTranslation(-mr.x,-mr.y,-mr.z),$h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h)}},Ca=class extends wr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ql=class extends Aa{constructor(){super(new _a(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mc="\\[\\]\\.:\\/",xx=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",vx="[^"+mc.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",gc),_x=/(WCOD+)?/.source.replace("WCOD",vx),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),wx=new RegExp("^"+yx+_x+Mx+bx+"$"),Sx=["material","materials","bones","map"],tc=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=wx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=tc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var Jh=new Yt,Ia=class{constructor(t,e,n=0,s=1/0){this.ray=new ga(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(t,e=!0,n=[]){return ec(t,this,n,e),n.sort(Kh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ec(t[s],this,n,e);return n.sort(Kh),n}};function Kh(i,t){return i.distance-t.distance}function ec(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ec(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var xc=["cutstone","flagstone","brick","plank","plaster","cloth","earth","wicker","brass","skin","pile","smooth"],ri=Object.fromEntries(xc.map((i,t)=>[i,t])),vc=[2,3,1.2,1.2,3,.5,3,.5,.5,1,.5,2],Ex=[1,1.1,.9,.7,.55,.5,.8,1,.32,.45,.6,.12],Tx=[.86,.8,.88,.72,.93,.92,.97,.8,.34,.7,.96,.6],Ax=[.15,.17,.2,.16,.05,.04,.07,.14,.05,.1,.05,.04];function yu(i,t,e=4,n=6,s=.5){let r=t,o=()=>(r=r*1664525+1013904223>>>0)/4294967296,a=new Float32Array(i*i),l=1,c=0;for(let h=0,d=e;h<n&&d<=i;h++,d*=2){let f=new Float32Array(d*d);for(let p=0;p<f.length;p++)f[p]=o();for(let p=0;p<i;p++){let g=p*d/i,v=g|0,m=g-v,u=m*m*(3-2*m),y=(v+1)%d;for(let _=0;_<i;_++){let x=_*d/i,w=x|0,S=x-w,T=S*S*(3-2*S),P=(w+1)%d;a[p*i+_]+=l*((f[v*d+w]*(1-T)+f[v*d+P]*T)*(1-u)+(f[y*d+w]*(1-T)+f[y*d+P]*T)*u)}}c+=l,l*=s}for(let h=0;h<a.length;h++)a[h]/=c;return a}var Js=(i,t=0)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},si=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},_u=i=>i-Math.round(i);function Cx(i){let t=yu(i,7,8,6,.62),e=yu(i,21,3,5,.5),n=(m,u,y)=>m[((y*i|0)&i-1)*i+((u*i|0)&i-1)],s=(m,u,y)=>{let _=[];for(let x=0;x<m;x++)for(let w=0;w<m;w++)_.push([(w+.5+(Js(w+u,x)-.5)*.75)/m,(x+.5+(Js(w,x+u+9)-.5)*.75)/m,Js(w*3+u,x*7)]);return(x,w)=>{let S=9,T=9,P=0;for(let b of _){let M=Math.abs(_u(x-b[0]))*m,C=Math.abs(_u(w-b[1]))*m,D=y?Math.max(M,C)*.72+(M+C)*.28:Math.hypot(M,C);D<S?(T=S,S=D,P=b[2]):D<T&&(T=D)}return[T-S,P]}},r=s(5,3,!0),o=s(9,11,!1),a=(m,u,y,_,x,w)=>{u+=(n(e,m,u)-.5)*w;let S=Math.floor(u*y),T=S%2*.5+(Js(S,5)-.5)*.3,P=m*_+T,b=(Math.floor(P)%_+_)%_,M=P-Math.floor(P),C=u*y-S,D=Math.min(Math.min(M,1-M)/_,Math.min(C,1-C)/y);return[si(0,x,D+(n(t,m,u)-.5)*x*.9),Js(b+1,(S%y+y)%y+1),b,S]},l={cutstone:(m,u)=>{let[y,_]=a(m,u,4,2,.016,.012),x=n(t,m,u),w=si(.62,.78,n(t,m*2,u*2));return[y*(.72+.1*_+.22*x-.16*w),_]},flagstone:(m,u)=>{let y=(n(e,m,u)-.5)*.05,[_,x]=r(m+y,u+y),w=n(t,m,u);return[.12+si(0,.17,_+(w-.5)*.12)*(.52+.14*x+.24*w),x]},brick:(m,u)=>{let[y,_]=a(m,u,8,4,.013,.006),x=n(t,m,u);return[y*(.7+.14*_+.24*x),_]},plank:(m,u)=>{let y=n(t,m*3,u*.25),_=n(e,m*2,u),x=Math.sin((_*7+m*9)*6.283),w=si(.03,0,Math.abs(n(e,m*4+.4,u*.5+.2)-.5))*si(.55,.7,y);return[.58+.3*y+.07*x-.34*w,_]},plaster:(m,u)=>{let y=n(e,m,u),_=n(t,m,u),x=si(.012,0,Math.abs(n(e,u+.31,m+.17)-.5))*si(.52,.62,y);return[.45+.4*y+.16*_-.3*x,y]},cloth:(m,u)=>{let _=Math.sin(m*26*6.283),x=Math.sin(u*26*6.283);return[.5+.2*((Math.floor(m*26*2)+Math.floor(u*26*2))%2?_*_:x*x)+.12*n(t,m,u),n(e,m,u)]},earth:(m,u)=>{let[y,_]=o(m,u),x=_>.72?si(.25,.6,y)*.35:0;return[.35+.4*n(e,m,u)+.2*n(t,m,u)+x,n(e,u,m)]},wicker:(m,u)=>{let _=Math.floor(m*7),x=Math.floor(u*7*2),w=(_+x)%2,S=m*7-_,T=u*7*2-x;return[(w?Math.sin(S*3.14)*.85+.1:.42+.2*Math.sin(T*3.14))*(.85+.2*n(t,m,u)),Js(_,x)]},brass:(m,u)=>{let[y,_]=o(m,u);return[.4+.4*si(0,.5,y)+.08*n(t,m,u),_]},skin:(m,u)=>{let y=n(e,m*2,u*2),_=n(t,m,u);return[.3+.5*y+.25*_,_]},pile:(m,u)=>{let y=Math.sin(m*40*6.283),_=n(t,m*2,u*2);return[.45+.12*y+.3*_,n(e,m,u)]},smooth:(m,u)=>[.5+.3*n(e,m,u)+.1*n(t,m,u),n(e,u,m)]},c=xc.length,h=new Uint8Array(i*i*4*c),d=new Float32Array(i*i);xc.forEach((m,u)=>{let y=l[m],_=new Float32Array(i*i),x=u*i*i*4;for(let S=0;S<i;S++)for(let T=0;T<i;T++){let P=y(T/i,S/i);d[S*i+T]=P[0],_[S*i+T]=P[1]}let w=Ex[u]*i/256/(vc[u]/2)*3.4;for(let S=0;S<i;S++)for(let T=0;T<i;T++){let P=(M,C)=>d[(C+i)%i*i+(M+i)%i],b=x+(S*i+T)*4;h[b]=Math.min(255,Math.max(0,d[S*i+T]*255)),h[b+1]=Math.min(255,Math.max(0,127.5+(P(T-1,S)-P(T+1,S))*w*127.5)),h[b+2]=Math.min(255,Math.max(0,127.5+(P(T,S-1)-P(T,S+1))*w*127.5)),h[b+3]=Math.min(255,Math.max(0,_[S*i+T]*255))}});let f=new Hs(h,i,i,c);f.format=Je,f.wrapS=f.wrapT=Os,f.minFilter=Nn,f.magFilter=Fe,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0;let p=new Uint8Array(i*i*4),g=(m,u)=>e[(u+i)%i*i+(m+i)%i]*.7+t[(u+i)%i*i+(m+i)%i]*.3;for(let m=0;m<i;m++)for(let u=0;u<i;u++){let y=(m*i+u)*4;p[y]=g(u,m)*255,p[y+1]=Math.min(255,Math.max(0,127.5+(g(u-1,m)-g(u+1,m))*9*127.5)),p[y+2]=Math.min(255,Math.max(0,127.5+(g(u,m-1)-g(u,m+1))*9*127.5)),p[y+3]=t[m*i+u]*255}let v=new qs(p,i,i,Je);return v.wrapS=v.wrapT=Os,v.minFilter=Nn,v.magFilter=Fe,v.generateMipmaps=!0,v.needsUpdate=!0,Mu={D:h,N:i},{surfaces:f,noise:v}}var Mu;function Ri(i,t,e){let{D:n,N:s}=Mu,r=ri[i],o=vc[r],a=l=>(Math.floor(l/o*s)%s+s)%s;return n[(r*s*s+a(e)*s+a(t))*4]/255}var Se={uTime:{value:0},uWind:{value:1},uLibrary:{value:null},uNoise:{value:null},uLamp:{value:null},uLampBox:{value:new ae(-20,-16,40,32)},uLampColor:{value:new xt("#ffb060")},uLit:{value:1},uGlow:{value:1},uHot:{value:1},uOil:{value:null},uSteps:{value:new ae(0,1,0,0)}};function bu(i){let t=Cx(i);Se.uLibrary.value=t.surfaces,Se.uNoise.value=t.noise}var Rx=i=>`
  float kitShadow(sampler2D map, vec3 c, float spread){
    float a=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853;
    float gap=0.,hit=0.;
    ${i>6?`for(int i=0;i<6;i++){float r=sqrt((float(i)+.5)/6.),t=float(i)*2.3999632+a;float d=unpackRGBAToDepth(texture2D(map,c.xy+vec2(cos(t),sin(t))*r*spread*1.6));if(d<c.z){gap+=c.z-d;hit+=1.;}}
    if(hit<.5)return 1.; float s=clamp(gap/hit*22.,.16,1.)*spread;`:"float s=spread*.55;"}
    float lit=0.; for(int i=0;i<${i};i++){float r=sqrt((float(i)+.5)/${i}.),t=float(i)*2.3999632+a*1.7;lit+=step(c.z,unpackRGBAToDepth(texture2D(map,c.xy+vec2(cos(t),sin(t))*r*s)));}
    return lit/${i}.;
  }`;function wu(i){let t=Gt,e="shadowmap_pars_fragment";t[e+"_was"]??=t[e],t[e]=t[e+"_was"].replace("float getShadow(",Rx(i)+`
	float getShadow(`).replace(/shadow = texture2DCompare\( shadowMap, shadowCoord\.xy, shadowCoord\.z \);/,"shadow = kitShadow( shadowMap, shadowCoord.xyz, shadowRadius );")}var Ix=`
attribute vec4 aM; attribute vec2 aX;
#ifdef USE_INSTANCING
attribute float iLit;
#endif
uniform float uTime,uWind;
varying vec2 vS; varying vec4 vM; varying vec3 vW; varying float vAo,vLitUp,vId; flat varying int vLayer;
`,Px=`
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
`,Lx=`
precision highp sampler2DArray;
uniform sampler2DArray uLibrary; uniform sampler2D uLamp,uNoise,uOil; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uLit,uGlow,uTime,uHot; uniform vec4 uSteps;
varying vec2 vS; varying vec4 vM; varying vec3 vW; varying float vAo,vLitUp,vId; flat varying int vLayer;
const float kSize[12]=float[12](${vc.map(i=>i.toFixed(2)).join()});
const float kRough[12]=float[12](${Tx.map(i=>i.toFixed(2)).join()});
const float kShade[12]=float[12](${Ax.map(i=>i.toFixed(2)).join()});
vec4 kitS; vec4 kitB; float kitWet;
float kitUp(){ return vW.y-clamp(ceil((uSteps.x-vW.z)/uSteps.y),0.,uSteps.w)*uSteps.z; }
`;function ai(i={},{bump:t=!0,detail:e=!0,onlyLamps:n=!1}={}){let s=i.simple?Sa:wa;delete i.simple;let r=new s({vertexColors:!0,...i});r.defines={...r.defines};let o=[t,e,n,s.name].join();return r.customProgramCacheKey=()=>"kit"+o,r.onBeforeCompile=a=>{Object.assign(a.uniforms,Se),a.vertexShader=a.vertexShader.replace("#include <common>","#include <common>"+Ix).replace("#include <begin_vertex>",Px);let l=a.fragmentShader.replace("#include <common>","#include <common>"+Lx);l=l.replace("#include <map_fragment>",`
      kitB=texture2D(uNoise,vW.xz*.043+vW.y*.031);
      { float z=kSize[vLayer]; kitS=texture(uLibrary,vec3(vS/z,float(vLayer)));
        vec2 rep=floor(vS/z); float own=fract(kitS.a+fract(sin(dot(rep,vec2(41.3,17.7))+vId*9.)*4375.5));
        float shade=1.+(own-.5)*2.*kShade[vLayer]+(vId-.5)*.07+(kitB.r-.5)*.34;
        diffuseColor.rgb*=shade; diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.05,1.,.92),(kitB.a-.5)*1.4+own*.3);
        diffuseColor.rgb*=mix(.56,1.,smoothstep(.04,.45,kitS.r)); }
      kitWet=texture2D(uOil,(vW.xz-uLampBox.xy)/uLampBox.zw).r*step(kitUp(),.35);`),!n&&!r.isMeshLambertMaterial&&(l=l.replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=vM.z<0.?kRough[vLayer]:vM.z;
        roughnessFactor=clamp(roughnessFactor+(.5-kitS.r)*.34+(kitB.r-.5)*.5-kitWet*.42*smoothstep(.35,.7,kitS.r+kitB.a*.3),.12,1.);`).replace("#include <metalnessmap_fragment>","float metalnessFactor=vM.y;"),t&&(l=l.replace("#include <normal_fragment_maps>",`
        { vec2 sl=kitS.gb*2.-1.; ${e?"vec4 fineN=texture2D(uNoise,vS*1.7+vId); sl+=(fineN.gb*2.-1.)*.16;":""}
          vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vS),s1=dFdy(vS); vec3 N=normal;
          vec3 qa=cross(q1,N),qb=cross(N,q0); vec3 T=qa*s0.x+qb*s1.x,B=qa*s0.y+qb*s1.y; float dt=max(dot(T,T),dot(B,B)); float sc=dt==0.?0.:inversesqrt(dt);
          normal=normalize(N+(T*sl.x+B*sl.y)*sc*faceDirection); }`))),l=l.replace("#include <emissivemap_fragment>",`
      if(vM.w>0.){ float on=vLitUp*clamp((uGlow*1.08-fract(vM.w))*14.,0.,1.); totalEmissiveRadiance+=vColor.rgb*vColor.rgb*floor(vM.w)*uHot*on*(.93+.07*sin(uTime*6.+vId*40.)); }`),l=l.replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
      { vec4 l=texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw); float I=l.r*l.r*7.; vec3 nW=inverseTransformDirection(normal,viewMatrix);
        float up=kitUp(); vec3 to=normalize(vec3(l.g*2.-1.,.55-smoothstep(.6,2.4,up)*.9,l.b*2.-1.)); irradiance+=uLampColor*I*uLit*(.3+.95*max(0.,dot(nW,to)))*exp(-max(0.,up-1.9)*.62)*vAo; }`),l=l.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vAo*mix(.62,1.,kitS.r); reflectedLight.directDiffuse*=mix(1.,vAo,.45); reflectedLight.indirectSpecular*=vAo;"),a.fragmentShader=l},r}function In(i,t,e){let n=new Ti(i,t,e);return n.lit=new Cn(new Float32Array(e).fill(1),1),n.lit.setUsage(ss),i.setAttribute("iLit",n.lit),n.instanceMatrix.setUsage(ss),n.count=0,n.frustumCulled=!1,n}var Ks=class{constructor(t,e,n,s,r=3){this.x=t,this.z=e,this.w=n,this.d=s,this.nx=Math.round(n*r),this.nz=Math.round(s*r),this.data=new Uint8Array(this.nx*this.nz*4),this.oil=new Uint8Array(this.nx*this.nz*4);let o=a=>{let l=new qs(a,this.nx,this.nz,Je);return l.magFilter=l.minFilter=Fe,l.needsUpdate=!0,l};this.map=o(this.data),this.oilMap=o(this.oil),Se.uLamp.value=this.map,Se.uOil.value=this.oilMap,Se.uLampBox.value.set(t,e,n,s)}light(t,e){let{nx:n,nz:s,data:r}=this,o=new Float32Array(n*s),a=new Float32Array(n*s),l=new Float32Array(n*s);for(let c of t){let h=c.reach,d=Math.max(0,Math.floor((c.x-h-this.x)/this.w*n)),f=Math.min(n-1,Math.ceil((c.x+h-this.x)/this.w*n)),p=Math.max(0,Math.floor((c.z-h-this.z)/this.d*s)),g=Math.min(s-1,Math.ceil((c.z+h-this.z)/this.d*s));for(let v=p;v<=g;v++)for(let m=d;m<=f;m++){let u=this.x+(m+.5)/n*this.w,y=this.z+(v+.5)/s*this.d,_=c.x-u,x=c.z-y,w=Math.hypot(_,x);if(w>h)continue;let S=1-w/h,T=c.power*S*S/(.35+w*w*.45);if(e){let M=Math.ceil(w/.5);for(let C=1;C<M;C++)if(e(u+_*C/M,y+x*C/M)){T*=.12;break}}let P=v*n+m,b=T/Math.max(w,.6);o[P]+=T,a[P]+=_*b,l[P]+=x*b}}for(let c=0;c<o.length;c++){let h=Math.max(o[c],1e-4);r[c*4]=Math.min(255,Math.sqrt(o[c]/7)*255),r[c*4+1]=127.5+a[c]/h*127,r[c*4+2]=127.5+l[c]/h*127,r[c*4+3]=255}this.field=o,this.map.needsUpdate=!0}at(t,e){let n=Math.floor((t-this.x)/this.w*this.nx),s=Math.floor((e-this.z)/this.d*this.nz);return this.field?.[s*this.nx+n]||0}shine(t){let{nx:e,nz:n,oil:s}=this;s.fill(0);for(let r of t){let o=r.r,a=Math.max(0,Math.floor((r.x-o-this.x)/this.w*e)),l=Math.min(e-1,Math.ceil((r.x+o-this.x)/this.w*e)),c=Math.max(0,Math.floor((r.z-o-this.z)/this.d*n)),h=Math.min(n-1,Math.ceil((r.z+o-this.z)/this.d*n));for(let d=c;d<=h;d++)for(let f=a;f<=l;f++){let p=Math.hypot(r.x-this.x-(f+.5)/e*this.w,r.z-this.z-(d+.5)/n*this.d);if(p<o){let g=(d*e+f)*4;s[g]=Math.max(s[g],(1-p/o)*255)}}}this.oilMap.needsUpdate=!0}};var Dx={high:{name:"high",ratio:2,taps:16,shadow:2048,lamps:6,library:512,post:!0,scatter:1,steps:14,msaa:4,blur:26,ao:12,steam:8},medium:{name:"medium",ratio:1.5,taps:9,shadow:1536,lamps:4,library:256,post:!0,scatter:.5,steps:8,msaa:2,blur:16,ao:7,steam:6},low:{name:"low",ratio:1.5,taps:5,shadow:1024,lamps:2,library:256,post:!1,scatter:.15,steps:0,msaa:0,blur:0,ao:0,steam:3}};function Eu(){let i=Math.min(screen.width,screen.height)<700,t=matchMedia("(pointer: coarse)").matches;return i||t&&(navigator.hardwareConcurrency||4)<=6?"low":(navigator.hardwareConcurrency||4)>=8&&!t?"high":"medium"}var Su=`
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
}`,Ua={kExposure:{value:1}},Ux="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",Na=class{constructor(t,e){if(this.q=Dx[e],this.canvas=t,wu(this.q.taps),!this.q.post){let r=Gt;r.tonemapping_pars_was??=r.tonemapping_pars_fragment,r.tonemapping_pars_fragment=r.tonemapping_pars_was.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",Su.replace(/kExposure/g,"toneMappingExposure").replace("uniform float toneMappingExposure;","")+`
vec3 CustomToneMapping( vec3 color ) { return kitGrade(color); }`)}let n=this.r=new Ma({canvas:t,antialias:!this.q.post,powerPreference:"high-performance",stencil:!1});n.shadowMap.enabled=!0,n.shadowMap.type=jh,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0,n.toneMapping=this.q.post?An:rc,n.info.autoReset=!1,n.autoClear=!1,bu(this.q.library),this.scene=new ts,this.after=new ts,this.cam=new Ge(30,1,1,260),this.key=new Ra("#ffd9a0",3),this.key.castShadow=!0,this.key.shadow.mapSize.setScalar(this.q.shadow),this.key.shadow.bias=-.0012,this.key.shadow.normalBias=.035,this.key.shadow.radius=.008;let s=this.key.shadow.camera;s.left=-17,s.right=17,s.top=15,s.bottom=-15,s.near=1,s.far=90,this.fill=new Ta("#9cc4d8","#8a6a48",.7),this.scene.add(this.key,this.key.target,this.fill),this.pool=Array.from({length:this.q.lamps},()=>{let r=new Ca("#ffab55",0,8,1.6);return this.scene.add(r),r}),this.blur=0,this.focus=20,this.bloom=1,this.ratio=1,this.w=this.h=0,this.stats={calls:0,triangles:0},this.q.post&&this.finish()}finish(){let t=(o,a,l={})=>new De({uniforms:o,vertexShader:Ux,fragmentShader:a,depthTest:!1,depthWrite:!1,...l});this.quad=new pe(new Ei(2,2)),this.quad.frustumCulled=!1,this.flat=new ts,this.flat.add(this.quad),this.eye=new Gs;let e={type:is,minFilter:Fe,magFilter:Fe,depthBuffer:!1};this.world=new je(4,4,{...e,depthBuffer:!0,samples:this.q.msaa}),this.world.depthTexture=new Xs(4,4,ti),this.whole=new je(4,4,e),this.soft=new je(4,4,e),this.glows=Array.from({length:5},()=>[new je(4,4,e),new je(4,4,e)]);let n="uniform sampler2D tDepth; uniform float near,far; float deep(vec2 u){ float z=texture2D(tDepth,u).r; return near*far/(far-z*(far-near)); }",s=this.lens={tDepth:{value:this.world.depthTexture},near:{value:1},far:{value:260}};this.mShade=t({...s,tMap:{value:this.world.texture},px:{value:new jt},reach:{value:1}},`${n} varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float reach;
      void main(){ vec4 c=texture2D(tMap,vUv); float d=deep(vUv);
        ${this.q.ao?`if(d<120.){ float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283,o=0.; vec2 g=vec2(deep(vUv+vec2(px.x*2.,0.))-deep(vUv-vec2(px.x*2.,0.)),deep(vUv+vec2(0.,px.y*2.))-deep(vUv-vec2(0.,px.y*2.)))*.25; g=clamp(g,-d*.012,d*.012);
          for(int i=0;i<${this.q.ao};i++){ float r=(float(i)+.7)/${this.q.ao}.; r*=r; float t=float(i)*2.4+a; vec2 s=vec2(cos(t),sin(t))*r*reach/d*vec2(px.x/px.y,1.); float e=d+dot(g,s/px)-deep(vUv+s); o+=smoothstep(.02,.16,e)*(1.-smoothstep(.5,1.6,e)); }
          float l=dot(c.rgb,vec3(.33)); c.rgb*=1.-min(.62,o/${this.q.ao}.*1.25)*(1.-smoothstep(1.2,3.,l)); }`:""}
        gl_FragColor=vec4(c.rgb,1.); }`),this.mBright=t({tMap:{value:null},px:{value:new jt},first:{value:1}},`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; uniform float first;
      vec3 k(vec2 u){ vec3 c=min(texture2D(tMap,u).rgb,vec3(14.)); if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(1.05,2.6,l); } return c; }
      void main(){ vec3 c=k(vUv)*4.; c+=k(vUv+px*vec2(1.,1.))+k(vUv+px*vec2(-1.,1.))+k(vUv+px*vec2(1.,-1.))+k(vUv+px*vec2(-1.,-1.)); gl_FragColor=vec4(c/8.,1.); }`),this.mGrow=t({tMap:{value:null},tMore:{value:null},px:{value:new jt}},`varying vec2 vUv; uniform sampler2D tMap,tMore; uniform vec2 px;
      void main(){ vec3 c=texture2D(tMore,vUv).rgb*4.; for(int i=0;i<4;i++){ float a=float(i)*1.5708; c+=texture2D(tMore,vUv+vec2(cos(a),sin(a))*px*2.).rgb*2.; c+=texture2D(tMore,vUv+vec2(cos(a+.785),sin(a+.785))*px*1.7).rgb; } gl_FragColor=vec4(texture2D(tMap,vUv).rgb+c/16.*.92,1.); }`);let r="uniform float focus,blur; float coc(float d){ return clamp((d-focus)/focus*blur,-1.,1.); }";this.lensBlur={focus:{value:20},blur:{value:0}},this.mBlur=t({...s,...this.lensBlur,tMap:{value:null},px:{value:new jt}},`${n}${r} varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
      void main(){ float me=abs(coc(deep(vUv))),w=1.; vec3 c=min(texture2D(tMap,vUv).rgb,vec3(9.)); float a=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583))))*6.283;
        for(int i=0;i<${this.q.blur||1};i++){ float r=sqrt((float(i)+.5)/${this.q.blur||1}.),t=float(i)*2.4+a; vec2 u=vUv+vec2(cos(t),sin(t))*r*px*11.; float s=coc(deep(u)),k=smoothstep(r-.25,r+.1,s<0.?abs(s):min(abs(s),max(me,.02)*1.4)); c+=min(texture2D(tMap,u).rgb,vec3(9.))*k; w+=k; }
        gl_FragColor=vec4(c/w,1.); }`),this.mLast=t({...s,...this.lensBlur,...Ua,tMap:{value:this.whole.texture},tSoft:{value:this.soft.texture},tGlow:{value:this.glows[0][1].texture},glow:{value:1},dim:{value:0}},`${n}${r}${Su} varying vec2 vUv; uniform sampler2D tMap,tSoft,tGlow; uniform float glow,dim;
      void main(){ vec3 c=texture2D(tMap,vUv).rgb; if(blur>0.){ c=mix(c,texture2D(tSoft,vUv).rgb,smoothstep(.05,.3,abs(coc(deep(vUv))))); }
        c+=texture2D(tGlow,vUv).rgb*glow*.3; vec2 q=vUv-.5; c*=1.-dot(q,q)*.62; c*=1.-dim; c=kitGrade(c);
        c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
        gl_FragColor=vec4(c,1.); gl_FragColor=sRGBTransferOETF(gl_FragColor); }`)}size(t,e,n=Math.min(devicePixelRatio||1,this.q.ratio)){if(t===this.w&&e===this.h&&n===this.ratio||(this.w=t,this.h=e,this.ratio=n,this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),!this.q.post))return;let s=Math.max(4,Math.floor(t*n)),r=Math.max(4,Math.floor(e*n));this.W=s,this.H=r,this.world.setSize(s,r),this.whole.setSize(s,r),this.soft.setSize(s>>1,r>>1),this.glows.forEach((o,a)=>o.forEach(l=>l.setSize(Math.max(2,s>>a+1),Math.max(2,r>>a+1))))}lend(t,e,n){let s=t.map(r=>[r,(r.x-e.x)**2+(r.z-e.z)**2]).sort((r,o)=>r[1]-o[1]).slice(0,this.pool.length);this.pool.forEach((r,o)=>{let a=s[o]?.[0];r.intensity=a?n*a.power:0,a&&(r.position.set(a.x,a.y,a.z),r.color.set(a.color||"#ffab55"))})}draw(){let{r:t}=this;if(t.info.reset(),!this.q.post){t.setRenderTarget(null),t.toneMappingExposure=Ua.kExposure.value,t.clear(),t.render(this.scene,this.cam),t.render(this.after,this.cam),this.stats={calls:t.info.render.calls,triangles:t.info.render.triangles};return}this.lens.near.value=this.cam.near,this.lens.far.value=this.cam.far,t.setRenderTarget(this.world),t.clear(),t.render(this.scene,this.cam);let e=(s,r,o)=>{if(o)for(let a in o){let l=s.uniforms[a];l.value?.isVector2?l.value.set(...o[a]):l.value=o[a]}this.quad.material=s,t.setRenderTarget(r),t.render(this.flat,this.eye)};e(this.mShade,this.whole,{px:[1/this.W,1/this.H],reach:this.cam.projectionMatrix.elements[5]*.45}),js.uUnder.value=this.world.texture,js.uDeep.value=this.world.depthTexture,js.uLens.value.set(this.cam.near,this.cam.far,1/this.W,1/this.H),t.setRenderTarget(this.whole),t.render(this.after,this.cam),this.stats={calls:t.info.render.calls,triangles:t.info.render.triangles};let n=this.whole.texture;this.glows.forEach(([s],r)=>{e(this.mBright,s,{tMap:n,px:[1/(this.W>>r),1/(this.H>>r)],first:r?0:1}),n=s.texture}),n=this.glows[4][0].texture;for(let s=3;s>=0;s--)e(this.mGrow,this.glows[s][1],{tMap:this.glows[s][0].texture,tMore:n,px:[1/(this.W>>s+2),1/(this.H>>s+2)]}),n=this.glows[s][1].texture;this.lensBlur.focus.value=this.focus,this.lensBlur.blur.value=this.blur,this.blur>0&&e(this.mBlur,this.soft,{tMap:this.whole.texture,px:[this.H/this.W/this.H,1/this.H].map(s=>s*(this.H/900))}),e(this.mLast,null,{glow:this.bloom})}},js={uUnder:{value:null},uDeep:{value:null},uLens:{value:new ae(1,260,0,0)}},_c="uniform sampler2D uUnder,uDeep; uniform vec4 uLens; float deepAt(vec2 u){ float z=texture2D(uDeep,u).r; return uLens.x*uLens.y/(uLens.y-z*(uLens.y-uLens.x)); }",yc="uniform vec3 uSky,uKey; ",Qs={uSky:{value:new xt},uKey:{value:new xt},uKeyDir:{value:new F(0,1,0)}};function Fa(i){return new De({uniforms:{...Se,...js,...Qs,deepColor:{value:new xt("#0d5560")}},transparent:!0,depthWrite:!1,depthTest:!i.post,vertexShader:"attribute vec4 aFlow; varying vec3 vW; varying vec4 vF,vC; varying float vZ; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vF=aFlow; vec4 m=viewMatrix*w; vZ=-m.z; gl_Position=projectionMatrix*m; vC=gl_Position; }",fragmentShader:`${i.post?_c:""}${yc} uniform vec3 uKeyDir,deepColor,uLampColor; uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform float uTime,uLit;
      varying vec3 vW; varying vec4 vF,vC; varying float vZ;
      vec2 slope(vec2 p){ return (texture2D(uNoise,p*.42).gb-.5)+(texture2D(uNoise,p*1.05+.3).gb-.5)*.7; }
      void main(){
        if(vF.w<.08) discard; float speed=length(vF.xy); vec2 run=vF.xy/max(speed,.001)*min(speed,1.6);
        float a=fract(uTime*.8),b=fract(uTime*.8+.5),k=abs(a*2.-1.); vec2 p=vW.xz+vec2(uTime*.02,-uTime*.03); vec2 s=mix(slope(p-run*a*.7),slope(p-run*b*.7+.37),k)*(.35+.55*min(speed,1.));
        float foam=mix(texture2D(uNoise,(p-run*a*.7)*1.6).a,texture2D(uNoise,(p-run*b*.7)*1.6+.4).a,k);
        vec3 n=normalize(vec3(-s.x,1.,-s.y)),e=normalize(cameraPosition-vW); float fres=.03+.97*pow(1.-max(dot(n,e),0.),5.);
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz+s-uLampBox.xy)/uLampBox.zw).r,2.)*5.*uLit; vec3 h=normalize(uKeyDir+e); vec3 shine=uKey*pow(max(dot(n,h),0.),180.)*2.4+lamp*(.12+fres);
        vec3 mirror=mix(uSky*.7,uSky*1.2,n.y)+shine; vec3 white=uSky*.8+uKey*.22+lamp*.3; float rush=smoothstep(.7,1.8,speed)*smoothstep(.52,.74,foam)*.42;
        ${i.post?`vec2 uv=vC.xy/vC.w*.5+.5; float d=deepAt(uv); if(d<vZ-.02) discard; float way=d-vZ; vec2 bend=uv+s*clamp(way,0.,.5)*.14; float d2=deepAt(bend); if(d2<vZ){ bend=uv; d2=d; } way=d2-vZ;
        vec3 c=texture2D(uUnder,bend).rgb; vec3 pass=exp(-way*vec3(5.2,1.7,1.35)); c=c*pass+deepColor*(uKey*.13+uSky*.55+lamp*.35)*(1.-pass);
        c+=pow(max(0.,1.-abs(texture2D(uNoise,vW.xz*.9+s*.6+uTime*.02).r-.5)*9.),3.)*pass*(uKey*.12+lamp*.10); c=mix(c,mirror,clamp(fres,0.,.85))+shine*.5;
        c=mix(c,white,clamp(rush,0.,.7)); c=mix(texture2D(uUnder,uv).rgb*.82,c,smoothstep(0.,.075,d-vZ)); gl_FragColor=vec4(c,1.);`:`float deep=smoothstep(0.,.3,vF.z); vec3 c=deepColor*(uKey*.2+uSky*.95+lamp*.4)*vec3(.8,1.2,.95); c=mix(c*1.35,c,deep); c=mix(c,mirror*vec3(.92,1.,.94),clamp(fres*.8+.03,0.,.8)); c=mix(c,white,clamp(rush,0.,.7))+shine*.6;
        gl_FragColor=vec4(c,clamp(mix(.5,.86,deep)+fres*.4+rush,0.,.96)*smoothstep(.1,.95,vF.w));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>`}
      }`})}function Tu(i){return new De({uniforms:{...Se,...js,...Qs,uSteam:{value:1}},transparent:!0,depthWrite:!1,depthTest:!i.post,side:i.post?Ae:$e,premultipliedAlpha:!0,blending:nc,blendSrc:ic,blendDst:yr,vertexShader:i.post?"varying vec3 vL,vE,vW; varying vec4 vC; varying float vZ,vSeed; varying mat4 vI; void main(){ mat4 m=modelMatrix*instanceMatrix; vec4 w=m*vec4(position,1.); vL=position; vI=inverse(m); vE=(vI*vec4(cameraPosition,1.)).xyz; vW=m[3].xyz; vSeed=fract(m[3].x*3.7+m[3].z*1.9); vec4 v=viewMatrix*w; vZ=-v.z; gl_Position=projectionMatrix*v; vC=gl_Position; }":"varying vec2 vUv; varying vec3 vW; varying float vSeed; uniform float uTime; void main(){ vUv=uv; vec3 o=instanceMatrix[3].xyz; float k=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz); vSeed=fract(o.x*3.7+o.z*1.9+position.z*3.); vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]); vW=o; vec3 p=o+right*position.x*k*(1.+position.z*2.)+vec3(0.,(position.y+.5)*h,0.); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:i.post?`${_c}${yc} uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uTime,uLit,uSteam; varying vec3 vL,vE,vW; varying vec4 vC; varying float vZ,vSeed; varying mat4 vI;
      float puff(vec3 p){ float h=p.y+.5; vec2 c=vec2(sin(h*5.+uTime*.9+vSeed*40.),cos(h*4.1-uTime*.7+vSeed*30.))*.13*h; float r=length(p.xz-c); float w=mix(.09,.36,h); float body=smoothstep(w,w*.15,r)*smoothstep(0.,.1,h)*(1.-smoothstep(.45,1.,h));
        float a=atan(p.z-c.y,p.x-c.x); float n=texture2D(uNoise,vec2(a*.16+vSeed,h*.55-uTime*.16)).r*.6+texture2D(uNoise,vec2(p.x*.9+vSeed+p.z*.6,h*1.1-uTime*.27)).a*.4; return body*smoothstep(.36,.72,n); }
      void main(){ vec3 d=vL-vE; float far=1.; vec3 inv=1./d,t0=(-.5-vE)*inv,t1=(.5-vE)*inv,mn=min(t0,t1); float a=max(max(mn.x,mn.y),max(mn.z,0.)); float z=deepAt(vC.xy/vC.w*.5+.5); float stop=min(1.,z/vZ); if(stop<=a) discard;
        float st=(stop-a)/${i.steps||1}.,j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00583)))),al=0.; float len=length(d)*0.+vZ*(1.-a); for(int i=0;i<${i.steps||1};i++){ float t=a+(float(i)+j)*st; al+=(1.-al)*(1.-exp(-puff(vE+d*t)*st*vZ*2.6)); }
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw).r,2.)*4.*uLit; vec3 c=uSky*.55+uKey*.2+lamp*.6+vec3(.02); al*=uSteam*.75; gl_FragColor=vec4(c*al,al); }`:`${yc} uniform sampler2D uNoise,uLamp; uniform vec4 uLampBox; uniform vec3 uLampColor; uniform float uTime,uLit,uSteam; varying vec2 vUv; varying vec3 vW; varying float vSeed;
      void main(){ float h=vUv.y; float x=(vUv.x-.5)*2.-sin(h*5.+uTime*.9+vSeed*40.)*.28*h; float w=mix(.22,.85,h); float al=smoothstep(w,0.,abs(x))*smoothstep(0.,.12,h)*(1.-smoothstep(.4,1.,h)); al*=smoothstep(.34,.75,texture2D(uNoise,vec2(x*.12+vSeed,h*.35-uTime*.12)).r*.6+texture2D(uNoise,vec2(x*.3+vSeed*3.,h*.7-uTime*.2)).a*.4)*.6*uSteam;
        vec3 lamp=uLampColor*pow(texture2D(uLamp,(vW.xz-uLampBox.xy)/uLampBox.zw).r,2.)*4.*uLit; gl_FragColor=vec4(uSky*.55+uKey*.2+lamp*.6,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor=vec4(gl_FragColor.rgb*al,al); }`})}function Au(i){if(i.post)return new ii(1,1,1);let t=new Oe,e=[],n=[],s=[];for(let r=0;r<2;r++){let o=r*4;for(let[a,l]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])e.push(a*(r?.7:1),l,r*.2),n.push(a+.5,l+.5);s.push(o,o+1,o+2,o,o+2,o+3)}return t.setAttribute("position",new ye(e,3)),t.setAttribute("uv",new ye(n,2)),t.setIndex(s),t}function Cu(i){return new De({uniforms:{...Se,...js,uBig:{value:i.post?1:1.5}},transparent:!0,depthWrite:!1,depthTest:!i.post,blending:ua,toneMapped:!1,vertexShader:"attribute float iLit; attribute vec3 iTint; varying vec2 vUv; varying float vOn,vZ; varying vec3 vT; varying vec4 vC; uniform float uTime,uLit,uBig; void main(){ vUv=position.xy*2.; vec3 o=instanceMatrix[3].xyz; float k=length(instanceMatrix[0].xyz)*uBig; vOn=iLit*uLit*(.95+.05*sin(uTime*5.+o.x*7.)); vT=iTint; vec4 v=viewMatrix*vec4(o,1.); v.xy+=position.xy*k; vZ=-v.z; v.z+=.18; gl_Position=projectionMatrix*v; vC=gl_Position; }",fragmentShader:`${i.post?_c:""} varying vec2 vUv; varying float vOn,vZ; varying vec3 vT; varying vec4 vC;
      void main(){ float r=length(vUv); if(r>1.||vOn<.01) discard; float g=pow(1.-r,2.4)*${i.post?".34":".5"}+pow(max(0.,1.-r*3.),2.)*.5; ${i.post?"g*=smoothstep(-.35,.25,deepAt(vC.xy/vC.w*.5+.5)-vZ);":""} gl_FragColor=vec4(${i.post?"vT":"sqrt(vT)*.8"}*g*vOn,1.); }`})}function Ru(i,{top:t,middle:e,low:n,sun:s,power:r}){let o=new ts,a=new De({side:Ae,uniforms:{a:{value:new xt(t)},b:{value:new xt(e)},c:{value:new xt(n)},s:{value:new xt(s).multiplyScalar(r)}},vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec3 p; uniform vec3 a,b,c,s; void main(){ vec3 d=normalize(p); vec3 k=mix(b,a,smoothstep(0.,.7,d.y)); k=mix(k,c,smoothstep(.02,-.2,d.y)); float box=smoothstep(.3,.2,abs(d.x+.55))*smoothstep(.32,.2,abs(d.y-.55))*step(0.,d.z); k+=s*box; gl_FragColor=vec4(k,1.); }"});o.add(new pe(new Ai(10,24,16),a));let l=new Ws(i),c=i.toneMapping;i.toneMapping=An;let h=l.fromScene(o,.03).texture;return i.toneMapping=c,l.dispose(),h}var Rt=(i,t=0,e=0)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},wt=(i,t,e)=>i+(t-i)*e,Bt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ne=(i,t,e)=>{let n=Bt((e-i)/(t-i));return n*n*(3-2*n)},rs=i=>()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ii=new F,Pi=new F,Nx=new ke,Fx=new be,kx=new F(1,1,1),Ox=new F,Qt=Math.PI*2,Nt=class i{static detail=1;constructor(){this.P=[],this.N=[],this.U=[],this.C=[],this.M=[],this.X=[],this.I=[],this.m=new Yt,this.nm=new qt,this.stack=[],this.seed=1,this.paint("smooth","#ffffff")}paint(t,e,{metal:n=0,rough:s=-1,glow:r=0,sway:o=0,ao:a=1}={}){if(!(t in ri))throw new Error("No surface called "+t);return this.s={layer:ri[t],color:new xt(e),metal:n,rough:s,glow:r,sway:o,ao:a},this}place(t,e,n,s,{ry:r=0,rx:o=0,rz:a=0,k:l=1,kx:c=l,ky:h=l,kz:d=l}={}){return this.stack.push(this.m.clone()),this.m.multiply(new Yt().compose(Ox.set(t,e,n),Fx.setFromEuler(Nx.set(o,r,a,"YXZ")),kx.clone().set(c,h,d))),this.nm.getNormalMatrix(this.m),s(this),this.m=this.stack.pop(),this.nm.getNormalMatrix(this.m),this}put(t,e,n,s,r,o,a,l,c=1,h=-1,d){let f=this.s,p=d||f.color;return Ii.set(t,e,n).applyMatrix4(this.m),this.P.push(Ii.x,Ii.y,Ii.z),Pi.set(s,r,o).applyMatrix3(this.nm).normalize(),this.N.push(Pi.x,Pi.y,Pi.z),this.U.push(a,l),this.C.push(p.r,p.g,p.b),this.M.push(f.layer,f.metal,f.rough,f.glow),this.X.push(c*f.ao,h<0?f.sway:h),this.P.length/3-1}tri(t,e,n){this.I.push(t,e,n)}box(t,e,n,s,r,o,{bevel:a=Math.min(s,r,o)*.12,ry:l=0,rx:c=0,rz:h=0,ao:d=0,skip:f=""}={}){if(l||c||h)return this.place(t,e,n,b=>b.box(0,0,0,s,r,o,{bevel:a,ao:d,skip:f}),{ry:l,rx:c,rz:h});let p=i.detail<1&&Math.min(s,r,o)<.13?0:Math.min(a,s/2.01,r/2.01,o/2.01),g=s/2,v=o/2,m=this.seed++,u=Rt(m)*3,y=Rt(m,3)*3,_=this.s.layer===ri.plank,x=(b,M,C)=>{if(_){let R=Math.max(...C.map(N=>N[0]))-Math.min(...C.map(N=>N[0])),L=Math.max(...C.map(N=>N[1]))-Math.min(...C.map(N=>N[1]));R>L&&(C=C.map(N=>[N[1],N[0]]))}let D=b.map((R,L)=>this.put(t+R[0],e+R[1],n+R[2],...M,C[L][0]+u,C[L][1]+y,1-d*(1-R[1]/r)));this.tri(D[0],D[1],D[2]),D[3]!==void 0&&this.tri(D[0],D[2],D[3])},w=[["z",[[-g+p,p,v],[g-p,p,v],[g-p,r-p,v],[-g+p,r-p,v]],[0,0,1],b=>[b[0],b[1]]],["Z",[[g-p,p,-v],[-g+p,p,-v],[-g+p,r-p,-v],[g-p,r-p,-v]],[0,0,-1],b=>[-b[0],b[1]]],["x",[[g,p,v-p],[g,p,-v+p],[g,r-p,-v+p],[g,r-p,v-p]],[1,0,0],b=>[-b[2],b[1]]],["X",[[-g,p,-v+p],[-g,p,v-p],[-g,r-p,v-p],[-g,r-p,-v+p]],[-1,0,0],b=>[b[2],b[1]]],["y",[[-g+p,r,v-p],[g-p,r,v-p],[g-p,r,-v+p],[-g+p,r,-v+p]],[0,1,0],b=>[b[0],-b[2]]],["Y",[[-g+p,0,-v+p],[g-p,0,-v+p],[g-p,0,v-p],[-g+p,0,v-p]],[0,-1,0],b=>[b[0],b[2]]]];for(let[b,M,C,D]of w)f.includes(b)||x(M,C,M.map(D));if(p<=0)return this;let S=Math.SQRT1_2,T=1/Math.sqrt(3),P=!f.includes("Y");for(let b of[-1,1])for(let M of[-1,1]){let C=[[b*g,p,M*(v-p)],[b*(g-p),p,M*v],[b*(g-p),r-p,M*v],[b*g,r-p,M*(v-p)]];b*M<0&&C.reverse(),x(C,[b*S,0,M*S],C.map(D=>[D[0]+D[2],D[1]]));for(let D of P?[0,1]:[1]){let R=D?r:0,L=D?r-p:p,N=D?1:-1,z=[[b*g,L,M*(v-p)],[b*(g-p),R,M*(v-p)],[b*(g-p),L,M*v]];b*M*N<0&&z.reverse(),x(z,[b*T,N*T,M*T],z.map($=>[$[0],$[2]]))}}for(let b of P?[0,1]:[1]){let M=b?r:0,C=b?r-p:p,D=b?1:-1;for(let R of[-1,1]){let L=[[-g+p,C,R*v],[g-p,C,R*v],[g-p,M,R*(v-p)],[-g+p,M,R*(v-p)]];R*D<0&&L.reverse(),x(L,[0,D*S,R*S],L.map(N=>[N[0],N[1]+N[2]])),L=[[R*g,C,v-p],[R*g,C,-v+p],[R*(g-p),M,-v+p],[R*(g-p),M,v-p]],R*D<0&&L.reverse(),x(L,[R*S,D*S,0],L.map(N=>[N[2],N[1]+N[0]]))}}return this}turn(t,e,n,s,r=12,{from:o=0,to:a=Qt,hard:l=!1,ribs:c=0,ao:h=0}={}){i.detail<1&&r>6&&(r=r%8===0&&r<17?8:Math.max(6,Math.round(r*i.detail)));let d=[],f=Math.max(...s.map(u=>u[1]))||1,p=0,g=s.map((u,y)=>{let _=s[Math.max(0,y-1)],x=s[Math.min(s.length-1,y+1)],w=x[0]-_[0],S=x[1]-_[1],T=Math.hypot(w,S)||1;return[S/T,-w/T]}),v=(u,y)=>{let[_,x]=s[u],w=[];for(let S=0;S<=r;S++){let T=o+(a-o)*S/r,P=_*(1+c*Math.cos(T*8));w.push(this.put(t+Math.cos(T)*P,e+x,n+Math.sin(T)*P,Math.cos(T)*y[0],y[1],Math.sin(T)*y[0],T*Math.max(_,.08),p,1-h*(1-x/f)))}return w};for(let u=0;u<s.length;u++)u&&(p+=Math.hypot(s[u][0]-s[u-1][0],s[u][1]-s[u-1][1])),l||d.push(v(u,g[u]));let m=(u,y)=>{for(let _=0;_<r;_++)this.tri(u[_],y[_],y[_+1]),this.tri(u[_],y[_+1],u[_+1])};if(l){p=0;for(let u=1;u<s.length;u++){let y=s[u][0]-s[u-1][0],_=s[u][1]-s[u-1][1],x=Math.hypot(y,_)||1,w=[_/x,-y/x],S=v(u-1,w);p+=x,m(S,v(u,w))}}else for(let u=1;u<d.length;u++)m(d[u-1],d[u]);return this}post(t,e,n,s,r,o=8,a=s){return this.turn(t,e,n,[[s,0],[a,r],[0,r]],o,{hard:!0})}plate(t,e,n,s,r=0){let o=this.put(t,e+r,n,0,1,0,0,0),a=s.map(l=>this.put(t+l[0],e+r,n+l[1],0,1,0,l[0],l[1]));for(let l=0;l<s.length;l++)this.tri(o,a[(l+1)%s.length],a[l]);if(r)for(let l=0;l<s.length;l++){let c=s[l],h=s[(l+1)%s.length],d=h[0]-c[0],f=h[1]-c[1],p=Math.hypot(d,f)||1,g=f/p,v=-d/p,m=[this.put(t+c[0],e,n+c[1],g,0,v,0,0),this.put(t+h[0],e,n+h[1],g,0,v,p,0),this.put(t+h[0],e+r,n+h[1],g,0,v,p,r),this.put(t+c[0],e+r,n+c[1],g,0,v,0,r)];this.tri(m[0],m[1],m[2]),this.tri(m[0],m[2],m[3])}return this}floor(t,e,n,s,r=0,o=1,a){let l=Math.max(1,Math.round((n-t)/o)),c=Math.max(1,Math.round((s-e)/o)),h=[],d=a||(()=>r);for(let f=0;f<=c;f++)for(let p=0;p<=l;p++){let g=t+(n-t)*p/l,v=e+(s-e)*f/c,m=.2,u=a?d(g+m,v)-d(g-m,v):0,y=a?d(g,v+m)-d(g,v-m):0,_=Math.hypot(u,2*m,y);h.push(this.put(g,d(g,v),v,-u/_,2*m/_,-y/_,g,v))}for(let f=0;f<c;f++)for(let p=0;p<l;p++){let g=f*(l+1)+p;this.tri(h[g],h[g+l+1],h[g+l+2]),this.tri(h[g],h[g+l+2],h[g+1])}return this}sheet(t,e=8,n=4,{color:s,sway:r,two:o=!0,ao:a}={}){i.detail<1&&(e=Math.max(1,Math.round(e*i.detail)),n=Math.max(1,Math.round(n*i.detail)));let l=new F,c=new F,h=new F,d=.001,f=(g,v,m)=>m.set(...t(g,v)),p=g=>{let v=[],m=[0,0];for(let u=0;u<=n;u++)for(let y=0;y<=e;y++){let _=y/e,x=u/n;f(_,x,l),f(Math.min(1,_+d),x,c),f(Math.max(0,_-d),x,h);let w=c.clone().sub(h),S=w.length()/(Math.min(1,_+d)-Math.max(0,_-d));f(_,Math.min(1,x+d),c),f(_,Math.max(0,x-d),h);let T=c.clone().sub(h),P=T.length()/(Math.min(1,x+d)-Math.max(0,x-d)),b=w.cross(T);b.lengthSq()<1e-14&&b.set(0,1,0),b.normalize().multiplyScalar(g),m=[_*S,x*P],v.push(this.put(l.x+b.x*.004,l.y+b.y*.004,l.z+b.z*.004,b.x,b.y,b.z,m[0],m[1],a?a(_,x,g):1,r?r(_,x):-1,s&&s(_,x)))}for(let u=0;u<n;u++)for(let y=0;y<e;y++){let _=u*(e+1)+y,x=v[_],w=v[_+1],S=v[_+e+2],T=v[_+e+1];g>0?(this.tri(x,w,S),this.tri(x,S,T)):(this.tri(x,S,w),this.tri(x,T,S))}};return p(1),o&&p(-1),this}rope(t,e,n=5,s){i.detail<1&&(n=n>5?5:3);let r=t.map(p=>p.isVector3?p:new F(...p)),o=typeof e=="function"?e:()=>e,a=[],l=0,c=new F(0,1,0),h=new F,d=new F(1,0,0),f=new F;for(let p=0;p<r.length;p++){h.copy(r[Math.min(r.length-1,p+1)]).sub(r[Math.max(0,p-1)]).normalize(),p?d.addScaledVector(h,-d.dot(h)).normalize():d.copy(Math.abs(h.y)>.9?new F(1,0,0):c).cross(h).normalize(),f.copy(h).cross(d),p&&(l+=r[p].distanceTo(r[p-1]));let g=p/(r.length-1),v=o(g),m=[];for(let u=0;u<=n;u++){let y=u/n*Qt,_=Math.cos(y),x=Math.sin(y),w=d.x*_+f.x*x,S=d.y*_+f.y*x,T=d.z*_+f.z*x;m.push(this.put(r[p].x+w*v,r[p].y+S*v,r[p].z+T*v,w,S,T,u/n*v*Qt,l,1,s?s(g):-1))}a.push(m)}for(let p=1;p<a.length;p++)for(let g=0;g<n;g++){let[v,m]=[a[p-1],a[p]];this.tri(v[g],v[g+1],m[g+1]),this.tri(v[g],m[g+1],m[g])}return this}soft(t,e,n,s,{color:r,ao:o,uv:a=1,rough:l}={}){i.detail<1&&(s*=1.3);let c=Math.ceil((n[0]-e[0])/s)+1,h=Math.ceil((n[1]-e[1])/s)+1,d=Math.ceil((n[2]-e[2])/s)+1,f=new Float32Array(c*h*d),p=(y,_,x)=>y+c*(_+h*x),g=new Int32Array(c*h*d).fill(-1);for(let y=0;y<d;y++)for(let _=0;_<h;_++)for(let x=0;x<c;x++)f[p(x,_,y)]=t(e[0]+x*s,e[1]+_*s,e[2]+y*s);let v=s*.3,m=this.s.rough;for(let y=0;y<d-1;y++)for(let _=0;_<h-1;_++)for(let x=0;x<c-1;x++){let w=0,S=0,T=0,P=0,b=0;for(let O=0;O<8;O++)f[p(x+(O&1),_+(O>>1&1),y+(O>>2))]<0&&b++;if(!b||b===8)continue;for(let[O,st]of Bx){let nt=f[p(x+(O&1),_+(O>>1&1),y+(O>>2))],Mt=f[p(x+(st&1),_+(st>>1&1),y+(st>>2))];if(nt<0==Mt<0)continue;let Ft=nt/(nt-Mt);w++,S+=wt(O&1,st&1,Ft),T+=wt(O>>1&1,st>>1&1,Ft),P+=wt(O>>2,st>>2,Ft)}let M=e[0]+(x+S/w)*s,C=e[1]+(_+T/w)*s,D=e[2]+(y+P/w)*s,R=t(M+v,C,D)-t(M-v,C,D),L=t(M,C+v,D)-t(M,C-v,D),N=t(M,C,D+v)-t(M,C,D-v),z=Math.hypot(R,L,N)||1;R/=z,L/=z,N/=z;let $=Math.abs(L)>.6;l&&(this.s.rough=l(M,C,D)),g[p(x,_,y)]=this.put(M,C,D,R,L,N,($?M:Math.abs(R)>Math.abs(N)?D:M)*a,($?D:C)*a,o?o(M,C,D,R,L,N):1,-1,r&&r(M,C,D,R,L,N))}this.s.rough=m;let u=(y,_,x,w,S)=>{y<0||_<0||x<0||w<0||(S?(this.tri(y,_,x),this.tri(y,x,w)):(this.tri(y,x,_),this.tri(y,w,x)))};for(let y=1;y<d-1;y++)for(let _=1;_<h-1;_++)for(let x=1;x<c-1;x++){let w=f[p(x,_,y)]<0;w!==f[p(x+1,_,y)]<0&&u(g[p(x,_-1,y-1)],g[p(x,_,y-1)],g[p(x,_,y)],g[p(x,_-1,y)],w),w!==f[p(x,_+1,y)]<0&&u(g[p(x-1,_,y-1)],g[p(x-1,_,y)],g[p(x,_,y)],g[p(x,_,y-1)],w),w!==f[p(x,_,y+1)]<0&&u(g[p(x-1,_-1,y)],g[p(x,_-1,y)],g[p(x,_,y)],g[p(x-1,_,y)],w)}return this}add(t,e=0,n=0,s=0,r={}){return this.place(e,n,s,()=>{let o=this.P.length/3,a=t.P.length/3,l=this.nm;for(let h=0;h<a;h++)Ii.set(t.P[h*3],t.P[h*3+1],t.P[h*3+2]).applyMatrix4(this.m),this.P.push(Ii.x,Ii.y,Ii.z),Pi.set(t.N[h*3],t.N[h*3+1],t.N[h*3+2]).applyMatrix3(l).normalize(),this.N.push(Pi.x,Pi.y,Pi.z);let c=r.tint?new xt(r.tint):null;for(let h=0;h<a;h++)this.U.push(t.U[h*2]+(r.shift||0),t.U[h*2+1]),this.C.push(t.C[h*3]*(c?c.r:1),t.C[h*3+1]*(c?c.g:1),t.C[h*3+2]*(c?c.b:1)),this.M.push(t.M[h*4],t.M[h*4+1],t.M[h*4+2],t.M[h*4+3]),this.X.push(t.X[h*2],t.X[h*2+1]);for(let h of t.I)this.I.push(h+o)},r)}get triangles(){return this.I.length/3}geometry(){let t=new Oe;return t.setAttribute("position",new ye(this.P,3)),t.setAttribute("normal",new ye(this.N,3)),t.setAttribute("uv",new ye(this.U,2)),t.setAttribute("color",new ye(this.C,3)),t.setAttribute("aM",new ye(this.M,4)),t.setAttribute("aX",new ye(this.X,2)),t.setIndex(this.I),t.computeBoundingSphere(),t.computeBoundingBox(),t}},Bx=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],Iu=(i,t,e,n)=>Math.hypot(i,t,e)-n,oi=(i,t,e,n,s,r)=>{let o=Math.hypot(i/n,t/s,e/r);return(o-1)*Math.min(n,s,r)*(o<1?1:.85)},tr=(i,t,e,n,s,r,o=r)=>{let a=i-n[0],l=t-n[1],c=e-n[2],h=s[0]-n[0],d=s[1]-n[1],f=s[2]-n[2],p=Bt((a*h+l*d+c*f)/(h*h+d*d+f*f));return Math.hypot(a-h*p,l-d*p,c-f*p)-wt(r,o,p)},Er=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},Li=(i,t=i*.72,e=8,n=0)=>Array.from({length:e*2},(s,r)=>{let o=n+r/(e*2)*Qt,a=r%2?t:i;return[Math.cos(o)*a,Math.sin(o)*a]});var Mc=(i,t,e,n,s=1)=>{let r=new Nt;r.paint("skin","#ffffff");for(let o=0;o<i;o++){let a=o*2.4+s,l=.02+Rt(o,s)*.035,c=Math.cos(a),h=Math.sin(a),d=t*(.7+Rt(o,3)*.5),f=n*(.5+Rt(o,5)),p=[[c*l-h*e,0,h*l+c*e,0],[c*l+h*e,0,h*l-c*e,0],[c*(l+f),d,h*(l+f),1]].map(([g,v,m,u])=>r.put(g,v,m,c*.3,1,h*.3,g,v,.55+.45*u,u*.55));r.tri(p[0],p[1],p[2]),r.tri(p[0],p[2],p[1])}return r.geometry()},zx=()=>{let i=new Nt;i.paint("skin","#ffffff");let t=i.put(0,.028,0,0,1,0,0,0),e=6,n=Array.from({length:e},(s,r)=>{let o=r/e*6.283,a=.055*(.7+Rt(r,2)*.6);return i.put(Math.cos(o)*a,0,Math.sin(o)*a,Math.cos(o)*.8,.6,Math.sin(o)*.8,Math.cos(o)*.1,Math.sin(o)*.1,.6)});for(let s=0;s<e;s++)i.tri(t,n[(s+1)%e],n[s]);return i.geometry()},Hx=()=>{let i=new Nt;i.paint("smooth","#ffffff");let t=[[-.026,.008,0],[0,.003,-.018],[.03,.012,0],[0,.003,.018]].map(e=>i.put(...e,0,1,0,e[0],e[2]));return i.tri(t[0],t[2],t[1]),i.tri(t[0],t[3],t[2]),i.geometry()},Tr={grass:()=>Mc(3,.2,.012,.09),wheat:()=>Mc(4,.46,.012,.11,2),straw:()=>Mc(3,.012,.004,.13,4),moss:zx,petal:Hx};function ka(i,t,e,{patch:n=10,shadows:s=!1}={}){let r=new Ke,o=ai({simple:!0},{bump:!1,detail:!1}),a=new Yt,l=new be,c=new F(0,1,0),h=new xt,d=0;for(let{kind:f,count:p,spot:g}of i){let v=new Map,m=Math.round(p*t),u=0;for(let _=0;u<m&&_<m*40;_++){let x=g(e);if(!x)continue;let w=Math.floor(x[0]/n)+","+Math.floor(x[2]/n);(v.get(w)||v.set(w,[]).get(w)).push(x),u++}let y=Tr[f]();d+=u;for(let _ of v.values()){let x=y.clone();x.setAttribute("iLit",new Cn(new Float32Array(_.length).fill(1),1));let w=new Ti(x,o,_.length);w.receiveShadow=!0,w.castShadow=s,_.forEach(([S,T,P,b,M],C)=>{a.compose(new F(S,T,P),l.setFromAxisAngle(c,e()*6.283),new F(b,b*(.8+e()*.4),b)),w.setMatrixAt(C,a),w.setColorAt(C,h.set(M).multiplyScalar(.8+e()*.4))}),w.computeBoundingSphere(),r.add(w)}}return r.userData.total=d,r}function Pu(){let i={top:{value:new xt},low:{value:new xt},sun:{value:new xt},dir:{value:new F(-1,.3,.3)},night:{value:0},t:{value:0},tN:{value:null}},t=new pe(new Ai(230,40,24),new De({side:Ae,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 p; void main(){ p=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 p; uniform vec3 top,low,sun,dir; uniform float night,t; uniform sampler2D tN;
      void main(){ vec3 d=normalize(p); float h=max(d.y,0.); vec3 c=mix(low,top,pow(smoothstep(0.,.75,h),.55)); float s=max(dot(d,normalize(dir)),0.); c+=sun*(pow(s,6.)*.28+pow(s,48.)*.5)*(1.-night*.9);
        vec2 q=d.xz/(d.y+.22); float cl=smoothstep(.5,.78,texture2D(tN,q*.055+t*.0009).r*.65+texture2D(tN,q*.17-t*.0014).a*.35)*smoothstep(.02,.25,d.y); c=mix(c,mix(low*1.12+sun*.12,top*1.25,night),cl*.5);
        vec2 g=vec2(atan(d.z,d.x)*42.,d.y*66.),i=floor(g),f=fract(g)-.5; float r=fract(sin(dot(i,vec2(12.9898,78.233)))*43758.5453); vec2 o=vec2(fract(r*17.),fract(r*41.))-.5; c+=vec3(.85,.93,1.)*smoothstep(.09,0.,length(f-o*.7))*step(.82,r)*night*smoothstep(.05,.3,d.y)*(.7+.3*sin(t*2.+r*60.))*1.3;
        vec3 mo=normalize(vec3(-.35,.42,-.84)); float a=length(d-mo),b=length(d-normalize(mo+vec3(.022,.012,.0))); c+=vec3(1.5,1.4,1.1)*smoothstep(.043,.04,a)*smoothstep(.036,.04,b)*smoothstep(.35,.8,night)+vec3(.25,.24,.18)*exp(-a*14.)*night;
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return t.frustumCulled=!1,t.renderOrder=-5,t.userData=i,t}var Oa={morning:{key:"#ffe2b4",power:3.3,dir:[-.62,.66,.42],fill:"#c4dcd8",under:"#7d7d58",soft:.72,top:"#4a93a6",low:"#f0e3bf",sun:"#ffe6b4",env:.52,light:1.06,lit:.1,glow:.1,fog:"#d9dcc0",from:60,to:190,at:[-1,.42,-.42],night:0},gold:{key:"#ffcc85",power:3.7,dir:[-.7,.5,.44],fill:"#bcd0c8",under:"#8a7048",soft:.58,top:"#3f8593",low:"#f2d49c",sun:"#ffcf86",env:.48,light:1.06,lit:.25,glow:.2,fog:"#dcc794",from:55,to:185,at:[-.95,.2,-.6],night:0},sunset:{key:"#ff9f52",power:2.7,dir:[-.8,.36,.42],fill:"#94b4b4",under:"#75603f",soft:.8,top:"#24606f",low:"#f0ae66",sun:"#ffb566",env:.5,light:1.24,lit:.62,glow:.6,fog:"#c99a6a",from:48,to:175,at:[-.8,.05,-.75],night:.12},night:{key:"#9ac0dc",power:1.25,dir:[-.5,.7,.48],fill:"#5f98a8",under:"#3a4a42",soft:.86,top:"#0a2431",low:"#1f4f5c",sun:"#7fa8b8",env:.55,light:1.42,lit:1,glow:1,fog:"#1b414b",from:42,to:165,at:[-.8,-.05,-.75],night:1}},bc=["morning","gold","sunset","night"],on=(i,t,e)=>new F(i,t,e),Av=on(0,1,0),Ba=class{constructor(t,e){this.stage=new Na(t,e),this.q=this.stage.q;let{scene:n,after:s,r}=this.stage;this.rich=this.q.name!=="low",Nt.detail=this.rich?1:.55,Se.uHot.value=this.q.post?1:.42,this.mat=ai({},{detail:this.q.name==="high"}),this.sky=Pu(),this.sky.userData.tN.value=Se.uNoise.value,n.add(this.sky),n.fog=new ba("#d9dcc0",60,190),this.shine=Object.fromEntries(Object.entries(Oa).map(([l,c])=>[l,Ru(r,{top:new xt(c.top).lerp(new xt("#d8c8a4"),.45),middle:c.low,low:c.under,sun:c.key,power:c.power*1.1})]));let o=(l,c,h,d)=>{let f=new Ti(l,c,h);return f.count=0,f.frustumCulled=!1,f.renderOrder=d,s.add(f),f};this.steam=o(Au(this.q),Tu(this.q),24,3);let a=new Ei(1,1);a.setAttribute("iLit",new Cn(new Float32Array(260).fill(1),1)),a.setAttribute("iTint",new Cn(new Float32Array(780),3)),this.glow=o(a,Cu(this.q),260,4),this.bitsMesh=In(Tr.petal(),ai({simple:!0,side:$e},{bump:!1,detail:!1}),150),this.bitsMesh.setColorAt(0,new xt("#fff")),n.add(this.bitsMesh),this.bits=[],this.rnd=rs(9),this.view={x:0,y:0,z:0,a:0,p:.8,d:20},this.want={...this.view},this.ray=new Ia,this.time=0,this.place=null,this.lamps=[],this.mist=[],this.setSky("morning","morning",0)}setSky(t,e,n){let s=this.stage,r=Oa[t],o=Oa[e],a=d=>new xt(r[d]).lerp(new xt(o[d]),n),l=d=>wt(r[d],o[d],n),c=l("glow");this.now=[t,e,n],s.key.color.copy(a("key")),s.key.intensity=l("power"),this.dir=on(...r.dir).lerp(on(...o.dir),n).normalize(),s.fill.color.copy(a("fill")),s.fill.groundColor.copy(a("under")),s.fill.intensity=l("soft")*1.15,s.scene.environment=this.shine[n<.5?t:e],s.scene.environmentIntensity=l("env")*(t===e?1:.72+.56*Math.abs(n-.5));let h=this.sky.userData;h.top.value.copy(a("top")),h.low.value.copy(a("low")),h.sun.value.copy(a("sun")),h.dir.value.set(...r.at).lerp(on(...o.at),n),h.night.value=l("night"),this.dark=l("night"),s.scene.fog.color.copy(a("fog")),s.scene.fog.near=l("from"),s.scene.fog.far=l("to"),Ua.kExposure.value=l("light")*.94*(this.q.post?1:1-.1*c),Se.uLit.value=l("lit"),Se.uGlow.value=c,Qs.uSky.value.copy(a("fill")).multiplyScalar(l("soft")*1.1),Qs.uKey.value.copy(a("key")).multiplyScalar(l("power")*.7),Qs.uKeyDir.value.copy(this.dir),s.bloom=wt(.6,1.05,c),this.shade()}setHour(t){if(t=Bt(t,0,3),this.hour!==void 0&&Math.abs(t-this.hour)<.004)return;let e=Math.min(2,Math.floor(t));this.setSky(bc[e],bc[e+1],t-e),this.hour=t}shade(){this.stage.r.shadowMap.needsUpdate=!0}show(t){this.place&&(this.place.group.visible=!1,this.place.after.visible=!1),this.place=t,t.group.visible=t.after.visible=!0,this.bits=[],this.keyAt=null,Se.uLamp.value=t.field.map,Se.uOil.value=t.field.oilMap,Se.uLampBox.value.set(t.field.x,t.field.z,t.field.w,t.field.d),Se.uSteps.value.set(...t.steps||[0,1,0,0]);let e=this.stage.key.shadow.camera,n=t.reach;e.left=-n,e.right=n,e.top=n*.9,e.bottom=-n*.9,e.updateProjectionMatrix(),this.light(),this.shade()}light(){let t=this.place,e=new Yt,n=new be,s=this.glow;this.lamps=t.lamps,this.mist=t.mist,t.field.light(t.lamps),t.field.shine(t.wet||[]),t.lamps.slice(0,260).forEach((r,o)=>{s.setMatrixAt(o,e.compose(on(r.x,r.y,r.z),n,on(1,1,1).multiplyScalar((r.size||1.25)*Math.sqrt(r.power)))),s.geometry.attributes.iTint.setXYZ(o,1,.62,.26),s.geometry.attributes.iLit.setX(o,r.glow??1)}),s.count=Math.min(260,t.lamps.length),s.instanceMatrix.needsUpdate=!0,s.geometry.attributes.iTint.needsUpdate=s.geometry.attributes.iLit.needsUpdate=!0}burst(t,e,n,s,r,{up:o=1.6,out:a=1.1,size:l=1,fall:c=2.4,long:h=1.5,wide:d=.2}={}){let f=this.rnd;for(let p=0;p<r&&this.bits.length<150;p++){let g=f()*6.283,v=a*(.3+f()*.7);this.bits.push({x:t+(f()-.5)*d*2,y:e+(f()-.5)*d,z:n+(f()-.5)*d*2,vx:Math.cos(g)*v,vy:o*(.5+f()*.8),vz:Math.sin(g)*v,t:0,long:h*(.6+f()*.7),size:l*(.7+f()*.7),spin:f()*6,fall:c,low:e-3,color:new xt(s[f()*s.length|0])})}}fly(t){let e=this.bitsMesh,n=new Yt,s=new be,r=new ke;this.bits=this.bits.filter(o=>(o.t+=t)<o.long),this.bits.forEach((o,a)=>{o.vy-=o.fall*t;let l=Math.exp(-t*1.4);o.vx*=l,o.vz*=l,o.vy=Math.max(o.vy,-o.fall*.6),o.x+=o.vx*t+Math.sin(o.t*5+o.spin)*.2*t,o.y=Math.max(o.low,o.y+o.vy*t),o.z+=o.vz*t,e.setMatrixAt(a,n.compose(on(o.x,o.y,o.z),s.setFromEuler(r.set(o.spin+o.t*3,o.spin*2+o.t*2,o.t*4)),on(1,1,1).multiplyScalar(o.size*2.2*ne(0,.12,o.t)*ne(o.long,o.long*.7,o.t)))),e.setColorAt(a,o.color)}),e.count=this.bits.length,e.count&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0)}lift(t){this.up=t;let{cam:e,w:n,h:s}=this.stage;t?e.setViewOffset(n,s,0,t,n,s):e.clearViewOffset()}resize(t,e){this.stage.size(t,e,this.ratio),this.tall=t<e,this.stage.cam.fov=t<e?46:t/e<1.3?36:30,this.lift(this.up||0),this.stage.cam.updateProjectionMatrix()}far(t,e){let n=Math.tan(this.stage.cam.fov*Math.PI/360),s=this.stage.w/this.stage.h;return Math.max(t/(n*s),e/n)}aim(t,e){return this.ray.setFromCamera(new jt(t*2-1,1-e*2),this.stage.cam),this.ray.ray}pick(t,e,n){let s=this.aim(t,e),r=n(0,0),o=0,a=0;for(let l=0;l<6;l++){let c=(r-s.origin.y)/s.direction.y;if(!(c>0))return null;o=s.origin.x+s.direction.x*c,a=s.origin.z+s.direction.z*c,r=wt(r,n(o,a),.8)}return[o,a]}screen(t,e,n){let s=on(t,e,n).project(this.stage.cam);return[(s.x+1)/2,(1-s.y)/2,s.z]}look(t,e,n,s,r,o){let a=this.stage.cam;a.position.set(t,e,n),a.lookAt(s,r,o),this.center=on(s,r,o),this.stage.focus=Math.hypot(t-s,e-r,n-o)}frame(t){this.time+=t,Se.uTime.value=this.time,this.sky.userData.t.value=this.time;let e=this.stage,n=this.view,s=this.want;if(this.path)this.path(t);else{let h=1-Math.exp(-t*(this.speed||5));for(let p in n)n[p]+=((s[p]??n[p])-n[p])*h;let d=Math.cos(n.p),f=Math.sin(n.p)*n.d;this.look(n.x+Math.sin(n.a)*f,n.y+d*n.d,n.z+Math.cos(n.a)*f,n.x,n.y,n.z)}this.sky.position.copy(e.cam.position);let r=this.center,o=this.place.sun?on(...this.place.sun(r)):on(0,0,0);(!this.keyAt||this.keyAt.distanceTo(o)>.1||this.keyDir.distanceTo(this.dir)>.002)&&(this.keyAt=o,this.keyDir=this.dir,e.key.target.position.copy(o),e.key.target.updateMatrixWorld(),this.shade()),e.key.position.copy(o).addScaledVector(this.dir,42),e.lend(this.lamps.filter(h=>!h.soft),r,Se.uLit.value*4.4);let a=new Yt,l=new be,c=this.mist.map(h=>[h,(h[0]-r.x)**2+(h[2]-r.z)**2]).sort((h,d)=>h[1]-d[1]).slice(0,this.q.steam);c.sort((h,d)=>h[0][2]-d[0][2]).forEach(([h],d)=>this.steam.setMatrixAt(d,a.compose(on(h[0],h[1]+h[4]/2,h[2]),l,on(h[3],h[4],h[3])))),this.steam.count=c.length,this.steam.instanceMatrix.needsUpdate=!0,this.fly(t),e.draw()}};var Kt={sand:"#bda484",lime:"#d6c6a8",timber:"#7a4d2a",dark:"#4c2f1b",pale:"#b0834f",brass:"#d6a24a",emerald:"#1d7f5d",teal:"#1b6470",blue:"#274f7d",brick:"#a24a2f",cream:"#f0e2c2",gold:"#dd9a2c",red:"#a8352a",clay:"#b26a42",leaf:"#4d7a35",olive:"#74834e",glass:"#ffcf85",soil:"#4a3120",rope:"#a98a58",iron:"#33302c"},za=Kt,li=()=>Nt.detail<1,Ue=i=>new Nt().paint("smooth",i).s.color,yn=(i,t,e,n,s=1,{hang:r=!0,glass:o=za.glass,lit:a=5}={})=>i.place(t,e,n,()=>{i.paint("brass",za.brass,{metal:1}),i.turn(0,0,0,li()?[[.13,0],[.13,.04],[.1,.055]]:[[.05,0],[.13,.01],[.13,.04],[.105,.055]],8,{hard:!0}),i.turn(0,.3,0,li()?[[.115,0],[.145,.02],[.085,.1],[.02,.17],[0,.215]]:[[.115,0],[.145,.012],[.14,.03],[.085,.1],[.035,.15],[.02,.17],[.03,.19],[0,.215]],8,{hard:!0});for(let l=0;l<8;l+=li()?2:1){let c=l/8*Qt+Qt/16;i.box(Math.cos(c)*.108,.045,Math.sin(c)*.108,.014,.265,.014,{bevel:0,ry:-c,skip:"yY"})}if(!li())for(let l of[.12,.225])i.turn(0,l,0,[[.112,0],[.112,.012]],8,{hard:!0});r&&!li()&&i.rope([[0,.5,0],[.028,.53,0],[0,.56,0],[-.028,.53,0],[0,.5,0]],.007,4),i.paint("smooth",o,{glow:a,rough:.3}).turn(0,.05,0,li()?[[.095,0],[.095,.25]]:[[.092,0],[.098,.125],[.092,.25]],8,{hard:!0})},{k:s}),Ha=(i,t,e,n=1,s=za.clay)=>{i.paint("plaster",s,{rough:.8}).turn(t,0,e,[[.13,0],[.2,.02],[.235,.16],[.225,.29],[.25,.31],[.25,.36],[.215,.37],[.2,.31]].map(([r,o])=>[r*n,o*n]),14),i.paint("earth",za.soil).turn(t,0,e,[[.21*n,.315*n],[0,.33*n]],12)},as=(i,t,e,n,s,r,o,a,{size:l=.12,core:c=.66,seed:h=1,sway:d=.7,fruit:f,shade:p=.55}={})=>{o=Math.round(o*1.7),Nt.detail<1&&(o=Math.round(o*.3),l*=1.6);let g=Ue(a),v=g.clone().multiplyScalar(p),m=g.clone();i.paint("skin",a,{sway:d*.6,ao:.6,rough:.95}).soft((u,y,_)=>oi(u-t,y-e,_-n,s*c,r*c,s*c)+s*.12*Math.sin(u*9+h)*Math.sin(y*8)*Math.sin(_*9),[t-s,e-r,n-s],[t+s,e+r,n+s],s*.3,{color:()=>v}),i.paint("skin",a,{sway:d,rough:.62});for(let u=0;u<o;u++){let y=1-2*(u+.5)/o,_=u*2.39996+h,x=Math.sqrt(1-y*y),w=.7+Rt(u,h)*.4,S=Math.cos(_)*x,T=Math.sin(_)*x,P=t+S*s*w,b=e+y*r*w,M=n+T*s*w,C=l*(.7+Rt(u,4)*.6),D=Rt(u,9)*Qt;m.copy(g).multiplyScalar((.5+.34*(y*.5+.5)+Rt(u,2)*.34)*ne(.55,1.05,w+.12));let R=Math.cos(D)*.8,L=.35+Rt(u,6)*.5,N=Math.sin(D)*.8,z=m,$=.62+.38*ne(-.6,.6,y),O=[[0,0],[-.32,.45],[0,1],[.32,.45]].map(([st,nt])=>i.put(P+(R*nt+-N*st)*C,b+(L*nt-.12*Math.abs(st))*C,M+(N*nt+R*st)*C,S+R*.3,y+.45,T+N*.3,st,nt,$,-1,z));if(i.tri(O[0],O[1],O[2]),i.tri(O[0],O[2],O[3]),i.tri(O[0],O[2],O[1]),i.tri(O[0],O[3],O[2]),f&&u%f.every===0){if(i.paint("skin",f.color,{sway:d*.6,rough:.45}),f.rose){let st=Ue(f.color);for(let nt=0;nt<3;nt++)i.s.color=st.clone().multiplyScalar(.7+nt*.3),i.place(P,b+nt*f.r*.22,M,()=>i.turn(0,0,0,[[f.r*.3,0],[f.r*(1.05-nt*.28),f.r*.55],[f.r*(.75-nt*.24),f.r*.42],[0,f.r*.3]],7),{rx:T*.6,rz:-S*.6,ry:nt})}else i.turn(P,b-.03,M,[[0,-f.r],[f.r*.8,-f.r*.6],[f.r,0],[f.r*.75,f.r*.65],[0,f.r]],6);i.paint("skin",a,{sway:d,rough:.62})}}},Va=(i,t=3.1,e=.22,n=1,s=15)=>{let r=h=>e*h*h;i.paint("plank","#8a6a44");let o=Math.round(t*(li()?3:5.2));for(let h=0;h<o;h++){let d=h/o,f=wt(.125,.085,d);i.turn(r(d),d*t,0,[[f*.86,0],[f*1.16,t/o*.8],[f*.9,t/o]],9,{ao:.25})}let a=r(1),l=Ue("#5a7d34"),c=Ue("#8b9a4a");i.paint("skin","#5a7d34",{rough:.6});for(let h=0;h<s;h++){let d=h*2.4+n,f=.75-h/s*1.15,p=1.25+Rt(h,n)*.35,g=Math.cos(d),v=Math.sin(d),m=u=>{let y=u*p;return[a+g*y*(1-.12*u),t+f*y-.62*y*y*.85,v*y*(1-.12*u)]};i.paint("skin","#7f8a45",{sway:.6}).rope([0,.25,.5,.75,1].map(m),u=>.018*(1-u*.8),3,u=>u*1.1),i.paint("skin","#5a7d34",{rough:.55});for(let u=1;u<13;u+=Nt.detail<1?2:1)for(let y of[-1,1]){let _=.12+u/13*.88,x=m(_),w=m(Math.min(1.05,_+.05)),S=.36*Math.sin(Math.min(1,_*1.3+.15)*2.6)+.06,T=w[0]-x[0],P=w[1]-x[1],b=w[2]-x[2],M=Math.hypot(T,P,b),C=-v*y,D=g*y,R=x[0]+(C*.8+T/M*.7)*S,L=x[1]+(-.32+P/M*.7)*S,N=x[2]+(D*.8+b/M*.7)*S,z=l.clone().lerp(c,Rt(h,u)*.6).multiplyScalar(.75+.4*Rt(u,h)),$=Nt.detail<1?.045:.026,O=[[x[0]-T/M*$,x[1],x[2]-b/M*$],[x[0]+T/M*$,x[1]+.006,x[2]+b/M*$],[R,L,N]].map((st,nt)=>i.put(...st,C*.3,1,D*.3,nt*.1,nt>1?S:0,.75+.25*_,_*(nt>1?1.5:1.1),z));i.tri(O[0],O[1],O[2]),i.tri(O[0],O[2],O[1])}}i.paint("skin","#a5561c",{sway:.2,rough:.4});for(let h=0;h<3;h++){let d=h*2.1+n;for(let f=0;f<14;f+=li()?3:1)i.turn(a+Math.cos(d)*(.16+Rt(f,h)*.09),t-.16-f/14*.34,Math.sin(d)*(.16+Rt(h,f)*.09),[[0,-.032],[li()?.034:.02,0],[0,.03]],5)}};var kn=()=>Nt.detail<1;function Lu(i,t,e,n,s,r){let o=Ue("#9a8b74"),a=Ue("#6c8038"),l=Ue("#6c5f4c"),c=s*.82;i.paint("plaster","#a3937a",{rough:.9}).soft((h,d,f)=>{let p=Math.atan2(f-n,h-t);return oi(h-t,d-e-c*.18,f-n,s*(.96+.07*Math.sin(p*3+r)),c*(.8+.12*Math.sin(h*3.1+r)),s*(.94+.07*Math.cos(p*2+r*2)))+s*(.075*Math.sin(h*4.3/s+r)*Math.sin(d*4/s+r*2)*Math.sin(f*4.6/s+r)+.05*Math.abs(Math.sin(h*2.6/s+f*1.9/s+r*3)))},[t-s*1.15,e-.1,n-s*1.15],[t+s*1.15,e+c*1.25,n+s*1.15],Math.max(.075,s*.125),{uv:.8,color:(h,d,f,p,g)=>{let v=ne(.62,.95,g+.25*Math.sin(h*5+f*6+r));return o.clone().lerp(l,ne(.25,0,d-e)).lerp(a,v*.8)},ao:(h,d)=>wt(.55,1,ne(0,.3,d-e))})}function Ar(i,t,e,n,s,r,o,a=.36){let l=Math.hypot(n-t,s-e),c=Math.max(1,Math.round(l/.62));i.place((t+n)/2,r,(e+s)/2,()=>{i.paint("cutstone","#b9a27c").box(0,0,0,l+.04,o,a,{bevel:.025,ao:.4,skip:"Y"}),i.paint("cutstone","#cbb88f");for(let h=0;h<c;h++)i.box(-l/2+(h+.5)*l/c,o,0,l/c-.03,.085,a+.1,{bevel:.03})},{ry:-Math.atan2(s-e,n-t)})}function Du(i,t,e,n,s,r){i.paint("cutstone","#c6b28c");let o=kn()?12:18;for(let a=0;a<o;a++){let l=a/o*Qt;i.box(t+Math.cos(l)*(s+.06),e-.13,n+Math.sin(l)*(s+.06),Qt*(s+.1)/o-.012,.15,.17,{ry:Math.PI/2-l,bevel:.025})}i.place(t,e,n,()=>{i.paint("cutstone","#bda882").box(0,-.1,-s-.42,1.25,1.2,.42,{bevel:.04,ao:.3}),i.paint("plaster",Kt.lime).box(0,1.1,-s-.42,1.42,.1,.54,{bevel:.025}),i.paint("smooth",Kt.teal,{rough:.3}),i.place(0,.62,-s-.195,()=>i.plate(0,0,0,Li(.3,.215,8),.02),{rx:Math.PI/2}),i.paint("smooth",Kt.gold,{rough:.3}),i.place(0,.62,-s-.175,()=>i.plate(0,0,0,Li(.17,.12,8,.39),.015),{rx:Math.PI/2}),i.paint("brass",Kt.brass,{metal:1}).rope([[0,.5,-s-.2],[0,.52,-s-.04],[0,.47,-s+.1]],a=>.06-a*.012,8),i.paint("plaster",Kt.lime);for(let a of[-1,1])i.turn(a*.56,1.2,-s-.42,[[.1,0],[.12,.05],[.05,.12],[.09,.2],[0,.31]],8)},{ry:r})}function Cr(i,t,e,n,s){let r=Math.round(s*19);i.paint("cutstone","#bfa87f");for(let o=0;o<r;o++){let a=o/r*Qt+Rt(o)*.08,l=.85+Rt(o,4)*.3;i.box(t+Math.cos(a)*(s+.1),e-.08,n+Math.sin(a)*(s+.1),Qt*s/r*.9*l,.12+Rt(o,2)*.045,.16,{ry:Math.PI/2-a+(Rt(o,7)-.5)*.2,bevel:.035})}}function Uu(i,t,e,n,s){i.place(t,e,n,()=>{i.paint("cutstone","#b39c76");for(let r of[-1,1])i.box(r*.5,-.4,-.38,.3,.72,.42,{bevel:.03});for(let r=0;r<7;r++){let o=Math.PI*((r+.5)/7);i.place(Math.cos(o)*.46,.27+Math.sin(o)*.36,-.38,()=>i.box(0,-.11,0,.22,.22,.44,{bevel:.02}),{rz:o-Math.PI/2})}i.paint("smooth","#0b1c20",{rough:1}).box(0,-.4,-.52,.78,.98,.05,{bevel:0}),i.paint("earth","#77603f").soft((r,o,a)=>oi(r,o+.12,a+.92,1,.74,.62),[-1,-.05,-1.5],[1,.66,-.42],.17),i.paint("smooth",Kt.gold,{rough:.3}),i.place(0,.63,-.15,()=>i.plate(0,0,0,Li(.085,.055,8),.02),{rx:Math.PI/2})},{ry:s})}function Nu(){let i=new Nt;i.paint("plank","#8a5a30");for(let t=0;t<4;t++)i.box(0,0,-.33+t*.22,.08,.92,.21,{bevel:.012});i.paint("plank",Kt.dark);for(let t of[.2,.66])i.box(0,t,0,.13,.08,.9,{bevel:.012});return i.paint("brass",Kt.brass,{metal:1}).rope(Array.from({length:11},(t,e)=>{let n=e/10*Qt;return[0,1.07+Math.cos(n)*.13,Math.sin(n)*.13]}),.026,6),i}function Fu(i,t,e,n){i.paint("cutstone","#c6b28c");for(let s of[-1,1])i.box(t,e-.3,n+s*.62,.52,1.42,.26,{bevel:.035}),i.paint("plaster",Kt.lime).box(t,e+1.12,n+s*.62,.62,.09,.36,{bevel:.025}),i.paint("cutstone","#c6b28c");i.paint("plank",Kt.dark).box(t,e+1,n,.12,.1,1.2,{bevel:.02})}function ku(i=.95){let t=new Nt,e=kn()?8:12;t.paint("plank","#7a4d2a");for(let n of[-.17,.17])for(let s=0;s<e;s++){let r=s/e*Qt,o=(s+1)/e*Qt,a=[Math.cos(r)*i,Math.sin(r)*i],l=[Math.cos(o)*i,Math.sin(o)*i],c=Math.hypot(l[0]-a[0],l[1]-a[1]);t.place((a[0]+l[0])/2,(a[1]+l[1])/2,n,()=>t.box(0,-.045,0,c+.03,.09,.05,{bevel:.01}),{rz:Math.atan2(l[1]-a[1],l[0]-a[0])}),s%2===0&&t.place(0,0,n,()=>t.box(0,0,0,.06,i,.045,{bevel:.01}),{rz:r-Math.PI/2})}t.paint("plaster",Kt.clay,{rough:.8});for(let n=0;n<e;n++){let s=n/e*Qt;t.place(Math.cos(s)*i,Math.sin(s)*i,0,()=>t.turn(0,-.1,0,[[.05,0],[.085,.04],[.09,.11],[.055,.16],[.075,.2]],8),{rz:s})}return t.paint("plank",Kt.dark),t.place(0,0,-.3,()=>t.post(0,0,0,.07,.6,8),{rx:Math.PI/2}),t}function Ou(i,t,e,n,s=.95){i.paint("plank",Kt.dark);for(let r of[-.42,.42]){for(let o of[-1,1])i.rope([[t+o*.52,e-.35,n+r],[t,e+s*.86+.12,n+r]],.055,6);i.box(t,e+s*.86-.02,n+r,.24,.14,.13,{bevel:.02})}}function Bu(i,t,e,n){let s=Math.hypot(e[0]-t[0],e[2]-t[2]),r=-Math.atan2(e[2]-t[2],e[0]-t[0]),o=Math.atan2(e[1]-t[1],s);i.place(t[0],t[1],t[2],()=>i.place(0,0,0,()=>{i.paint("plank","#8a5a30").box(s/2,-.05,0,s,.05,.3,{bevel:.01});for(let a of[-1,1])i.box(s/2,-.04,a*.16,s,.15,.045,{bevel:.01})},{rz:o}),{ry:r}),i.paint("plank",Kt.dark);for(let a of[.32,.82]){let l=wt(t[0],e[0],a),c=wt(t[1],e[1],a),h=wt(t[2],e[2],a);i.box(l,n(l,h)-.05,h,.09,Math.max(.05,c-n(l,h)),.09,{bevel:.015})}}function er(i,t,e=Kt.gold){let n=new Nt,s=Ue(t);n.paint("skin","#5e8a3a",{sway:.35,rough:.7}),n.rope([[0,-.03,0],[.02,.2,0],i?[0,.42,0]:[.09,.36,.03]],.02,5,r=>r*.35);for(let r=0;r<(kn()?3:4);r++){let o=r*(kn()?2.1:1.57)+.5;n.sheet((a,l)=>{let c=Math.sin(l*Math.PI)*.075*(a-.5)*2,h=l*.3;return[Math.cos(o)*h-Math.sin(o)*c,.02+h*.55-h*h*1.3,Math.sin(o)*h+Math.cos(o)*c]},2,4)}if(!i)return n.paint("smooth","#8fa05a",{sway:.35}),n.place(.09,.36,.03,()=>n.turn(0,-.02,0,[[.02,0],[.066,.05],[.05,.11],[0,.17]],8),{rz:-.7}),n;n.paint("smooth",t,{sway:.4,rough:.6});for(let[r,o,a,l,c]of kn()?[[7,.25,.42,.41,1.05]]:[[8,.25,.3,.41,1],[6,.17,.75,.43,1.12]])for(let h=0;h<r;h++){let d=h/r*Qt+a,f=s.clone().multiplyScalar(c*(.9+Rt(h,r)*.16));n.sheet((p,g)=>{let v=Math.sin(Math.min(1,g*.86+.14)*Math.PI)*o*.36*(p-.5)*2,m=g*o;return[Math.cos(d)*m-Math.sin(d)*v,l+m*a-m*m*1.4+Math.abs(p-.5)*.03,Math.sin(d)*m+Math.cos(d)*v]},2,4,{color:()=>f})}return n.paint("smooth",e,{sway:.4}).turn(0,.42,0,[[.055,0],[.06,.03],[.035,.06],[0,.066]],8),n}var pn=["#e9843c","#f3d27a","#e2604c","#f4ead2","#59a5a0"];function Ga(){let i=new Nt,t=Ue("#7c6a3a"),e=Ue("#b79a54"),n=Ue("#54481f"),s="#8f8a58";return i.paint("skin","#7c6a3a",{rough:.5}).soft((r,o,a)=>Math.max(oi(r,o-.1,a,.25,.2,.2),.085-o),[-.29,.03,-.24],[.29,.34,.24],.034,{color:(r,o,a)=>{let l=Math.atan2(a,r),c=Math.hypot(r,a),h=Math.abs(Math.sin(l*3))*ne(.06,.12,c),d=Math.abs(c-.11);return h<.22&&c>.1||d<.014?n:e.clone().lerp(t,ne(0,.09,Math.min(h*.12,d)))}}),i.paint("skin",s,{rough:.8}).soft((r,o,a)=>{let l=Math.abs(a),c=tr(r,o,a,[.2,.11,0],[.35,.18,0],.045,.045);c=Er(c,oi(r-.385,o-.195,a,.07,.052,.05),.04),c=Math.min(c,tr(r,o,a,[-.22,.08,0],[-.31,.06,0],.03,.01));for(let h of[.15,-.15])c=Math.min(c,tr(r,o,l,[h,.1,.13],[h*1.25,.02,.185],.046,.042));return c},[-.34,-.03,-.25],[.48,.27,.25],.034),i}function Wa(i){let t=new Nt,e=Ue(i?"#f0c850":"#e9ddc2"),n=Ue(i?"#c99a34":"#8a6f4a"),s=i?.55:1;return t.paint("skin","#e9ddc2",{rough:.8}),t.place(0,0,0,()=>{t.soft((r,o,a)=>{let l=oi(r,o-.09,a,.21,.115,.135);return l=Er(l,tr(r,o,a,[-.14,.12,0],[-.26,.2,0],.06,.012),.05),l=Er(l,tr(r,o,a,[.13,.13,0],[.18,.29,0],.055,.045),.06),Er(l,Iu(r-.2,o-.325,a,.075),.03)},[-.32,-.05,-.18],[.32,.44,.18],.034,{color:(r,o,a)=>Math.abs(a)>.075&&r<.08&&o>.06?n:r>.08&&o>.235&&!i?Ue("#1d6b62"):e}),t.paint("smooth","#e08a2a",{rough:.5}).soft((r,o,a)=>oi(r-.3,o-.312,a,.065,.017,.036),[.22,.27,-.06],[.38,.35,.06],.017)},{k:s}),t}function zu(i){let t=new Nt,e=Ue(i),n=e.clone().multiplyScalar(.45);t.paint("smooth","#3a2c1c").rope([[0,0,-.07],[0,.01,.07]],.011,4),t.paint("smooth",i,{rough:.8});for(let s of[-1,1])for(let[r,o,a]of[[.55,.17,.1],[-.75,.12,.085]])t.sheet((l,c)=>{let h=Math.sin(Math.min(1,c*.8+.2)*Math.PI)*a*(l-.5)*2,d=c*o;return[s*(Math.cos(r)*d-Math.sin(r)*h*.4),.006+d*.12,Math.sin(r)*d+h]},3,4,{color:(l,c)=>c>.82||Math.abs(l-.5)>.44?n:e});return t}function Hu(){let i=new Nt;yn(i,0,-.2,0,.95,{lit:6}),i.paint("smooth","#fff0c8",{glow:1,rough:.5});let t=new Nt;return t.paint("smooth","#ffe6b0",{glow:1,rough:.6}).sheet((e,n)=>{let s=Math.sin(Math.min(1,n*.82+.18)*Math.PI)*.12*(e-.5)*2,r=n*.32;return[r,.06+r*.55-r*r*.8+s*.8,-r*.25+s*.35]},3,6),{body:i,wing:t}}function Vu(){let i=new Nt;return i.paint("plank","#8a5a30").rope([[0,.62,0],[0,.42,0],[0,.24,0]],t=>.035-.008*Math.sin(t*3),7),i.paint("brass","#b9b0a0",{metal:.9,rough:.35}).rope([[0,.25,0],[0,.2,.02],[0,.14,.02]],.016,5),i.sheet((t,e)=>[.085*Math.sin(Math.min(1,.35+(1-e)*.65+1e-4)*1.5)*(1-e**5)*(t-.5)*2,.16-e*.24,.02+Math.abs(t-.5)*.05],4,6),i}function os(i,t,e,n,s,r,o,a=1,l="#5c8a42"){let c=Ue(l),h=c.clone().multiplyScalar(.5),d=c.clone();i.paint("skin",l,{rough:.95,ao:.7}),i.s.color=c.clone().multiplyScalar(.62),i.box(t,e,n,s-.1,r-.06,o-.1,{bevel:.1});let f=i.C.length;i.paint("skin",l,{sway:.12,rough:.7});let p=[[s,o,"y"],[s,r,"z"],[s,r,"Z"],[o,r,"x"],[o,r,"X"]],g=kn()?8:46;for(let[v,m,u]of p)for(let y=0,_=Math.round(v*m*g);y<_;y++){let x=Rt(y,a,u.charCodeAt(0))-.5,w=Rt(y,a+3,u.charCodeAt(0))-.5,S=(kn()?.26:.125)*(.7+Rt(y,4)*.6),T=Rt(y,9)*Qt,P=u==="y"?[0,1,0]:u==="z"?[0,0,1]:u==="Z"?[0,0,-1]:u==="x"?[1,0,0]:[-1,0,0],b=u==="y"?[t+x*v,e+r-.04,n+w*m]:u==="z"||u==="Z"?[t+x*v,e+(w+.5)*m,n+P[2]*o/2-P[2]*.03]:[t+P[0]*s/2-P[0]*.03,e+(w+.5)*m,n+x*v];d.copy(c).multiplyScalar(.6+Rt(y,2)*.6+(u==="y"?.12:0));let M=Math.cos(T)*.8+P[0]*.45,C=.35+Math.sin(T)*.35+P[1]*.3,D=Math.sin(T)*.8+P[2]*.45,R=u==="y"?1:.55+.45*Bt((b[1]-e)/r),L=[[0,0],[-.32,.45],[0,1],[.32,.45]].map(([N,z])=>i.put(b[0]+(M*z-D*N)*S,b[1]+C*z*S,b[2]+(D*z+M*N)*S,P[0]+M*.3,P[1]+.45,P[2]+D*.3,N,z,R,-1,d));i.tri(L[0],L[1],L[2]),i.tri(L[0],L[2],L[3]),i.tri(L[0],L[2],L[1]),i.tri(L[0],L[3],L[2])}}function Rr(i,t,e,n,s,r=1){let o=Ue("#2f5a38"),a=o.clone();i.paint("plank","#6a5440").post(t,e,n,.09,.4,6),i.paint("skin","#2f5a38",{sway:.15,rough:.9,ao:.7}).turn(t,e+.25,n,[[.12,0],[.4,s*.14],[.44,s*.34],[.3,s*.68],[.1,s*.93],[0,s]],kn()?6:10),i.paint("skin","#2f5a38",{sway:.25,rough:.8});let l=Math.round(s*(kn()?9:58));for(let c=0;c<l;c++){let h=(c+.5)/l,d=c*2.4+r,f=.5*Math.sin(Math.min(1,h*.86+.13)*Math.PI)**.7*(1-h*.35),p=kn()?.5:.26,g=Math.cos(d),v=Math.sin(d);a.copy(o).multiplyScalar(.65+Rt(c,r)*.7);let m=[[-.3,0],[.3,0],[0,1]].map(([u,y])=>i.put(t+g*(f+y*.05)-v*u*p,e+.3+h*s+y*p,n+v*(f+y*.05)+g*u*p,g,.4,v,u,y,.7+.3*h,-1,a));i.tri(m[0],m[1],m[2]),i.tri(m[0],m[2],m[1])}}var Gu={date:{palm:!0,name:"date palm"},pomegranate:{name:"pomegranate",leaf:"#4f7d34",size:.13,crown:[.66,.5],tall:1.15,bark:"#7d6248",blossom:"#e2602c",fruit:{color:"#b8322a",r:.085,every:17}},olive:{name:"olive",leaf:"#7d8f63",size:.12,crown:[.72,.5],tall:1.05,thick:1.5,twist:.2,bark:"#7a6c58",blossom:"#f1ead0",fruit:{color:"#3c4a26",r:.042,every:7}},orange:{name:"orange",leaf:"#2f6b36",size:.14,crown:[.7,.62],tall:1.1,bark:"#6d5440",blossom:"#fff6e2",fruit:{color:"#ee8a1f",r:.085,every:13}},apricot:{name:"apricot",leaf:"#5e8a3a",size:.15,crown:[.76,.52],tall:1.2,bark:"#6a4a38",blossom:"#fbe3d6",fruit:{color:"#f0a53c",r:.066,every:11}},almond:{name:"almond",leaf:"#6d8f4a",size:.14,crown:[.78,.5],tall:1.25,bark:"#5a4436",blossom:"#fbd9d2",fruit:{color:"#b9a06a",r:.05,every:9}},lemon:{name:"lemon",leaf:"#3c7a3a",size:.14,crown:[.66,.58],tall:1.05,bark:"#75604a",blossom:"#fffbee",fruit:{color:"#f2d23a",r:.07,every:13}},fig:{name:"fig",leaf:"#4a7f3c",size:.22,crown:[.84,.52],tall:.95,thick:1.3,bark:"#8d8272",blossom:"#a9c46a",fruit:{color:"#7d8f3a",r:.066,every:11}},apple:{name:"apple",leaf:"#4d8638",size:.14,crown:[.74,.56],tall:1.15,bark:"#66503c",blossom:"#fdeae2",fruit:{color:"#c8322a",r:.076,every:13}},pear:{name:"pear",leaf:"#5b8b3c",size:.13,crown:[.6,.72],tall:1.3,bark:"#5f4c3c",blossom:"#fffaf0",fruit:{color:"#c9c04a",r:.07,every:13}},quince:{name:"quince",leaf:"#6a8a50",size:.15,crown:[.72,.52],tall:1.05,bark:"#6b5848",blossom:"#fbe6dc",fruit:{color:"#e6c33a",r:.084,every:15}},peach:{name:"peach",leaf:"#5a8c3e",size:.16,crown:[.74,.52],tall:1.1,bark:"#6f4e3c",blossom:"#f7bfae",fruit:{color:"#ec8a5a",r:.076,every:12}},jasmine:{name:"jasmine",bush:!0,leaf:"#3d7a3e",size:.11,crown:[.52,.44],tall:.4,bark:"#6a5a44",blossom:"#fffdf2"},myrtle:{name:"myrtle",bush:!0,leaf:"#3a6d42",size:.1,crown:[.5,.52],tall:.45,bark:"#7a5a44",blossom:"#fbf3e2",fruit:{color:"#22384a",r:.05,every:7}},mulberry:{name:"white mulberry",leaf:"#6b9a3e",size:.17,crown:[.7,.54],tall:.95,bark:"#7d6a52",blossom:"#dfe6a8",fruit:{color:"#f6efd2",r:.06,every:9}},mandarin:{name:"mandarin",leaf:"#357339",size:.12,crown:[.6,.56],tall:.9,bark:"#6d5440",blossom:"#fffaf0",fruit:{color:"#f07a1c",r:.075,every:9}},rose:{name:"rose bush",bush:!0,leaf:"#3f7436",size:.11,crown:[.5,.42],tall:.3,bark:"#5c4a38",blossom:"#e8604e"},cherry:{name:"cherry",leaf:"#4c8438",size:.14,crown:[.7,.54],tall:1.05,bark:"#5e3f34",blossom:"#fddfd8",fruit:{color:"#c01f2a",r:.055,every:8}},loquat:{name:"loquat",leaf:"#48783c",size:.2,crown:[.68,.5],tall:.95,bark:"#75614c",blossom:"#f6edd4",fruit:{color:"#f2a531",r:.068,every:9}},acacia:{name:"golden acacia",leaf:"#7c9a5a",size:.1,crown:[.76,.5],tall:1.1,bark:"#6f5c48",blossom:"#f6c934",fruit:{color:"#a5662c",r:.05,every:9}}},Vx={"al-fatihah":"olive","an-nas":"pomegranate","al-falaq":"almond","al-ikhlas":"date","al-masad":"apricot","an-nasr":"orange","al-kafirun":"pear","al-kawthar":"peach","al-maun":"fig",quraysh:"quince","al-fil":"apple","al-asr":"lemon","waking-up":"jasmine","before-sleeping":"myrtle","before-eating":"mulberry","after-eating":"mandarin","leaving-home":"rose","entering-the-masjid":"cherry","when-it-rains":"loquat","after-a-sneeze":"acacia"},Gx=i=>Gu[Vx[i]]||Gu.rose,Wx=(i,t)=>{i.paint("skin","#7da04a",{sway:.5,rough:.6}).rope([[0,0,0],[.015,.16,0],[.03,.34,.01]],n=>.018-n*.008,5,n=>n*.5);let e=t.palm?"#6f8f3e":t.leaf;for(let n=0;n<6;n++){let s=n*2.4+.4,r=.13+n*.045,o=.25-n*.02;i.paint("skin",e,{sway:.8,rough:.55}).sheet((a,l)=>{let c=Math.sin(Math.min(1,l*1.05)*Math.PI)*.06*(a-.5)*2,h=l*o;return[.02+Math.cos(s)*h-Math.sin(s)*c,r+h*.75-h*h*1.5+Math.abs(a-.5)*.02,Math.sin(s)*h+Math.cos(s)*c]},3,5)}};function Wu(i,t,e,n,s,r,o,a,l,c){Nt.detail<1&&(o=Math.round(o*(c?.19:.45))),c&&(l*=1.5);let h=Li(l,l*.42,5);i.paint("smooth",a,{sway:.7,rough:.7});for(let d=0;d<o;d++){let f=1-1.7*(d+.5)/o,p=d*2.39996+t*3,g=Math.sqrt(Math.max(0,1-f*f)),v=Math.cos(p)*g,m=Math.sin(p)*g,u=.86+Rt(d,t)*.22,y=.75+Rt(d,5)*.6;i.place(t+v*s*u,e+f*r*u,n+m*s*u,()=>{i.plate(0,.012,0,h)},{ry:Math.atan2(v,m),rx:Math.acos(Math.max(-1,Math.min(1,f*.8+.2))),k:y})}}function nr(i,t,e){let n=Gx(i),s=new Nt,r=[...i].reduce((x,w)=>x+w.charCodeAt(0),0)%17;if(t===1)return Wx(s,n),s;let o=t===2;if(n.palm)return Va(s,o?.95:2.55,o?.05:.26,r,o?8:15),s;let a=(o?.72:1)*n.tall,l=(o?.045:.115)*(n.thick||1),c=o?2:n.bush?3:5,h=n.twist||.08,d=[],f=x=>Math.sin(x*2.6+r)*h*a*x,p=x=>Math.cos(x*2.1+r)*h*a*x;s.paint("plank",n.bark,{rough:.92}).rope([0,.12,.35,.6,.85,1].map(x=>[f(x),x*a-.03,p(x)]),x=>l*(x<.1?1.7:1.12-x*.35),9);for(let x=0;x<c;x++){let w=x/c*Qt+r,S=x===c-1&&c>2?1.05:.42+Rt(x,r)*.3,T=x===c-1&&c>2?.08:o?.2:.62,P=[f(1)+Math.cos(w)*T,a+S*(o?.45:.78),p(1)+Math.sin(w)*T];if(d.push(P),s.rope([[f(.92),a*.92,p(.92)],[wt(f(1),P[0],.45),wt(a,P[1],.35),wt(p(1),P[2],.45)],P],b=>l*(.72-b*.5),6),!o&&!(e&&t!=="bare"))for(let b=0;b<3;b++){let M=w+(b-1)*1.1,C=.42;s.rope([P,[P[0]+Math.cos(M)*C*.5,P[1]+.16,P[2]+Math.sin(M)*C*.5],[P[0]+Math.cos(M)*C,P[1]+.24+b*.05,P[2]+Math.sin(M)*C]],D=>l*.26*(1-D*.7),4)}}if(t==="bare")return s;let g=Nt.detail<1?e?.4:.7:1,[v,m]=n.crown,u="#"+[1,3,5].map(x=>Math.round((parseInt(n.leaf.slice(x,x+2),16)+parseInt(n.blossom.slice(x,x+2),16)*.4)/1.4).toString(16).padStart(2,"0")).join(""),y=t==="blossom",_=(o?.78:1)*(e?1.3:1)*n.size;return d.forEach(([x,w,S],T)=>{let P=(o?.52:1)*(.9+Rt(T,r)*.24),b=v*P,M=m*P;as(s,x*1.12,w+M*.35,S*1.12,b,M,g*(o?40:y?56:80),y?u:n.leaf,{size:_*(y?1:1.36),core:y?.46:.5,shade:.72,seed:T+r,fruit:t==="fruit"?n.fruit:void 0}),y&&Wu(s,x*1.12,w+M*.35,S*1.12,b,M,100,n.blossom,.06,e),n.bush&&t==="fruit"&&Wu(s,x*1.12,w+M*.35,S*1.12,b,M,16,n.blossom,.11,e)}),s}function Xu(i,t){let e=new Nt,n=5.2,s=[];e.paint("plank","#93866f",{rough:.95}).rope([0,.08,.3,.6,1].map(r=>[Math.sin(r*2+i)*.28*r,r*n-.05,Math.cos(r*1.7+i)*.28*r]),r=>r<.05?.72:.46-r*.17,11);for(let r=0;r<6;r++){let o=r*1.05+i,a=.5+Rt(r,i)*1.1,l=[Math.cos(o)*1.85,n+a,Math.sin(o)*1.85];s.push(l),e.rope([[0,n*.82,0],[l[0]*.42,n+a*.25,l[2]*.42],l],c=>.23-c*.17,7)}return s.push([0,n+1.9,0]),e.rope([[0,n*.9,0],[.1,n+1,0],[0,n+1.9,0]],r=>.24-r*.17,6),s.forEach(([r,o,a],l)=>as(e,r,o+.42,a,1.32+Rt(l,i)*.3,.86,t?130:56,l%2?"#5d8038":"#527633",{size:t?.235:.38,core:.64,shade:.7,seed:l+i*3,sway:.5})),e}var Pn=9,tn=1.7,ln=9.4,Ie=i=>5-i*Pn,We=i=>i*tn,Di=i=>i%2?1:-1,ls=(i,t,e)=>e?[(t?1:-1)*2.35,We(i),Ie(i)-6.5]:[(t-1)*4.7,We(i),Ie(i)-3.9],Ir=i=>[Di(i)*7.5,We(i),Ie(i)-6.9],ir=4.15,ci=(i,t,e)=>new F(i,t,e),Xx=ci(0,1,0),Xa=class{constructor(t){this.w=t,this.group=new Ke,this.after=new Ke,this.group.visible=this.after.visible=!1,t.stage.scene.add(this.group),t.stage.after.add(this.after),this.rich=t.rich,this.reach=13.5,this.steps=[Ie(1)+.001,Pn,tn,3],this.field=new Ks(-12,-34,24,50,this.rich?3:2),this.base=[],this.lamps=[],this.mist=[],this.wet=[],this.cache={},this.trees={};for(let s=0;s<4;s++)this.terrace(s);if(this.outside(),this.waters(),this.walk(),this.flowerMesh=pn.map(s=>{let r=In(er(!0,s,s==="#f3d27a"?Kt.clay:Kt.gold).geometry(),t.mat,60);return r.castShadow=this.rich,this.group.add(r),r}),!this.rich){let s=Nt.detail;Nt.detail=.3,this.farFlowers=pn.map(r=>{let o=In(er(!0,r,Kt.gold).geometry(),t.mat,60);return this.group.add(o),o}),Nt.detail=s}let e=new Nt;this.rich?yn(e,0,-.5,0,1,{lit:6}):e.paint("brass",Kt.brass,{metal:1}).turn(0,-.5,0,[[.13,0],[.1,.05]],5,{hard:!0}).turn(0,-.2,0,[[.145,0],[.02,.2]],5,{hard:!0}).paint("smooth",Kt.glass,{glow:6,rough:.3}).turn(0,-.45,0,[[.1,0],[.1,.25]],5,{hard:!0}),this.hung=In(e.geometry(),t.mat,140),this.group.add(this.hung),this.flies=[pn[0],pn[1],"#f7f0dc"].map(s=>{let r=In(zu(s).geometry(),ai({simple:!0},{bump:!1,detail:!1}),14);return this.group.add(r),r}),this.fly=0,this.jaldi=this.mesh(Ga().geometry()),this.jaldi.scale.setScalar(1.25),this.ducks=[0,1,2,3].map(s=>this.mesh(Wa(s>0).geometry()));let n=Hu();this.noor=new Ke,this.noor.add(new pe(n.body.geometry(),t.mat)),this.wings=[1,-1].map(s=>{let r=new pe(n.wing.geometry(),t.mat);return r.position.set(s*.06,.12,-.04),r.scale.x=s,this.noor.add(r),r}),this.group.add(this.noor),this.noorAt=ci(-3,2.6,3),this.noor.position.copy(this.noorAt),this.t=0}mesh(t,e=!0){let n=new pe(t,this.w.mat);return n.castShadow=e,n.receiveShadow=!0,this.group.add(n),n}lamp(t,e,n,s,r=1,o=.8,a=4.6){yn(t,e,n,s,r,{hang:!1}),this.base.push({x:e,y:n+.24*r,z:s,power:o,reach:a})}terrace(t){let e=new Nt,n=We(t),s=Ie(t),r=s-Pn,o=this.rich,a=Di(t),l="#5f7a35";e.paint("earth",l).floor(-ln,r,ln,s-2.55,n,o?1:4);for(let c=0;c<e.C.length;c+=3){let h=.8+.4*Ri("plaster",e.P[c]*.33,e.P[c+2]*.33);e.C[c]*=h,e.C[c+1]*=h,e.C[c+2]*=h}if(e.paint("flagstone","#a2937a").floor(-ln,s-2.6,ln,s-1.3,n+.012,o?1.5:3),e.paint("earth",l).floor(-ln,s-1.3,ln,s,n,o?1.2:3),t){e.paint("cutstone","#b9a27c");let c=[a*7.9-.5,a*7.9+.5].sort((g,v)=>g-v),h=[a*6.35-.75,a*6.35+.75].sort((g,v)=>g-v),d=[c,h].sort((g,v)=>g[0]-v[0]),f=-ln;for(let[g,v]of[...d,[ln,ln]]){if(g-f>.05){e.paint("cutstone","#b9a27c").box((f+g)/2,n-tn-.05,s-.2,g-f,tn+.06,.45,{bevel:.02,ao:.45,skip:"Y"}),e.paint("cutstone","#cbb88f");let m=Math.max(1,Math.round((g-f)/.8));for(let u=0;u<m;u++)e.box(f+(u+.5)*(g-f)/m,n+.005,s-.17,(g-f)/m-.025,.11,.62,{bevel:.03})}f=v}for(let g of[-4.7,0,4.7].filter(v=>Math.abs(v-a*6.35)>1.2))e.paint("cutstone","#8f7c5e").box(g,n-1.15,s+.005,.5,.62,.05,{bevel:0}),e.paint("smooth","#3a2d1c").box(g,n-1.1,s+.025,.38,.5,.03,{bevel:0}),yn(e,g,n-1.1,s+.12,.72,{hang:!1}),this.base.push({x:g,y:n-.95,z:s+.2,power:.5,reach:3.4,size:1});let p=7;e.paint("cutstone","#c0ab82");for(let g=0;g<p;g++){let v=tn*(1-(g+1)/(p+1)),m=s-.02+(g+.5)*.31;e.box(a*6.35,n-tn,m,1.42,v,.33,{bevel:.025,ao:.3,skip:"Y"})}for(let g of[-.8,.8])e.box(a*6.35+g,n-tn,s+.12,.2,tn+.28,.42,{bevel:.03});e.paint("cutstone","#a99572").sheet((g,v)=>[a*7.9+(g-.5)*1.02,n-.06-v*(tn-.1)+.03*Math.abs(Math.sin(v*22)),s-.3+v*1.5],4,o?40:14,{two:!1});for(let g of[-1,1])e.paint("cutstone","#c6b28c").sheet((v,m)=>[a*7.9+g*(.5+v*.16),n+.08-m*(tn-.02),s-.32+m*1.52],1,6),e.sheet((v,m)=>[a*7.9+g*.66,n+.08-m*(tn-.02)-v*1.2*(1-m*.8),s-.32+m*1.52],1,6);this.basin(e,a*7.9,n-tn,s+1.75,.74),this.mist.push([a*7.9,n-tn+.05,s+1.5,1.7,1.7]),this.wet.push({x:a*7.9,z:s+1.8,r:2})}e.paint("cutstone","#c0ab82");for(let[c,h]of this.stream(t)){let d=c[0]!==h[0],f=Math.abs(d?h[0]-c[0]:h[1]-c[1]),p=Math.round(f/(o?.62:1.3));e.paint("cutstone","#6d705c").box((c[0]+h[0])/2,n-.04,(c[1]+h[1])/2,d?f+.46:.5,.055,d?.5:f+.46,{bevel:0,skip:"YxXzZ"}),e.paint("cutstone","#c0ab82");for(let g=0;g<p;g++)for(let v of[-1,1]){let m=(g+.5)/p,u=wt(c[0],h[0],m)+(d?0:v*.33),y=wt(c[1],h[1],m)+(d?v*.33:0);this.crossing(t,u,y)||e.box(u,n-.03,y,d?f/p-.02:.15,.14+Rt(g,v)*.02,d?.15:f/p-.02,{bevel:.03})}}for(let c=0;c<3;c++){let[h,d,f]=ls(t,c);Cr(e,h,d,f,1.12),e.paint("earth","#5b3c22").turn(h,d-.02,f,[[1.16,0],[1.08,.06],[.5,.13],[0,.15]],20)}for(let c=0;c<2;c++){let[h,d,f]=ls(t,c,!0);Cr(e,h,d,f,.78),e.paint("earth","#5b3c22").turn(h,d-.02,f,[[.82,0],[.74,.05],[0,.11]],16)}for(let c of[-2.35,2.35,-7,7].filter(h=>!(t<3&&Math.abs(h-Di(t+1)*7)<.1)))e.paint("cutstone","#c6b28c").turn(c,n,s-2.95,[[.17,0],[.17,.1],[.09,.17],[.075,.92],[.15,1],[.15,1.08],[0,1.08]],8,{hard:!0}),this.lamp(e,c,n+1.08,s-2.95,1.05,.8,5);for(let[c,h,d,f,p]of[[-8.7,s-3.4,1.15,Kt.clay,"#e2604c"],[8.7,s-3.4,1.15,"#2a6f7b","#f3d27a"],[a*-3.9,r+.75,1.1,Kt.clay,"#e9843c"],[a*-5.1,r+.7,.9,"#2a6f7b","#f4ead2"]])e.place(0,n,0,()=>{Ha(e,c,h,d,f),as(e,c,.62*d,h,.4*d,.32*d,o?44:18,"#4a7a3c",{size:.15,seed:c,fruit:{color:p,r:.07,every:4,rose:!0}})});for(let c of[-1,1])os(e,c*(ln+.45),n,(s+r)/2,.9,1.15,Pn-.05,t*3+c+5);t===3&&this.house(e,0,n,r+1.7),this.mesh(e.geometry())}basin(t,e,n,s,r){t.paint("cutstone","#c6b28c");let o=this.rich?16:10;for(let a=0;a<o;a++){let l=a/o*Qt;t.box(e+Math.cos(l)*r,n-.05,s+Math.sin(l)*r,Qt*r/o-.012,.24,.16,{ry:Math.PI/2-l,bevel:.03})}t.paint("cutstone","#5f6a58").turn(e,n-.02,s,[[r,.03],[0,.03]],o)}stream(t){let e=Ie(t),n=e-Pn,s=Di(t+1)*7.9,r=Di(t)*7.9,o=e-.95,a=[...t===3?[[0,n+3.1],[s,n+3.1]]:[[s,n+2.4]],[s,o],[r,o],...t?[[r,e-.25]]:[]];return a.slice(1).map((l,c)=>[a[c],l])}crossing(t,e,n){return this.stream(t).flatMap(([r,o])=>[r,o]).some(([r,o])=>Math.hypot(e-r,n-o)<.3)}house(t,e,n,s){t.paint("cutstone","#c6b28c").turn(e,n,s,[[2.05,0],[2.05,.16],[1.8,.17],[1.8,.32],[0,.32]],8,{hard:!0,from:Qt/16,to:Qt+Qt/16});let r=1.45,o=2.15;for(let a=0;a<8;a++){let l=a/8*Qt+Qt/16,c=e+Math.cos(l)*r,h=s+Math.sin(l)*r;t.paint("plaster",Kt.lime).turn(c,n+.32,h,[[.13,0],[.13,.12],[.085,.2],[.075,o-.3],[.14,o-.14],[.14,o]],8,{hard:!0})}t.paint("cutstone","#cbb78f").turn(e,n+.32+o,s,[[1.24,0],[1.72,0],[1.72,.34],[1.86,.4],[1.86,.5],[1.3,.56]],8,{hard:!0,from:Qt/16,to:Qt+Qt/16}),t.paint("smooth",Kt.teal,{rough:.3});for(let a=0;a<8;a++){let l=a/8*Qt;t.place(e+Math.cos(l)*1.6,n+.49+o,s+Math.sin(l)*1.6,()=>t.place(0,0,0,()=>t.plate(0,0,0,Li(.13,.09,8),.02),{rx:Math.PI/2}),{ry:Math.PI/2-l})}t.paint("smooth","#2f8f88",{rough:.32}).turn(e,n+.85+o,s,[[1.3,0],[1.36,.28],[1.24,.7],[.92,1.1],[.46,1.4],[.1,1.56],[0,1.6]],this.rich?28:14),t.paint("brass",Kt.brass,{metal:1}).turn(e,n+2.42+o,s,[[.06,0],[.11,.1],[.03,.2],[.02,.5]],8),t.place(e,n+3.12+o,s,()=>t.rope(Array.from({length:11},(a,l)=>{let c=.75+l/10*(Qt-1.5);return[-Math.cos(c)*.17,Math.sin(c)*.17,0]}),a=>.038*Math.sin(a*Math.PI)+.006,5),{rz:-Math.PI/2}),yn(t,e,n+1.75,s,1.7),this.base.push({x:e,y:n+2.1,z:s,power:1.5,reach:6.5,size:1.6}),this.basin(t,e,n+.3,s,.82),this.basin(t,e,n,s+1.4+.6,.5),this.mist.push([e,n+.45,s,1.6,1.7])}outside(){let t=new Nt,e=new Nt,n=this.rich,s=We(3),r=Ie(3)-Pn;Ar(t,-ln-.9,r-.3,ln+.9,r-.3,s,2.1,.5),t.paint("flagstone","#a2937a").floor(-1.3,5,1.3,15,.012,2.5),t.paint("earth","#5f7a35").floor(-14,5,14,17,-.004,n?2:5);for(let u of[-1,1])os(t,u*5.55,0,8.6,8.8,2.3,1.3,u+20),t.paint("cutstone","#c6b28c").box(u*.92,0,8.6,.3,2.35,1.1,{bevel:.05,ao:.3}),this.lamp(t,u*.92,2.42,8.6,1.1,.7,4.2),os(t,u*5.6,0,12.6,8,2.5,1.2,u+30),t.paint("cutstone","#c6b28c").box(u*9.9,0,6.8,.6,1.6,.6,{bevel:.05});let o=(u,y)=>{let _=Bt((5-y)/36)*tn*4-.25,x=Math.max(0,Math.hypot(u*.9,(y+12)*.85)-24),w=ne(9.4,13,Math.abs(u));return(Math.abs(u)<ln+1.2&&y>r-1&&y<17?-4:0)+_-.12+ne(0,60,x)*(6.5+5*Math.sin(u*.06+1)*Math.cos(y*.05))+w*Math.sin(u*.4)*Math.cos(y*.37)*.2},a=e.P.length;e.paint("earth","#8a8f55").floor(-120,-130,120,60,0,n?3:9,o);let l=new xt("#7d8a4a"),c=new xt("#a3955f");for(let u=a;u<e.P.length;u+=3){let y=l.clone().lerp(c,ne(.35,.7,Math.sin(e.P[u]*.12)*Math.cos(e.P[u+2]*.15)*.5+.5));e.C[u]=y.r,e.C[u+1]=y.g,e.C[u+2]=y.b}for(let u=0;u<(n?13:6);u++)for(let y of[-1,1]){let _=3.5-u*(n?3.05:6.6)+Rt(u,y)*.8,x=y*(11.3+Rt(u,y+2)*1.2);Rr(e,x,Math.max(-.2,o(x,_))-.1,_,4.4+Rt(u,y+5)*1.7,u+y)}for(let u=0;u<(n?9:5);u++){let y=(u/(n?8:4)-.5)*21,_=r-2.6-Rt(u)*1.3;Rr(e,y,o(y,_)-.1,_,5+Rt(u,5)*1.8,u)}let h=new Nt,d=Nt.detail;Nt.detail=.55,Va(h,4,.5,2,n?12:8),Nt.detail=d;for(let[u,y,_]of[[-16,-3,1.2],[-17.4,-5,1],[16.5,-9,1.25],[17.6,-7,1],[-18,-20,1.3],[19,-24,1.3],[-15.8,7,1.1],[16,5,1.15]])e.add(h,u,o(u,y),y,{ry:Rt(u)*6,k:_});let f=(u,y,_,x,w)=>{let S=o(u,y);e.paint("plaster",["#d9c7a4","#cbb48e","#c4ab86"][Math.abs(u|0)%3]).box(u,S-1,y,_,x+1,w,{bevel:0}),e.paint("smooth","#ffbe6b",{glow:3+Rt(u)*.8});for(let T of[-.25,.25])e.box(u+T*_,S+x*.5,y+w/2,.35,.5,.04,{bevel:0})};for(let[u,y,_,x,w]of[[-30,-60,5,3.4,4],[-24.5,-62,4,4.4,4],[-36,-58,4.4,2.8,4],[-20,-64,4.6,3.2,4],[28,-58,5,3.6,4],[33.5,-56,4.2,3,4]])f(u,y,_,x,w);{let _=o(-27,-66);e.paint("plaster","#e2d3b2").box(-27,_-1,-66,5,5.2,5,{bevel:0}),e.paint("smooth","#2f8f88",{rough:.35}).turn(-27,_+4.2,-66,[[2.2,0],[2.3,.6],[1.8,1.6],[.8,2.4],[0,2.7]],14),e.paint("plaster","#e2d3b2").turn(-23,_-1,-66,[[.7,0],[.55,9],[.9,9.2],[.9,9.5],[.5,9.6],[.45,11],[0,12.4]],8)}this.mesh(t.geometry()),this.mesh(e.geometry(),!1);for(let u=0;u<4;u++){let[y,_,x]=Ir(u);this.mesh(Xu(u*2+1,n).geometry()).position.set(y,_,x)}let p=rs(6),g=(u,y,_)=>{let x=Ie(_);if(y>x-1.35&&y<x-.55||Math.abs(Math.abs(u)-7.9)<.45)return!0;for(let w=0;w<3;w++){let[S,,T]=ls(_,w);if(Math.hypot(u-S,y-T)<1.3)return!0}for(let w=0;w<2;w++){let[S,,T]=ls(_,w,!0);if(Math.hypot(u-S,y-T)<.95)return!0}return _===3&&Math.hypot(u,y-r-1.7)<2.2?!0:_<3&&y<x-Pn+2.4&&Math.abs(u-Di(_+1)*7)<1.8},v=(u,y)=>{let _=u()*4|0,x=Ie(_),w=(u()*2-1)*(ln-.1),S=y?u()<.12?x-.5+u()*.1:x-2.6-u()*(Pn-2.7):x-2.6+u()*1.3;return g(w,S,_)?null:[w,We(_),S,_]},m=["#6c8440","#7d8f4a","#5c7839","#8a9450"];this.clumps=ka([{kind:"grass",count:21e3,spot:u=>{let y=v(u,!0);return y&&Ri("plaster",y[0]*.7,y[2]*.7)>.3+u()*.25?[y[0],y[1]-.01,y[2],.55+u()*.75,["#7fa045","#6b8f3b","#a3a950","#86ad4a"][u()*4|0]]:null}},{kind:"moss",count:7600,spot:u=>{let y=v(u,!1);return y&&Ri("flagstone",y[0],y[2])<.24?[y[0],y[1],y[2],.34+u()*.5,m[u()*4|0]]:null}},{kind:"petal",count:4e3,spot:u=>{let y=v(u,u()<.7);return y?[y[0],y[1]+.02,y[2],.8+u()*.8,pn[u()*4|0]]:null}}],n?this.w.q.scatter:.13,p,{patch:9}),this.group.add(this.clumps)}waters(){let t=[],e=[],n=[],s=(h,d,f,p)=>{let g=t.length/3;for(let v of h)t.push(...v),e.push(d,f,p,1);n.push(g,g+1,g+2,g,g+2,g+3)},r=(h,d,f,p,g)=>{let v=t.length/3;t.push(h,d,f),e.push(0,0,g,1);for(let m=0;m<=18;m++){let u=m/18*Qt;t.push(h+Math.cos(u)*p,d,f+Math.sin(u)*p),e.push(-Math.sin(u)*.35,Math.cos(u)*.35,g,1),m&&n.push(v,v+m+1,v+m)}};for(let h=0;h<4;h++){let d=We(h)+.055;for(let[f,p]of this.stream(h)){let g=Math.sign(p[0]-f[0]),v=Math.sign(p[1]-f[1]),m=.25;if(g){let u=Math.min(f[0],p[0])-m,y=Math.max(f[0],p[0])+m,_=f[1];s([[u,d,_+m],[y,d,_+m],[y,d,_-m],[u,d,_-m]],g*.8,0,.12)}else{let u=Math.min(f[1],p[1])+m,y=Math.max(f[1],p[1])-(p[1]===Ie(h)-.95?m:0),_=f[0];s([[_-m,d,y],[_+m,d,y],[_+m,d,u],[_-m,d,u]],0,v*.8,.12)}}if(h){let f=Di(h)*7.9,p=Ie(h);for(let g=0;g<6;g++){let v=g/6,m=(g+1)/6,u=_=>We(h)+.03-_*(tn-.1),y=_=>p-.3+_*1.5;s([[f-.48,u(m),y(m)],[f+.48,u(m),y(m)],[f+.48,u(v),y(v)],[f-.48,u(v),y(v)]],0,2,.08)}r(f,We(h-1)+.12,p+1.75,.68,.2)}}r(0,We(3)+.12,Ie(3)-Pn+3.7,.44,.2),r(0,We(3)+.42,Ie(3)-Pn+1.7,.76,.2);let o=new Nt;this.pond=[Di(0)*7.4,0,2];let a=new Nt;this.basin(a,this.pond[0]-.1,0,3,1.5),this.mesh(a.geometry()),r(this.pond[0]-.1,.13,3,1.44,.24);let l=new Oe;l.setAttribute("position",new ye(t,3)),l.setAttribute("aFlow",new ye(e,4)),l.setIndex(n),l.computeBoundingSphere();let c=new pe(l,Fa(this.w.q));c.material.side=$e,c.renderOrder=1,this.after.add(c)}walk(){let t=new Nt,e=[],n=this.rich;this.spots=[];for(let s=0;s<4;s++){let[r,o,a]=Ir(s),l=o+ir;this.spots.push([r,l,a]),t.paint("plank","#8a6238").turn(r,l-.12,a,[[1.72,0],[1.76,.12],[.3,.12]],10,{hard:!0}),t.paint("plank",Kt.dark);for(let c=0;c<10;c++){let h=c/10*Qt+.2;t.box(r+Math.cos(h)*1.64,l,a+Math.sin(h)*1.64,.07,.62,.07,{bevel:.01}),t.rope([[r+Math.cos(h)*1.64,l+.58,a+Math.sin(h)*1.64],[r+Math.cos(h+.314)*1.62,l+.52,a+Math.sin(h+.314)*1.62],[r+Math.cos(h+.628)*1.64,l+.58,a+Math.sin(h+.628)*1.64]],.025,4),c%2&&t.rope([[r+Math.cos(h)*1.5,l-.1,a+Math.sin(h)*1.5],[r+Math.cos(h)*.4,l-1.3,a+Math.sin(h)*.4]],.06,5)}t.paint("pile","#b9602a").sheet((c,h)=>[r+.95+(c-.5)*.9,l+.02,a+.5+(.5-h)*1.3],2,2,{two:!1});for(let[c,h]of[[.35,Kt.gold],[.85,Kt.teal]])t.paint("cloth",h).turn(r+Math.cos(c)*1.2,l+.02,a+Math.sin(c)*1.2,[[.2,0],[.25,.06],[.2,.13],[0,.15]],10);t.paint("plank","#7a4d2a");for(let c of[-1,1])t.box(r+.78,l+.04,a+.95,.3,.32,.03,{rx:c*.6,bevel:.005});for(let c of[2.4,3.9,5.2])yn(t,r+Math.cos(c)*1.64,l+.62,a+Math.sin(c)*1.64,.85,{hang:!1}),e.push({x:r+Math.cos(c)*1.64,y:l+.8,z:a+Math.sin(c)*1.64,power:.55,reach:3.5,soft:!0});for(let c=0;c<17;c+=n?1:2){let h=c*.42+s,d=c/17*ir;t.paint("plank","#8a6238"),t.place(r,o+d,a,()=>t.box(.86,0,0,.72,.06,.26,{bevel:.01}),{ry:-h})}}for(let s=0;s<3;s++){let[r,o]=[this.spots[s],this.spots[s+1]],a=[o[0]-r[0],o[2]-r[2]],l=Math.hypot(...a),c=a[0]/l,h=a[1]/l,d=[r[0]+c*1.65,r[1],r[2]+h*1.65],f=[o[0]-c*1.65,o[1],o[2]-h*1.65],p=l-3.3,g=Math.round(p/(n?.3:.5)),v=(u,y=0,_=0)=>[wt(d[0],f[0],u)-h*y,wt(d[1],f[1],u)-Math.sin(u*Math.PI)*1.05+_,wt(d[2],f[2],u)+c*y];for(let u=0;u<g;u++){let y=(u+.5)/g,_=v(y);t.paint("plank",Rt(u,s)>.5?"#8a6238":"#7a5530").box(_[0],_[1]-.05,_[2],p/g-.04,.05,.86,{ry:-Math.atan2(h,c),bevel:.008})}let m=Array.from({length:25},(u,y)=>y/24);t.paint("cloth",Kt.rope);for(let u of[-.43,.43]){t.rope(m.map(y=>v(y,u,.72-Math.sin(y*Math.PI)*.06)),.028,4);for(let y=1;y<24;y+=n?1:2)t.rope([v(y/24,u,0),v(y/24,u,.66)],.011,3)}for(let u=1;u<8;u++){let y=v(u/8,u%2?.46:-.46,.2);yn(t,y[0],y[1],y[2],.8),e.push({x:y[0],y:y[1]+.2,z:y[2],power:.6,reach:3.6,soft:!0})}}this.walkMesh=this.mesh(t.geometry()),this.walkMesh.visible=!1,this.walkLamps=e}arrange(t){this.state=t;for(let r in this.trees)t.looks[r]||this.setTree(r,null);for(let r in t.looks)this.setTree(r,t.looks[r],t.places[r]);let e=new Yt,n=new be,s=[this.flowerMesh,this.farFlowers||[]].map(r=>r.map(o=>({mesh:o,n:0})));for(let[r,o,a,l,c]of t.flowers){let h=s[this.farFlowers&&c!==t.at&&c!==t.at-1?1:0][l%pn.length],d=h.n++;d<60&&h.mesh.setMatrixAt(d,e.compose(ci(r,o,a),n.setFromAxisAngle(Xx,r*7),ci(.85,.85,.85)))}for(let r of s.flat())r.mesh.count=Math.min(60,r.n),r.mesh.instanceMatrix.needsUpdate=!0;t.hung.slice(0,140).forEach(([r,o,a],l)=>this.hung.setMatrixAt(l,e.compose(ci(r,o,a),n.identity(),ci(.62,.62,.62)))),this.hung.count=Math.min(140,t.hung.length),this.hung.instanceMatrix.needsUpdate=!0,this.fly=Math.min(42,Math.ceil(t.flowers.length/2.2)),this.walkMesh.visible=!!t.walk,this.lamps=[...this.base,...t.hung.map(([r,o,a])=>({x:r,y:o-.2,z:a,power:.32,reach:2.4,size:1,soft:!0})),...t.walk?this.walkLamps:[]].map(r=>({...r})),this.w.place===this&&(this.w.light(),this.w.shade())}setTree(t,e,n,s){let r=this.trees[t],o=!this.rich&&!s&&n&&n[3]!==this.state.at;if(r?.look===e&&r.far===o&&!s)return;if(r&&this.group.remove(r.m),!e){delete this.trees[t];return}let a=this.cache[t+e+(o?"far":"")]||=nr(t,e,o).geometry(),l=this.mesh(a);l.position.set(n[0],n[1]+.1,n[2]),l.rotation.y=n[0]*1.7;let c=(e===1?1.5:e===2?1.2:1.12)*n[4];l.scale.setScalar(c),this.trees[t]={m:l,look:e,k:c,far:o,at:n,t:s?0:1},this.w.shade()}tick(t,e){this.t+=t;let n=this.t,s=this.calm,r=new Yt,o=new be,a=new ke;for(let f in this.trees){let p=this.trees[f];if(p.t<1){p.t=Math.min(1,p.t+t*1.3);let g=ne(0,.6,p.t)*.35+.65+Math.sin(p.t*11)*.06*(1-p.t);p.m.scale.set(p.k*(2-g*1),p.k*g,p.k*(2-g*1)).multiplyScalar(wt(.8,1,p.t)),this.w.shade()}}let l=[0,0,0];for(let f=0;f<this.fly;f++){let p=f%3,g=this.state.flowers[f*2%Math.max(1,this.state.flowers.length)]||[0,0,0],v=n*(.35+Rt(f)*.3)+f*2,m=.7+Rt(f,3)*1.3,u=g[0]+Math.sin(v)*m+Math.sin(v*2.7)*.3,y=g[1]+.8+Math.sin(v*1.9+f)*.35+Rt(f,5)*.8,_=g[2]+Math.cos(v*1.1)*m,x=s?.8:.35+.65*Math.abs(Math.sin(n*9+f*2));this.flies[p].setMatrixAt(l[p]++,r.compose(ci(u,y,_),o.setFromEuler(a.set(.25,v+1.6,0)),ci(x*1.25,1.25,1.25)))}this.flies.forEach((f,p)=>{f.count=l[p],f.instanceMatrix.needsUpdate=!0});let c=s?.3:n*.012%2,h=c>1?2-c:c;this.jaldi.position.set(-5.6+h*11,.02,Ie(0)-1.95+Math.sin(h*9)*.2),this.jaldi.rotation.set(0,c>1?Math.PI:0,Math.sin(n*3)*.02),this.ducks.forEach((f,p)=>{let g=(s?0:n*.3)-p*.42;f.position.set(this.pond[0]-.1+Math.cos(g)*.78,.09+Math.sin(n*2+p)*.01,3+Math.sin(g)*.78),f.rotation.y=-g-Math.PI/2});let d=ci(e.x+(this.w.tall?-2.1:-3.6),e.y+1.9+Math.sin(n*1.3)*.12,e.z+3.1);this.noorAt.lerp(d,1-Math.exp(-t*1.4)),this.noor.position.copy(this.noorAt),this.noor.rotation.y=.35+Math.sin(n*.7)*.25,this.wings.forEach((f,p)=>{f.rotation.z=(p?-1:1)*(s?.2:Math.sin(n*11)*.5)})}home(t){let e=this.w.tall,n=t===3;return{x:0,y:We(t)+(e?n?2.6:3.1:n?2.25:1.35),z:Ie(t)-(e?5.4:3.9),a:0,p:e?n?1.27:1:n?1.26:1.12,d:Math.min(40,e?this.w.far(5.9,3):this.w.far(8.7,4.3))}}sun(t){let e=Math.round(Bt(t.z,Ie(3)-5,6)/3)*3,n=Bt(Math.ceil((Ie(1)-e)/Pn),0,3);return[0,We(n),e]}};var Ui={SOIL:0,HARD:1,LINED:2,SPRING:3,BASIN:4},Be=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),cs=i=>i*i*(3-2*i),qx=(i,t)=>Math.sin(i*2.1+1.3)*Math.cos(t*1.7+.4)*.5+Math.sin(i*4.7-t*3.9)*.3+Math.sin(i*9.1+t*7.3)*.2,qa=(i,t,e,n,s,r)=>{let o=s-e,a=r-n,l=o*o+a*a,c=l?Be(((i-e)*o+(t-n)*a)/l):0;return Math.hypot(i-e-o*c,t-n-a*c)},Xe=(i,t)=>Be(Math.floor(i/.125),0,95)+Be(Math.floor(t/.125),0,71)*96,On=i=>[(i%96+.5)*.125,(Math.floor(i/96)+.5)*.125],Yx=3,qu=.02,Yu=14,Zu=.1,Zx=1.2,$x=1,Ya=[.4,.98],wc=.62,Za=class{constructor(t){this.map=t,this.ground=new Float32Array(6912),this.kind=new Uint8Array(6912),this.hollow=new Float32Array(6912),this.dug=new Float32Array(6912),this.bed=new Float32Array(6912),this.water=new Float32Array(6912),this.damp=new Float32Array(6912),this.fx=new Float32Array(6912),this.fz=new Float32Array(6912),this.scale=new Float32Array(6912),this.t=0,this.changed=!0,this.events=[];let{s:e,t:n,share:s}=t,r=t.slope??.6,o=e[0]<n[0]?1:-1;for(let c=0;c<6912;c++){let[h,d]=On(c),f=r*(o>0?1-h/12:h/12)+qx(h,d)*.014;for(let[p,g,v,m]of t.hills||[])f+=m*cs(Be(1-Math.hypot(h-p,d-g)/v));t.step&&(f+=t.step[1]*(h>t.step[0]?1:0)),this.ground[c]=f}let a=(c,h,d=0)=>{for(let f=0;f<6912;f++){let[p,g]=On(f),v=c(p,g);v&&(this.kind[f]=h,this.hollow[f]=d*(v===!0?1:v))}},l=(c,h,d,f=.3)=>(p,g)=>{let v=Math.hypot(p-c,g-h);return v<d?cs(Be((d-v)/f))||1e-4:0};t.pond&&a(l(...t.pond,.5),2,.42);for(let c of t.old||[])for(let h=1;h<c.length;h++)a((d,f)=>{let p=qa(d,f,...c[h-1],...c[h]);return p<.3?Math.max(cs(Be((.3-p)/.12)),.01):0},2,.34);for(let c of t.old||[])for(let h=0;h<6912;h++){let[d,f]=On(h),p=9;for(let g=1;g<c.length;g++)p=Math.min(p,qa(d,f,...c[g-1],...c[g]));p<.3&&(this.kind[h]=2,this.hollow[h]=Math.max(cs(Be((.3-p)/.12)),.01)*.34)}for(let[c,h,d]of t.rocks||[])a((f,p)=>Math.hypot(f-c,p-h)<d*(.93+.07*Math.sin(Math.atan2(p-h,f-c)*3+c)),1);for(let[c,h,d,f]of t.walls||[])a((p,g)=>qa(p,g,c,h,d,f)<.2,1);t.step&&a(c=>Math.abs(c-t.step[0])<.2,1);for(let c of[...t.tunnel||[],...t.wheel||[]])a(l(...c,.42,.12),2,.34+.03);this.gates=(t.gates||[]).map(([c,h])=>({x:c,z:h,open:!1,cells:[]}));for(let c of this.gates)for(let h=0;h<6912;h++){let[d,f]=On(h);Math.abs(d-c.x)<.24&&Math.abs(f-c.z)<.52&&(this.kind[h]=1,c.cells.push(h))}this.roots=[n,...s?[s]:[]].map(([c,h],d)=>{let f=d?[.28,.72]:Ya;a((g,v)=>{let m=Math.hypot(g-c,v-h);return m<f[1]&&m>f[0]?cs(Be(Math.min(f[1]-m,m-f[0])/.14))||1e-4:0},4,.37),a((g,v)=>Math.hypot(g-c,v-h)<=f[0],1);let p=[];for(let g=0;g<6912;g++){let[v,m]=On(g),u=Math.hypot(v-c,m-h);u<f[1]&&u>f[0]&&p.push(g)}return{x:c,z:h,cells:p,need:d?.45:$x,drunk:0,full:!1}}),a(l(e[0],e[1],wc,.16),3,.38),this.springCells=[];for(let c=0;c<6912;c++)this.kind[c]===3&&this.hollow[c]>.3&&this.springCells.push(c);this.level=this.ground[Xe(...e)]-.045,this.flowers=(t.f||[]).map(([c,h])=>({x:c,z:h,open:!1,cells:this.near(c,h,.52)})),t.pond&&(this.pondCells=this.near(...t.pond.slice(0,2),t.pond[2]*.6)),this.afloat=!1,this.turning=0,this.done=!1,this.shape()}near(t,e,n){let s=[];for(let r=0;r<6912;r++){let[o,a]=On(r);Math.hypot(o-t,a-e)<n&&s.push(r)}return s}shape(){for(let t=0;t<6912;t++)this.bed[t]=this.floor(t);this.changed=!0}floor(t){return this.kind[t]===1?this.ground[t]+.6:this.ground[t]-Math.max(this.hollow[t],this.dug[t])}dig(t,e,n=t,s=e,r=!1){let a=Be(Math.floor((Math.min(t,n)-.37)/.125),1,94),l=Be(Math.ceil((Math.max(t,n)+.37)/.125),1,94),c=Be(Math.floor((Math.min(e,s)-.37)/.125),1,70),h=Be(Math.ceil((Math.max(e,s)+.37)/.125),1,70),d=0;for(let f=c;f<=h;f++)for(let p=a;p<=l;p++){let g=f*96+p;if(this.kind[g]===1||this.kind[g]===3||this.kind[g]===4)continue;let v=qa((p+.5)*.125,(f+.5)*.125,t,e,n,s);if(v>.37)continue;let m=.34*cs(Be((.37-v)/(.37*.62))),u=this.dug[g],y=r?Math.min(u,.34-m<.03?0:.34-m):Math.max(u,m);if(Math.abs(y-u)<.002)continue;this.dug[g]=y;let _=this.floor(g);r&&(this.water[g]=Math.max(0,this.water[g]-(_-this.bed[g]))),this.bed[g]=_,d++}return d&&(this.changed=!0),d}gate(t,e,n=.9){let s=this.gates.find(r=>Math.hypot(r.x-t,r.z-e)<n);if(!s)return null;s.open=!s.open;for(let r of s.cells)this.kind[r]=s.open?2:1,this.hollow[r]=s.open?.34:0,this.bed[r]=this.floor(r),s.open||(this.water[r]=0);return this.changed=!0,s}update(t){this.t+=t,this.owed=Math.min(8,(this.owed||0)+t*Yx/qu);let e=Math.floor(this.owed);this.owed-=e;for(let n=0;n<e;n++)this.flow(qu);this.look(t)}flow(t){let{water:e,bed:n,fx:s,fz:r,scale:o}=this,a=t/.125;{let h=Zx*t/(this.springCells.length*.125*.125);for(let d of this.springCells){let f=this.level-n[d]-e[d];f>0&&(e[d]+=Math.min(f,h*1.6))}}for(let c=0;c<72;c++)for(let h=0,d=c*96;h<96;h++,d++){if(h<95){let f=n[d]+e[d],p=n[d+1]+e[d+1],g=Math.max(f,p)-Math.max(n[d],n[d+1]);s[d]=g>1e-4?(s[d]+Yu*g*t*((f-p)/.125))/(1+t*Zu/g):0}if(c<71){let f=n[d]+e[d],p=n[d+96]+e[d+96],g=Math.max(f,p)-Math.max(n[d],n[d+96]);r[d]=g>1e-4?(r[d]+Yu*g*t*((f-p)/.125))/(1+t*Zu/g):0}}if(this.map.rain)for(let c=0;c<6912;c++)(this.kind[c]===2||this.kind[c]===0&&this.dug[c]>.12)&&e[c]<.12&&(e[c]+=t*.006);for(let c=0;c<72;c++)for(let h=0,d=c*96;h<96;h++,d++){let f=Math.max(0,s[d])+Math.max(0,r[d])+(h?Math.max(0,-s[d-1]):0)+(c?Math.max(0,-r[d-96]):0);o[d]=f*a>e[d]?e[d]/(f*a):1}for(let c=0;c<72;c++)for(let h=0,d=c*96;h<96;h++,d++)h<95&&s[d]&&(s[d]*=s[d]>0?o[d]:o[d+1]),c<71&&r[d]&&(r[d]*=r[d]>0?o[d]:o[d+96]);for(let c=0;c<72;c++)for(let h=0,d=c*96;h<96;h++,d++){let f=e[d]+a*((h?s[d-1]:0)-s[d]+(c?r[d-96]:0)-r[d]);f>0&&this.kind[d]===0&&(f-=t*(this.dug[d]>.12?.0025:.055)),e[d]=f>1e-5?f:0}let l=(c,h,d)=>{let f=Xe(...c),p=Xe(...h),g=_=>n[_]+e[_],v=d?e[f]>.05?.9:0:Be((g(f)-g(p))*7,-1.2,1.2),m=v>0?f:p,u=v>0?p:f;if(v=Math.min(Math.abs(v)*t,e[m]*.4*9*.125*.125),v<=0)return 0;let y=(_,x)=>{for(let w of[-97,-96,-95,-1,0,1,95,96,97])e[_+w]=Math.max(0,e[_+w]+x*v/(9*.125*.125))};return y(m,-1),y(u,1),v/t};if(this.map.tunnel&&(this.through=l(...this.map.tunnel,!1)),this.map.wheel){let c=l(...this.map.wheel,!0);this.turning+=(c*5-this.turning)*Math.min(1,t*3)}for(let c of this.roots)if(c.full)for(let h of c.cells)e[h]>.2&&(e[h]-=(e[h]-.2)*Math.min(1,t*9));else{let h=0;for(let d of c.cells){let f=Math.min(e[d],.3*t);e[d]-=f,h+=f*.125*.125}c.drunk+=h,c.drunk>=c.need&&(c.full=!0,this.events.push(["full",c]))}}look(t){let e=this.water,n=(r,o=.02)=>{let a=0;for(let l of r)e[l]>o&&a++;return a};for(let r of this.flowers)!r.open&&n(r.cells)>4&&(r.open=!0,this.events.push(["flower",r]));this.pondCells&&!this.afloat&&n(this.pondCells,.16)>this.pondCells.length*.8&&(this.afloat=!0,this.events.push(["pond"])),!this.done&&this.roots.every(r=>r.full)&&(this.done=!0,this.events.push(["done"]));let s=this.damp;for(let r=0;r<6912;r++)e[r]>.006?s[r]=Math.min(1,s[r]+t*3):s[r]>0&&(s[r]=Math.max(0,s[r]-t*.05));for(let r=1;r<71;r++)for(let o=1,a=r*96+1;o<95;o++,a++)if(s[a]<.75){let l=Math.max(s[a-1],s[a+1],s[a-96],s[a+96])-.24;l>s[a]&&(s[a]+=(l-s[a])*Math.min(1,t*1.6))}}way(t=this.roots[0],e=[this.map.s]){let a=new Float32Array(1728).fill(1e9),l=new Int32Array(1728).fill(-1),c=[],h=new Uint8Array(1728),d=(x,w)=>Be(Math.floor(x/.25),0,47)+Be(Math.floor(w/.25),0,35)*48,f=x=>[(x%48+.5)*.25,(Math.floor(x/48)+.5)*.25],p=d(t.x,t.z),g=(x,w)=>{let S=0;for(let T=-2;T<=2;T++)for(let P=-2;P<=2;P++){let b=x+T*.11,M=w+P*.11;if(b<.2||M<.2||b>12-.2||M>9-.2)return 3;let C=Xe(b,M);this.kind[C]===1&&!this.gates.some(D=>D.cells.includes(C))&&S++}return S>5?3:S>0?1:0},v=Array.from({length:1728},(x,w)=>g(...f(w))),m=Array.from({length:1728},(x,w)=>this.ground[Xe(...f(w))]),u=this.roots.filter(x=>x!==t),y=(x,w)=>u.some((S,T)=>Math.hypot(x-S.x,w-S.z)<(S===this.roots[0]?1.2:.95));for(let x of e)y(...x)||(a[d(...x)]=0,c.push(d(...x)));let _=[...this.map.tunnel?[this.map.tunnel,[...this.map.tunnel].reverse()]:[],...this.map.wheel?[this.map.wheel]:[]].map(([x,w])=>[d(...x),d(...w)]);for(;c.length;){let x=0;for(let b=1;b<c.length;b++)a[c[b]]<a[c[x]]&&(x=b);let w=c.splice(x,1)[0];if(h[w])continue;h[w]=1;let[S,T]=f(w);if(Math.hypot(S-t.x,T-t.z)<.85){let b=[];for(let M=w;M>=0;M=l[M])b.push(M);return b.reverse().map(f)}let P=(b,M)=>{a[w]+M<a[b]&&(a[b]=a[w]+M,l[b]=w,c.push(b))};for(let[b,M]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let C=w%48+b,D=Math.floor(w/48)+M;if(C<0||D<0||C>=48||D>=36)continue;let R=C+D*48;v[R]>2||y(...f(R))||P(R,Math.hypot(b,M)*(1+v[R]*1.2)+60*Math.max(0,m[R]-m[w]-.004))}for(let[b,M]of _)b===w&&P(M,1)}return null}route(){let t=new Int32Array(6912).fill(-2),e=[Xe(...this.map.s)],n=this.water,s=this.roots[0],r=this.map.tunnel?.map(a=>Xe(...a)),o=this.map.wheel?.map(a=>Xe(...a));t[e[0]]=-1;for(let a=0;a<e.length;a++){let l=e[a],[c,h]=On(l);if(Math.hypot(c-s.x,h-s.z)<Ya[1]-.1){let f=[];for(let p=l;p>=0;p=t[p])f.push(On(p));return f.reverse()}let d=[l+1,l-1,l+96,l-96];for(let f of[r,o])if(f){let p=f.findIndex(g=>g===l);p>=0&&d.push(f[1-p])}for(let f of d)f>=0&&f<6912&&t[f]===-2&&(n[f]>.02||this.kind[f]===3)&&(t[f]=l,e.push(f))}return[this.map.s,[s.x,s.z]]}pack(){let t="";for(let e=0;e<72;e+=2)for(let n=0;n<96;n+=12){let s=0;for(let r=0;r<6;r++)this.dug[(e+1)*96+n+r*2+1]>.34*.45&&(s|=1<<r);t+=String.fromCharCode(48+s)}return t+"."+this.gates.map(e=>e.open?1:0).join("")+"."+this.flowers.map(e=>e.open?1:0).join("")}unpack(t){let[e,n="",s=""]=String(t).split(".");if(e.length!==72/2*(96/12))return;let r=0,o=new Float32Array(6912);for(let a=0;a<72;a+=2)for(let l=0;l<96;l+=12){let c=e.charCodeAt(r++)-48;for(let h=0;h<6;h++)if(c>>h&1)for(let d of[0,1,96,97])o[a*96+l+h*2+d]=1}for(let a=2;a<70;a++)for(let l=2;l<94;l++){let c=a*96+l;if(this.kind[c]!==0&&this.kind[c]!==2)continue;let h=0;for(let d=-2;d<=2;d++)for(let f=-2;f<=2;f++)h+=o[c+d+f*96];this.dug[c]=.34*cs(Be(h/25*1.7))}[...n].forEach((a,l)=>a==="1"&&this.gates[l]&&!this.gates[l].open&&this.gate(this.gates[l].x,this.gates[l].z)),[...s].forEach((a,l)=>{this.flowers[l]&&(this.flowers[l].open=a==="1")}),this.shape()}};var us=.46,sr=(i,t,e)=>new F(i,t,e),Jx=sr(0,1,0),Bn=(i,t)=>[i-12/2,t-9/2],$a=class{constructor(t){this.w=t,this.group=new Ke,this.after=new Ke,this.group.visible=this.after.visible=!1,t.stage.scene.add(this.group),t.stage.after.add(this.after),this.reach=10.5,this.rich=t.rich,this.field=new Ks(-12,-10,24,20,this.rich?4:2.5),this.surround(),this.parts=[],this.made={};let e=new Float32Array(6912*2),n=new Uint16Array(6745*6),s=0;for(let l=0;l<71;l++)for(let c=0;c<95;c++){let h=l*96+c;n.set([h,h+96,h+96+1,h,h+96+1,h+1],s),s+=6}let r=this.soil=new Oe,o=(l,c)=>{let h=new Te(new Float32Array(6912*c),c);return h.setUsage(ss),r.setAttribute(l,h),h.array};this.P=o("position",3),this.Nn=o("normal",3),this.Co=o("color",3),this.M=o("aM",4),this.Xx=o("aX",2);for(let l=0;l<6912;l++){let[c,h]=On(l),[d,f]=Bn(c,h);this.P[l*3]=d,this.P[l*3+2]=f,e[l*2]=d,e[l*2+1]=f,this.M[l*4]=ri.earth,this.M[l*4+2]=-1,this.Xx[l*2]=1}r.setAttribute("uv",new Te(e,2)),r.setIndex(new Te(n,1)),r.boundingSphere=new ni(sr(0,.5,0),9),this.soilMesh=new pe(r,t.mat),this.soilMesh.receiveShadow=!0,this.soilMesh.castShadow=this.rich,this.group.add(this.soilMesh);let a=this.flow=new Oe;a.setAttribute("position",new Te(this.WP=new Float32Array(this.P),3).setUsage(ss)),a.setAttribute("aFlow",new Te(this.WF=new Float32Array(6912*4),4).setUsage(ss)),a.setIndex(new Te(n,1)),a.boundingSphere=r.boundingSphere,this.waterMesh=new pe(a,Fa(t.q)),this.waterMesh.renderOrder=1,this.after.add(this.waterMesh),this.wet=new Float32Array(6912),this.tuftCount=this.rich?5200:1100,this.tufts=In(Tr.grass(),ai({simple:!0},{bump:!1,detail:!1}),this.tuftCount),this.tufts.setColorAt(0,new xt("#fff")),this.tufts.receiveShadow=!0,this.group.add(this.tufts),this.trowel=this.mesh(Vu().geometry()),this.trowel.visible=!1,this.jaldi=this.mesh(this.keep("jaldi",Ga)),this.jaldi.scale.setScalar(1.15),this.walk=0,this.hintMesh=In(new Ai(.075,8,6),new Qi({color:"#ffd66b",transparent:!0,opacity:.95,fog:!1}),60),this.group.add(this.hintMesh),this.hintT=9,this.drops=In(new ii(this.rich?.012:.022,.42,.012),new Qi({color:"#d5e8ea",transparent:!0,opacity:this.rich?.34:.45,fog:!1}),this.rich?260:110),this.group.add(this.drops)}keep(t,e){return this.made[t]||=e().geometry()}mesh(t,e=!0){let n=new pe(t,this.w.mat);return n.castShadow=e,n.receiveShadow=!0,this.group.add(n),n}surround(){let t=new Nt,e=new Nt,n=rs(4),s=this.rich;this.lampsHere=[],t.paint("flagstone","#978a6e").floor(-13,-9,13,10,0,s?2:4),t.paint("brick","#8a7a60").floor(-13,5.2,13,6.9,.008,4);for(let[l,c]of[[-7.4,8.2],[7.4,8.2],[0,5]])os(t,l,0,-7.5,c,l?1.7:1.15,1,l+9);for(let l of[-3,3])t.paint("cutstone","#c6b28c").box(l,0,-7.4,.7,2.1,.7,{bevel:.05,ao:.3}),t.paint("plaster",Kt.lime).box(l,2.1,-7.4,.86,.1,.86,{bevel:.03}),yn(t,l,2.2,-7.4,1.25,{hang:!1}),this.lampsHere.push({x:l,y:2.45,z:-7.4,power:.9,reach:5});for(let[l,c]of[[-10.6,3],[10.6,5]])os(t,l,0,-.5,1,1.4,12,c);for(let[l,c]of[[-7.4,-5.5],[7.4,-5.5],[-7.4,5.5],[7.4,5.5],[0,-5.5]])t.paint("cutstone","#c6b28c").turn(l,0,c,[[.2,0],[.2,.12],[.11,.2],[.09,1.05],[.17,1.14],[.17,1.22],[0,1.22]],8,{hard:!0}),yn(t,l,1.22,c,1.15,{hang:!1}),this.lampsHere.push({x:l,y:1.45,z:c,power:1.1,reach:8.5});for(let[l,c,h,d,f]of[[-8.6,4.4,1.35,Kt.clay,"#e2604c"],[-8.9,2.9,1.05,"#2a6f7b","#f3d27a"],[8.7,4.2,1.35,"#2a6f7b","#e9843c"],[8.9,-3.6,1.2,Kt.clay,"#f4ead2"],[-8.8,-4.2,1.2,Kt.clay,"#e9843c"]])Ha(t,l,c,h,d),as(t,l,.62*h,c,.42*h,.32*h,46,"#4a7a3c",{size:.15,seed:l,fruit:{color:f,r:.07,every:4,rose:!0}});for(let[l,c,h]of[[-11.6,-9.6,5.4],[-9.2,-10.2,4.6],[-5.4,-10.4,5.2],[-1.6,-10.8,4.4],[1.8,-10.8,4.7],[5.6,-10.3,5.3],[9.4,-10.1,4.7],[11.8,-9.4,5.5],[-13.4,-5,5],[-13.8,0,4.6],[-13.3,5,5.2],[13.4,-4,5]])Rr(e,l,0,c,h,l+c);e.paint("earth","#8d8a58"),e.floor(-70,-90,70,40,-.05,s?5:8,(l,c)=>{let h=Math.max(0,Math.hypot(l*.8,c)-17);return-.05+ne(0,50,h)*(9+6*Math.sin(l*.07+1)*Math.cos(c*.06))});for(let l of[t,e])this.mesh(l.geometry(),l===t);let r=["#6c8440","#7d8f4a","#5c7839","#8a9450"],o=(l,c)=>Ri("flagstone",l,c)<.22,a=(l,c)=>Math.abs(l)>6.5||Math.abs(c)>5;this.clumps=ka([{kind:"moss",count:9e3,spot:l=>{let c=l()*20-10,h=l()*15-7;return a(c,h)&&o(c,h)&&!(h>5.2&&h<6.9)?[c,-.008,h,.36+l()*.55,r[l()*4|0]]:null}},{kind:"grass",count:3200,spot:l=>{let c=l(),h=c<.6?l()*20-10:(l()<.5?-1:1)*(6.45+l()*l()*.7),d=c<.6?l()<.5?-4.95-l()*l()*1.2:4.95+l()*l()*.3:l()*11-5.5;return a(h,d)&&o(h,d)?[h,0,d,.5+l()*.6,["#7f8f45","#6b7f3b","#96984f"][l()*3|0]]:null}},{kind:"petal",count:900,spot:l=>{let c=l()*20-10,h=l()*14-6.5;return a(c,h)?[c,.01,h,.8+l()*.7,pn[l()*4|0]]:null}}],this.w.q.scatter*1.4>1?1:this.w.q.scatter*1.4,n,{patch:7}),this.group.add(this.clumps)}high(t,e){let n=Bt(t+12/2,.07,12-.07),s=Bt(e+9/2,.07,9-.07);return us+this.plot.ground[Xe(n,s)]}open(t,e,n,s){for(let x of this.parts)this.group.remove(x),x.own&&x.geometry.dispose();this.parts=[];let r=(x,w=!0,S=!0)=>{let T=this.mesh(x,S);return T.own=w,this.parts.push(T),T},o=this.plot=new Za(t);this.id=e,this.step=n,s&&o.unpack(s);let a=(x,w)=>us+o.ground[Xe(x,w)],l=(x,w)=>Bn(x,w),c=new Nt;c.paint("cutstone","#b9a27c");let h=(x,w,S,T)=>{let P=Math.round(Math.hypot(S-x,T-w)/.6);for(let b=0;b<P;b++){let M=(b+.5)/P,C=wt(x,S,M),D=wt(w,T,M),R=a(Bt(C,.1,12-.1),Bt(D,.1,9-.1))+.07+Rt(b,x+T)*.03,[L,N]=l(C,D),z=Math.hypot(S-x,T-w)/P-.015;c.box(L,0,N,w===T?z:.36,R,w===T?.36:z,{bevel:.035,ao:.35,skip:"Y"})}};h(-.3,-.12,12+.3,-.12),h(-.3,9+.12,12+.3,9+.12),h(-.12,0,-.12,9),h(12+.12,0,12+.12,9);let[d,f]=l(...t.s);this.turned=t.s[0]>t.t[0],Du(c,d,a(...t.s),f,wc,this.turned?-Math.PI/2:Math.PI/2);for(let[x,w]of o.roots.entries())Cr(c,...l(w.x,w.z).flatMap((S,T)=>T?[a(w.x,w.z),S]:[S]),x?.72:Ya[1]);(t.rocks||[]).forEach(([x,w,S],T)=>{let[P,b]=l(x,w);Lu(c,P,a(x,w)-.04,b,S*.98,T*2.3+x)});for(let[x,w,S,T]of t.walls||[]){let P=(t.gates||[]).filter(C=>x===S?Math.abs(C[0]-x)<.3:Math.abs(C[1]-w)<.3).map(C=>x===S?C[1]:C[0]).sort((C,D)=>C-D),b=x===S?w:x,M=x===S?T:S;for(let C of[...P,M+.75]){let D=Math.min(M,C-.75);if(D>b+.1){let R=l(...x===S?[x,b]:[b,w]),L=l(...x===S?[x,D]:[D,w]);Ar(c,...R,...L,Math.min(a(x,Bt(b,.1,9-.1)),a(S,Bt(D,.1,9-.1)))-.12,.62)}b=C+.75}}if(t.step){let x=t.step[0],[w]=l(x,0),S=a(x-.3,4.5)-.42;Ar(c,w,-9/2+.05,w,9/2-.05,S,a(x+.3,4.5)-S-.02,.42)}if(this.gates=o.gates.map(x=>{let[w,S]=l(x.x,x.z),T=a(x.x,x.z);Fu(c,w,T,S);let P=r(this.keep("gate",Nu),!1);return P.position.set(w,T-.3,S),{g:x,m:P,y:T-.3}}),t.tunnel&&t.tunnel.forEach(([x,w],S)=>{let T=t.tunnel[1-S],[P,b]=l(x,w);Uu(c,P,a(x,w),b,T[0]>x?-Math.PI/2:Math.PI/2)}),this.wheel=null,t.wheel){let[x,w]=t.wheel,[S,T]=l(...x),[P,b]=l(...w),M=a(...x)+.42;Ou(c,S,M-.05,T),this.wheel=r(this.keep("wheel",ku),!1),this.wheel.position.set(S,M,T);let C=[S+.34,M+1.02,T],D=[P-.12,a(...w)+.42,b];Bu(c,C,D,(R,L)=>this.high(R,L)),this.pour=[C,D]}if(r(c.geometry()),this.flowers=o.flowers.map((x,w)=>{let S=pn[(w+n*2+e.length)%pn.length],[T,P]=l(x.x,x.z),b=r(this.keep("shut",()=>er(!1,S)),!1),M=r(this.keep("open"+S,()=>er(!0,S,S==="#f3d27a"?Kt.clay:Kt.gold)),!1);for(let C of[b,M])C.position.set(T,a(x.x,x.z),P),C.rotation.y=w*2+n,C.scale.setScalar(1.35);return b.visible=!x.open,M.visible=x.open,{f:x,shut:b,open:M,c:S,t:9}}),this.ducks=[],t.pond){let[x,w,S]=t.pond;for(let T=0;T<4;T++){let P=r(this.keep(T?"duckling":"duck",()=>Wa(T>0)),!1);this.ducks.push({m:P,x,z:w,r:S*.5,i:T,y:a(x,w)})}}let p=o.roots[0],[g,v]=l(p.x,p.z);if(this.treeAt=[g,a(p.x,p.z),v],this.tree=null,this.setTree(n===0?0:n===1?1:n===2?2:"green"),t.share){let[x,w]=l(...t.share);this.little=r(this.keep("rose1",()=>nr("rose",1)),!1),this.little.position.set(x,a(...t.share),w),this.little.scale.setScalar(1.3)}else this.little=null;let m=rs(11+n),u=new xt,y=new Yt,_=new be;this.tuft=[];for(let x=0;this.tuft.length<this.tuftCount&&x<this.tuftCount*30;x++){let w=.15+m()*(12-.3),S=.15+m()*(9-.3),T=Xe(w,S),P=Ri("plaster",w*.6+n,S*.6);if(o.kind[T]!==Ui.SOIL||P<.36+m()*.26)continue;let b=this.tuft.length,[M,C]=l(w,S),D=.5+m()*.75;y.compose(sr(M,a(w,S)-.02,C),_.setFromAxisAngle(Jx,m()*Qt),sr(D,D*.85,D)),this.tufts.setMatrixAt(b,y),this.tufts.setColorAt(b,u.set(m()<.05?["#fff3d6","#f3d27a","#f7e8e0"][m()*3|0]:["#7fa045","#6b8f3b","#a3a950","#86ad4a"][m()*4|0]).multiplyScalar(.85+m()*.4)),this.tuft.push({i:T,m:y.clone(),gone:!1})}this.tufts.count=this.tuft.length,this.tufts.instanceColor.needsUpdate=!0,this.tufts.instanceMatrix.needsUpdate=!0,this.lamps=this.lampsHere.map(x=>({...x})),this.mist=[[d,a(...t.s)-.05,f,1.5,1.7]],this.wet2=null,this.paintSoil(),this.drawWater(),this.hintT=9,this.hintMesh.count=0,this.trowel.visible=!1,this.beat=0,this.w.show(this)}setTree(t,e){if(this.tree&&(this.group.remove(this.tree),this.parts=this.parts.filter(s=>s!==this.tree),this.tree.geometry.dispose(),this.tree=null),!t)return;let n=this.mesh(nr(this.id,t).geometry());n.own=!0,this.parts.push(n),n.position.set(...this.treeAt),n.rotation.y=.7,this.tree=n,this.grown=e?0:1,n.scale.setScalar(e?.01:1),n.userData.k=t===1?1.7:t===2?1.25:1,e||n.scale.setScalar(n.userData.k),this.w.shade()}dig(t,e,n){let s=this.plot,r=s.dig(t[0]+12/2,t[1]+9/2,e[0]+12/2,e[1]+9/2,n);if(r){let o=this.high(...e);this.w.rnd()<.6&&this.w.burst(e[0],o+.05,e[1],n?["#8a6a44","#7a5c3a"]:["#6b4a2c","#7a5836","#54391f"],this.rich?4:2,{up:1.5,out:.9,size:.9,fall:6,long:.7})}return r}hint(t){this.dots=[];let e=0;for(let n=1;n<t.length;n++){let[s,r]=t[n-1],[o,a]=t[n],l=Math.hypot(o-s,a-r);if(l>1){e=0;continue}e+=l,e>.34&&(e=0,this.dots.push(Bn(o,a)))}this.hintT=0}paintSoil(){let t=this.plot,{P:e,Nn:n,Co:s,M:r,Xx:o}=this,a=t.bed,l=v=>us+(t.kind[v]===Ui.HARD?t.ground[v]:a[v]),c=[.215,.122,.058],h=[.135,.068,.03],d=[.06,.032,.016],f=[.4,.33,.225],p=[.13,.185,.045];for(let v=0;v<6912;v++)e[v*3+1]=l(v);for(let v=0;v<72;v++)for(let m=0,u=v*96;m<96;m++,u++){let y=e[(m?u-1:u)*3+1],_=e[(m<95?u+1:u)*3+1],x=e[(v?u-96:u)*3+1],w=e[(v<71?u+96:u)*3+1],S=(y-_)/(2*.125),T=(x-w)/(2*.125),P=1/Math.hypot(S,1,T);n[u*3]=S*P,n[u*3+1]=P,n[u*3+2]=T*P;let b=t.kind[u]===Ui.LINED||t.kind[u]===Ui.SPRING||t.kind[u]===Ui.BASIN,M=Bt(Math.max(t.dug[u],t.hollow[u])/.34),C=t.damp[u],D=b&&t.kind[u]!==Ui.BASIN&&t.dug[u]<.05?f:h,R=ne(.02,.5,M),L=m>1&&m<94&&v>1&&v<70?ne(.1,.8,Math.max(t.dug[u-2],t.dug[u+2],t.dug[u-192],t.dug[u+192],t.dug[u-96-1],t.dug[u+96+1],t.dug[u-96+1],t.dug[u+96-1])/.34):0,N=(1-L*.92)*(1-R)*ne(.36,.64,Ri("plaster",m*.075+this.step,v*.075))*.85;for(let z=0;z<3;z++){let $=wt(wt(c[z],p[z],N),D[z],R);$=wt($,D===f?f[z]*.42:d[z],C*.8),s[u*3+z]=$}r[u*4]=D===f&&R>.4?ri.cutstone:ri.earth,r[u*4+2]=C>.05?wt(.95,.32,C):-1,o[u*2]=1-.42*Bt((y+_+x+w)/4-e[u*3+1],0,.12)/.12-.22*M}for(let v of["position","normal","color","aM","aX"])this.soil.attributes[v].needsUpdate=!0;let g=!1;this.tuft?.forEach((v,m)=>{let u=t.dug[v.i]>.05||t.dug[v.i+1]>.12||t.dug[v.i-1]>.12||t.dug[v.i+96]>.12||t.dug[v.i-96]>.12||t.water[v.i]>.06;u!==v.gone&&(v.gone=u,g=!0,this.tufts.setMatrixAt(m,u?new Yt().makeScale(0,0,0):v.m))}),g&&(this.tufts.instanceMatrix.needsUpdate=!0)}drawWater(){let t=this.plot,e=t.water,n=t.bed,{WP:s,WF:r,wet:o}=this;for(let a=0;a<6912;a++)o[a]=e[a]>.012?1:0;for(let a=0;a<72;a++)for(let l=0,c=a*96;l<96;l++,c++){let h,d,f=e[c],p=t.fx[c],g=t.fz[c],v=Math.max(.05,e[c]);if(o[c])h=n[c]+e[c],d=1;else{let u=0,y=0;for(let _ of[l?-1:0,l<95?1:0,a?-96:0,a<71?96:0,l&&a?-97:0,l<95&&a?-95:0,l&&a<71?95:0,l<95&&a<71?97:0])_&&o[c+_]&&(u++,y+=n[c+_]+e[c+_]);u?(h=y/u,d=.5,f=0):(h=(t.kind[c]===Ui.HARD?t.ground[c]:n[c])-.3,d=0,f=0)}s[c*3+1]=us+h;let m=.35;r[c*4]+=(Bt(p/v,-2,2)-r[c*4])*m,r[c*4+1]+=(Bt(g/v,-2,2)-r[c*4+1])*m,r[c*4+2]=f,r[c*4+3]=d}this.flow.attributes.position.needsUpdate=this.flow.attributes.aFlow.needsUpdate=!0}tick(t){let e=this.plot,n=this.w.time,s=this.calm;e.update(t),this.beat=(this.beat||0)+1;let r=this.rich?1:2;if(this.beat%r===0&&this.drawWater(),e.changed||this.beat%(this.rich?8:14)===0&&(this.soaked=!this.soaked||!0)){let o=e.changed;e.changed=!1,this.paintSoil(),o&&(this.rich||this.beat%6===0)&&this.w.shade()}for(let o of this.gates){let a=o.y+(o.g.open?.86:0);Math.abs(o.m.position.y-a)>.004&&(o.m.position.y+=(a-o.m.position.y)*Math.min(1,t*7),this.w.shade())}if(this.wheel&&(this.wheel.rotation.z-=e.turning*t*.55,e.turning>.3&&this.beat%3===0)){let[o,a]=this.pour,l=this.w.rnd();this.w.burst(wt(o[0],a[0],l),wt(o[1],a[1],l)+.08,wt(o[2],a[2],l),["#bfe6ea","#e8f6f4"],1,{up:.3,out:.15,size:.55,fall:3,long:.45,wide:.05}),this.w.burst(...a,["#cfecee"],1,{up:.2,out:.3,size:.6,fall:5,long:.4,wide:.08}),this.beat%6===0&&this.w.shade()}for(let o of this.flowers)if(o.f.open&&!o.open.visible&&(o.open.visible=!0,o.shut.visible=!1,o.t=0),o.t<1){o.t+=t*1.6;let a=Bt(o.t);o.open.scale.setScalar(1.35*(ne(0,.6,a)+Math.sin(a*9)*.12*(1-a))),this.w.shade()}if(this.ducks.length){let o=this.floatT=e.afloat?Math.min(1,(this.floatT||0)+t*.7):0;for(let a of this.ducks){let l=n*.42-a.i*.52,[c,h]=Bn(a.x+Math.cos(l)*a.r,a.z+Math.sin(l)*a.r),[d,f]=Bn(Bt(a.x+(a.r*2.75+.1)*Math.cos(2.3+a.i*.3),.5,12-.5),Bt(a.z+(a.r*2.75+.1)*Math.sin(2.3+a.i*.3),.5,9-.5)),p=ne(0,1,o),g=us+e.bed[Xe(a.x,a.z)]+e.water[Xe(a.x,a.z)];a.m.position.set(wt(d,c,p),wt(this.high(d,f),g-.045,p)+(p>0&&p<1?Math.sin(p*Math.PI)*.5:Math.sin(n*2+a.i)*.012*p),wt(f,h,p)),a.m.rotation.y=p>.5?-l-Math.PI/2:-2.6+a.i*.2+Math.sin(n*.8+a.i)*.15}this.beat%5===0&&this.rich&&this.w.shade()}if(this.tree&&this.grown<1){this.grown=Math.min(1,this.grown+t*.75);let o=this.grown,a=ne(0,.75,o)+Math.sin(o*10)*.07*(1-o);this.tree.scale.set(a*(1+.1*Math.sin(o*12)*(1-o)),a,a).multiplyScalar(this.tree.userData.k),this.w.shade()}if(this.little&&e.roots[1]?.full&&!this.little.big&&(this.little.big=!0,this.little.geometry=this.keep("rose3",()=>nr("rose","fruit")),this.little.scale.setScalar(.9),this.w.shade()),this.drops.count=0,e.map.rain&&!s){let o=new Yt,a=this.drops.count=this.drops.instanceMatrix.count;for(let l=0;l<a;l++){let c=7.5-(n*(6.5+Rt(l,4)*2)+Rt(l,7)*7.5)%7.5;this.drops.setMatrixAt(l,o.makeTranslation((Rt(l)-.5)*17,c,(Rt(l,2)-.5)*14+.5))}this.drops.instanceMatrix.needsUpdate=!0}if(s)this.jaldi.position.set(-3,.01,6);else{this.walk+=t*.055;let o=this.walk%26/13,a=o>1,l=a?2-o:o;this.jaldi.position.set(-6.4+l*12.8,.01,6+Math.sin(l*9)*.25),this.jaldi.rotation.set(0,a?Math.PI:0,Math.sin(n*3)*.02)}if(this.hintT<5){this.hintT+=t;let o=new Yt,a=new be,l=Math.min(60,this.dots.length),c=1-ne(4,5,this.hintT);for(let h=0;h<l;h++){let[d,f]=this.dots[h],p=Bt(this.hintT*14-h)*c*(.8+.35*Math.sin(n*6-h*.6));this.hintMesh.setMatrixAt(h,o.compose(sr(d,this.high(d,f)+.12,f),a,sr(p,p,p)))}this.hintMesh.count=l,this.hintMesh.instanceMatrix.needsUpdate=!0}else this.hintMesh.count=0}home(){let t=this.w.tall,e=t?.5:.62,n=this.turned?-1:1;return t?{x:.25*n,y:.4,z:0,a:n*Math.PI/2,p:e,d:Math.min(34,this.w.far(4.3,7.2))}:{x:0,y:.4,z:.15,a:0,p:e,d:this.w.far(6.9,5)}}sun(){return[0,0,0]}};var Kx={"al-fatihah":[{s:[1.3,4.5],t:[10.5,4.5],f:[[4,2.9],[6.6,6.3],[8.7,2.9]]},{s:[1.3,2.4],t:[10.5,6.6],rocks:[[5,4.2,.95],[6.7,2.9,.6]],f:[[3.2,5.9],[6.9,6.7],[8.9,3.6]]},{s:[1.3,6.6],t:[10.6,2.4],rocks:[[4.4,7.7,.75],[4.6,6.3,.75],[4.4,4.9,.75],[7.7,1.2,.75],[7.9,2.6,.75],[7.7,4,.75]],f:[[2.9,3.3],[6.2,2.6],[9.2,6.4]]}],"an-nas":[{s:[1.3,4.5],t:[10.6,4.5],old:[[[3.3,4.5],[5,4.5],[5,2.6],[6.9,2.6]]],rocks:[[6.6,4.9,.8],[3.6,6.7,.6]],f:[[2.6,2.6],[7.4,7],[8.9,2.7]]},{s:[1.3,1.6],t:[10.6,7.2],rocks:[[3.6,2.5,.75],[5.2,4.1,.8],[6.9,5.7,.8],[8.6,3.1,.7]],f:[[2.3,5.2],[6.7,2],[9.7,4.7]]},{s:[1.3,4.5],t:[10.6,4.5],pond:[5.8,4.5,1.3],rocks:[[5.7,1.1,.8],[5.6,2.3,.6],[5.7,7.9,.8],[5.6,6.7,.6],[8.5,4.5,.7]],f:[[3.1,6.6],[7.8,2.6],[8,6.9]]}],"al-falaq":[{s:[1.3,4.5],t:[10.6,4.5],hills:[[6,4.5,2.7,.62]],f:[[3.2,7.2],[6,1.1],[9.1,2.4]]},{s:[1.3,7.3],t:[10.6,7.2],rocks:[[6,8.4,.7],[6,7.1,.72],[6,5.8,.72],[6.1,4.5,.7]],hills:[[3.3,2.6,1.7,.5]],f:[[4.3,5.8],[6,2.4],[8.3,4.4]]},{s:[1.3,1.8],t:[10.6,7],pond:[4.4,5.8,1.15],old:[[[6.5,5.8],[8.1,5.8],[8.1,4]]],rocks:[[7.4,2,.8],[3.9,2.9,.7],[9.8,4.4,.6]],f:[[1.6,5.2],[6.6,7.6],[8.2,2.9]]}],"al-ikhlas":[{s:[1.3,6.2],t:[10.6,6.2],walls:[[6,0,6,9]],gates:[[6,2.3]],f:[[3.6,4],[8,3],[8.3,7.8]]},{s:[1.3,2.3],t:[10.6,6.6],slope:.85,walls:[[4.4,0,4.4,9],[7.8,0,7.8,9]],gates:[[4.4,6.9],[7.8,2.1]],f:[[2.6,7.4],[6.1,4.2],[9.4,3.1]]},{s:[1.3,2.2],t:[10.6,2.4],walls:[[6,0,6,9]],tunnel:[[4.9,6.8],[7.1,6.8]],f:[[2.4,5.4],[8.6,7.8],[8.7,4.2]]}],"al-masad":[{s:[1.3,4.5],t:[10.6,4.5],walls:[[5.2,0,5.2,9]],tunnel:[[4.2,1.7],[6.3,7.3]],rocks:[[8.4,5.5,.7]],f:[[2.9,6.8],[6.4,4.9],[8.7,7.5]]},{s:[1.3,7.2],t:[10.6,1.9],walls:[[3.6,4.2,8.4,4.2]],gates:[],rocks:[[3.1,4.3,.75],[1.9,4.5,.7],[.8,4.4,.7]],f:[[5.2,6.9],[5.6,2.2],[9.6,6.6]]},{s:[1.3,4.5],t:[10.6,4.5],walls:[[4.2,0,4.2,9],[7.8,0,7.8,9]],gates:[[4.2,1.7]],tunnel:[[6.8,7.2],[8.9,7.2]],hills:[[6,3.8,1.5,.45]],f:[[2.6,7.2],[5.3,5.8],[9.4,1.9]]}],"an-nasr":[{s:[1.3,1.7],t:[10.6,7.1],pond:[4,6,1.2],walls:[[6.4,0,6.4,9]],gates:[[6.4,5.2]],f:[[1.6,4.7],[5.1,2.6],[8.6,3.5]]},{s:[1.3,7.2],t:[10.6,7.2],walls:[[5.8,3.2,5.8,9]],pond:[7.9,2.4,1.15],rocks:[[5.8,1,.8],[3.4,5.9,.7]],f:[[3.3,3.2],[7.6,5.7],[10.4,3.4]]},{s:[1.3,4.5],t:[10.6,4.5],walls:[[4,0,4,9],[8,0,8,9]],gates:[[4,7.1],[8,7.1]],tunnel:[[5.1,1.8],[6.9,5]],rocks:[[6,7.4,.85],[6,6.2,.6],[5.9,8.5,.6]],f:[[2.4,2],[5.4,3.7],[9.7,2.1]]}],"al-kafirun":[{s:[1.3,4.5],t:[10.6,4.5],step:[6,.55],wheel:[[5,4.5],[7,4.5]],f:[[3.3,2.6],[3.4,6.8],[8.7,6.6]]},{s:[1.3,1.9],t:[10.6,1.9],step:[6.4,.55],wheel:[[5.4,7],[7.4,7]],rocks:[[3.5,4.3,.8],[8.9,4.5,.75]],f:[[1.8,6.2],[5,2.6],[10.2,6.6]]},{s:[1.3,7],t:[10.6,6.9],pond:[3.8,2.8,1.2],step:[6.2,.55],wheel:[[5.2,6.2],[7.2,6.2]],rocks:[[3.4,7.8,.65],[3.5,6.6,.65],[3.4,5.4,.65],[9,6,.65]],f:[[1.4,4],[5.1,1.5],[8.8,3.6]]}],"al-kawthar":[{s:[1.3,4.5],t:[10.6,4.5],step:[5.4,.55],wheel:[[4.4,1.8],[6.4,1.8]],walls:[[8.4,0,8.4,9]],gates:[[8.4,6.6]],f:[[2.8,6.8],[6.8,4.4],[9.8,7.6]]},{s:[1.3,7.2],t:[10.6,1.8],step:[6.6,.55],wheel:[[5.6,1.8],[7.6,5.4]],old:[[[2.9,5.4],[2.9,3.4],[4.2,3.4]]],rocks:[[4.6,6,.8],[9.4,3.9,.6]],f:[[1.4,3.6],[5.4,7.7],[9.4,7.1]]},{s:[1.3,2],t:[10.6,6.9],hills:[[3.7,4.4,1.9,.55]],step:[6.6,.55],wheel:[[5.6,7],[7.6,2]],rocks:[[9.4,4.4,.8]],f:[[1.6,6.6],[4.8,1.8],[8,5]]}],"al-maun":[{s:[1.3,4.5],t:[10.6,4.5],walls:[[3.6,0,3.6,9]],tunnel:[[2.6,7.2],[4.6,7.2]],step:[6.8,.55],wheel:[[5.8,2],[7.8,2]],f:[[2,1.8],[5.2,4.6],[9,6.8]]},{s:[1.3,1.8],t:[10.6,7.2],pond:[3.4,6,1.2],step:[6,.55],wheel:[[5,2.4],[7,2.4]],rocks:[[3.3,2.8,.7],[4.6,3.9,.5],[8.6,5.2,.8]],f:[[1.3,4.4],[4.9,7.8],[9.7,2.6]]},{s:[1.3,7.1],t:[10.6,2],slope:.9,step:[5.2,.55],wheel:[[4.2,2.2],[6.2,2.2]],walls:[[7.9,0,7.9,9]],gates:[[7.9,7]],rocks:[[2.6,4.4,.8]],f:[[1.4,2.4],[6.6,4.8],[9.5,5.4]]}],quraysh:[{s:[1.3,4.5],t:[10.5,2.3],share:[8.4,7.2],f:[[3.8,2.4],[5.4,6.2],[10.4,5.4]]},{s:[1.3,1.8],t:[10.5,6.8],share:[4.2,7.2],walls:[[6.4,0,6.4,9]],gates:[[6.4,3]],f:[[1.6,5.4],[4.6,3.6],[8.8,3.2]]},{s:[1.3,7.2],t:[10.5,7],share:[4,2.2],rocks:[[6,8.3,.7],[6,7,.7],[6.1,5.7,.7]],pond:[7.4,2.8,1.15],f:[[1.6,3.8],[4.2,5.4],[10,3.6]]}],"al-fil":[{s:[1.3,4.5],t:[10.5,4.5],share:[3.8,7.4],step:[6,.55],wheel:[[5,2.4],[7,2.4]],f:[[2.4,2],[5,5.2],[9,6.8]]},{s:[1.3,2],t:[10.5,7],share:[10.2,2.2],slope:.95,walls:[[5.4,0,5.4,9]],tunnel:[[4.4,6.8],[6.5,5]],rocks:[[8.6,4.7,.7]],f:[[1.8,5.2],[3.8,3.4],[7.2,2.2]]},{s:[1.3,7.2],t:[10.5,2.1],share:[9.6,7.3],pond:[4,3.4,1.2],step:[6.4,.5],wheel:[[5.4,6.4],[7.4,4.6]],f:[[1.4,4.4],[4,1.3],[8.6,2.4]]}],"al-asr":[{s:[1.3,4.5],t:[10.5,6.8],share:[10.2,2],walls:[[4,0,4,9],[7.6,0,7.6,9]],gates:[[4,2],[7.6,4.6]],rocks:[[5.8,4.4,.75]],f:[[2.2,7.2],[5.8,6.9],[9,4.6]]},{s:[1.3,1.9],t:[10.5,1.9],share:[2.6,7.2],slope:.85,step:[5.6,.55],wheel:[[4.6,6],[6.6,6]],walls:[[8.4,0,8.4,9]],gates:[[8.4,3.4]],f:[[4.4,2.4],[6.9,2.6],[9.8,6.4]]},{s:[1.3,4.5],t:[10.5,6.9],share:[10.3,2.1],pond:[3.9,6.8,1.15],walls:[[5.8,0,5.8,3.6]],step:[5.8,.5],wheel:[[4.8,4.6],[6.8,4.6]],hills:[[8.6,4.6,1.2,.3]],f:[[1.6,7.6],[3.4,2],[7.6,7.4]]}],"waking-up":[{s:[10.7,4.5],t:[1.5,4.5],rocks:[[6.2,4.5,.9]],f:[[8.4,2.6],[5.6,6.9],[3.6,2.6]]},{s:[10.7,1.8],t:[1.5,7.1],hills:[[6.2,4.6,1.9,.5]],f:[[9.6,5],[6.4,7.8],[3.4,3]]},{s:[10.7,7.1],t:[1.5,2],pond:[6.2,4.4,1.25],rocks:[[8.3,4.1,.7],[3.9,5.9,.75],[4,1.5,.6]],f:[[9.8,3.4],[6.6,7.4],[2.4,5.4]]}],"before-sleeping":[{s:[1.3,2],t:[10.6,2.2],rocks:[[5.9,.9,.75],[6,2.2,.75],[6,3.5,.75]],f:[[3.2,4.8],[6.1,5.6],[8.8,4.6]]},{s:[1.3,7],t:[10.6,4.5],old:[[[3.4,4.6],[5.4,4.6],[5.4,6.8],[7.4,6.8]]],rocks:[[3.6,7.6,.7],[8.2,4.6,.7]],f:[[1.7,3.6],[6.6,3],[9.4,7.6]]},{s:[10.7,4.5],t:[1.5,4.5],hills:[[7.2,2.2,1.8,.5],[4.6,6.6,1.9,.5]],rocks:[[6,4.4,.6]],f:[[9.4,7],[7,6.6],[3.4,2]]}],"before-eating":[{s:[10.7,2.2],t:[1.5,6.6],walls:[[6,0,6,9]],gates:[[6,6.4]],f:[[8.6,6.6],[7.4,2],[3.6,3.4]]},{s:[1.3,6.8],t:[10.6,6.8],walls:[[6,0,6,9]],tunnel:[[4.9,2.4],[7.1,2.4]],rocks:[[3.2,4.4,.75]],f:[[1.6,3.4],[4.4,6.6],[9.2,3.6]]},{s:[1.3,1.8],t:[10.6,4.5],pond:[6.1,6.6,1.1],walls:[[4.2,2.8,4.2,9],[8,0,8,6.4]],f:[[2.4,6],[6.1,2.4],[9.8,7.4]]}],"after-eating":[{s:[10.7,4.5],t:[1.5,4.5],walls:[[7.8,0,7.8,9],[4.4,0,4.4,9]],gates:[[7.8,2.2],[4.4,6.8]],f:[[9.8,7.2],[6.1,3],[2.6,1.8]]},{s:[1.3,4.5],t:[10.6,2],walls:[[5.6,0,5.6,9]],gates:[[5.6,7.2]],hills:[[8.2,5.4,1.5,.45]],rocks:[[3.4,6.2,.7]],f:[[2.4,1.8],[7.2,7.9],[10,5.4]]},{s:[10.7,7],t:[1.5,6.8],pond:[3.2,2.6,1.15],walls:[[6.2,0,6.2,9]],tunnel:[[7.3,2],[5.1,4.6]],f:[[8.4,4.6],[5,7.6],[1.4,4.2]]}],"leaving-home":[{s:[1.3,2],t:[10.6,7],step:[5.6,.55],wheel:[[4.6,6.6],[6.6,6.6]],rocks:[[3,4.4,.75]],f:[[1.5,6.2],[4.6,2.2],[8.8,3.4]]},{s:[1.3,4.5],t:[10.6,4.5],slope:.8,walls:[[3.8,0,3.8,9]],gates:[[3.8,2]],step:[6.8,.55],wheel:[[5.8,6.8],[7.8,6.8]],f:[[2.2,7.2],[5.4,4.2],[9.4,2.2]]},{s:[1.3,7],t:[10.6,2],pond:[3.9,3,1.15],step:[6.4,.55],wheel:[[5.4,5.6],[7.4,5.6]],rocks:[[3.6,6.8,.6],[9,4.4,.75]],f:[[1.5,4],[5,7.6],[9.8,6.8]]}],"entering-the-masjid":[{s:[1.3,6.8],t:[10.6,4.5],hills:[[3,4,1.4,.45]],step:[6,.55],wheel:[[5,2.2],[7,2.2]],f:[[1.6,2],[4.4,5.8],[8.8,6.8]]},{s:[1.3,1.9],t:[10.6,6.9],walls:[[3.8,0,3.8,9]],tunnel:[[2.7,6.6],[4.9,6.6]],step:[6.8,.55],wheel:[[5.8,3],[7.8,3]],f:[[2.6,3.8],[5.4,4.8],[9.6,3.6]]},{s:[1.3,4.5],t:[10.6,4.5],step:[4.6,.55],wheel:[[3.6,7],[5.6,7]],walls:[[8,0,8,9]],gates:[[8,2.2]],rocks:[[6.2,4.4,.7]],f:[[2.4,1.8],[6.8,7.8],[9.6,7.2]]}],"when-it-rains":[{rain:!0,s:[10.6,4.5],t:[1.6,2.2],share:[3.6,7.2],rocks:[[6.6,4.5,.8]],f:[[8.8,2.4],[6.4,6.8],[1.6,5.2]]},{rain:!0,s:[1.3,2],t:[10.5,6.8],share:[10.2,1.9],pond:[5.4,4.6,1.3],hills:[[8,4.4,1.2,.4]],f:[[2.2,5.4],[5.4,7.6],[7.4,1.8]]},{rain:!0,s:[1.3,7],t:[10.5,4.5],share:[4,2.2],slope:.9,walls:[[6.6,0,6.6,9]],gates:[[6.6,5]],f:[[1.6,3.6],[4.6,7.4],[9,7.2]]}],"after-a-sneeze":[{s:[1.3,4.5],t:[10.5,4.5],share:[3.6,1.8],rocks:[[3.7,5.4,.7]],step:[6.4,.55],wheel:[[5.4,6.8],[7.4,6.8]],f:[[1.7,7.4],[5.2,3.6],[9.2,2.2]]},{s:[10.6,7.1],t:[1.6,6.9],share:[1.9,1.9],walls:[[6.4,0,6.4,9]],gates:[[6.4,4.6]],rocks:[[8.6,4.6,.7],[4,4.4,.6]],f:[[10,3.4],[7.6,1.8],[4.4,7.6]]},{s:[1.3,4.5],t:[10.5,2],share:[10.2,7.2],pond:[3.6,7,1.1],step:[6,.5],wheel:[[5,4.5],[7,4.5]],f:[[2.6,2],[1.4,7.2],[8.4,4.4]]}]},Ku=Kx,ju={s:[1.4,2],t:[10.6,7],pond:[5.6,6.4,1.35],old:[[[3,4.6],[3,6.6]]],rocks:[[4.6,2.6,.8],[8.6,6.4,.6]],step:[7.2,.45],wheel:[[6.2,2.2],[8.2,2.2]],f:[[2,7.4],[6.8,4.4],[9.8,3.6]]};var Sc={"1":["بِسۡمِ ٱللَّهِ ٱلرَّحۡمَـٰنِ ٱلرَّحِیمِ","ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَـٰلَمِینَ","ٱلرَّحۡمَـٰنِ ٱلرَّحِیمِ","مَـٰلِكِ یَوۡمِ ٱلدِّینِ","إِیَّاكَ نَعۡبُدُ وَإِیَّاكَ نَسۡتَعِینُ","ٱهۡدِنَا ٱلصِّرَ ٰ⁠طَ ٱلۡمُسۡتَقِیمَ","صِرَ ٰ⁠طَ ٱلَّذِینَ أَنۡعَمۡتَ عَلَیۡهِمۡ غَیۡرِ ٱلۡمَغۡضُوبِ عَلَیۡهِمۡ وَلَا ٱلضَّاۤلِّینَ"],"103":["وَٱلۡعَصۡرِ","إِنَّ ٱلۡإِنسَـٰنَ لَفِی خُسۡرٍ","إِلَّا ٱلَّذِینَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ وَتَوَاصَوۡا۟ بِٱلۡحَقِّ وَتَوَاصَوۡا۟ بِٱلصَّبۡرِ"],"105":["أَلَمۡ تَرَ كَیۡفَ فَعَلَ رَبُّكَ بِأَصۡحَـٰبِ ٱلۡفِیلِ","أَلَمۡ یَجۡعَلۡ كَیۡدَهُمۡ فِی تَضۡلِیلࣲ","وَأَرۡسَلَ عَلَیۡهِمۡ طَیۡرًا أَبَابِیلَ","تَرۡمِیهِم بِحِجَارَةࣲ مِّن سِجِّیلࣲ","فَجَعَلَهُمۡ كَعَصۡفࣲ مَّأۡكُولِۭ"],"106":["لِإِیلَـٰفِ قُرَیۡشٍ","إِۦلَـٰفِهِمۡ رِحۡلَةَ ٱلشِّتَاۤءِ وَٱلصَّیۡفِ","فَلۡیَعۡبُدُوا۟ رَبَّ هَـٰذَا ٱلۡبَیۡتِ","ٱلَّذِیۤ أَطۡعَمَهُم مِّن جُوعࣲ وَءَامَنَهُم مِّنۡ خَوۡفِۭ"],"107":["أَرَءَیۡتَ ٱلَّذِی یُكَذِّبُ بِٱلدِّینِ","فَذَ ٰ⁠لِكَ ٱلَّذِی یَدُعُّ ٱلۡیَتِیمَ","وَلَا یَحُضُّ عَلَىٰ طَعَامِ ٱلۡمِسۡكِینِ","فَوَیۡلࣱ لِّلۡمُصَلِّینَ","ٱلَّذِینَ هُمۡ عَن صَلَاتِهِمۡ سَاهُونَ","ٱلَّذِینَ هُمۡ یُرَاۤءُونَ","وَیَمۡنَعُونَ ٱلۡمَاعُونَ"],"108":["إِنَّاۤ أَعۡطَیۡنَـٰكَ ٱلۡكَوۡثَرَ","فَصَلِّ لِرَبِّكَ وَٱنۡحَرۡ","إِنَّ شَانِئَكَ هُوَ ٱلۡأَبۡتَرُ"],"109":["قُلۡ یَـٰۤأَیُّهَا ٱلۡكَـٰفِرُونَ","لَاۤ أَعۡبُدُ مَا تَعۡبُدُونَ","وَلَاۤ أَنتُمۡ عَـٰبِدُونَ مَاۤ أَعۡبُدُ","وَلَاۤ أَنَا۠ عَابِدࣱ مَّا عَبَدتُّمۡ","وَلَاۤ أَنتُمۡ عَـٰبِدُونَ مَاۤ أَعۡبُدُ","لَكُمۡ دِینُكُمۡ وَلِیَ دِینِ"],"110":["إِذَا جَاۤءَ نَصۡرُ ٱللَّهِ وَٱلۡفَتۡحُ","وَرَأَیۡتَ ٱلنَّاسَ یَدۡخُلُونَ فِی دِینِ ٱللَّهِ أَفۡوَاجࣰا","فَسَبِّحۡ بِحَمۡدِ رَبِّكَ وَٱسۡتَغۡفِرۡهُۚ إِنَّهُۥ كَانَ تَوَّابَۢا"],"111":["تَبَّتۡ یَدَاۤ أَبِی لَهَبࣲ وَتَبَّ","مَاۤ أَغۡنَىٰ عَنۡهُ مَالُهُۥ وَمَا كَسَبَ","سَیَصۡلَىٰ نَارࣰا ذَاتَ لَهَبࣲ","وَٱمۡرَأَتُهُۥ حَمَّالَةَ ٱلۡحَطَبِ","فِی جِیدِهَا حَبۡلࣱ مِّن مَّسَدِۭ"],"112":["قُلۡ هُوَ ٱللَّهُ أَحَدٌ","ٱللَّهُ ٱلصَّمَدُ","لَمۡ یَلِدۡ وَلَمۡ یُولَدۡ","وَلَمۡ یَكُن لَّهُۥ كُفُوًا أَحَدُۢ"],"113":["قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ","مِن شَرِّ مَا خَلَقَ","وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ","وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ فِی ٱلۡعُقَدِ","وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ"],"114":["قُلۡ أَعُوذُ بِرَبِّ ٱلنَّاسِ","مَلِكِ ٱلنَّاسِ","إِلَـٰهِ ٱلنَّاسِ","مِن شَرِّ ٱلۡوَسۡوَاسِ ٱلۡخَنَّاسِ","ٱلَّذِی یُوَسۡوِسُ فِی صُدُورِ ٱلنَّاسِ","مِنَ ٱلۡجِنَّةِ وَٱلنَّاسِ"]};var Qu={"waking-up":["الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا","بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ"],"before-sleeping":["بِاسْمِكَ أَمُوتُ وَأَحْيَا"],"before-eating":["بِسْمِ اللَّهِ"],"after-eating":["الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ","مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ"],"leaving-home":["بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"],"entering-the-masjid":["اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ"],"when-it-rains":["صَيِّبًا نَافِعًا"],"after-a-sneeze":["الْحَمْدُ لِلَّهِ","يَرْحَمُكَ اللَّهُ","يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ"]};var tf=(i,[t,e,n])=>({text:i,words:i.split(" "),sounds:t,means:e,who:n}),_n=(i,t,e,n,s,r)=>({id:i,number:t,name:e,title:n,about:s,kind:"surah",quest:"surah-"+i,seed:t,lines:r.map((o,a)=>tf(Sc[t][a],o))}),Ec={text:Sc[1][0],sounds:"Bismil lāhir raḥmānir raḥīm",means:"In the name of Allah, the Most Merciful, the Most Kind."},ef=[_n("al-fatihah",1,"Al-Fatihah","The Opening","This surah opens the Quran, and we say it in every prayer.",[["Bismil lāhir raḥmānir raḥīm","In the name of Allah, the Most Merciful, the Most Kind."],["Al-ḥamdu lillāhi rabbil ʿālamīn","All praise and thanks are for Allah, the Lord of all the worlds."],["Ar-raḥmānir raḥīm","The Most Merciful, the Most Kind."],["Māliki yawmid dīn","The Master of the Day of Judgment."],["Iyyāka naʿbudu wa-iyyāka nastaʿīn","You alone we worship, and You alone we ask for help."],["Ihdinaṣ ṣirāṭal mustaqīm","Guide us to the straight path:"],["Ṣirāṭal ladhīna anʿamta ʿalayhim ghayril maghḍūbi ʿalayhim walaḍ ḍāllīn","the path of those You have blessed, not of those who earned Your anger, nor of those who went astray."]]),_n("an-nas",114,"An-Nas","People","This surah asks Allah to keep us safe from whispers that pull us toward bad things.",[["Qul aʿūdhu birabbin nās","Say: I ask for safety with the Lord of people,"],["Malikin nās","the King of people,"],["Ilāhin nās","the God of people,"],["Min sharril waswāsil khannās","from the harm of the whisperer who slips away,"],["Alladhī yuwaswisu fī ṣudūrin nās","who whispers in people’s hearts,"],["Minal jinnati wan-nās","from among the jinn and from among people."]]),_n("al-falaq",113,"Al-Falaq","Daybreak","This surah asks Allah to keep us safe from harm, in the dark and in the light.",[["Qul aʿūdhu birabbil falaq","Say: I ask for safety with the Lord of the daybreak,"],["Min sharri mā khalaq","from the harm in anything He has made,"],["Wa-min sharri ghāsiqin idhā waqab","from the harm of the night when it grows dark,"],["Wa-min sharrin naffāthāti fil ʿuqad","from the harm of those who blow on knots,"],["Wa-min sharri ḥāsidin idhā ḥasad","and from the harm of a jealous person when they are jealous."]]),_n("al-ikhlas",112,"Al-Ikhlas","Sincerity","Four short ayahs that tell us who Allah is.",[["Qul huwal lāhu aḥad","Say: He is Allah, the One."],["Allāhuṣ ṣamad","Allah, whom everybody needs, and who needs nobody."],["Lam yalid walam yūlad","He has no child, and He was not born,"],["Walam yakul lahū kufuwan aḥad","and there is nobody like Him."]]),_n("al-masad",111,"Al-Masad","Palm Fiber","Abu Lahab was rich, and he fought against the truth. This surah tells us that his money could not save him.",[["Tabbat yadā abī lahabin wa-tabb","May the hands of Abu Lahab be ruined, and ruined he is."],["Mā aghnā ʿanhu māluhū wa-mā kasab","His money did not help him, and neither did all he had gained."],["Sayaṣlā nāran dhāta lahab","He will enter a blazing fire,"],["Wamraʾatuhū ḥammālatal ḥaṭab","and so will his wife, the carrier of firewood,"],["Fī jīdihā ḥablum mim masad","with a rope of palm fiber around her neck."]]),_n("an-nasr",110,"An-Nasr","Help","When something goes well, we thank Allah and ask Him to forgive us.",[["Idhā jāʾa naṣrul lāhi wal-fatḥ","When the help of Allah comes, and the victory,"],["Waraʾaytan nāsa yadkhulūna fī dīnil lāhi afwājā","and you see people entering the religion of Allah in crowds,"],["Fasabbiḥ biḥamdi rabbika wastaghfirh innahū kāna tawwābā","then praise your Lord and ask Him to forgive you. He always welcomes back those who turn to Him."]]),_n("al-kafirun",109,"Al-Kafirun","Those Who Do Not Believe","We worship only Allah, and we do not force anybody.",[["Qul yā-ayyuhal kāfirūn","Say: O you who do not believe,"],["Lā aʿbudu mā taʿbudūn","I do not worship what you worship,"],["Walā antum ʿābidūna mā aʿbud","and you do not worship the One I worship."],["Walā ana ʿābidum mā ʿabattum","I will not worship what you have worshipped,"],["Walā antum ʿābidūna mā aʿbud","and you will not worship the One I worship."],["Lakum dīnukum waliya dīn","You have your religion, and I have mine."]]),_n("al-kawthar",108,"Al-Kawthar","Plenty of Good","This is the shortest surah in the Quran, and it is about how much Allah gives.",[["Innā aʿṭaynākal kawthar","We have given you al-Kawthar, so much good."],["Faṣalli lirabbika wanḥar","So pray to your Lord, and sacrifice for Him."],["Inna shāniʾaka huwal abtar","It is the one who hates you who will be left with nothing."]]),_n("al-maun",107,"Al-Ma‘un","Small Kindnesses","Prayer and kindness belong together. Even a small thing you share matters.",[["Araʾaytal ladhī yukadhdhibu bid-dīn","Have you seen the one who says the Judgment is not true?"],["Fadhālikal ladhī yaduʿʿul yatīm","He is the one who pushes the orphan away,"],["Walā yaḥuḍḍu ʿalā ṭaʿāmil miskīn","and does not ask anybody to feed the poor."],["Fawaylul lil-muṣallīn","So how terrible it will be for those who pray"],["Alladhīna hum ʿan ṣalātihim sāhūn","but do not take care of their prayer,"],["Alladhīna hum yurāʾūn","who only want people to see them,"],["Wa-yamnaʿūnal māʿūn","and who hold back even small kindnesses."]]),_n("quraysh",106,"Quraysh","The Tribe of Quraysh","Food on the table and a safe home are gifts from Allah. We thank Him by worshipping Him.",[["Liʾīlāfi quraysh","For the safety that Quraysh are used to,"],["Īlāfihim riḥlatash shitāʾi waṣ-ṣayf","safe on their journeys in winter and in summer,"],["Falyaʿbudū rabba hādhal bayt","let them worship the Lord of this House,"],["Alladhī aṭʿamahum min jūʿin wa-āmanahum min khawf","who fed them when they were hungry, and kept them safe when they were afraid."]]),_n("al-fil",105,"Al-Fil","The Elephant","An army came with an elephant to break the Kaaba. Allah protected it with small birds.",[["Alam tara kayfa faʿala rabbuka bi-aṣḥābil fīl","Have you not seen what your Lord did with the people of the elephant?"],["Alam yajʿal kaydahum fī taḍlīl","Did He not make their plan fail?"],["Wa-arsala ʿalayhim ṭayran abābīl","He sent birds against them, flock after flock,"],["Tarmīhim biḥijāratim min sijjīl","that threw stones of baked clay at them,"],["Fajaʿalahum kaʿaṣfim maʾkūl","and He left them like chewed-up straw."]]),_n("al-asr",103,"Al-Asr","Time","Time runs out for everybody. This surah tells us how to use it well.",[["Wal-ʿaṣr","By time,"],["Innal insāna lafī khusr","people are truly losing,"],["Illal ladhīna āmanū wa-ʿamiluṣ ṣāliḥāti watawāṣaw bil-ḥaqqi watawāṣaw biṣ-ṣabr","except those who believe and do good deeds, and remind each other to be truthful, and remind each other to be patient."]])],Ni=(i,t,e,n,s)=>({id:i,name:t,title:"A daily dua",about:e,from:n,kind:"dua",quest:"dua-"+i,seed:i.length,lines:s.map((r,o)=>tf(Qu[i][o],r))}),nf=[Ni("waking-up","Waking Up","A new morning is a gift from Allah. In this dua, sleep is like a small death, and waking up is life again.",[["Bukhari 6312","https://sunnah.com/bukhari:6312"]],[["Al-ḥamdu lillāhil ladhī aḥyānā","All praise is for Allah, who gave us life"],["baʿda mā amātanā wa-ilayhin nushūr","after He had let us die, and to Him is the return."]]),Ni("before-sleeping","Before Sleeping","We say this in bed. Here “die” means falling asleep, and “live” means waking up again.",[["Bukhari 6312","https://sunnah.com/bukhari:6312"]],[["Bismika amūtu wa-aḥyā","In Your name I die and I live."]]),Ni("before-eating","Before Eating","We say this before the first bite. Then we eat with the right hand, from what is near us.",[["Bukhari 5376","https://sunnah.com/bukhari:5376"],["Tirmidhi 1858","https://sunnah.com/tirmidhi:1858"]],[["Bismil lāh","In the name of Allah."]]),Ni("after-eating","After Eating","When we have eaten, we remember who gave us the food.",[["Tirmidhi 3458","https://sunnah.com/tirmidhi:3458"]],[["Al-ḥamdu lillāhil ladhī aṭʿamanī hādhā warazaqanīhi","All praise is for Allah, who fed me this and gave it to me"],["min ghayri ḥawlin minnī walā quwwah","without any strength or power of my own."]]),Ni("leaving-home","Leaving Home","We say this when we go out of the house.",[["Abu Dawud 5095","https://sunnah.com/abudawud:5095"]],[["Bismil lāhi tawakkaltu ʿalal lāh","In the name of Allah, I trust in Allah."],["Lā ḥawla walā quwwata illā billāh","There is no strength and no power except with Allah."]]),Ni("entering-the-masjid","Entering the Masjid","We say this when we walk into the masjid.",[["Muslim 713","https://sunnah.com/muslim:713a"]],[["Allāhummaf taḥ lī abwāba raḥmatik","O Allah, open for me the doors of Your mercy."]]),Ni("when-it-rains","When It Rains","The Prophet Muhammad ﷺ said these words when he saw the rain.",[["Bukhari 1032","https://sunnah.com/bukhari:1032"]],[["Ṣayyiban nāfiʿā","Let it be a rain that brings good."]]),Ni("after-a-sneeze","After a Sneeze","Three small duas in a row: one from you, one from your friend, and one more from you.",[["Bukhari 6224","https://sunnah.com/bukhari:6224"]],[["Al-ḥamdu lillāh","All praise is for Allah.","You sneeze, and you say:"],["Yarḥamukal lāh","May Allah have mercy on you.","Your friend answers:"],["Yahdīkumul lāhu wa-yuṣliḥu bālakum","May Allah guide you and make things right for you.","And you say back:"]])],mn=[0,1,2,3].map(i=>({surahs:ef.slice(i*3,i*3+3),duas:nf.slice(i*2,i*2+2)})),Pr=[...ef,...nf],ui=Object.fromEntries(Pr.map(i=>[i.id,i]));var Tc=["Behind this hedge there is an old garden.","It has been waiting for water, and for you."],Ja=["First the blossom,","then the leaves,","and then the fruit."],Ac=["Every tree is grown.","Now there is a way through the treetops."],Ka=["The Morning Terrace","The Golden Terrace","The Sunset Terrace","The Lantern Terrace"],sf={dig:"Drag along the ground to dig. Bring the water from the spring to the tree.",flower:"The closed flowers are thirsty too. They open when water runs close by.",rocks:"Stones are too heavy to dig. Go around them.",old:"Somebody left an old stone channel here. Use it!",hills:"Water never climbs. Find a way around the hill.",pond:"Fill the pond, and see who moves in.",gates:"Tap the little gate to open it.",tunnel:"Water that goes in here comes out on the other side of the wall.",wheel:"The ground is higher over there. Bring water to the wheel, and it lifts it up.",share:"Two are thirsty here. Share the water with both.",rain:"It is raining! Every hollow you dig catches a little water."},rf=["The roots are drinking!","Look at it go!","That is what I call a river.","The worms are clapping. Quietly."],af=["The ducks have moved in.","The ducks approve.","Splash! The pond is taken."],Cc=["This is Jaldi. His name means “quickly”. Nobody has told him.","Jaldi says he is nearly there.","Jaldi is in a hurry. You can tell by his left foot."],of=[{title:"It is growing!",text:"The seed drank, and a sprout came up."},{title:"Look how tall!",text:"A young tree, with real leaves."},{title:"In full blossom!",text:"Your tree is grown."}],j={title:"Quran Garden",intro:"Learn short surahs and daily duas, a few words at a time. After every step you dig a channel, and the water runs to your tree.",first:"Open the garden",again:"Go to the garden",play:"Play with water",settings:"Settings",close:"Close",back:"Back",home:"Front page",photo:"Take a picture",up:"Next terrace up",down:"Next terrace down",tops:"Up to the treetops",ground:"Back down to the garden",skip:"Tap to skip",steps:["Meet it","Put it together","Say it"],stepText:["Read it a little at a time, with what it means.","Put the words in order, from right to left.","Say it out loud, alone or with a grown-up."],bed:(i,t)=>`${i}. ${t===3?"Grown":`${t} of 3 waterings`}`,locked:"Grow one tree on the terrace below, and this one opens.",next:"Next",before:"Before",toWater:"The water is ready",start:"Start",goOn:"Carry on",saved:"Your place is saved.",bismillah:"We begin with Bismillah.",meaning:"What it means",order:{surah:"Now put the ayahs in order, from the first to the last.",dua:"Now put the lines in order, from the first to the last."},build:"Put the words in order. Start on the right.",listen:"Listen",from:"From",sayIt:{surah:"Say the whole surah out loud. Take your time, and look whenever you like.",dua:"Say the dua out loud. Take your time, and look whenever you like."},said:"I said it",show:"Show the words",some:"Cover some words",all:"Cover all the words",peek:{surah:"Tap an ayah to look.",dua:"Tap a line to look."},dig:"Dig",fill:"Put soil back",hint:"Show me a way",over:"Start again",overSure:"Fill in everything you dug here?",yes:"Yes, fill it in",no:"Keep it",leave:"Back to the garden",stay:"Keep digging",more:i=>i===1?"One flower is still thirsty.":`${i} flowers are still thirsty.`,all3:"All three flowers are open.",water:i=>`${["First","Second","Third"][i]} watering`,playTitle:"Play with water",playText:"No tree to finish here. Dig, fill, float the ducks.",grownCard:"This tree is grown.",read:"Read it",sayAgain:"Say it again",digAgain:"Dig again",lamp:"A lantern for your tree!",lampText:"You said it again on a new day, so a lantern hangs in the tree.",lampDone:"Today’s lantern is already in this tree. Come back another day for the next one. Nothing wilts while you are away.",lampFull:"Seven lanterns! This tree lights up the whole terrace.",lampSay:i=>i===0?"Say it again on another day, and a lantern will hang in this tree.":`Lanterns in this tree: ${i} of 7`,opened:i=>`${i} is open!`,full:i=>`${i} is full of fruit!`,fullText:"Three surahs, two duas, five trees. Well done, gardener.",whole:"The whole garden is grown!",wholeText:"Twelve surahs, eight duas, twenty trees, and a walk among the treetops. Nothing here ever wilts, so come back whenever you like.",topsText:"Sit down, look out over your garden, and read.",help:"Pieces",helps:{seed:"A few",sprout:"Some",tree:"All"},helpText:{seed:"A few pieces, with the words showing faintly underneath.",sprout:"Every word, a few at a time.",tree:"Every word, and then the lines in order."},letters:"English letters",sound:"Sounds",voice:"Read aloud",voiceText:"Reads the game’s own words. It never reads the Quran or a dua.",calm:"Less movement",looks:"Picture quality",look:{auto:"Best for this device",low:"Fast",medium:"Good",high:"Beautiful"},reload:"The game opens again to change this. Everything is saved.",on:"On",off:"Off",helpList:["Drag to dig. Tap a gate to open it. The little lantern button shows you a way.","On a keyboard: the arrow keys move the trowel, hold Space to dig, G opens a gate, B puts soil back, and H asks for a hint.","In the garden, the up and down arrows go from terrace to terrace."],photoTip:"Turn and zoom to find a good view. Then press the button.",blur:"Make it look tiny",save:"Save the picture",another:"Another one",hours:["Morning","Afternoon","Sunset","Night"],yours:"Your garden",noSave:"This browser is not letting the game save. You can still play, but the garden will be bare again when you close it.",no3d:"This browser cannot show 3D pictures. Try another browser, or update this one.",quranText:"The Quran text comes from the Tanzil Project:",duaText:"Every dua shows its book and number."};var tv=[1,2,"blossom"];function lf(i){let{$:t,el:e,S:n,sound:s}=i,r=new $a(i.world),o=W=>W[Math.floor(Math.random()*W.length)],a=null,l=!1,c=null,h=null,d=new Set,f=0,p=null,g=[],v=0,m=0,u=()=>r.plot,y=()=>i.tree(a.id),_=()=>!!a?.play;function x(W,q){a={id:W,step:q,play:W==="play",again:W!=="play"&&n.trees[W]?.n>q},i.go("bed"),i.show("#bed");let Z=a.play?ju:Ku[W][q],it=a.play?n.play:a.again?"":y().dig;r.calm=i.calm(),r.open(Z,a.play?"al-fatihah":W,q,it),a.play&&r.setTree(null);let ct=i.world;ct.setHour(a.play?.6:i.terraceOf(W)),ct.speed=5,Object.assign(ct.want,r.home()),Object.assign(ct.view,r.home(),i.calm()?{}:{d:r.home().d*1.25,p:r.home().p+.25}),ct.path=null,ct.stage.blur=0,t("#bName").textContent=a.play?j.playTitle:ui[W].name,t("#bStep").textContent=a.play?j.playText:j.water(q),t("#after").hidden=!0,t("#bed footer").hidden=!1,t("#bHint").hidden=a.play,w(!1),S(),f=0,c=null,h=[Bn(...Z.s)[0]+1,Bn(...Z.s)[1]],d.clear(),p=null,m=0,s.bed("water",.3),s.bed(i.world.dark>.5?"night":"day",.7),g=[];let Ht=Ut=>{n.seen[Ut]||(n.seen[Ut]=1,g.push(sf[Ut]))};a.play||Ht("dig"),Z.rain&&Ht("rain");for(let Ut of["rocks","old","hills","pond","gates","tunnel","wheel","share"])Z[Ut]?.length&&Ht(Ut);g.length<2&&Ht("flower"),v=.4,!n.seen.first&&!a.play&&(n.seen.first=1,setTimeout(()=>i.mode==="bed"&&T(!0),i.robot?0:1600)),i.keep()}function w(W){l=W,t("#bDig").setAttribute("aria-pressed",String(!W)),t("#bFill").setAttribute("aria-pressed",String(W))}function S(){let W=u().flowers;t("#bFlowers").replaceChildren(...W.map(q=>e("i",{className:q.open?"on":""}))),t("#bFlowers").setAttribute("aria-label",`${W.filter(q=>q.open).length} of ${W.length} flowers are open`)}function T(W){let q=u(),Z=q.roots.find(ct=>!ct.full)||q.roots[0],it=q.way(Z);it&&(r.hint(it),W||(s.bell(.07,2),n.hints=(n.hints||0)+1))}let P=()=>{a&&(a.play?n.play=u().pack():!a.again&&!u().done&&(y().dig=u().pack()),i.keep())};function b(){i.open(e("h2",{textContent:j.over}),e("p",{textContent:j.overSure}),e("div",{className:"doors"},i.button(j.no,i.shut,"big gold"),i.button(j.yes,()=>{i.shut(),a.play?n.play="":a.again||(y().dig=""),x(a.id,a.step)})))}function M(){let W=u();for(let[q,Z]of W.events.splice(0)){if(q==="flower"){let[it,ct]=Bn(Z.x,Z.z),Ht=W.flowers.indexOf(Z);s.bell(.1,Ht+1),i.world.burst(it,r.high(it,ct)+.5,ct,[r.flowers[Ht].c,"#fff2cf"],9,{up:1.5,out:.9}),S(),a.play||(y().f[a.step]|=1<<Ht),P()}q==="pond"&&(s.quack(),i.toast(o(af),!1)),q==="full"&&(s.bell(.12,0),!a.play&&W.roots.length>1&&!W.done&&i.toast(o(rf),!1)),q==="done"&&!a.play&&C()}}function C(){c=null,r.trowel.visible=!1;let W=i.world,q=u().route().map(([zt,vt])=>Bn(zt,vt)),Z=q.filter((zt,vt)=>vt%3===0||vt===q.length-1);for(let zt=0;zt<3;zt++)Z=Z.map((vt,Zt)=>Zt&&Zt<Z.length-1?[(Z[Zt-1][0]+vt[0]*2+Z[Zt+1][0])/4,(Z[Zt-1][1]+vt[1]*2+Z[Zt+1][1])/4]:vt);let it=zt=>{let vt=Bt(zt)*(Z.length-1),Zt=Math.min(Z.length-2,Math.floor(vt));return Z.length<2?Z[0]:[wt(Z[Zt][0],Z[Zt+1][0],vt-Zt),wt(Z[Zt][1],Z[Zt+1][1],vt-Zt)]},ct=i.calm()?.6:Bt(Z.length*.085,2.2,4.4),Ht=W.stage.cam,Ut=Ht.position.clone(),Wt=W.center.clone(),U=r.treeAt;t("#bed footer").hidden=!0,i.caption(""),s.bed("water",1);let me=!1,Xt=[0,0,0];p={t:0,tick(zt){p.t+=zt;let vt=p.t;if(i.calm())W.path=null;else{let Zt=ne(.2,ct,vt)*.84,Ct=it(Zt),I=it(Zt+.12),E=I[0]-Ct[0],G=I[1]-Ct[1],tt=Math.hypot(E,G)||1,rt=r.high(Ct[0],Ct[1]),Q=[Ct[0]-E/tt*2.9+.4,rt+2.15,Ct[1]-G/tt*2.9+1.5],St=[I[0],rt+.1,I[1]],ut=ne(ct-.9,ct+.9,vt),yt=W.tall?1.35:1,ie=[U[0]-2.7*yt,U[1]+1.9*yt,U[2]+4.3*yt],ot=[U[0],U[1]+1.15,U[2]],_t=ne(0,.9,vt),Dt=Q.map((kt,se)=>wt(kt,ie[se],ut)),Ot=St.map((kt,se)=>wt(kt,ot[se],ut)),bt=[Ut.x,Ut.y,Ut.z],ee=[Wt.x,Wt.y,Wt.z];W.path=()=>{},W.look(...Dt.map((kt,se)=>wt(bt[se],kt,_t)),...Ot.map((kt,se)=>wt(ee[se],kt,_t))),W.stage.blur=.85*_t}!me&&vt>ct+.7&&(me=!0,r.setTree(tv[a.step],!i.calm()),s.glad(),W.burst(U[0],U[1]+(a.step===0?.4:1.6),U[2],a.step===2?["#fff2e6","#fbd9d2","#f3d27a"]:["#8aa04a","#f3d27a","#a9c46a"],40,{up:2.2,out:1.6,long:2.4,fall:1.5,wide:.5})),vt>ct+2.5&&D()}}}function D(){p=null;let W=i.world,q=u().flowers.filter(it=>!it.open).length;if(i.watered(a),s.bed("water",.35),W.stage.blur=0,W.path){let it=W.stage.cam.position,ct=W.center;Object.assign(W.view,{x:ct.x,y:ct.y,z:ct.z,d:it.distanceTo(ct),a:Math.atan2(it.x-ct.x,it.z-ct.z),p:Math.acos(Bt((it.y-ct.y)/it.distanceTo(ct),-1,1))}),W.path=null}W.speed=1.6,Object.assign(W.want,r.home());let Z=t("#after");Z.hidden=!1,Z.firstElementChild.replaceChildren(e("strong",{textContent:i.grown(a).title})," ",i.grown(a).text," ",q?j.more(q):j.all3),t("#aGo").textContent=j.leave,t("#aStay").textContent=j.stay,t("#aGo").focus({preventScroll:!0})}let R=W=>{let q=i.canvas.getBoundingClientRect();return i.world.pick((W.clientX-q.left)/q.width,(W.clientY-q.top)/q.height,(Z,it)=>r.high(Z,it))},L=([W,q])=>Math.abs(W)<12/2+.6&&Math.abs(q)<9/2+.6;function N(W,q){let Z=u().gate(W[0]+12/2,W[1]+9/2,q);return Z?(s.gate(Z.open),P(),!0):!1}function z(W){if(p||i.card.open)return;let q=R(W);if(!q||!L(q))return;s.wake(),f=0;let Z=u().gates.some(it=>Math.hypot(it.x-q[0]-12/2,it.z-q[1]-9/2)<.62);c={id:W.pointerId,at:q,gate:Z},Z||st(q,q)}function $(W){if(p||!a)return;let q=R(W);if(q){if(!c){h=q,r.trowel.visible=W.pointerType==="mouse"&&L(q);return}if(W.pointerId===c.id){if(c.gate){if(Math.hypot(q[0]-c.at[0],q[1]-c.at[1])<.3)return;c.gate=!1}st(c.at,q),c.at=q}}}function O(W){c&&(!W||W.pointerId===c.id)&&(c.gate&&W&&N(c.at,.62),c=null,r.trowel.visible=!1,P())}function st(W,q){h=q,r.trowel.visible=!0;let Z=Math.hypot(q[0]-W[0],q[1]-W[1]),it=Z>6?0:r.dig(W,q,l);f=0,r.hintT=Math.max(r.hintT,4.2),it&&(m+=Z,(m>.28||Z===0)&&(m=0,s.scrape(l)))}let nt={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]};function Mt(W,q){let Z=W.key.toLowerCase();if(!(!a||p)){if(nt[Z]||Z===" "){if(Z===" "&&W.target.tagName==="BUTTON")return;W.preventDefault(),q?d.add(Z):d.delete(Z),!q&&Z===" "&&P();return}q&&(Z==="g"&&N(h,1.6),Z==="b"&&w(!l),Z==="h"&&!_()&&T(),Z==="escape"&&K())}}function Ft(W){let q=0,Z=0;for(let me of d)nt[me]&&(q+=nt[me][0],Z+=nt[me][1]);if(!q&&!Z&&!d.has(" "))return;let it=3.1*W,ct=i.world.view.a,Ht=Math.cos(ct),Ut=Math.sin(ct),Wt=[Bt(h[0]+(q*Ht+Z*Ut)*it,-12/2+.2,12/2-.2),Bt(h[1]+(-q*Ut+Z*Ht)*it,-9/2+.2,9/2-.2)],U=h;h=Wt,r.trowel.visible=!0,d.has(" ")&&st(U,Wt)}function te(W){if(!a)return;if(r.tick(W),M(),p)return p?.tick(W);if(Ft(W),h){let it=r.trowel,ct=r.high(...h)+(c||d.has(" ")?-.12:.12);it.position.set(h[0],ct,h[1]),it.rotation.set(-.45,i.world.view.a+.5,.35+(c?Math.sin(i.world.time*22)*.12:0)),it.scale.setScalar(1.6)}v-=W,g.length&&v<=0?(i.caption(g.shift(),5.2),v=5.6):!g.length&&v<-.3&&v>-.6&&i.caption(""),f+=W,t("#bHint").classList.toggle("glow",f>16&&!u().done&&!_());let q=u(),Z=0;for(let it=0;it<q.fx.length;it+=97)Z+=Math.abs(q.fx[it])+Math.abs(q.fz[it]);s.bed("water",Bt(.22+Z*1.1))}function K(){P();let W=a;at(),i.back(W)}function at(){O(),p=null,a=null,i.caption(""),r.trowel.visible=!1,i.world.path=null,i.world.speed=5,i.world.stage.blur=0,s.bed("water",.25)}return t("#bDig").textContent=j.dig,t("#bFill").textContent=j.fill,t("#bHint span").textContent=j.hint,t("#bOver span").textContent=j.over,t("#bOver").setAttribute("aria-label",j.over),t("#bBack").setAttribute("aria-label",j.leave),t("#bDig").onclick=()=>{s.tap(),w(!1)},t("#bFill").onclick=()=>{s.tap(),w(!0)},t("#bHint").onclick=()=>{s.wake(),T(),f=0},t("#bOver").onclick=()=>{s.tap(),b()},t("#bBack").onclick=()=>{s.tap(),K()},t("#aGo").onclick=()=>{s.tap(),K()},t("#aStay").onclick=()=>{s.tap(),t("#after").hidden=!0,t("#bed footer").hidden=!1,i.world.speed=5},{start:x,tick:te,down:z,move:$,up:O,key:Mt,close:at,save:P,resize(){a&&!p&&(Object.assign(i.world.want,r.home()),Object.assign(i.world.view,r.home()))},skip(){p&&(p.t=Math.max(p.t,3.2))},get film(){return p},get job(){return a},get bed(){return r},get back(){return l},LOW:us,at:Xe,PETALS:pn}}var cf=null;function hf(i,t){let e=Math.min(t,i.length),n=[];for(let s=0;s<e;s++)n.push(i.slice(Math.round(s*i.length/e),Math.round((s+1)*i.length/e)).join(" "));return n}var ev={seed:3,sprout:5,tree:12};function nv(i,t){let e=i.length,n=[...i.keys()],s=t*7919+13;for(let r=e-1;r>0;r--){s=(s*1103515245+12345)%2147483648;let o=s%(r+1);[n[r],n[o]]=[n[o],n[r]]}return e>1&&n.every((r,o)=>i[r]===i[o])&&n.push(n.shift()),n}function uf(i){let{$:t,el:e,S:n,sound:s}=i,r=t("#page"),o=t("#pBody"),a=t("#pFoot"),l=null,c=(R,L="")=>{let N=e("p",{className:"arabic "+L,lang:"ar",dir:"rtl"});return R.split(" ").forEach((z,$)=>N.append(...$?[" "]:[],e("span",{textContent:z}))),N},h=R=>n.set.letters&&e("p",{className:"sounds",lang:"ar-Latn",textContent:R}),d=R=>e("p",{className:"means",textContent:R}),f=(R,L)=>e("div",{className:"lamps",role:"img","aria-label":`${Math.min(R,L+1)} of ${R}`},...Array.from({length:R},(N,z)=>e("i",{className:z<L?"on":z===L?"now":""}))),p=(R,L,N="big")=>e("button",{className:N,textContent:R,onclick:()=>{s.wake(),s.tap(),L()}}),g=(R,L)=>!cf||R.kind!=="surah"||L<0?null:p(j.listen,()=>{new Audio(cf.file(R.number,L+1)).play()},"plain"),v=R=>R.kind==="surah"&&R.number!==1?[{...Ec,before:!0},...R.lines]:R.lines,m=R=>R.who&&e("p",{className:"who",textContent:R.who}),u=R=>R.from&&e("p",{className:"from"},j.from," ",...R.from.flatMap(([L,N],z)=>[z?", ":"",e("a",{href:N,target:"_blank",rel:"noopener",textContent:L})])),y=(R,L)=>{o.replaceChildren(...R.filter(Boolean)),a.replaceChildren(...L.filter(Boolean)),o.scrollTop=0},_=R=>{l.i=R,l.save?.(R)};function x(R,L,{i:N=0,save:z,done:$,again:O}={}){l={item:R,step:L,i:N,save:z,done:$,again:O},t("#pName").textContent=R.name,t("#pStep").textContent=O?R.title:`${R.title} · ${j.steps[L]}`,r.hidden=!1,r.dataset.step=L,r.dataset.kind=R.kind,[S,T,C][L](),(a.querySelector("button:last-child")||o.querySelector(".piece"))?.focus({preventScroll:!0})}function w(){r.hidden=!0,l=null}function S(){let{item:R}=l,L=v(R),N=Math.min(l.i,L.length-1),z=L[N],$=N===L.length-1;y([N===0&&e("p",{className:"about",textContent:R.about}),z.before&&e("p",{className:"small",textContent:j.bismillah}),m(z),c(z.text,z.text.length>90?"long":""),h(z.sounds),d(z.means),g(R,R.lines.indexOf(z)),L.length>1&&f(L.length,N),u(R)],[N>0&&p(j.before,()=>{_(N-1),S(),a.firstChild.focus()}),p($?l.again?j.close:j.toWater:j.next,()=>{if($)return D();_(N+1),S(),a.lastChild.focus()},"big gold")])}function T(){let{item:R}=l,L=ev[n.set.help],N=R.lines.length,z=n.set.help==="tree"&&N>1,$=l.i;if($>=N)return z&&$===N?P():D();let O=R.lines[$],st=N>1,nt=hf(O.words,L),Mt=hf(O.sounds.split(" "),L),Ft=n.set.help==="sprout"&&nt.length>3?1:0;y([e("p",{className:"small",textContent:j.build}),m(O),d(O.means),b(nt,Mt,{start:Ft,ghost:n.set.help==="seed",seed:$+R.seed},()=>{y([m(O),d(O.means),c(O.text,O.text.length>90?"long":""),h(O.sounds),g(R,$),st&&f(N+(z?1:0),$+1)],[p($===N-1&&!z?j.toWater:j.next,()=>{_($+1),T()},"big gold")]),a.lastChild.focus()}),st&&f(N+(z?1:0),$)],[])}function P(){let{item:R}=l,L=R.lines.map(N=>N.text);y([e("p",{className:"small",textContent:j.order[R.kind]}),b(L,R.lines.map(N=>N.sounds),{rows:!0,seed:R.seed+40},()=>{y([M(R),f(R.lines.length+1,R.lines.length+1)],[p(j.toWater,D,"big gold")]),a.lastChild.focus()}),f(R.lines.length+1,R.lines.length)],[])}function b(R,L,{start:N=0,ghost:z,rows:$,seed:O},st){let nt=R.map((Z,it)=>e("span",{className:"hole","data-k":it},z&&e("b",{className:"faint","aria-hidden":"true",textContent:Z}))),Mt=e("div",{className:"holes"+($?" rows":""),dir:"rtl",lang:"ar"},...nt),Ft=e("div",{className:"tray"+($?" rows":""),dir:"rtl"}),te=R.map(()=>!1),K=(Z,it)=>{te[Z]=!0,nt[Z].replaceChildren(e("b",{textContent:R[Z]})),nt[Z].classList.add("full"),$&&nt.forEach((ct,Ht)=>ct.hidden=Ht>te.indexOf(!1)&&!te[Ht]),it?.remove(),s.place(Z),te.every(Boolean)&&setTimeout(st,i.robot?0:420)},at=Z=>{Z.style.translate="",Z.classList.remove("held")},W=Z=>{at(Z),Z.classList.add("back"),setTimeout(()=>Z.classList.remove("back"),500),t("#status").textContent="Try another piece."};$&&nt.forEach((Z,it)=>Z.hidden=it>0);for(let Z=0;Z<N;Z++)K(Z);let q=nv(R,O).filter(Z=>Z>=N);for(let Z of q){let it=e("button",{className:"piece","data-k":Z},e("b",{lang:"ar",textContent:R[Z]}),n.set.letters&&e("small",{dir:"ltr",textContent:L[Z]})),ct=null,Ht=!1,Ut=()=>{let Wt=te.indexOf(!1);R[Wt]===R[Z]?K(Wt,it):W(it)};it.onpointerdown=Wt=>{s.wake(),ct=[Wt.clientX,Wt.clientY],Ht=!1,it.setPointerCapture(Wt.pointerId)},it.onpointermove=Wt=>{if(!ct)return;let U=Wt.clientX-ct[0],me=Wt.clientY-ct[1];!Ht&&Math.hypot(U,me)<8||(Ht=!0,it.classList.add("held"),it.style.translate=`${U}px ${me}px`)},it.onpointerup=Wt=>{if(!ct||(ct=null,!Ht))return;it.dataset.drag="1",setTimeout(()=>delete it.dataset.drag,60);let U=nt.map(Xt=>Xt.getBoundingClientRect()),me=U.findIndex((Xt,zt)=>!te[zt]&&Wt.clientX>Xt.left-14&&Wt.clientX<Xt.right+14&&Wt.clientY>Xt.top-18&&Wt.clientY<Xt.bottom+18);if(me<0)return at(it);R[me]===R[Z]?K(me,it):W(it)},it.onpointercancel=()=>{ct=null,at(it)},it.onclick=()=>{it.dataset.drag||Ut()},Ft.append(it)}return e("div",{className:"game"+(!$&&R.length>6?" many":"")},Mt,Ft)}let M=(R,L="show")=>{let N=e("div",{className:"whole",lang:"ar",dir:"rtl"});return R.kind==="surah"&&R.number!==1&&N.append(c(Ec.text,"before")),R.lines.forEach((z,$)=>{let O=L==="all"?()=>!0:L==="some"?nt=>nt>0&&(nt+$)%2===1:()=>!1,st=e(L==="show"?"p":"button",{className:"arabic ayah"+(L==="show"?"":" covered")});z.words.forEach((nt,Mt)=>st.append(...Mt?[" "]:[],e("span",{className:O(Mt)?"cover":"",textContent:nt}))),R.kind==="surah"&&st.append(" ",e("i",{className:"num",textContent:$+1,"aria-hidden":"true"})),z.who&&N.append(e("p",{className:"who",dir:"ltr",lang:"en",textContent:z.who})),L!=="show"&&(st.onclick=()=>{s.tap(),st.classList.toggle("open")}),N.append(st)}),N};function C(){let{item:R}=l;l.cover||="show";let L=e("div",{className:"choice",role:"group"},...[["show",j.show],["some",j.some],["all",j.all]].map(([N,z])=>e("button",{textContent:z,"aria-pressed":String(l.cover===N),onclick:()=>{s.tap(),l.cover=N,C()}})));y([e("p",{className:"small",textContent:l.cover==="show"?j.sayIt[R.kind]:j.peek[R.kind]}),L,M(R,l.cover),n.set.letters&&l.cover==="show"&&e("details",{},e("summary",{textContent:j.letters}),...R.lines.map(N=>e("p",{className:"sounds",textContent:N.sounds})))],[p(j.said,D,"big gold")])}function D(){let R=l.done;w(),R?.()}return t("#pBack").onclick=()=>{s.tap(),w(),i.leavePage()},{open:x,shut:w,get now(){return l}}}var ja=class{constructor(){this.on=!0,this.c=null,this.beds={}}wake(){if(this.on){if(!this.c){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.c=new t}catch{return}this.out=this.c.createGain(),this.out.gain.value=.8,this.out.connect(this.c.destination);let e=this.c.sampleRate*2;this.noise=this.c.createBuffer(1,e,this.c.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;for(let s in this.wanted||{})this.bed(s,this.wanted[s])}this.c.state==="suspended"&&!this.held&&this.c.resume()}}set(t){this.on=t,t?(this.wake(),this.held||this.c?.resume()):this.c?.suspend()}hold(t){this.held=t,this.c&&(t?this.c.suspend():this.on&&this.c.resume())}tone(t,e,n,{type:s="sine",to:r=t,at:o=0,soft:a=.004}={}){let l=this.c;if(!l||!this.on)return;let c=l.currentTime+o,h=l.createOscillator(),d=l.createGain();h.type=s,h.frequency.setValueAtTime(t,c),r!==t&&h.frequency.exponentialRampToValueAtTime(r,c+e),d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(n,c+a),d.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(d).connect(this.out),h.start(c),h.stop(c+e+.05)}hiss(t,e,n,s,r=0){let o=this.c;if(!o||!this.on)return;let a=o.currentTime+r,l=o.createBufferSource(),c=o.createBiquadFilter(),h=o.createGain();l.buffer=this.noise,c.type="bandpass",c.frequency.value=t,c.Q.value=e,h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c).connect(h).connect(this.out),l.start(a,Math.random()),l.stop(a+n+.05)}tap(){this.tone(520,.06,.07,{to:420})}put(t){let e={walls:170,stalls:260,food:420,lights:640,plants:230}[t]||260;this.tone(e,.12,.2,{to:e*.62,type:"triangle"}),this.hiss(e*5,.8,.07,.16),t==="lights"&&this.bell(.09,1),t==="plants"&&this.hiss(3800,.6,.2,.05)}away(){this.tone(360,.13,.1,{to:540,type:"triangle"})}no(){this.tone(300,.14,.06,{to:280})}bell(t=.12,e=0){let n=[784,880,988,1175,1319][e%5];for(let[s,r,o]of[[1,1,1.5],[2.01,.4,.9],[2.98,.22,.6],[4.2,.1,.35]])this.tone(n*s,o,t*r,{soft:.003})}glad(){[0,2,3,4].forEach((t,e)=>setTimeout(()=>this.bell(.1,t),e*170))}plate(){this.tone(1650,.05,.05,{to:1500}),this.tone(620,.07,.07,{type:"triangle"})}ding(t=0){let e=[880,1175,1320][t];this.tone(e,.35,.09),this.tone(e*2,.2,.03)}coin(t=1){let e=1100*Math.pow(1.06,Math.min(10,t));this.tone(e,.08,.07,{type:"triangle"}),this.tone(e*1.5,.26,.07,{at:.07,type:"triangle"})}chop(){this.hiss(1400,1.2,.04,.3),this.tone(210,.05,.16,{to:120,type:"triangle"})}pour(t){if(!(!this.c||!this.on)){for(let n=0;n<t;n+=.045)this.tone(500+n/t*700+Math.random()*160,.05,.025,{at:n,to:900+n/t*700});this.hiss(2400,.7,t,.05)}}drum(){for(let[t,e,n]of[[0,110,.4],[.24,170,.2],[.36,170,.2],[.6,110,.4],[.84,170,.24]])this.tone(e,.2,n,{to:e*.55,at:t}),this.hiss(e*12,.8,.05,n*.3,t)}bleat(){let t=this.c;if(!t||!this.on)return;let e=t.currentTime,n=t.createOscillator(),s=t.createGain(),r=t.createOscillator(),o=t.createGain(),a=t.createBiquadFilter();n.type="sawtooth",n.frequency.setValueAtTime(430,e),n.frequency.linearRampToValueAtTime(350,e+.6),r.frequency.value=11,o.gain.value=45,r.connect(o).connect(n.frequency),a.type="bandpass",a.frequency.value=1100,a.Q.value=1.4,s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.13,e+.05),s.gain.exponentialRampToValueAtTime(1e-4,e+.62),n.connect(a).connect(s).connect(this.out),n.start(e),r.start(e),n.stop(e+.7),r.stop(e+.7);for(let l=0;l<4;l++)this.hiss(3e3,1,.05,.12,.75+l*.16)}sizzle(t){this.bed("pan",Math.min(1,t*.3))}hoof(){this.tone(190,.05,.16,{to:110,type:"triangle"}),this.hiss(900,1.5,.04,.12)}bed(t,e){(this.wanted||={})[t]=e;let n=this.c;if(!n)return;let s=this.beds[t];if(!s){if(!e)return;let r=n.createGain();r.gain.value=0,r.connect(this.out),s=this.beds[t]={g:r};let o=(a,l,c,h)=>{let d=n.createBufferSource(),f=n.createBiquadFilter(),p=n.createGain();return d.buffer=this.noise,d.loop=!0,f.type=a,f.frequency.value=l,f.Q.value=c,p.gain.value=h,d.connect(f).connect(p).connect(r),d.start(0,Math.random()),[f,p]};if(t==="water"&&(o("bandpass",1500,.5,.1),o("highpass",5200,.4,.025),s.beat=()=>this.tone(700+Math.random()*900,.05,.016*s.loud,{to:1700}),s.every=.16),t==="day"){let[a]=o("lowpass",420,.3,.05);s.beat=()=>{let l=2300+Math.random()*1500,c=2+(Math.random()*4|0);for(let h=0;h<c;h++)this.tone(l*(1+.12*Math.random()),.09,.018*s.loud,{to:l*1.25,at:h*.13})},s.every=3.4}if(t==="night"&&(o("lowpass",300,.3,.04),s.beat=()=>{for(let a=0;a<5;a++)this.tone(4300,.03,.009*s.loud,{at:a*.055,type:"triangle"})},s.every=.95),t==="pan"&&(o("bandpass",5200,.35,.085),o("bandpass",2600,.6,.03),s.beat=()=>this.hiss(4e3+Math.random()*3500,2,.03,.07*s.loud),s.every=.09),t==="people")for(let[a,l]of[[230,3],[430,3.5],[760,3]]){let[,c]=o("bandpass",a,l,.13),h=n.createOscillator(),d=n.createGain();h.frequency.value=1.7+Math.random()*2.2,d.gain.value=.07,h.connect(d).connect(c.gain),h.start()}}s.loud=e,s.g.gain.setTargetAtTime(e,n.currentTime,t==="pan"?.12:.9)}beat(t){if(!(!this.c||!this.on||this.held))for(let e in this.beds){let n=this.beds[e];!n.beat||!n.loud||(n.t=(n.t??1)-t,n.t<=0&&(n.t=n.every*(.5+Math.random()),n.beat()))}}};function ff(i){let t=window.speechSynthesis;if(!t)return;t.cancel();let e=new SpeechSynthesisUtterance(i.replace(/ﷺ/g,", peace be upon him,"));e.lang="en-US",e.rate=.92,t.speak(e)}var Qa=()=>window.speechSynthesis?.cancel();var to=class{constructor(t,e){this.name=t,this.works=!0,this.data=e;try{let n=localStorage.getItem(t);if(n){let s=JSON.parse(n);s&&typeof s=="object"&&(this.data={...e,...s,set:{...e.set,...s.set}})}localStorage.setItem(t,JSON.stringify(this.data))}catch{this.works=!1}}keep(){try{localStorage.setItem(this.name,JSON.stringify(this.data)),this.works=!0}catch{this.works=!1}return this.works}};var Lt=i=>document.querySelector(i),Pt=(i,t={},...e)=>{let n=Object.assign(document.createElement(i),t);for(let s in t)(s.includes("-")||s==="role"||s==="lang"||s==="dir")&&n.setAttribute(s,t[s]);return n.append(...e.flat().filter(s=>s!=null&&s!==!1)),n},Lc=class extends ja{place(t=0){let e=392*Math.pow(1.122,t%7);this.tone(e,.22,.12,{type:"triangle"}),this.tone(e*2,.3,.03,{at:.02})}scrape(t){this.hiss(t?520:780+Math.random()*260,.9,.13,.2),this.tone(150+Math.random()*30,.07,.07,{to:90,type:"triangle"})}gate(t){for(let e=0;e<4;e++)this.hiss(420,2.2,.06,.16,e*.07),this.tone(t?170+e*26:250-e*26,.08,.08,{at:e*.07,type:"triangle"})}quack(){for(let t of[0,.2,.52])this.tone(560,.11,.07,{type:"sawtooth",to:400,at:t}),this.hiss(1300,3,.09,.08,t)}},no=new URLSearchParams(location.search),so=window.NoorBridge||{completeQuest(){},busy(){},onMessage(){}},vf=new to("noor-quran-garden",{v:1,trees:{},quests:[],at:0,opened:!1,tops:!1,seen:{},seasons:[],play:"",set:{sound:!0,voice:!1,calm:matchMedia("(prefers-reduced-motion: reduce)").matches,look:"auto",letters:!0,help:"sprout"}}),dt=vf.data,ue=new Lc,Oi=Lt("#view"),zn=Lt("#card"),Lr=no.has("robot");ue.on=dt.set.sound;var en=null,Nc=!1,Ln,Pe,df,Rc,iv=["#front","#garden","#bed","#film","#snap"],V={$:Lt,el:Pt,S:dt,sound:ue,canvas:Oi,card:zn,robot:Lr,mode:"front",world:null,garden:null,calm:()=>dt.set.calm,voice:i=>i&&dt.set.voice&&ff(i),tree:i=>dt.trees[i]||={n:0,i:0,ready:!1,dig:"",f:[0,0,0],lamps:0,day:""},terraceOf:i=>Math.max(0,mn.findIndex(t=>[...t.surahs,...t.duas].some(e=>e.id===i))),toast(i,t=!0){let e=Lt("#toast");e.textContent=i,e.classList.add("on"),Lt("#status").textContent=i,clearTimeout(df),df=setTimeout(()=>e.classList.remove("on"),2600+i.length*42),t&&V.voice(i)},keep(){!vf.keep()&&!V.told&&(V.told=!0,V.toast(j.noSave))},show(i){for(let t of iv)Lt(t).hidden=t!==i;Lt("#caption").classList.remove("on"),Lt("#toast").classList.remove("on"),Lt("#caption").classList.toggle("low",i==="#bed")},caption(i,t){let e=Lt("#caption");clearTimeout(Rc),e.classList.remove("on"),i&&(Rc=setTimeout(()=>{e.textContent=i,e.classList.add("on"),V.voice(i),t&&(Rc=setTimeout(()=>e.classList.remove("on"),t*1e3))},60))},quest(i){dt.quests.includes(i)||(dt.quests.push(i),V.keep()),so.completeQuest(i)},open(...i){Lt("#cardBody").replaceChildren(...i.flat().filter(Boolean)),zn.open||zn.showModal(),zn.scrollTop=0},shut(){zn.open&&zn.close()},button:(i,t,e="big")=>Pt("button",{className:e,textContent:i,onclick:()=>{ue.wake(),ue.tap(),t()}}),go(i){V.mode==="bed"&&i!=="bed"&&Pe.close(),Ln.now&&Ln.shut(),en=null,V.world.path=null,V.world.lift(0),V.mode=i,so.busy(i==="bed"||i==="page")},leavePage(){nn(dt.at),V.toast(j.saved,!1)},back(i){i.play?nn(dt.at):rv(i.id)},watered(i){let t=V.tree(i.id);i.play||i.again||t.n!==i.step||(t.n++,t.ready=!1,t.i=0,t.dig="",dt.fresh=i.id,t.n===3&&V.quest(ui[i.id].quest),V.keep())},grown:i=>of[i.step]},{open:ds,shut:Mn,button:Ye}=V,ro=i=>mn[i].surahs.concat(mn[i].duas).filter(t=>dt.trees[t.id]?.n===3),sv=i=>ro(i).length===mn[i].surahs.length+mn[i].duas.length,yf=i=>i===0||ro(i-1).length>0||ro(i).length>0,_f=()=>Pr.every(i=>dt.trees[i.id]?.n===3),Ur=Object.fromEntries(mn.flatMap((i,t)=>[...i.surahs.map((e,n)=>[e.id,[...ls(t,n),t,1]]),...i.duas.map((e,n)=>[e.id,[...ls(t,n,!0),t,.78]])]));function Bi(i={}){let t={},e={},n=[],s=[];for(let r of Pr){let o=dt.trees[r.id],a=Ur[r.id],l=a[3],c=r.kind==="dua",h=c?.55:.84;if(o){e[r.id]=a,o.n&&(t[r.id]=o.n<3?o.n:i[l]||(dt.seasons.includes(l)?"fruit":"blossom")),o.f.forEach((d,f)=>{for(let p=0;p<3;p++)if(d&1<<p){let g=(f*3+p)*.698+.3;n.push([a[0]+Math.cos(g)*h,a[1]+.05,a[2]+Math.sin(g)*h,p+f*2+r.id.length,l])}});for(let d=0;d<Math.min(7,o.lamps);d++){let f=d*.9+.5;s.push([a[0]+Math.cos(f)*.98*a[4],a[1]+(1.95+d%3*.24)*(c?.8:1),a[2]+Math.sin(f)*.98*a[4]])}}}V.garden.arrange({looks:t,places:e,flowers:n,hung:s,walk:dt.tops,at:V.tops??dt.at})}function nn(i=dt.at,t){V.go("garden"),dt.at=Bt(i,0,3),V.tops=null;let e=V.world,n=e.place===V.garden;Bi(),n||e.show(V.garden),e.stage.blur=0,e.speed=n&&!t?2.6:5,Object.assign(e.want,V.garden.home(dt.at)),(!n||t)&&(Object.assign(e.view,e.want),e.setHour(dt.at)),Hn=dt.at,V.show("#garden"),Mf(),rr(),Lt("#topsBar").hidden=!0,Lt("#climb").hidden=!1;let s=dt.fresh;if(s){dt.fresh="";let r=dt.trees[s],o=V.garden.trees[s];if(o&&V.terraceOf(s)===dt.at){o.t=0,ue.glad();let[a,l,c]=Ur[s];e.burst(a,l+(r.n>1?1.6:.5),c,["#fff2e6","#f3d27a","#a9c46a"],26,{up:1.8,out:1.3,long:2})}}}var Hn=0;function rr(){ue.bed("water",.25),ue.bed("day",Hn<2.4?.8:0),ue.bed("night",Hn<2.4?0:.8)}function Mf(){let i=dt.at,t=yf(i);Lt("#where").textContent=Ka[i],Lt("#gUp").disabled=i===3&&!dt.tops,Lt("#gDown").disabled=i===0,Lt("#gUp").setAttribute("aria-label",i===3?j.tops:j.up),Lt("#gUp").title=Lt("#gUp").getAttribute("aria-label"),Lt("#tags").replaceChildren(...mn[i].surahs.concat(mn[i].duas).map(e=>{let n=dt.trees[e.id]||{n:0},s=e.kind==="dua",r=Pt("button",{className:"tag"+(s?" small":"")+(t?"":" shut")+(n.n===3?" grown":""),"aria-label":t?j.bed(e.name,n.n):`${e.name}. ${j.locked}`,onclick:()=>{ue.wake(),ue.tap(),t?wf(e.id):V.toast(j.locked)}},Pt("b",{textContent:e.name}),t?Pt("span",{className:"drops"},...[0,1,2].map(o=>Pt("i",{className:o<n.n?"on":o===n.n&&n.ready?"half":""}))):Pt("span",{className:"lock"}));return r.at=[Ur[e.id],s?.5:1.5],r})),bf()}function bf(){let i=V.world,t=Math.abs(i.view.y-i.want.y)>.5;Lt("#tags").classList.toggle("away",t);for(let e of Lt("#tags").children){let[[n,s,r],o]=e.at,[a,l]=i.screen(n,s+.05,r+o),c=e.offsetWidth/2/innerWidth;e.style.transform=`translate(-50%, 0) translate(${Bt(a,c+.01,.99-c)*innerWidth}px, ${l*innerHeight}px)`}}function zi(i){if(V.mode==="tops")return;let t=dt.at+i;if(t>3){dt.tops&&ki(0);return}t<0||(ue.tap(),dt.at=t,V.keep(),nn(t))}function wf(i){let t=ui[i],e=V.tree(i);if(e.n===3)return ov(t,e);if(e.ready)return Pe.start(i,e.n);Sf(i,e.n)}function Sf(i,t){let e=ui[i],n=V.tree(i);ao(i),Ln.open(e,t,{i:n.i,save(s){n.i=s,V.keep()},done(){n.ready=!0,n.i=0,V.keep(),Pe.start(i,t)}})}function ao(i){V.go("page"),V.show(null);let t=V.world,e=V.terraceOf(i);t.place!==V.garden&&(t.show(V.garden),t.setHour(e));let[n,s,r]=Ur[i];Object.assign(t.want,{x:n,y:s+1,z:r,d:t.tall?12:9,p:1.18,a:0}),t.speed=3,t.stage.blur=1.5;for(let o of["day","night","water"])ue.bed(o,0)}function rv(i){let t=V.terraceOf(i),e=dt.trees[i];if(dt.at=t,e.n===3&&(V.quest(ui[i].quest),sv(t)&&(V.quest(`terrace-${t+1}`),!dt.seasons.includes(t))))return Ef(t);if(_f()&&!dt.tops)return kc();nn(t),e.n>0&&e.n<3?ds(Pt("h2",{textContent:ui[i].name}),av(i),Pt("div",{className:"doors"},Ye(j.steps[e.n],()=>{Mn(),Sf(i,e.n)},"big gold"),Ye(j.leave,Mn))):e.n===3&&t<3&&ro(t).length===1&&(ue.bell(.1,3),V.toast(j.opened(Ka[t+1])))}var av=i=>Pt("ol",{className:"path"},...j.steps.map((t,e)=>Pt("li",{className:e<dt.trees[i].n?"on":e===dt.trees[i].n?"now":""},Pt("strong",{textContent:t})," ",Pt("span",{textContent:j.stepText[e]})))),pf=()=>{let i=new Date;return`${i.getFullYear()}-${i.getMonth()+1}-${i.getDate()}`};function ov(i,t){let e=()=>{Mn(),ao(i.id),Ln.open(i,2,{again:!0,done(){t.day!==pf()&&t.lamps<7?(t.lamps++,t.day=pf(),V.keep(),nn(),ue.glad(),ds(Pt("h2",{textContent:j.lamp}),Pt("p",{textContent:j.lampText}),Pt("p",{textContent:t.lamps===7?j.lampFull:j.lampSay(t.lamps)}),Pt("div",{className:"doors"},Ye(j.close,Mn,"big gold")))):(nn(),V.toast(t.lamps>=7?j.lampFull:j.lampDone,!1))}})};ds(Pt("h2",{textContent:i.name}),Pt("p",{className:"lead",textContent:`${i.title}. ${j.grownCard}`}),Pt("p",{textContent:j.lampSay(t.lamps)}),Pt("div",{className:"doors"},Ye(j.sayAgain,e,"big gold"),Ye(j.read,()=>{Mn(),ao(i.id),Ln.open(i,0,{again:!0,done:()=>V.tops!==null&&V.tops!==void 0?ki(V.tops):nn()})})),Pt("div",{className:"steps"},...[0,1,2].map(n=>Pt("button",{onclick:()=>{Mn(),ue.wake(),Pe.start(i.id,n)}},`${j.digAgain}: ${j.water(n).toLowerCase()}`,Pt("small",{textContent:[0,1,2].filter(s=>t.f[n]&1<<s).length+" / 3"}),Pt("i",{className:"bloom"})))),Pt("div",{className:"small"},Ye(j.close,Mn,"plain")))}function Fc(i,t,e,n){V.go("film"),V.show("#film"),Lt("#skip").textContent=j.skip;let s=0;en={t:0,end(){en=null,V.caption(""),V.world.path=null,V.world.stage.blur=0,n()},tick(r){en.t+=r;let o=en.t;V.world.path=()=>{},e(Bt(o/i),o),s<t.length&&o>t[s][0]&&V.caption(t[s++][1]),o>i&&en?.end()}}}function lv(i){let t=V.world,e=V.garden;Bi(),t.show(e),t.setHour(0),rr(),Fc(V.calm()?5:10.5,[[.5,Tc[0]],[5.4,Tc[1]]],n=>{let s=V.calm()?1:n,r=e.home(0),o=[r.x+0,r.y+Math.cos(r.p)*r.d,r.z+Math.sin(r.p)*r.d],a=ne(0,.6,s),l=ne(.42,1,s),c=[Math.sin(s*5)*.12,1.02+.05*Math.sin(s*26),wt(15.6,7.4,a)];t.look(wt(c[0],o[0],l),wt(c[1],o[1],l),wt(c[2],o[2],l),wt(0,r.x,l),wt(1.25+a*.9,r.y,l),wt(c[2]-6,r.z,l)),t.stage.blur=V.calm()?0:wt(1,.25,a)*(1-l),l<.5&&(t.stage.focus=wt(5,17,a))},()=>{dt.opened=!0,V.keep(),i()})}function Ef(i){let t=V.world,e=V.garden,n=mn[i].surahs.concat(mn[i].duas).map(l=>l.id),s=["bare","blossom","green","fruit"],r=[1.1,3,5.4];dt.seasons.push(i),dt.fresh="",V.keep(),Bi({[i]:"bare"}),t.show(e),rr();let o=e.home(i),a=n.map(()=>0);Fc(9.4,[[.9,Ja[0]],[3,Ja[1]],[5.4,Ja[2]]],(l,c)=>{let h=V.calm()?.5:l,[d,f,p]=[o.x,o.y,o.z],g=wt(-.42,.42,ne(0,1,h)),v=o.d*.7,m=Math.sin(1.26)*v;t.look(d+Math.sin(g)*m,f+.4+Math.cos(1.26)*v,p+Math.cos(g)*m,d,f+.3,p),t.stage.blur=V.calm()?0:.7,V.calm()||t.setHour(Bt(i+Math.sin(l*Math.PI)*(i>1?-1:1),0,3)),n.forEach((u,y)=>{let _=a[y];if(_<3&&c>r[_]+y*.28){a[y]++;let x=e.trees[u].m.position;e.setTree(u,s[_+1],Ur[u],!V.calm()),ue.bell(.06,_+y),t.burst(x.x,x.y+1.9,x.z,_===0?["#fff2e6","#fbd9d2"]:_===1?["#8aa04a","#a9c46a"]:["#f3d27a","#e9843c"],12,{up:1.2,out:1.2,long:2})}})},()=>{if(Bi(),_f()&&!dt.tops)return kc();nn(i,!0),ds(Pt("h2",{textContent:j.full(Ka[i])}),Pt("p",{textContent:j.fullText}),Pt("div",{className:"doors"},Ye(i<3?j.goOn:j.close,()=>{Mn(),i<3&&zi(1)},"big gold")))})}function kc(){dt.tops=!0,V.quest("whole-garden"),V.keep(),Bi();let i=V.world,t=V.garden;i.show(t),i.setHour(3),Hn=3,rr();let e=[0,1,2,3].map(s=>{let[r,o,a]=Ir(s);return[r*.62,o+ir+1.5,a+1.2]}),n=s=>{let r=Bt(s,0,1)*3,o=Math.min(2,Math.floor(r)),a=r-o;return[0,1,2].map(l=>wt(e[o][l],e[o+1][l],a*a*(3-2*a)))};Fc(12,[[.8,Ac[0]],[5.6,Ac[1]]],s=>{V.calm()&&(s=1);let r=ne(0,.78,s),o=n(r),a=n(r+.16),l=ne(.74,1,s),c=o[1]-Math.sin(Bt(r*3%1)*Math.PI)*.7;i.look(wt(o[0],.5,l),wt(c,We(3)+7.4,l),wt(o[2],Ie(3)-4,l),wt(a[0],0,l),wt(a[1]-.6,.5,l),wt(a[2]-1.5,3,l)),i.stage.blur=V.calm()?0:.6},()=>{nn(3,!0),ue.glad(),ds(Pt("h2",{textContent:j.whole}),Pt("p",{textContent:j.wholeText}),Pt("div",{className:"doors"},Ye(j.tops,()=>{Mn(),ki(3)},"big gold"),Ye(j.close,Mn)))})}function ki(i){V.go("tops"),V.tops=i;let t=V.world;Bi(),t.place!==V.garden&&t.show(V.garden),Hn=3,t.setHour(3);let[e,n,s]=Ir(i),r=e>0?-1:1;t.speed=2,Object.assign(t.want,t.tall?{x:e+r*.5,y:n+ir+.55,z:s+.2,a:r*.5,p:1.44,d:8.4}:{x:e+r*1.2,y:n+ir+.8,z:s+.4,a:-r*.62,p:1.36,d:7.4}),t.view.y<1&&Object.assign(t.view,t.want),V.show("#garden"),Lt("#tags").replaceChildren(),Lt("#where").textContent=j.topsText,Lt("#climb").hidden=!0;let o=Lt("#topsBar");o.hidden=!1,o.replaceChildren(...[mn[i].surahs,mn[i].duas].map(a=>Pt("span",{className:"row"},...a.map(l=>Ye(l.name,()=>{ao(l.id),Ln.open(l,0,{again:!0,done:()=>ki(i)})},l.kind==="dua"?"big less":"big")))),Pt("span",{className:"row"},i>0&&Ye("‹",()=>ki(i-1),"big round"),Ye(j.ground,()=>nn(i),"plain"),i<3&&Ye("›",()=>ki(i+1),"big round"))),rr()}function Dr(){V.go("front"),V.tops=null,Bi();let i=V.world;i.place!==V.garden&&i.show(V.garden);let t=dt.at;i.setHour(t),Hn=t;let e=V.garden.home(t);Object.assign(i.want,{...e,d:e.d*.74,p:e.p+.1,a:.3,x:i.tall?0:-2.4}),Object.assign(i.view,i.want),i.speed=5,i.stage.blur=V.calm()?0:.95,V.show("#front"),Lt("#toGarden").textContent=dt.opened?j.again:j.first,rr()}var cv=()=>dt.opened?nn():lv(()=>nn(0)),Ic="";function Tf(){V.go("photo"),V.show("#snap");let i=V.world;i.stage.blur=1,Lt("#snapBlur").setAttribute("aria-pressed","true"),Lt("#snap p").textContent=j.photoTip,Lt("#snapClose").textContent=j.back,Lt("#snapBlur").textContent=j.blur;let t=()=>Math.round(Hn);Lt("#snapHours").replaceChildren(...j.hours.map((e,n)=>Pt("button",{textContent:e,"aria-pressed":String(t()===n),onclick:()=>{ue.tap(),Hn=n,[...Lt("#snapHours").children].forEach((s,r)=>s.setAttribute("aria-pressed",String(r===n)))}}))),Lt("#shutter").focus({preventScroll:!0})}function hv(){ue.bell(.1,3);let i=Lt("#snapBlur").getAttribute("aria-pressed")==="true",t=V.world.stage,e=t.w,n=t.h,s=Math.min(2.5,1920/Math.max(e,n)),r=t.ratio;t.q.post&&t.size(e,n,s),V.world.frame(0);let o=Pt("canvas",{width:t.r.domElement.width,height:t.r.domElement.height}),a=o.getContext("2d");if(a.drawImage(t.r.domElement,0,0),i&&!t.q.post){let l=(f,p)=>{let g=Pt("canvas",{width:o.width>>f,height:o.height>>f}),v=g.getContext("2d");return v.imageSmoothingQuality="high",v.drawImage(p,0,0,g.width,g.height),g},c=l(0,l(2,l(5,l(2,o)))),h=c.getContext("2d");h.globalCompositeOperation="destination-in";let d=h.createLinearGradient(0,0,0,c.height);d.addColorStop(0,"#000f"),d.addColorStop(.3,"#0000"),d.addColorStop(.68,"#0000"),d.addColorStop(1,"#000f"),h.fillStyle=d,h.fillRect(0,0,c.width,c.height),a.drawImage(c,0,0)}t.q.post&&t.size(e,n,r),o.toBlob(l=>{if(!l)return;let c=URL.createObjectURL(l);Ic&&URL.revokeObjectURL(Ic),Ic=c,ds(Pt("img",{src:c,alt:j.yours}),Pt("div",{className:"doors"},Ye(j.save,()=>{let h=Pt("a",{href:c,download:"My Quran Garden.jpg"});document.body.append(h),h.click(),h.remove()},"big gold"),Ye(j.another,Mn)))},"image/jpeg",.92)}function fs(){let i=(n,s,...r)=>Pt("div",{className:"line"},Pt("span",{},n,s&&Pt("small",{textContent:s})),Pt("div",{className:"choice",role:"group","aria-label":n},...r)),t=(n,s,r)=>Pt("button",{textContent:n,"aria-pressed":String(s),onclick:()=>{r(),V.keep(),ue.tap(),fs()}}),e=(n,s,r,o)=>i(n,o,t(j.on,dt.set[s],()=>{dt.set[s]=!0,r?.(!0)}),t(j.off,!dt.set[s],()=>{dt.set[s]=!1,r?.(!1)}));ds(Pt("h2",{textContent:j.settings}),i(j.help,j.helpText[dt.set.help],...Object.keys(j.helps).map(n=>t(j.helps[n],dt.set.help===n,()=>dt.set.help=n))),e(j.letters,"letters"),e(j.sound,"sound",n=>ue.set(n)),e(j.voice,"voice",n=>!n&&Qa(),j.voiceText),e(j.calm,"calm"),i(j.looks,"",...Object.entries(j.look).map(([n,s])=>t(s,dt.set.look===n,()=>{dt.set.look!==n&&(dt.set.look=n,delete dt.set.guess,fs.again=!0)}))),fs.again&&Pt("p",{textContent:j.reload}),Pt("ul",{},...j.helpList.map(n=>Pt("li",{textContent:n}))),Pt("p",{className:"from"},j.quranText," ",Pt("a",{href:"https://tanzil.net",target:"_blank",rel:"noopener",textContent:"tanzil.net"}),". ",j.duaText),Pt("div",{className:"doors"},Ye(j.close,()=>{if(fs.again)return Pe.save(),location.reload();Mn(),V.mode==="front"&&Dr()},"big gold")))}var Fi=new Map,qe=null,Dc=0;Oi.addEventListener("pointerdown",i=>{if(ue.wake(),Oi.setPointerCapture?.(i.pointerId),Fi.set(i.pointerId,[i.clientX,i.clientY]),V.mode==="bed")return Pe.down(i);if(qe={x:i.clientX,y:i.clientY,a:V.world.want.a,p:V.world.want.p,far:0},Fi.size===2){let[t,e]=[...Fi.values()];Dc=Math.hypot(t[0]-e[0],t[1]-e[1])}});Oi.addEventListener("pointermove",i=>{if(V.mode==="bed")return Pe.move(i);if(!Fi.has(i.pointerId)||!qe)return;Fi.set(i.pointerId,[i.clientX,i.clientY]);let t=V.world.want,e=(i.clientX-qe.x)/innerWidth,n=(i.clientY-qe.y)/innerHeight;if(qe.far=Math.max(qe.far,Math.abs(e)+Math.abs(n)),V.world.speed=7,V.mode==="photo"){if(Fi.size===2){let[s,r]=[...Fi.values()],o=Math.hypot(s[0]-r[0],s[1]-r[1]);oo(Dc/o),Dc=o;return}t.a=Bt(qe.a-e*2.6,-1.1,1.1),t.p=Bt(qe.p-n*1.4,.7,1.42)}else(V.mode==="garden"||V.mode==="tops")&&(t.a=Bt(qe.a-e*1.1,qe.a-.5,qe.a+.5))});var Af=i=>{if(Fi.delete(i.pointerId),V.mode==="bed")return Pe.up(i);if(!qe)return;let t=(i.clientY-qe.y)/innerHeight,e=(i.clientX-qe.x)/innerWidth,n=qe;if(qe=null,V.mode==="garden"){if(V.world.speed=2.6,V.world.want.a=0,Math.abs(t)>.12&&Math.abs(t)>Math.abs(e))return zi(t>0?1:-1);n.far<.012&&uv(i)}};Oi.addEventListener("pointerup",Af);Oi.addEventListener("pointercancel",Af);function oo(i){let t=V.world.want,e=V.garden.home(dt.at);t.d=Bt(t.d*i,e.d*.28,e.d*1.25)}var mf=0;Oi.addEventListener("wheel",i=>{if(i.preventDefault(),V.mode==="photo")return oo(1+Bt(i.deltaY,-80,80)/500);V.mode==="garden"&&performance.now()>mf&&Math.abs(i.deltaY)>12&&(mf=performance.now()+650,zi(i.deltaY<0?1:-1))},{passive:!1});function uv(i){let t=i.clientX/innerWidth,e=i.clientY/innerHeight,n=V.world,s=(a,l=.2)=>{let[c,h]=n.screen(a.x,a.y+l,a.z);return Math.hypot((c-t)*innerWidth,(h-e)*innerHeight)};if(dt.at===0&&s(V.garden.jaldi.position)<46)return ue.tap(),V.toast(Cc[dt.jaldi=((dt.jaldi??-1)+1)%Cc.length]);if(dt.at===0&&V.garden.ducks.some(a=>s(a.position)<34))return ue.quack();let r=n.pick(t,e,()=>We(dt.at));if(!r)return;let o=[...Lt("#tags").children].findIndex(a=>Math.hypot(a.at[0][0]-r[0],a.at[0][2]-r[1])<1.7*a.at[0][4]);o>=0&&Lt("#tags").children[o].click()}Lt("#front h1").textContent=j.title;Lt("#intro").textContent=j.intro;Lt("#toPlay").textContent=j.play;Lt("#toSettings").textContent=j.settings;for(let[i,t,e]of[["#toGarden","",cv],["#toPlay","",()=>Pe.start("play",0)],["#toSettings","",fs],["#gHome",j.home,Dr],["#gPlay",j.play,()=>Pe.start("play",0)],["#gPhoto",j.photo,Tf],["#gGear",j.settings,fs],["#bGear",j.settings,fs],["#gUp",j.up,()=>zi(1)],["#gDown",j.down,()=>zi(-1)],["#snapClose","",()=>V.tops!==null&&V.tops!==void 0?ki(V.tops):nn()],["#shutter","",hv],["#snapBlur","",()=>{let n=Lt("#snapBlur"),s=n.getAttribute("aria-pressed")!=="true";n.setAttribute("aria-pressed",String(s)),V.world.stage.blur=s?1:0}]])t&&(Lt(i).title=t,Lt(i).setAttribute("aria-label",t)),Lt(i).onclick=()=>{ue.wake(),ue.tap(),e()};Lt("#skip").onclick=()=>en?.end();Lt("#film").addEventListener("pointerdown",i=>{ue.wake(),i.target.id!=="skip"&&en?.end()});zn.addEventListener("close",Qa);addEventListener("keydown",i=>{if(!(zn.open||i.repeat&&V.mode!=="bed")){if(en){["Escape","Enter"," "].includes(i.key)&&(i.preventDefault(),en.end());return}if(Ln.now){i.key==="Escape"&&Lt("#pBack").click();return}if(V.mode==="bed")return Pe.key(i,!0);if(V.mode==="garden"&&(i.key==="ArrowUp"&&zi(1),i.key==="ArrowDown"&&zi(-1),i.key==="Escape"&&Dr()),V.mode==="photo"){let t=V.world.want;({ArrowLeft:()=>t.a-=.12,ArrowRight:()=>t.a+=.12,ArrowUp:()=>t.p=Bt(t.p-.06,.7,1.42),ArrowDown:()=>t.p=Bt(t.p+.06,.7,1.42),"+":()=>oo(.9),"-":()=>oo(1.1),Escape:()=>nn()})[i.key]?.()}}});addEventListener("keyup",i=>V.mode==="bed"&&Pe.key(i,!1));var io=0,Pc=0,gf=0,eo=0;function Cf(i){if(requestAnimationFrame(Cf),Nc||document.hidden){io=i;return}let t=(i-io)/1e3;if(io=i,!Lr&&(Uc(Math.min(.1,t)),ue.beat(Math.min(.1,t)),t<.5&&!zn.open&&(Pc+=t,++gf===70))){let e=Pc/70,n=V.world.rich?1/34:1/27;if(e>n&&eo<4){eo++;let s=V.world.stage;V.world.ratio=s.ratio*.84,V.world.resize(innerWidth,innerHeight),eo===2&&(V.world.q=s.q={...s.q,steam:1}),eo===4&&dt.set.look==="auto"&&s.q.name!=="low"&&(dt.set.guess=s.q.name==="high"?"medium":"low",V.keep()),V.world.frame(0)}Pc=gf=0}}function Uc(i){let t=V.world,e=zn.open&&V.mode==="bed";if(en&&en.tick(i),Ln.now){(Lr||++t.still<40)&&t.frame(i);return}t.still=0,V.mode==="front"&&!V.calm()&&(t.want.a=.3+Math.sin(t.time*.07)*.22),["garden","photo","tops"].includes(V.mode)&&!en&&Math.abs((t.hour??0)-Hn)>.004&&t.setHour(t.hour+Bt(Hn-t.hour,-i*1.5,i*1.5)),t.place===V.garden&&(V.garden.calm=V.calm(),V.garden.tick(i,t.view)),V.mode==="bed"&&!e&&Pe.tick(i),t.frame(i),V.mode==="garden"&&!en&&bf()}addEventListener("resize",()=>{V.world&&(V.world.resize(innerWidth,innerHeight),V.mode==="bed"?Pe.resize():V.mode==="garden"&&(Object.assign(V.world.want,V.garden.home(dt.at)),Object.assign(V.world.view,V.world.want),Mf()),V.world.still=0)});so.onMessage((i,t)=>{i==="pause"&&(Nc=t,ue.hold(t),t&&(Qa(),Pe.save(),V.keep()))});document.addEventListener("visibilitychange",()=>{ue.hold(document.hidden||Nc),document.hidden&&(Pe?.save(),V.keep())});addEventListener("pagehide",()=>{Pe?.save(),V.keep()});function xf(){let i=no.get("q")||(dt.set.look!=="auto"?dt.set.look:dt.set.guess||Eu());try{V.world=new Ba(Oi,i)}catch(t){console.error(t),Lt("#front").hidden=!1,Lt("#intro").textContent=j.no3d;for(let e of document.querySelectorAll("#front button"))e.hidden=!0;return}no.get("r")&&(V.world.ratio=+no.get("r")),V.world.resize(innerWidth,innerHeight),V.garden=new Xa(V.world),Ln=uf(V),Pe=lf(V),V.page=Ln;for(let t of dt.quests)so.completeQuest(t);Dr(),Lr&&(window.GARDEN={g:V,S:dt,page:Ln,digger:Pe,visit:wf,garden:nn,front:Dr,climb:zi,treetops:ki,photo:Tf,season:Ef,canopy:kc,plant:Bi,isOpen:yf,get film(){return en},step(t,e=.05,n=1){let s=V.world.stage.draw;n||(V.world.stage.draw=()=>{});for(let r=0;r<t-1e-6;r+=e)Uc(e);V.world.stage.draw=s},tree:t=>dt.trees[t],ids:Pr.map(t=>t.id),items:ui}),requestAnimationFrame(t=>{io=t,Cf(t),Lr&&Uc(.016)})}document.readyState==="loading"?addEventListener("DOMContentLoaded",xf):xf();})();
